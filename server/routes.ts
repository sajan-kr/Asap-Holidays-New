import crypto from 'crypto';
import type { Express, Request, Response } from 'express';
import {
  createAuthMiddleware,
  extractBearerToken,
  hashPassword,
  sanitizePublicUser,
  signSessionToken,
  verifyPassword,
  verifySessionToken,
  type AuthenticatedRequest,
  type AuthUser,
} from './auth.ts';
import { config } from './config.ts';
import { db } from './db.ts';
import { createPaymentIntentPlaceholder, getIntegrationStatus } from './integrations.ts';
import type {
  BlogRecord,
  BookingRequestRecord,
  DestinationRecord,
  EnquiryRecord,
  OfferRecord,
  PackageRecord,
} from './seedData.ts';

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function cleanString(value: unknown, maxLen = 400): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function cleanPositiveInt(value: unknown, fallback: number, min = 0, max = 10000000): number {
  const num = Number(value);
  if (!Number.isFinite(num)) return fallback;
  return Math.max(min, Math.min(max, Math.round(num)));
}

function escapeCsvCell(value: unknown): string {
  const str = String(value ?? '');
  const neutralized = /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
  return `"${neutralized.replace(/"/g, '""')}"`;
}

export function registerApiRoutes(app: Express) {
  const { requireAuth, requireAdmin } = createAuthMiddleware((id) =>
    db.read().users.find((u) => u.id === id)
  );

  // Health & Integrations Status
  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true, dbMode: config.dbMode });
  });

  app.get('/api/integrations/status', (_req: Request, res: Response) => {
    res.json(getIntegrationStatus());
  });

  // Public Bootstrap
  app.get('/api/bootstrap', (_req: Request, res: Response) => {
    const data = db.read();
    res.json({
      destinations: data.destinations,
      packages: data.packages,
      offers: data.offers.filter((o) => o.active),
      blogs: data.blogs,
      whatsappNumber: config.whatsappNumber,
      integrations: getIntegrationStatus(),
    });
  });

  // Destinations
  app.get('/api/destinations', (_req: Request, res: Response) => {
    res.json({ destinations: db.read().destinations });
  });

  app.get('/api/destinations/:slug', (req: Request, res: Response) => {
    const dest = db.read().destinations.find((d) => d.slug === req.params.slug);
    if (!dest) {
      return res.status(404).json({ error: 'Destination not found.' });
    }
    const relatedPackages = db.read().packages.filter((p) => p.destinationSlug === dest.slug);
    res.json({ destination: dest, packages: relatedPackages });
  });

  // Packages
  app.get('/api/packages', (req: Request, res: Response) => {
    let items = [...db.read().packages];
    const q = cleanString(req.query.q, 100).toLowerCase();
    const type = cleanString(req.query.type, 30);
    const category = cleanString(req.query.category, 40);
    const hotel = cleanString(req.query.hotel, 40);
    const maxBudget = Number(req.query.maxBudget);

    if (q) {
      items = items.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.destinationName.toLowerCase().includes(q) ||
          p.country.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }
    if (type && type !== 'all') {
      items = items.filter((p) => p.type === type);
    }
    if (category && category !== 'all') {
      items = items.filter((p) => p.category.toLowerCase() === category.toLowerCase());
    }
    if (hotel && hotel !== 'all') {
      items = items.filter((p) => p.hotelCategory.toLowerCase() === hotel.toLowerCase());
    }
    if (Number.isFinite(maxBudget) && maxBudget > 0) {
      items = items.filter((p) => p.samplePriceInr <= maxBudget);
    }

    res.json({ packages: items });
  });

  app.get('/api/packages/:slug', (req: Request, res: Response) => {
    const pkg = db.read().packages.find((p) => p.slug === req.params.slug);
    if (!pkg) {
      return res.status(404).json({ error: 'Holiday package not found.' });
    }
    const related = db
      .read()
      .packages.filter((p) => p.id !== pkg.id && (p.destinationSlug === pkg.destinationSlug || p.category === pkg.category))
      .slice(0, 3);
    res.json({ package: pkg, related });
  });

  // Offers & Blogs
  app.get('/api/offers', (_req: Request, res: Response) => {
    res.json({ offers: db.read().offers.filter((o) => o.active) });
  });

  app.get('/api/blogs', (_req: Request, res: Response) => {
    res.json({ blogs: db.read().blogs });
  });

  app.get('/api/blogs/:slug', (req: Request, res: Response) => {
    const blog = db.read().blogs.find((b) => b.slug === req.params.slug);
    if (!blog) {
      return res.status(404).json({ error: 'Article not found.' });
    }
    const related = db.read().blogs.filter((b) => b.id !== blog.id).slice(0, 3);
    res.json({ blog, related });
  });

  // Auth & Admin First-Run Bootstrap
  app.get('/api/auth/admin-status', (_req: Request, res: Response) => {
    const data = db.read();
    const hasAdminUser = data.users.some((u) => u.role === 'admin');
    res.json({
      adminClaimed: data.adminBootstrapClaimed || hasAdminUser,
      envPasscodeConfigured: Boolean(config.adminPasscode),
    });
  });

  app.post('/api/auth/claim-admin', (req: Request, res: Response) => {
    const name = cleanString(req.body?.name, 80);
    const email = cleanString(req.body?.email, 120).toLowerCase();
    const password = typeof req.body?.password === 'string' ? req.body.password : '';

    if (config.adminPasscode) {
      return res.status(403).json({
        error: 'Admin passcode is configured via environment variables. Sign in using your configured admin credentials.',
      });
    }

    const data = db.read();
    if (data.adminBootstrapClaimed || data.users.some((u) => u.role === 'admin')) {
      return res.status(409).json({
        error: 'Admin access has already been claimed. Please sign in with your administrator credentials.',
      });
    }

    if (!name || !isValidEmail(email) || password.length < 8) {
      return res.status(400).json({
        error: 'Provide a valid name, email address, and a password of at least 8 characters.',
      });
    }

    const adminUser = db.mutate((state) => {
      if (state.adminBootstrapClaimed || state.users.some((u) => u.role === 'admin')) {
        return null;
      }
      const existingIdx = state.users.findIndex((u) => u.email === email);
      const nextUser: AuthUser = {
        id: existingIdx >= 0 ? state.users[existingIdx].id : `usr-${crypto.randomUUID().slice(0, 8)}`,
        name,
        email,
        phone: existingIdx >= 0 ? state.users[existingIdx].phone : '',
        role: 'admin',
        passwordHash: hashPassword(password),
        wishlist: existingIdx >= 0 ? state.users[existingIdx].wishlist : [],
        createdAt: existingIdx >= 0 ? state.users[existingIdx].createdAt : new Date().toISOString(),
      };
      if (existingIdx >= 0) {
        state.users[existingIdx] = nextUser;
      } else {
        state.users.push(nextUser);
      }
      state.adminBootstrapClaimed = true;
      return nextUser;
    });

    if (!adminUser) {
      return res.status(409).json({ error: 'Admin access has already been claimed.' });
    }

    const token = signSessionToken(adminUser);
    res.status(201).json({
      token,
      user: sanitizePublicUser(adminUser),
    });
  });

  app.post('/api/auth/register', (req: Request, res: Response) => {
    const name = cleanString(req.body?.name, 80);
    const email = cleanString(req.body?.email, 120).toLowerCase();
    const phone = cleanString(req.body?.phone, 30);
    const password = typeof req.body?.password === 'string' ? req.body.password : '';

    if (!name || !isValidEmail(email) || password.length < 6) {
      return res.status(400).json({
        error: 'Please enter your name, a valid email, and a password (minimum 6 characters).',
      });
    }

    const existing = db.read().users.find((u) => u.email === email);
    if (existing) {
      return res.status(409).json({ error: 'An account with this email already exists.' });
    }

    const newUser: AuthUser = {
      id: `usr-${crypto.randomUUID().slice(0, 8)}`,
      name,
      email,
      phone,
      role: 'customer',
      passwordHash: hashPassword(password),
      wishlist: [],
      createdAt: new Date().toISOString(),
    };

    db.mutate((state) => {
      state.users.push(newUser);
    });

    const token = signSessionToken(newUser);
    res.status(201).json({ token, user: sanitizePublicUser(newUser) });
  });

  app.post('/api/auth/login', (req: Request, res: Response) => {
    const email = cleanString(req.body?.email, 120).toLowerCase();
    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    const adminPasscodeInput = typeof req.body?.adminPasscode === 'string' ? req.body.adminPasscode.trim() : '';

    // Support environment-configured ADMIN_PASSCODE login
    if (adminPasscodeInput && config.adminPasscode) {
      const a = Buffer.from(adminPasscodeInput);
      const b = Buffer.from(config.adminPasscode);
      if (a.length === b.length && crypto.timingSafeEqual(a, b)) {
        const adminEmail = email && isValidEmail(email) ? email : 'admin@asapholidays.local';
        const adminUser = db.mutate((state) => {
          let user = state.users.find((u) => u.email === adminEmail);
          if (!user) {
            user = {
              id: `usr-admin-${crypto.randomUUID().slice(0, 6)}`,
              name: 'ASAP Holidays Admin',
              email: adminEmail,
              phone: '',
              role: 'admin',
              passwordHash: hashPassword(crypto.randomBytes(24).toString('hex')),
              wishlist: [],
              createdAt: new Date().toISOString(),
            };
            state.users.push(user);
          } else {
            user.role = 'admin';
          }
          return user;
        });
        const token = signSessionToken(adminUser);
        return res.json({ token, user: sanitizePublicUser(adminUser) });
      }
      return res.status(401).json({ error: 'Invalid admin passcode.' });
    }

    if (!isValidEmail(email) || !password) {
      return res.status(400).json({ error: 'Valid email and password are required.' });
    }

    const user = db.read().users.find((u) => u.email === email);
    if (!user || !verifyPassword(password, user.passwordHash)) {
      return res.status(401).json({ error: 'Incorrect email or password.' });
    }

    const token = signSessionToken(user);
    res.json({ token, user: sanitizePublicUser(user) });
  });

  app.post('/api/auth/logout', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.get('/api/auth/me', requireAuth, (req: AuthenticatedRequest, res: Response) => {
    res.json({ user: sanitizePublicUser(req.authUser!) });
  });

  // Public Enquiries & Custom Trip Requests
  app.post('/api/enquiries', (req: Request, res: Response) => {
    const name = cleanString(req.body?.name, 100);
    const email = cleanString(req.body?.email, 120).toLowerCase();
    const phone = cleanString(req.body?.phone, 30);
    const destination = cleanString(req.body?.destination, 100);

    if (!name || !isValidEmail(email) || phone.length < 7 || !destination) {
      return res.status(400).json({
        error: 'Please provide your name, a valid email address, phone number, and destination.',
      });
    }

    const token = extractBearerToken(req);
    const payload = token ? verifySessionToken(token) : null;

    const record: EnquiryRecord = {
      id: `enq-${crypto.randomUUID().slice(0, 8)}`,
      source: (['contact', 'package', 'custom_trip', 'whatsapp'].includes(req.body?.source)
        ? req.body.source
        : 'contact') as EnquiryRecord['source'],
      name,
      email,
      phone,
      destination,
      departureCity: cleanString(req.body?.departureCity, 80) || 'Mumbai',
      travelDate: cleanString(req.body?.travelDate, 40) || 'Flexible',
      adults: cleanPositiveInt(req.body?.adults, 2, 1, 20),
      children: cleanPositiveInt(req.body?.children, 0, 0, 20),
      durationNights: cleanPositiveInt(req.body?.durationNights, 5, 1, 30),
      hotelCategory: cleanString(req.body?.hotelCategory, 40) || '4 Star',
      budgetInr: cleanPositiveInt(req.body?.budgetInr, 100000, 10000, 10000000),
      preferences: Array.isArray(req.body?.preferences)
        ? req.body.preferences.map((v: unknown) => cleanString(v, 60)).filter(Boolean).slice(0, 10)
        : [],
      notes: cleanString(req.body?.notes, 1000),
      estimatedQuoteInr: cleanPositiveInt(req.body?.estimatedQuoteInr, 0, 0, 10000000),
      status: 'New',
      userId: payload?.sub,
      createdAt: new Date().toISOString(),
    };

    db.mutate((state) => {
      state.enquiries.unshift(record);
    });

    res.status(201).json({ enquiry: record });
  });

  // Booking Request (Never simulates captured live payment)
  app.post('/api/bookings', async (req: Request, res: Response) => {
    const packageId = cleanString(req.body?.packageId, 60);
    const travellerName = cleanString(req.body?.travellerName, 100);
    const travellerEmail = cleanString(req.body?.travellerEmail, 120).toLowerCase();
    const travellerPhone = cleanString(req.body?.travellerPhone, 30);
    const departureCity = cleanString(req.body?.departureCity, 80);
    const travelDate = cleanString(req.body?.travelDate, 40);

    if (!packageId || !travellerName || !isValidEmail(travellerEmail) || travellerPhone.length < 7 || !travelDate) {
      return res.status(400).json({
        error: 'Complete traveller name, valid email, phone number, package, and departure date.',
      });
    }

    const state = db.read();
    const pkg = state.packages.find((p) => p.id === packageId || p.slug === packageId);
    if (!pkg) {
      return res.status(404).json({ error: 'Selected holiday package was not found.' });
    }

    const adults = cleanPositiveInt(req.body?.adults, 2, 1, 16);
    const children = cleanPositiveInt(req.body?.children, 0, 0, 16);
    const hotelCategory = cleanString(req.body?.hotelCategory, 40) || pkg.hotelCategory;
    const offerCode = cleanString(req.body?.offerCode, 30).toUpperCase();

    const tierMultiplier =
      hotelCategory === '5 Star' ? 1.25 : hotelCategory === 'Boutique Resort' ? 1.15 : hotelCategory === '3 Star' ? 0.85 : 1;
    const perAdult = Math.round(pkg.samplePriceInr * tierMultiplier);
    const perChild = Math.round(perAdult * 0.65);
    const subtotal = adults * perAdult + children * perChild;

    let discount = 0;
    if (offerCode) {
      const matchedOffer = state.offers.find((o) => o.active && o.code.toUpperCase() === offerCode);
      if (matchedOffer && subtotal >= matchedOffer.minBookingInr) {
        discount = matchedOffer.discountAmountInr;
      }
    }
    const estimatedTotalInr = Math.max(0, subtotal - discount);

    const token = extractBearerToken(req);
    const payload = token ? verifySessionToken(token) : null;
    const referenceCode = `ASAP-${new Date().getFullYear().toString().slice(-2)}${String(
      new Date().getMonth() + 1
    ).padStart(2, '0')}-${Math.floor(1000 + Math.random() * 9000)}`;

    const booking: BookingRequestRecord = {
      id: `bk-${crypto.randomUUID().slice(0, 8)}`,
      referenceCode,
      packageId: pkg.id,
      packageSlug: pkg.slug,
      packageTitle: pkg.title,
      destinationName: pkg.destinationName,
      departureCity: departureCity || 'Mumbai',
      travelDate,
      adults,
      children,
      hotelCategory,
      offerCode,
      estimatedSubtotalInr: subtotal,
      estimatedDiscountInr: discount,
      estimatedTotalInr,
      travellerName,
      travellerEmail,
      travellerPhone,
      specialRequests: cleanString(req.body?.specialRequests, 1000),
      status: 'Pending Advisor Verification',
      paymentIntegrationState: 'Quote Only — No Live Payment Captured',
      userId: payload?.sub,
      createdAt: new Date().toISOString(),
    };

    const paymentPlaceholder = await createPaymentIntentPlaceholder({
      bookingReference: referenceCode,
      estimatedTotalInr,
      customerEmail: travellerEmail,
    });

    db.mutate((next) => {
      next.bookings.unshift(booking);
    });

    res.status(201).json({
      booking,
      paymentIntegration: paymentPlaceholder,
    });
  });

  // Customer Authenticated Dashboard
  app.get('/api/customer/dashboard', requireAuth, (req: AuthenticatedRequest, res: Response) => {
    const user = req.authUser!;
    const data = db.read();
    const myBookings = data.bookings.filter(
      (b) => b.userId === user.id || b.travellerEmail.toLowerCase() === user.email.toLowerCase()
    );
    const myEnquiries = data.enquiries.filter(
      (e) => e.userId === user.id || e.email.toLowerCase() === user.email.toLowerCase()
    );
    const wishlistPackages = data.packages.filter((p) => user.wishlist.includes(p.id));
    res.json({
      user: sanitizePublicUser(user),
      bookings: myBookings,
      enquiries: myEnquiries,
      wishlistPackages,
    });
  });

  app.put('/api/customer/wishlist', requireAuth, (req: AuthenticatedRequest, res: Response) => {
    const wishlist = Array.isArray(req.body?.wishlist)
      ? req.body.wishlist.map((id: unknown) => cleanString(id, 60)).filter(Boolean)
      : [];
    const updated = db.mutate((state) => {
      const target = state.users.find((u) => u.id === req.authUser!.id);
      if (!target) return [];
      target.wishlist = Array.from(new Set(wishlist));
      return target.wishlist;
    });
    res.json({ wishlist: updated });
  });

  // Admin Protected Routes
  app.get('/api/admin/overview', requireAdmin, (_req: AuthenticatedRequest, res: Response) => {
    const data = db.read();
    const totalEstimatedPipeline = data.bookings.reduce((sum, b) => sum + b.estimatedTotalInr, 0);
    res.json({
      counts: {
        destinations: data.destinations.length,
        packages: data.packages.length,
        enquiries: data.enquiries.length,
        bookings: data.bookings.length,
        offers: data.offers.length,
        blogs: data.blogs.length,
        users: data.users.length,
      },
      totalEstimatedPipeline,
      destinations: data.destinations,
      packages: data.packages,
      enquiries: data.enquiries,
      bookings: data.bookings,
      offers: data.offers,
      blogs: data.blogs,
      users: data.users.map(sanitizePublicUser),
      integrations: getIntegrationStatus(),
    });
  });

  // Admin: Destinations CRUD
  app.post('/api/admin/destinations', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
    const name = cleanString(req.body?.name, 80);
    const country = cleanString(req.body?.country, 80);
    if (!name || !country) {
      return res.status(400).json({ error: 'Destination name and country are required.' });
    }
    const slug = slugify(cleanString(req.body?.slug, 80) || name);
    const record: DestinationRecord = {
      id: `dest-${crypto.randomUUID().slice(0, 6)}`,
      slug,
      name,
      country,
      region: cleanString(req.body?.region, 80) || 'Global',
      type: req.body?.type === 'domestic' ? 'domestic' : 'international',
      tagline: cleanString(req.body?.tagline, 160) || `Explore ${name}`,
      description: cleanString(req.body?.description, 1000) || `Curated holiday itineraries in ${name}.`,
      bestTime: cleanString(req.body?.bestTime, 60) || 'Oct – Apr',
      idealDuration: cleanString(req.body?.idealDuration, 40) || '5 – 7 Nights',
      startingPriceInr: cleanPositiveInt(req.body?.startingPriceInr, 45000, 5000, 5000000),
      visaPolicy: cleanString(req.body?.visaPolicy, 120) || 'Check passport & visa guidelines',
      currency: cleanString(req.body?.currency, 20) || 'INR',
      image: cleanString(req.body?.image, 260) || '/src/assets/images/hero_maldives_lagoon_1797352475012.jpg',
      gallery: [
        cleanString(req.body?.image, 260) || '/src/assets/images/hero_maldives_lagoon_1797352475012.jpg',
      ],
      highlights: Array.isArray(req.body?.highlights)
        ? req.body.highlights.map((h: unknown) => cleanString(h, 80)).filter(Boolean)
        : ['Curated sightseeing', 'Boutique stays'],
      featured: Boolean(req.body?.featured),
      trendingScore: cleanPositiveInt(req.body?.trendingScore, 85, 1, 100),
    };
    db.mutate((state) => {
      state.destinations.unshift(record);
    });
    res.status(201).json({ destination: record });
  });

  app.put('/api/admin/destinations/:id', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
    const updated = db.mutate((state) => {
      const idx = state.destinations.findIndex((d) => d.id === req.params.id);
      if (idx < 0) return null;
      const existing = state.destinations[idx];
      const next: DestinationRecord = {
        ...existing,
        name: cleanString(req.body?.name, 80) || existing.name,
        country: cleanString(req.body?.country, 80) || existing.country,
        region: cleanString(req.body?.region, 80) || existing.region,
        type: req.body?.type === 'domestic' ? 'domestic' : req.body?.type === 'international' ? 'international' : existing.type,
        tagline: cleanString(req.body?.tagline, 160) || existing.tagline,
        description: cleanString(req.body?.description, 1000) || existing.description,
        bestTime: cleanString(req.body?.bestTime, 60) || existing.bestTime,
        idealDuration: cleanString(req.body?.idealDuration, 40) || existing.idealDuration,
        startingPriceInr: req.body?.startingPriceInr !== undefined
          ? cleanPositiveInt(req.body.startingPriceInr, existing.startingPriceInr, 5000, 5000000)
          : existing.startingPriceInr,
        featured: req.body?.featured !== undefined ? Boolean(req.body.featured) : existing.featured,
      };
      state.destinations[idx] = next;
      return next;
    });
    if (!updated) return res.status(404).json({ error: 'Destination not found.' });
    res.json({ destination: updated });
  });

  app.delete('/api/admin/destinations/:id', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
    const removed = db.mutate((state) => {
      const idx = state.destinations.findIndex((d) => d.id === req.params.id);
      if (idx < 0) return false;
      state.destinations.splice(idx, 1);
      return true;
    });
    if (!removed) return res.status(404).json({ error: 'Destination not found.' });
    res.json({ ok: true });
  });

  // Admin: Packages CRUD (including pricing & itinerary management)
  app.post('/api/admin/packages', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
    const title = cleanString(req.body?.title, 140);
    const destinationSlug = cleanString(req.body?.destinationSlug, 80);
    if (!title || !destinationSlug) {
      return res.status(400).json({ error: 'Package title and destination are required.' });
    }
    const data = db.read();
    const dest = data.destinations.find((d) => d.slug === destinationSlug) || data.destinations[0];
    const nights = cleanPositiveInt(req.body?.nights, 5, 1, 30);
    const samplePriceInr = cleanPositiveInt(req.body?.samplePriceInr, 55000, 5000, 5000000);
    const record: PackageRecord = {
      id: `pkg-${crypto.randomUUID().slice(0, 6)}`,
      slug: `${slugify(title)}-${crypto.randomUUID().slice(0, 4)}`,
      title,
      destinationId: dest.id,
      destinationName: dest.name,
      destinationSlug: dest.slug,
      country: dest.country,
      type: dest.type,
      category: (['Honeymoon', 'Family', 'Luxury', 'Adventure', 'Cultural'].includes(req.body?.category)
        ? req.body.category
        : 'Family') as PackageRecord['category'],
      nights,
      days: nights + 1,
      hotelCategory: (['3 Star', '4 Star', '5 Star', 'Boutique Resort'].includes(req.body?.hotelCategory)
        ? req.body.hotelCategory
        : '4 Star') as PackageRecord['hotelCategory'],
      samplePriceInr,
      originalPriceInr: Math.round(samplePriceInr * 1.15),
      rating: 4.8,
      reviewCount: 1,
      popularityScore: cleanPositiveInt(req.body?.popularityScore, 85, 1, 100),
      badgeText: cleanString(req.body?.badgeText, 50) || 'Curated Package',
      shortSummary: cleanString(req.body?.shortSummary, 400) || `Custom holiday in ${dest.name}.`,
      image: cleanString(req.body?.image, 260) || dest.image,
      gallery: dest.gallery,
      highlights: dest.highlights,
      hotelInfo: [
        {
          name: cleanString(req.body?.hotelName, 100) || `${dest.name} Signature Resort`,
          tier: cleanString(req.body?.hotelCategory, 40) || '4 Star',
          location: dest.name,
          amenities: ['Breakfast Included', 'Wi-Fi', 'Airport Transfers'],
        },
      ],
      activities: dest.highlights,
      inclusions: [
        `${nights} nights stay`,
        'Daily breakfast',
        'Private airport transfers',
        'Guided sightseeing',
      ],
      exclusions: ['Airfare unless quoted', 'Travel insurance', 'Personal expenses'],
      policies: {
        cancellation: 'Sample flexible policy prior to final supplier lock-in.',
        paymentSchedule: 'Quote-only workflow; verified by advisor before billing.',
        visaAndDocs: dest.visaPolicy,
      },
      itinerary: Array.isArray(req.body?.itinerary) && req.body.itinerary.length
        ? req.body.itinerary
        : Array.from({ length: nights + 1 }, (_, i) => ({
            day: i + 1,
            title: i === 0 ? `Arrival in ${dest.name}` : i === nights ? `Departure from ${dest.name}` : `Day ${i + 1}: Explore ${dest.name}`,
            summary: `Curated activities and leisure time in ${dest.name}.`,
            meals: 'Breakfast',
            stay: i === nights ? 'Departure' : `${dest.name} Hotel`,
            activities: [dest.highlights[i % dest.highlights.length] || 'City Exploration'],
          })),
      reviews: [],
      seasonalTags: ['All Season'],
      featured: Boolean(req.body?.featured),
      isSampleData: true,
    };

    db.mutate((state) => {
      state.packages.unshift(record);
    });
    res.status(201).json({ package: record });
  });

  app.put('/api/admin/packages/:id', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
    const updated = db.mutate((state) => {
      const idx = state.packages.findIndex((p) => p.id === req.params.id);
      if (idx < 0) return null;
      const existing = state.packages[idx];
      const nextNights = req.body?.nights !== undefined
        ? cleanPositiveInt(req.body.nights, existing.nights, 1, 30)
        : existing.nights;
      const nextPrice = req.body?.samplePriceInr !== undefined
        ? cleanPositiveInt(req.body.samplePriceInr, existing.samplePriceInr, 5000, 5000000)
        : existing.samplePriceInr;
      const next: PackageRecord = {
        ...existing,
        title: cleanString(req.body?.title, 140) || existing.title,
        category: (['Honeymoon', 'Family', 'Luxury', 'Adventure', 'Cultural'].includes(req.body?.category)
          ? req.body.category
          : existing.category) as PackageRecord['category'],
        hotelCategory: (['3 Star', '4 Star', '5 Star', 'Boutique Resort'].includes(req.body?.hotelCategory)
          ? req.body.hotelCategory
          : existing.hotelCategory) as PackageRecord['hotelCategory'],
        nights: nextNights,
        days: nextNights + 1,
        samplePriceInr: nextPrice,
        originalPriceInr: Math.round(nextPrice * 1.15),
        shortSummary: cleanString(req.body?.shortSummary, 400) || existing.shortSummary,
        badgeText: cleanString(req.body?.badgeText, 50) || existing.badgeText,
        featured: req.body?.featured !== undefined ? Boolean(req.body.featured) : existing.featured,
        itinerary: Array.isArray(req.body?.itinerary) ? req.body.itinerary : existing.itinerary,
      };
      state.packages[idx] = next;
      return next;
    });
    if (!updated) return res.status(404).json({ error: 'Package not found.' });
    res.json({ package: updated });
  });

  app.delete('/api/admin/packages/:id', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
    const removed = db.mutate((state) => {
      const idx = state.packages.findIndex((p) => p.id === req.params.id);
      if (idx < 0) return false;
      state.packages.splice(idx, 1);
      return true;
    });
    if (!removed) return res.status(404).json({ error: 'Package not found.' });
    res.json({ ok: true });
  });

  // Admin: Enquiries & CSV Export
  app.patch('/api/admin/enquiries/:id', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
    const status = req.body?.status;
    if (!['New', 'In Review', 'Proposal Sent', 'Closed'].includes(status)) {
      return res.status(400).json({ error: 'Invalid enquiry status.' });
    }
    const updated = db.mutate((state) => {
      const target = state.enquiries.find((e) => e.id === req.params.id);
      if (!target) return null;
      target.status = status;
      return target;
    });
    if (!updated) return res.status(404).json({ error: 'Enquiry not found.' });
    res.json({ enquiry: updated });
  });

  app.get('/api/admin/enquiries/export/csv', requireAdmin, (_req: AuthenticatedRequest, res: Response) => {
    const enquiries = db.read().enquiries;
    const headers = [
      'ID',
      'Source',
      'Name',
      'Email',
      'Phone',
      'Destination',
      'Departure City',
      'Travel Date',
      'Adults',
      'Children',
      'Nights',
      'Hotel Tier',
      'Budget INR',
      'Estimated Quote INR',
      'Status',
      'Created At',
    ];
    const rows = enquiries.map((e) =>
      [
        e.id,
        e.source,
        e.name,
        e.email,
        e.phone,
        e.destination,
        e.departureCity,
        e.travelDate,
        e.adults,
        e.children,
        e.durationNights,
        e.hotelCategory,
        e.budgetInr,
        e.estimatedQuoteInr,
        e.status,
        e.createdAt,
      ]
        .map(escapeCsvCell)
        .join(',')
    );
    const csv = [headers.map(escapeCsvCell).join(','), ...rows].join('\n');
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="asap-holidays-enquiries.csv"');
    res.send(csv);
  });

  // Admin: Booking Requests
  app.patch('/api/admin/bookings/:id', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
    const status = req.body?.status;
    if (!['Pending Advisor Verification', 'Inventory Checked', 'Quote Updated', 'Cancelled'].includes(status)) {
      return res.status(400).json({ error: 'Invalid booking request status.' });
    }
    const updated = db.mutate((state) => {
      const target = state.bookings.find((b) => b.id === req.params.id);
      if (!target) return null;
      target.status = status;
      return target;
    });
    if (!updated) return res.status(404).json({ error: 'Booking request not found.' });
    res.json({ booking: updated });
  });

  // Admin: Offers CRUD
  app.post('/api/admin/offers', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
    const code = cleanString(req.body?.code, 30).toUpperCase();
    const title = cleanString(req.body?.title, 120);
    if (!code || !title) {
      return res.status(400).json({ error: 'Offer code and title are required.' });
    }
    const offer: OfferRecord = {
      id: `offer-${crypto.randomUUID().slice(0, 6)}`,
      code,
      title,
      subtitle: cleanString(req.body?.subtitle, 160) || 'Limited-period promotional quote credit',
      discountLabel: cleanString(req.body?.discountLabel, 50) || 'Flat Discount',
      discountAmountInr: cleanPositiveInt(req.body?.discountAmountInr, 5000, 500, 100000),
      minBookingInr: cleanPositiveInt(req.body?.minBookingInr, 30000, 0, 5000000),
      validTill: cleanString(req.body?.validTill, 30) || '2026-12-31',
      applicableType: (['all', 'international', 'domestic', 'honeymoon'].includes(req.body?.applicableType)
        ? req.body.applicableType
        : 'all') as OfferRecord['applicableType'],
      terms: cleanString(req.body?.terms, 250) || 'Sample promotional quote credit.',
      active: req.body?.active !== false,
    };
    db.mutate((state) => {
      state.offers.unshift(offer);
    });
    res.status(201).json({ offer });
  });

  app.put('/api/admin/offers/:id', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
    const updated = db.mutate((state) => {
      const idx = state.offers.findIndex((o) => o.id === req.params.id);
      if (idx < 0) return null;
      const existing = state.offers[idx];
      const next: OfferRecord = {
        ...existing,
        title: cleanString(req.body?.title, 120) || existing.title,
        subtitle: cleanString(req.body?.subtitle, 160) || existing.subtitle,
        discountLabel: cleanString(req.body?.discountLabel, 50) || existing.discountLabel,
        discountAmountInr: req.body?.discountAmountInr !== undefined
          ? cleanPositiveInt(req.body.discountAmountInr, existing.discountAmountInr, 500, 100000)
          : existing.discountAmountInr,
        active: req.body?.active !== undefined ? Boolean(req.body.active) : existing.active,
      };
      state.offers[idx] = next;
      return next;
    });
    if (!updated) return res.status(404).json({ error: 'Offer not found.' });
    res.json({ offer: updated });
  });

  app.delete('/api/admin/offers/:id', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
    const removed = db.mutate((state) => {
      const idx = state.offers.findIndex((o) => o.id === req.params.id);
      if (idx < 0) return false;
      state.offers.splice(idx, 1);
      return true;
    });
    if (!removed) return res.status(404).json({ error: 'Offer not found.' });
    res.json({ ok: true });
  });

  // Admin: Blogs CRUD
  app.post('/api/admin/blogs', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
    const title = cleanString(req.body?.title, 160);
    const excerpt = cleanString(req.body?.excerpt, 360);
    if (!title || !excerpt) {
      return res.status(400).json({ error: 'Blog title and excerpt are required.' });
    }
    const blog: BlogRecord = {
      id: `blog-${crypto.randomUUID().slice(0, 6)}`,
      slug: `${slugify(title)}-${crypto.randomUUID().slice(0, 4)}`,
      title,
      category: cleanString(req.body?.category, 60) || 'Travel Guide',
      author: cleanString(req.body?.author, 80) || req.authUser!.name,
      authorRole: cleanString(req.body?.authorRole, 80) || 'ASAP Editorial Team',
      publishedDate: new Date().toLocaleDateString('en-US', {
        month: 'long',
        day: '2-digit',
        year: 'numeric',
      }),
      readTime: cleanString(req.body?.readTime, 30) || '4 min read',
      destinationSlug: cleanString(req.body?.destinationSlug, 60) || 'maldives',
      image: cleanString(req.body?.image, 260) || '/src/assets/images/dest_santorini_sunset_1797352475397.jpg',
      excerpt,
      content: Array.isArray(req.body?.content) && req.body.content.length
        ? req.body.content.map((p: unknown) => cleanString(p, 1500)).filter(Boolean)
        : [excerpt],
      featured: Boolean(req.body?.featured),
    };
    db.mutate((state) => {
      state.blogs.unshift(blog);
    });
    res.status(201).json({ blog });
  });

  app.delete('/api/admin/blogs/:id', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
    const removed = db.mutate((state) => {
      const idx = state.blogs.findIndex((b) => b.id === req.params.id);
      if (idx < 0) return false;
      state.blogs.splice(idx, 1);
      return true;
    });
    if (!removed) return res.status(404).json({ error: 'Article not found.' });
    res.json({ ok: true });
  });

  // Admin: Users role management
  app.patch('/api/admin/users/:id', requireAdmin, (req: AuthenticatedRequest, res: Response) => {
    const role = req.body?.role;
    if (role !== 'customer' && role !== 'admin') {
      return res.status(400).json({ error: 'Invalid user role.' });
    }
    const updated = db.mutate((state) => {
      const user = state.users.find((u) => u.id === req.params.id);
      if (!user) return null;
      user.role = role;
      return sanitizePublicUser(user);
    });
    if (!updated) return res.status(404).json({ error: 'User not found.' });
    res.json({ user: updated });
  });
}
