import {
  SEED_BLOGS,
  SEED_DESTINATIONS,
  SEED_OFFERS,
  SEED_PACKAGES,
} from '../data/catalogData';
import { INTEGRATION_POINTS } from './integrations';

export function formatInr(amount) {
  const num = Number(amount) || 0;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(num);
}

class BackendUnavailableError extends Error {
  constructor(message = 'Backend API unavailable in static preview mode') {
    super(message);
    this.name = 'BackendUnavailableError';
  }
}

async function request(path, options = {}) {
  const { token, headers = {}, body, ...rest } = options;
  const finalHeaders = {
    'Content-Type': 'application/json',
    ...headers,
  };
  if (token) {
    finalHeaders.Authorization = `Bearer ${token}`;
  }

  let response;
  try {
    response = await fetch(path, {
      ...rest,
      headers: finalHeaders,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new BackendUnavailableError();
  }

  const contentType = response.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    throw new BackendUnavailableError();
  }

  const data = await response.json();

  if (!response.ok) {
    const message =
      (data && typeof data === 'object' && data.error) ||
      `Request failed (${response.status})`;
    throw new Error(message);
  }

  return data;
}

function withBackendFallback(apiCall, fallbackFn) {
  return apiCall().catch((err) => {
    if (err instanceof BackendUnavailableError) {
      return fallbackFn();
    }
    throw err;
  });
}

function saveStaticDraftRecord(storageKey, record) {
  try {
    const existing = JSON.parse(localStorage.getItem(storageKey) || '[]');
    const next = [record, ...(Array.isArray(existing) ? existing : [])].slice(0, 20);
    localStorage.setItem(storageKey, JSON.stringify(next));
  } catch {
    // Ignore localStorage quota failures
  }
}

export const api = {
  getBootstrap: () =>
    withBackendFallback(
      () => request('/api/bootstrap'),
      () => ({
        destinations: SEED_DESTINATIONS,
        packages: SEED_PACKAGES,
        offers: SEED_OFFERS.filter((o) => o.active),
        blogs: SEED_BLOGS,
        whatsappNumber: '919820012345',
        integrations: INTEGRATION_POINTS,
        sampleDataMode: true,
      })
    ),

  getDestinationBySlug: (slug) =>
    withBackendFallback(
      () => request(`/api/destinations/${encodeURIComponent(slug)}`),
      () => {
        const destination = SEED_DESTINATIONS.find((d) => d.slug === slug);
        if (!destination) {
          throw new Error('Destination not found.');
        }
        const packages = SEED_PACKAGES.filter((p) => p.destinationSlug === destination.slug);
        return { destination, packages };
      }
    ),

  getPackageBySlug: (slug) =>
    withBackendFallback(
      () => request(`/api/packages/${encodeURIComponent(slug)}`),
      () => {
        const pkg = SEED_PACKAGES.find((p) => p.slug === slug);
        if (!pkg) {
          throw new Error('Holiday package not found.');
        }
        const related = SEED_PACKAGES.filter(
          (p) =>
            p.id !== pkg.id &&
            (p.destinationSlug === pkg.destinationSlug || p.category === pkg.category)
        ).slice(0, 3);
        return { package: pkg, related };
      }
    ),

  getBlogBySlug: (slug) =>
    withBackendFallback(
      () => request(`/api/blogs/${encodeURIComponent(slug)}`),
      () => {
        const blog = SEED_BLOGS.find((b) => b.slug === slug);
        if (!blog) {
          throw new Error('Article not found.');
        }
        const related = SEED_BLOGS.filter((b) => b.id !== blog.id).slice(0, 3);
        return { blog, related };
      }
    ),

  getAdminStatus: () =>
    withBackendFallback(
      () => request('/api/auth/admin-status'),
      () => ({ adminClaimed: true, envPasscodeConfigured: false, staticMode: true })
    ),

  claimAdmin: (payload) => request('/api/auth/claim-admin', { method: 'POST', body: payload }),
  register: (payload) => request('/api/auth/register', { method: 'POST', body: payload }),
  login: (payload) => request('/api/auth/login', { method: 'POST', body: payload }),
  logout: (token) => request('/api/auth/logout', { method: 'POST', token }),
  getMe: (token) => request('/api/auth/me', { token }),

  submitEnquiry: (payload, token) =>
    withBackendFallback(
      () => request('/api/enquiries', { method: 'POST', body: payload, token }),
      () => {
        const localRecord = {
          id: `enq-local-${Date.now().toString(36)}`,
          source: payload.source || 'contact',
          name: payload.name,
          email: payload.email,
          phone: payload.phone,
          destination: payload.destination,
          departureCity: payload.departureCity || 'Mumbai',
          travelDate: payload.travelDate || 'Flexible',
          adults: Number(payload.adults) || 2,
          children: Number(payload.children) || 0,
          durationNights: Number(payload.durationNights) || 5,
          hotelCategory: payload.hotelCategory || '4 Star',
          budgetInr: Number(payload.budgetInr) || 100000,
          activities: Array.isArray(payload.activities) ? payload.activities : [],
          preferences: Array.isArray(payload.preferences) ? payload.preferences : [],
          notes: payload.notes || '',
          estimatedQuoteInr: Number(payload.estimatedQuoteInr) || 0,
          status: 'Saved Locally (Static Preview)',
          createdAt: new Date().toISOString(),
          isStaticPreviewDraft: true,
        };
        saveStaticDraftRecord('asap_static_enquiries_v1', localRecord);
        return { enquiry: localRecord, staticPreviewMode: true };
      }
    ),

  subscribeNewsletter: (email) =>
    withBackendFallback(
      () => request('/api/newsletter', { method: 'POST', body: { email } }),
      () => {
        const sub = {
          id: `sub-local-${Date.now().toString(36)}`,
          email: String(email || '').trim().toLowerCase(),
          createdAt: new Date().toISOString(),
          isStaticPreviewDraft: true,
        };
        saveStaticDraftRecord('asap_static_newsletter_v1', sub);
        return { subscriber: sub, staticPreviewMode: true };
      }
    ),

  submitBookingRequest: (payload, token) =>
    withBackendFallback(
      () => request('/api/bookings', { method: 'POST', body: payload, token }),
      () => {
        const pkg =
          SEED_PACKAGES.find((p) => p.id === payload.packageId || p.slug === payload.packageId) ||
          SEED_PACKAGES[0];
        const adults = Math.max(1, Number(payload.adults) || 2);
        const children = Math.max(0, Number(payload.children) || 0);
        const hotelCategory = payload.hotelCategory || pkg.hotelCategory;
        const mult =
          hotelCategory === '5 Star'
            ? 1.25
            : hotelCategory === 'Boutique Resort'
            ? 1.15
            : hotelCategory === '3 Star'
            ? 0.85
            : 1;
        const perAdult = Math.round(pkg.samplePriceInr * mult);
        const perChild = Math.round(perAdult * 0.65);
        const subtotal = adults * perAdult + children * perChild;
        const codeUpper = String(payload.offerCode || '').trim().toUpperCase();
        const matchedOffer = SEED_OFFERS.find(
          (o) => o.active && o.code.toUpperCase() === codeUpper && subtotal >= o.minBookingInr
        );
        const discount = matchedOffer ? matchedOffer.discountAmountInr : 0;
        const total = Math.max(0, subtotal - discount);
        const referenceCode = `ASAP-LOCAL-${Date.now().toString().slice(-4)}`;

        const booking = {
          id: `bk-local-${Date.now().toString(36)}`,
          referenceCode,
          packageId: pkg.id,
          packageSlug: pkg.slug,
          packageTitle: pkg.title,
          destinationName: pkg.destinationName,
          departureCity: payload.departureCity || 'Mumbai',
          travelDate: payload.travelDate,
          adults,
          children,
          hotelCategory,
          offerCode: codeUpper,
          estimatedSubtotalInr: subtotal,
          estimatedDiscountInr: discount,
          estimatedTotalInr: total,
          travellerName: payload.travellerName,
          travellerEmail: payload.travellerEmail,
          travellerPhone: payload.travellerPhone,
          specialRequests: payload.specialRequests || '',
          status: 'Local Draft (Static Hosting)',
          paymentIntegrationState:
            'Static Preview Mode — Connect Backend or WhatsApp Concierge for Live Verification',
          createdAt: new Date().toISOString(),
          isStaticPreviewDraft: true,
        };
        saveStaticDraftRecord('asap_static_bookings_v1', booking);
        return {
          booking,
          paymentIntegration: {
            mode: 'static-preview',
            message: 'Saved locally in browser; no backend server or live payment gateway is connected.',
          },
          staticPreviewMode: true,
        };
      }
    ),

  getCustomerDashboard: (token) => request('/api/customer/dashboard', { token }),
  syncWishlist: (wishlist, token) =>
    request('/api/customer/wishlist', { method: 'PUT', body: { wishlist }, token }),

  // Admin
  getAdminOverview: (token) => request('/api/admin/overview', { token }),
  createDestination: (payload, token) =>
    request('/api/admin/destinations', { method: 'POST', body: payload, token }),
  updateDestination: (id, payload, token) =>
    request(`/api/admin/destinations/${encodeURIComponent(id)}`, {
      method: 'PUT',
      body: payload,
      token,
    }),
  deleteDestination: (id, token) =>
    request(`/api/admin/destinations/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      token,
    }),

  createPackage: (payload, token) =>
    request('/api/admin/packages', { method: 'POST', body: payload, token }),
  updatePackage: (id, payload, token) =>
    request(`/api/admin/packages/${encodeURIComponent(id)}`, {
      method: 'PUT',
      body: payload,
      token,
    }),
  deletePackage: (id, token) =>
    request(`/api/admin/packages/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      token,
    }),

  updateEnquiryStatus: (id, status, token) =>
    request(`/api/admin/enquiries/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      body: { status },
      token,
    }),

  updateBookingStatus: (id, status, token) =>
    request(`/api/admin/bookings/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      body: { status },
      token,
    }),

  createOffer: (payload, token) =>
    request('/api/admin/offers', { method: 'POST', body: payload, token }),
  updateOffer: (id, payload, token) =>
    request(`/api/admin/offers/${encodeURIComponent(id)}`, {
      method: 'PUT',
      body: payload,
      token,
    }),
  deleteOffer: (id, token) =>
    request(`/api/admin/offers/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      token,
    }),

  createBlog: (payload, token) =>
    request('/api/admin/blogs', { method: 'POST', body: payload, token }),
  deleteBlog: (id, token) =>
    request(`/api/admin/blogs/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      token,
    }),

  updateUserRole: (id, role, token) =>
    request(`/api/admin/users/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      body: { role },
      token,
    }),

  downloadEnquiriesCsv: async (token) => {
    const res = await fetch('/api/admin/enquiries/export/csv', {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) throw new Error('Unable to export enquiries CSV.');
    return res.text();
  },
};
