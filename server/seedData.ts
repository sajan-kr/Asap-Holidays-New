export interface DestinationRecord {
  id: string;
  slug: string;
  name: string;
  country: string;
  region: string;
  type: 'international' | 'domestic';
  tagline: string;
  description: string;
  bestTime: string;
  idealDuration: string;
  startingPriceInr: number;
  visaPolicy: string;
  currency: string;
  image: string;
  gallery: string[];
  highlights: string[];
  featured: boolean;
  trendingScore: number;
}

export interface PackageItineraryDay {
  day: number;
  title: string;
  summary: string;
  meals: string;
  stay: string;
  activities: string[];
}

export interface PackageReview {
  id: string;
  author: string;
  city: string;
  rating: number;
  travelType: string;
  date: string;
  comment: string;
  isSampleData: boolean;
}

export interface PackageRecord {
  id: string;
  slug: string;
  title: string;
  destinationId: string;
  destinationName: string;
  destinationSlug: string;
  country: string;
  type: 'international' | 'domestic';
  category: 'Honeymoon' | 'Family' | 'Luxury' | 'Adventure' | 'Cultural';
  nights: number;
  days: number;
  hotelCategory: '3 Star' | '4 Star' | '5 Star' | 'Boutique Resort';
  samplePriceInr: number;
  originalPriceInr: number;
  rating: number;
  reviewCount: number;
  popularityScore: number;
  badgeText: string;
  shortSummary: string;
  image: string;
  gallery: string[];
  highlights: string[];
  hotelInfo: {
    name: string;
    tier: string;
    location: string;
    amenities: string[];
  }[];
  activities: string[];
  inclusions: string[];
  exclusions: string[];
  policies: {
    cancellation: string;
    paymentSchedule: string;
    visaAndDocs: string;
  };
  itinerary: PackageItineraryDay[];
  reviews: PackageReview[];
  seasonalTags: string[];
  featured: boolean;
  isSampleData: boolean;
}

export interface OfferRecord {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  discountLabel: string;
  discountAmountInr: number;
  minBookingInr: number;
  validTill: string;
  applicableType: 'all' | 'international' | 'domestic' | 'honeymoon';
  terms: string;
  active: boolean;
}

export interface BlogRecord {
  id: string;
  slug: string;
  title: string;
  category: string;
  author: string;
  authorRole: string;
  publishedDate: string;
  readTime: string;
  destinationSlug: string;
  image: string;
  excerpt: string;
  content: string[];
  featured: boolean;
}

export interface EnquiryRecord {
  id: string;
  source: 'contact' | 'package' | 'custom_trip' | 'whatsapp';
  name: string;
  email: string;
  phone: string;
  destination: string;
  departureCity: string;
  travelDate: string;
  adults: number;
  children: number;
  durationNights: number;
  hotelCategory: string;
  budgetInr: number;
  preferences: string[];
  notes: string;
  estimatedQuoteInr: number;
  status: 'New' | 'In Review' | 'Proposal Sent' | 'Closed';
  userId?: string;
  createdAt: string;
  isSampleData?: boolean;
}

export interface BookingRequestRecord {
  id: string;
  referenceCode: string;
  packageId: string;
  packageSlug: string;
  packageTitle: string;
  destinationName: string;
  departureCity: string;
  travelDate: string;
  adults: number;
  children: number;
  hotelCategory: string;
  offerCode: string;
  estimatedSubtotalInr: number;
  estimatedDiscountInr: number;
  estimatedTotalInr: number;
  travellerName: string;
  travellerEmail: string;
  travellerPhone: string;
  specialRequests: string;
  status: 'Pending Advisor Verification' | 'Inventory Checked' | 'Quote Updated' | 'Cancelled';
  paymentIntegrationState: 'Quote Only — No Live Payment Captured';
  userId?: string;
  createdAt: string;
  isSampleData?: boolean;
}

const IMG = {
  maldives: '/src/assets/images/hero_maldives_lagoon_1797352475012.jpg',
  swiss: '/src/assets/images/dest_swiss_alps_1797352475388.jpg',
  bali: '/src/assets/images/dest_bali_terraces_1797352477072.jpg',
  santorini: '/src/assets/images/dest_santorini_sunset_1797352475397.jpg',
  kashmir: '/src/assets/images/dest_kashmir_valley_1797352475776.jpg',
  dubai: '/src/assets/images/dest_dubai_desert_1797352476527.jpg',
};

export const SEED_DESTINATIONS: DestinationRecord[] = [
  {
    id: 'dest-maldives',
    slug: 'maldives',
    name: 'Maldives',
    country: 'Maldives',
    region: 'Indian Ocean',
    type: 'international',
    tagline: 'Private turquoise lagoons and overwater sanctuaries',
    description:
      'Known for powder-white atolls, coral gardens, and private-deck water villas, the Maldives pairs effortless speedboat or seaplane transfers with bespoke island dining.',
    bestTime: 'Nov – Apr',
    idealDuration: '4 – 6 Nights',
    startingPriceInr: 72500,
    visaPolicy: 'Visa on arrival (free 30-day tourist permit)',
    currency: 'MVR / USD',
    image: IMG.maldives,
    gallery: [IMG.maldives, IMG.santorini, IMG.bali],
    highlights: ['Overwater villa stays', 'House-reef snorkeling', 'Sunset dhoni cruises', 'Floating breakfast'],
    featured: true,
    trendingScore: 98,
  },
  {
    id: 'dest-bali',
    slug: 'bali',
    name: 'Bali',
    country: 'Indonesia',
    region: 'Southeast Asia',
    type: 'international',
    tagline: 'Emerald rice terraces, cliff temples, and private pool villas',
    description:
      'Bali blends Ubud rainforest retreats with Uluwatu oceanfront cliffs, Nusa Penida day sails, and soulful Balinese spa culture.',
    bestTime: 'Apr – Oct',
    idealDuration: '5 – 7 Nights',
    startingPriceInr: 44900,
    visaPolicy: 'Visa on arrival available',
    currency: 'IDR',
    image: IMG.bali,
    gallery: [IMG.bali, IMG.maldives, IMG.santorini],
    highlights: ['Ubud Tegallalang terraces', 'Nusa Penida Kelingking cliff', 'Uluwatu Kecak sunset', 'Private villa pools'],
    featured: true,
    trendingScore: 96,
  },
  {
    id: 'dest-switzerland',
    slug: 'switzerland',
    name: 'Switzerland',
    country: 'Switzerland',
    region: 'Western Europe',
    type: 'international',
    tagline: 'Panoramic alpine rail journeys and glacial peaks',
    description:
      'Ride scenic Glacier Express rails across stone viaducts, ascend Jungfraujoch by cogwheel train, and unwind beside Lucerne and Lake Geneva.',
    bestTime: 'May – Sep & Dec – Feb',
    idealDuration: '6 – 9 Nights',
    startingPriceInr: 138000,
    visaPolicy: 'Schengen tourist visa required',
    currency: 'CHF',
    image: IMG.swiss,
    gallery: [IMG.swiss, IMG.santorini, IMG.kashmir],
    highlights: ['Swiss Travel Pass rail network', 'Mt. Titlis & Jungfraujoch', 'Interlaken lake cruises', 'Zermatt Matterhorn views'],
    featured: true,
    trendingScore: 95,
  },
  {
    id: 'dest-greece',
    slug: 'greece',
    name: 'Greece',
    country: 'Greece',
    region: 'Mediterranean Europe',
    type: 'international',
    tagline: 'Caldera sunsets in Santorini and ancient wonders in Athens',
    description:
      'Pair classical Acropolis heritage in Athens with Cycladic ferry hops to Mykonos and whitewashed cliffside suites in Oia, Santorini.',
    bestTime: 'May – Oct',
    idealDuration: '6 – 8 Nights',
    startingPriceInr: 118500,
    visaPolicy: 'Schengen tourist visa required',
    currency: 'EUR',
    image: IMG.santorini,
    gallery: [IMG.santorini, IMG.maldives, IMG.swiss],
    highlights: ['Oia caldera sunset walk', 'Catamaran Aegean sail', 'Acropolis guided tour', 'Mykonos Little Venice'],
    featured: true,
    trendingScore: 93,
  },
  {
    id: 'dest-dubai',
    slug: 'dubai',
    name: 'Dubai',
    country: 'United Arab Emirates',
    region: 'Middle East',
    type: 'international',
    tagline: 'Architectural skylines, yacht marinas, and golden dune camps',
    description:
      'Just a short flight away, Dubai unites futuristic landmarks, desert conservation safaris, Yas Island theme parks, and luxury waterfront dining.',
    bestTime: 'Oct – Mar',
    idealDuration: '4 – 6 Nights',
    startingPriceInr: 39900,
    visaPolicy: 'Pre-approved UAE e-visa (3–5 working days)',
    currency: 'AED',
    image: IMG.dubai,
    gallery: [IMG.dubai, IMG.maldives, IMG.santorini],
    highlights: ['Burj Khalifa At The Top', 'Private desert dune dinner', 'Dubai Marina yacht cruise', 'Museum of the Future'],
    featured: true,
    trendingScore: 94,
  },
  {
    id: 'dest-thailand',
    slug: 'thailand',
    name: 'Thailand',
    country: 'Thailand',
    region: 'Southeast Asia',
    type: 'international',
    tagline: 'Limestone bays in Krabi, Phuket islands, and Bangkok street life',
    description:
      'Thailand offers effortless island hopping across Phi Phi and James Bond Island paired with vibrant Bangkok river markets and Chiang Mai sanctuaries.',
    bestTime: 'Nov – Apr',
    idealDuration: '5 – 7 Nights',
    startingPriceInr: 32500,
    visaPolicy: 'Visa-exempt / Visa on arrival options',
    currency: 'THB',
    image: IMG.bali,
    gallery: [IMG.bali, IMG.maldives, IMG.dubai],
    highlights: ['Phi Phi speedboat excursion', 'Krabi Four Islands tour', 'Bangkok Chao Phraya cruise', 'Phuket Old Town cafes'],
    featured: false,
    trendingScore: 91,
  },
  {
    id: 'dest-vietnam',
    slug: 'vietnam',
    name: 'Vietnam',
    country: 'Vietnam',
    region: 'Southeast Asia',
    type: 'international',
    tagline: 'Emerald Ha Long Bay karsts, lantern-lit Hoi An, and Da Nang',
    description:
      'Journey from Hanoi’s Old Quarter and overnight Ha Long Bay cruises down to Hoi An’s lantern riverfronts and Ba Na Hills Golden Bridge.',
    bestTime: 'Feb – Apr & Oct – Dec',
    idealDuration: '6 – 8 Nights',
    startingPriceInr: 46500,
    visaPolicy: 'Vietnam e-visa (online approval)',
    currency: 'VND',
    image: IMG.bali,
    gallery: [IMG.bali, IMG.kashmir, IMG.maldives],
    highlights: ['Ha Long Bay overnight cruise', 'Hoi An lantern boat ride', 'Ba Na Hills Golden Bridge', 'Cu Chi & Mekong Delta'],
    featured: true,
    trendingScore: 92,
  },
  {
    id: 'dest-japan',
    slug: 'japan',
    name: 'Japan',
    country: 'Japan',
    region: 'East Asia',
    type: 'international',
    tagline: 'Shinkansen bullet trains, Kyoto shrines, and Mt. Fuji vistas',
    description:
      'Experience Tokyo’s neon culinary districts, traditional Kyoto ryokan gardens, Arashiyama bamboo groves, and scenic Mt. Fuji lakes.',
    bestTime: 'Mar – May & Oct – Nov',
    idealDuration: '7 – 10 Nights',
    startingPriceInr: 165000,
    visaPolicy: 'Japan sticker / e-visa required',
    currency: 'JPY',
    image: IMG.swiss,
    gallery: [IMG.swiss, IMG.bali, IMG.kashmir],
    highlights: ['Tokyo to Kyoto Shinkansen', 'Fushimi Inari & Arashiyama', 'Hakone Mt. Fuji views', 'Osaka street food trail'],
    featured: false,
    trendingScore: 90,
  },
  {
    id: 'dest-italy',
    slug: 'italy',
    name: 'Italy',
    country: 'Italy',
    region: 'Southern Europe',
    type: 'international',
    tagline: 'Roman heritage, Tuscan vineyards, and Amalfi cliffside coasts',
    description:
      'Trace Renaissance art from Florence to Rome, glide along Venetian canals, and savor coastal lemon groves along Positano and Sorrento.',
    bestTime: 'Apr – Jun & Sep – Oct',
    idealDuration: '7 – 9 Nights',
    startingPriceInr: 142000,
    visaPolicy: 'Schengen tourist visa required',
    currency: 'EUR',
    image: IMG.santorini,
    gallery: [IMG.santorini, IMG.swiss, IMG.dubai],
    highlights: ['Colosseum & Vatican tour', 'Venice gondola & Murano', 'Florence Uffizi & Tuscany', 'Amalfi Coast boat day'],
    featured: false,
    trendingScore: 88,
  },
  {
    id: 'dest-australia',
    slug: 'australia',
    name: 'Australia',
    country: 'Australia',
    region: 'Oceania',
    type: 'international',
    tagline: 'Sydney Harbour icons, Great Barrier Reef, and Great Ocean Road',
    description:
      'Combine vibrant Melbourne laneways and wildlife reserves with Gold Coast beaches, Cairns reef dives, and Sydney Opera House cruises.',
    bestTime: 'Sep – Nov & Mar – May',
    idealDuration: '8 – 11 Nights',
    startingPriceInr: 178000,
    visaPolicy: 'Australian Visitor e-Visa (Subclass 600)',
    currency: 'AUD',
    image: IMG.maldives,
    gallery: [IMG.maldives, IMG.swiss, IMG.santorini],
    highlights: ['Great Barrier Reef snorkel', 'Sydney Harbour bridge & cruise', 'Great Ocean Road drive', 'Phillip Island penguins'],
    featured: false,
    trendingScore: 85,
  },
  {
    id: 'dest-mauritius',
    slug: 'mauritius',
    name: 'Mauritius',
    country: 'Mauritius',
    region: 'Indian Ocean',
    type: 'international',
    tagline: 'Lagoon catamaran sails, Chamarel waterfalls, and coral reefs',
    description:
      'An idyllic island blend of Creole hospitality, protected coral lagoons, Ile aux Cerfs beaches, and lush Black River Gorges.',
    bestTime: 'May – Dec',
    idealDuration: '5 – 7 Nights',
    startingPriceInr: 79500,
    visaPolicy: 'Visa on arrival for Indian & major passports',
    currency: 'MUR',
    image: IMG.maldives,
    gallery: [IMG.maldives, IMG.bali, IMG.santorini],
    highlights: ['Ile aux Cerfs catamaran day', 'Chamarel Seven Coloured Earths', 'North & South Island tours', 'Lagoon water sports'],
    featured: false,
    trendingScore: 84,
  },
  {
    id: 'dest-kashmir',
    slug: 'kashmir',
    name: 'Kashmir',
    country: 'India',
    region: 'North India',
    type: 'domestic',
    tagline: 'Shikara mornings on Dal Lake and snowy Gulmarg meadows',
    description:
      'Drift across Srinagar’s mirror lakes in heritage houseboats, ride the Gulmarg Gondola above pine forests, and explore Pahalgam valleys.',
    bestTime: 'Mar – Oct & Dec – Feb',
    idealDuration: '4 – 6 Nights',
    startingPriceInr: 24900,
    visaPolicy: 'Domestic travel (Government photo ID required)',
    currency: 'INR',
    image: IMG.kashmir,
    gallery: [IMG.kashmir, IMG.swiss, IMG.bali],
    highlights: ['Dal Lake sunrise shikara', 'Gulmarg Gondola Phase 1 & 2', 'Pahalgam Betaab Valley', 'Mughal Gardens heritage'],
    featured: true,
    trendingScore: 97,
  },
  {
    id: 'dest-kerala',
    slug: 'kerala',
    name: 'Kerala',
    country: 'India',
    region: 'South India',
    type: 'domestic',
    tagline: 'Misty Munnar tea estates and serene Alleppey backwaters',
    description:
      'Wake up to cardamom-scented Munnar hills, spot wild elephants in Thekkady, and cruise tranquil palm-lined canals on a private houseboat.',
    bestTime: 'Sep – Mar',
    idealDuration: '4 – 6 Nights',
    startingPriceInr: 22900,
    visaPolicy: 'Domestic travel (Government photo ID required)',
    currency: 'INR',
    image: IMG.bali,
    gallery: [IMG.bali, IMG.kashmir, IMG.maldives],
    highlights: ['Alleppey private houseboat', 'Munnar tea museum & peaks', 'Thekkady Periyar spice walk', 'Fort Kochi heritage trail'],
    featured: true,
    trendingScore: 91,
  },
  {
    id: 'dest-himachal',
    slug: 'himachal-pradesh',
    name: 'Himachal Pradesh',
    country: 'India',
    region: 'North India',
    type: 'domestic',
    tagline: 'Cedar ridges in Shimla, Solang Valley, and Atal Tunnel drives',
    description:
      'Escape to crisp mountain air across Shimla’s colonial ridge, Manali’s pine valleys, Sissu waterfalls, and boutique mountain cottages.',
    bestTime: 'Mar – Jun & Oct – Feb',
    idealDuration: '5 – 7 Nights',
    startingPriceInr: 21500,
    visaPolicy: 'Domestic travel (Government photo ID required)',
    currency: 'INR',
    image: IMG.swiss,
    gallery: [IMG.swiss, IMG.kashmir, IMG.bali],
    highlights: ['Solang Valley & Atal Tunnel', 'Shimla Mall Road & Kufri', 'Old Manali riverside cafes', 'Kasol & Naggar Castle'],
    featured: false,
    trendingScore: 87,
  },
  {
    id: 'dest-rajasthan',
    slug: 'rajasthan',
    name: 'Rajasthan',
    country: 'India',
    region: 'West India',
    type: 'domestic',
    tagline: 'Heritage palace hotels, Udaipur lakes, and Thar desert dunes',
    description:
      'Step into royal architecture across Jaipur’s Amber Fort, Jodhpur’s blue lanes, Udaipur’s Lake Pichola, and Jaisalmer’s golden sand camps.',
    bestTime: 'Oct – Mar',
    idealDuration: '5 – 8 Nights',
    startingPriceInr: 27900,
    visaPolicy: 'Domestic travel (Government photo ID required)',
    currency: 'INR',
    image: IMG.dubai,
    gallery: [IMG.dubai, IMG.kashmir, IMG.santorini],
    highlights: ['Udaipur Lake Pichola boat', 'Jaipur Amber Fort & City Palace', 'Jaisalmer Sam desert camp', 'Heritage haveli stays'],
    featured: false,
    trendingScore: 89,
  },
  {
    id: 'dest-andaman',
    slug: 'andaman',
    name: 'Andaman & Nicobar',
    country: 'India',
    region: 'Bay of Bengal',
    type: 'domestic',
    tagline: 'Radhanagar turquoise bays and coral reef scuba dives',
    description:
      'Unwind on Havelock and Neil Islands with crystal-clear reef snorkeling, sea walking, mangrove kayaking, and tranquil beachfront resorts.',
    bestTime: 'Oct – May',
    idealDuration: '4 – 6 Nights',
    startingPriceInr: 29900,
    visaPolicy: 'Domestic travel (Government photo ID required)',
    currency: 'INR',
    image: IMG.maldives,
    gallery: [IMG.maldives, IMG.bali, IMG.santorini],
    highlights: ['Havelock Radhanagar Beach', 'Elephant Beach reef snorkel', 'Neil Island natural bridge', 'Cellular Jail light show'],
    featured: false,
    trendingScore: 88,
  },
];

function buildItinerary(
  nights: number,
  destName: string,
  hotelName: string,
  highlights: string[]
): PackageItineraryDay[] {
  const days: PackageItineraryDay[] = [];
  for (let i = 1; i <= nights + 1; i++) {
    if (i === 1) {
      days.push({
        day: 1,
        title: `Arrival in ${destName} & Private Transfer`,
        summary: `Meet your ASAP Holidays local representative at the airport and transfer comfortably to ${hotelName}. Evening at leisure to settle in and soak up the surroundings.`,
        meals: 'Dinner',
        stay: hotelName,
        activities: ['Airport meet & greet', 'Private hotel check-in', 'Sunset orientation walk'],
      });
    } else if (i === nights + 1) {
      days.push({
        day: i,
        title: `Breakfast & Departure from ${destName}`,
        summary: `Enjoy a relaxed breakfast, complete resort checkout, and take your private transfer to the airport with memorable snapshots from your journey.`,
        meals: 'Breakfast',
        stay: 'Departure Day',
        activities: ['Leisure breakfast', 'Souvenir stop (time permitting)', 'Private airport drop-off'],
      });
    } else {
      const feature = highlights[(i - 2) % highlights.length] || `Signature ${destName} sightseeing`;
      days.push({
        day: i,
        title: `Day ${i}: ${feature}`,
        summary: `Curated full-day exploration featuring ${feature.toLowerCase()}, guided local insights, and unhurried free time for cafés or photography.`,
        meals: 'Breakfast',
        stay: hotelName,
        activities: [feature, 'Guided local experience', 'Curated dining recommendation'],
      });
    }
  }
  return days;
}

function makePkg(input: {
  id: string;
  slug: string;
  title: string;
  destSlug: string;
  category: PackageRecord['category'];
  nights: number;
  hotelCategory: PackageRecord['hotelCategory'];
  samplePriceInr: number;
  rating: number;
  reviewCount: number;
  popularityScore: number;
  badgeText: string;
  shortSummary: string;
  hotelName: string;
  hotelLocation: string;
  seasonalTags: string[];
  featured?: boolean;
}): PackageRecord {
  const dest = SEED_DESTINATIONS.find((d) => d.slug === input.destSlug) || SEED_DESTINATIONS[0];
  return {
    id: input.id,
    slug: input.slug,
    title: input.title,
    destinationId: dest.id,
    destinationName: dest.name,
    destinationSlug: dest.slug,
    country: dest.country,
    type: dest.type,
    category: input.category,
    nights: input.nights,
    days: input.nights + 1,
    hotelCategory: input.hotelCategory,
    samplePriceInr: input.samplePriceInr,
    originalPriceInr: Math.round(input.samplePriceInr * 1.16),
    rating: input.rating,
    reviewCount: input.reviewCount,
    popularityScore: input.popularityScore,
    badgeText: input.badgeText,
    shortSummary: input.shortSummary,
    image: dest.image,
    gallery: dest.gallery,
    highlights: dest.highlights,
    hotelInfo: [
      {
        name: input.hotelName,
        tier: input.hotelCategory,
        location: input.hotelLocation,
        amenities: ['Daily Breakfast', 'High-Speed Wi-Fi', 'Concierge Desk', 'Airport Transfers'],
      },
    ],
    activities: [
      ...dest.highlights,
      'Private guided sightseeing',
      'Curated local dining suggestions',
    ],
    inclusions: [
      `${input.nights} nights accommodation in ${input.hotelCategory} property`,
      'Daily breakfast & select signature meals',
      'Private airport pick-up and drop-off transfers',
      'Curated sightseeing & local entrance passes as per itinerary',
      'Dedicated ASAP Holidays trip concierge support',
    ],
    exclusions: [
      'International / domestic airfare unless specified in custom quote',
      'Visa fees, travel insurance & personal expenses',
      'Optional adventure add-ons & city tourist taxes',
    ],
    policies: {
      cancellation:
        'Sample policy: Flexible rescheduling up to 21 days prior to departure; exact supplier cancellation tiers apply upon final live quote confirmation.',
      paymentSchedule:
        'No live payment is charged online here. Final payment milestones are confirmed after live hotel and airline inventory verification.',
      visaAndDocs: `${dest.visaPolicy}. Passports must hold minimum 6 months validity from return date.`,
    },
    itinerary: buildItinerary(input.nights, dest.name, input.hotelName, dest.highlights),
    reviews: [
      {
        id: `${input.id}-rev-1`,
        author: 'Aarav & Meera Kulkarni',
        city: 'Bengaluru',
        rating: input.rating,
        travelType: input.category,
        date: 'October 2026',
        comment: `Sample traveller review: Our ${dest.name} trip pacing was super smooth. Transfers arrived right on time and ${input.hotelName} exceeded expectations.`,
        isSampleData: true,
      },
      {
        id: `${input.id}-rev-2`,
        author: 'Neha Sharma',
        city: 'Mumbai',
        rating: Math.max(4.5, Number((input.rating - 0.1).toFixed(1))),
        travelType: input.category,
        date: 'September 2026',
        comment: `Sample traveller review: Loved how ASAP Holidays customized day 2 so we had extra sunset time without feeling rushed.`,
        isSampleData: true,
      },
    ],
    seasonalTags: input.seasonalTags,
    featured: Boolean(input.featured),
    isSampleData: true,
  };
}

export const SEED_PACKAGES: PackageRecord[] = [
  makePkg({
    id: 'pkg-01',
    slug: 'maldives-overwater-bliss-escape',
    title: 'Maldives Overwater Lagoon Escape',
    destSlug: 'maldives',
    category: 'Honeymoon',
    nights: 4,
    hotelCategory: '5 Star',
    samplePriceInr: 94500,
    rating: 4.9,
    reviewCount: 214,
    popularityScore: 99,
    badgeText: 'Honeymoon Favorite',
    shortSummary: 'Split stay in beach & overwater villas with speedboat transfers, reef snorkeling, and candlelit oceanfront dining.',
    hotelName: 'Siyam Lagoon Water Villas',
    hotelLocation: 'South Male Atoll, Maldives',
    seasonalTags: ['Winter Sun', 'Beach Escape'],
    featured: true,
  }),
  makePkg({
    id: 'pkg-02',
    slug: 'maldives-family-lagoon-retreat',
    title: 'Maldives Family Reef & Villa Retreat',
    destSlug: 'maldives',
    category: 'Family',
    nights: 5,
    hotelCategory: 'Boutique Resort',
    samplePriceInr: 112000,
    rating: 4.8,
    reviewCount: 142,
    popularityScore: 90,
    badgeText: 'All-Inclusive Option',
    shortSummary: 'Kid-friendly shallow lagoon villas with dolphin spotting cruise, kids club access, and seaplane views.',
    hotelName: 'Kandima Coral Island Resort',
    hotelLocation: 'Dhaalu Atoll, Maldives',
    seasonalTags: ['Summer Break', 'Winter Sun'],
  }),
  makePkg({
    id: 'pkg-03',
    slug: 'maldives-ultra-luxury-seaplane',
    title: 'Maldives Private Pool Water Villa Luxury',
    destSlug: 'maldives',
    category: 'Luxury',
    nights: 5,
    hotelCategory: '5 Star',
    samplePriceInr: 189000,
    rating: 5.0,
    reviewCount: 98,
    popularityScore: 95,
    badgeText: 'Seaplane Transfer Included',
    shortSummary: 'Seaplane arrival to a private infinity-pool water residence with floating breakfast and private sandbank dinner.',
    hotelName: 'Velaa Horizon Sanctuary',
    hotelLocation: 'Baa Atoll, Maldives',
    seasonalTags: ['Luxury', 'Winter Sun'],
    featured: true,
  }),
  makePkg({
    id: 'pkg-04',
    slug: 'bali-ubud-uluwatu-honeymoon',
    title: 'Bali Jungle Villas & Cliffside Sunsets',
    destSlug: 'bali',
    category: 'Honeymoon',
    nights: 6,
    hotelCategory: 'Boutique Resort',
    samplePriceInr: 56900,
    rating: 4.9,
    reviewCount: 318,
    popularityScore: 98,
    badgeText: 'Private Pool Villa',
    shortSummary: 'Combine Ubud’s emerald valley pool villas with Seminyak beach clubs, Nusa Penida coves, and Uluwatu sunsets.',
    hotelName: 'Kamandalu Ubud & Alila Seminyak',
    hotelLocation: 'Ubud & Seminyak, Bali',
    seasonalTags: ['Spring Blossom', 'Summer Break'],
    featured: true,
  }),
  makePkg({
    id: 'pkg-05',
    slug: 'bali-family-island-explorer',
    title: 'Bali Family Temples, Beaches & Safari',
    destSlug: 'bali',
    category: 'Family',
    nights: 6,
    hotelCategory: '4 Star',
    samplePriceInr: 47900,
    rating: 4.7,
    reviewCount: 185,
    popularityScore: 91,
    badgeText: 'Family Value',
    shortSummary: 'Easy-paced family itinerary covering Bali Safari, Nusa Dua water sports, Tanah Lot temple, and Ubud monkey forest.',
    hotelName: 'Nusa Dua Reef Resort',
    hotelLocation: 'Nusa Dua, Bali',
    seasonalTags: ['Summer Break', 'Monsoon Getaway'],
  }),
  makePkg({
    id: 'pkg-06',
    slug: 'bali-adventure-volcano-surf',
    title: 'Bali Mt. Batur Sunrise & Nusa Penida Trail',
    destSlug: 'bali',
    category: 'Adventure',
    nights: 5,
    hotelCategory: '4 Star',
    samplePriceInr: 44900,
    rating: 4.8,
    reviewCount: 129,
    popularityScore: 87,
    badgeText: 'Active Itinerary',
    shortSummary: 'Sunrise volcano jeep trek, Ayung river white-water rafting, manta ray snorkeling, and coastal cliff trails.',
    hotelName: 'Ubud Terraces Lodge',
    hotelLocation: 'Ubud & Canggu, Bali',
    seasonalTags: ['Summer Break'],
  }),
  makePkg({
    id: 'pkg-07',
    slug: 'swiss-alpine-panoramic-rail',
    title: 'Switzerland Scenic Rail & Alpine Peaks',
    destSlug: 'switzerland',
    category: 'Family',
    nights: 7,
    hotelCategory: '4 Star',
    samplePriceInr: 148500,
    rating: 4.9,
    reviewCount: 245,
    popularityScore: 97,
    badgeText: 'Swiss Pass Included',
    shortSummary: 'Ride panoramic trains between Zurich, Lucerne, Interlaken, and Zermatt with Mt. Titlis and Jungfraujoch excursions.',
    hotelName: 'Hotel Victoria-Jungfrau Wing',
    hotelLocation: 'Lucerne & Interlaken, Switzerland',
    seasonalTags: ['Spring Blossom', 'Summer Break'],
    featured: true,
  }),
  makePkg({
    id: 'pkg-08',
    slug: 'swiss-paris-luxury-honeymoon',
    title: 'Swiss Alps & Lake Geneva Luxury Escape',
    destSlug: 'switzerland',
    category: 'Luxury',
    nights: 8,
    hotelCategory: '5 Star',
    samplePriceInr: 224000,
    rating: 4.9,
    reviewCount: 112,
    popularityScore: 93,
    badgeText: 'First-Class Rail',
    shortSummary: 'First-class Swiss rail seats, Glacier 3000 summit dining, Montreux lakeside suites, and private chocolate workshops.',
    hotelName: 'Bürgenstock Alpine Residence',
    hotelLocation: 'Lucerne & Montreux, Switzerland',
    seasonalTags: ['Winter Wonderland', 'Summer Break'],
  }),
  makePkg({
    id: 'pkg-09',
    slug: 'greece-santorini-athens-romance',
    title: 'Santorini Caldera & Athens Romance',
    destSlug: 'greece',
    category: 'Honeymoon',
    nights: 6,
    hotelCategory: 'Boutique Resort',
    samplePriceInr: 129500,
    rating: 4.9,
    reviewCount: 176,
    popularityScore: 95,
    badgeText: 'Caldera View Suite',
    shortSummary: 'Cliffside plunge-pool stay in Oia, sunset catamaran sail past volcanic springs, and guided Acropolis morning walk.',
    hotelName: 'Canaves Oia Cliff Suites',
    hotelLocation: 'Oia, Santorini & Athens',
    seasonalTags: ['Spring Blossom', 'Summer Break'],
    featured: true,
  }),
  makePkg({
    id: 'pkg-10',
    slug: 'greece-island-hopping-odyssey',
    title: 'Athens, Mykonos & Santorini Cultural Trail',
    destSlug: 'greece',
    category: 'Cultural',
    nights: 8,
    hotelCategory: '4 Star',
    samplePriceInr: 144000,
    rating: 4.8,
    reviewCount: 134,
    popularityScore: 89,
    badgeText: '3-Island Ferry Pass',
    shortSummary: 'Seamless high-speed ferries linking Athens monuments, Delos ruins, Mykonos beaches, and Santorini vineyards.',
    hotelName: 'Cyclades Horizon Boutique Hotel',
    hotelLocation: 'Athens, Mykonos & Santorini',
    seasonalTags: ['Summer Break', 'Autumn Escape'],
  }),
  makePkg({
    id: 'pkg-11',
    slug: 'dubai-skyline-desert-family',
    title: 'Dubai Skyline, Theme Parks & Desert Camp',
    destSlug: 'dubai',
    category: 'Family',
    nights: 5,
    hotelCategory: '4 Star',
    samplePriceInr: 44500,
    rating: 4.8,
    reviewCount: 290,
    popularityScore: 96,
    badgeText: 'Quick Visa Turnaround',
    shortSummary: 'Burj Khalifa observatory tickets, evening desert BBQ safari, Museum of the Future, and Dubai Frame city tour.',
    hotelName: 'Downtown Boulevard Hotel',
    hotelLocation: 'Downtown Dubai',
    seasonalTags: ['Winter Sun', 'Festive Break'],
    featured: true,
  }),
  makePkg({
    id: 'pkg-12',
    slug: 'dubai-abu-dhabi-luxury-yacht',
    title: 'Dubai & Abu Dhabi Ultra Luxury Retreat',
    destSlug: 'dubai',
    category: 'Luxury',
    nights: 5,
    hotelCategory: '5 Star',
    samplePriceInr: 98500,
    rating: 4.9,
    reviewCount: 108,
    popularityScore: 92,
    badgeText: 'Private Chauffeur',
    shortSummary: 'Palm Jumeirah beachfront resort, private 2-hour Marina yacht charter, desert conservation dinner, and Louvre Abu Dhabi.',
    hotelName: 'Atlantis The Palm Ocean Wing',
    hotelLocation: 'Palm Jumeirah, Dubai',
    seasonalTags: ['Winter Sun'],
  }),
  makePkg({
    id: 'pkg-13',
    slug: 'thailand-krabi-phuket-island-hop',
    title: 'Phuket & Krabi Emerald Lagoon Hopping',
    destSlug: 'thailand',
    category: 'Adventure',
    nights: 5,
    hotelCategory: '4 Star',
    samplePriceInr: 34900,
    rating: 4.7,
    reviewCount: 267,
    popularityScore: 93,
    badgeText: 'Speedboat Tours Included',
    shortSummary: 'Longtail and speedboat island tours across Phi Phi Leh, Hong Islands, Railay cliffs, and Phuket Old Town.',
    hotelName: 'Ao Nang Cliffside Resort',
    hotelLocation: 'Krabi & Phuket, Thailand',
    seasonalTags: ['Winter Sun', 'Budget Favorite'],
    featured: true,
  }),
  makePkg({
    id: 'pkg-14',
    slug: 'thailand-koh-samui-honeymoon',
    title: 'Koh Samui & Bangkok Boutique Honeymoon',
    destSlug: 'thailand',
    category: 'Honeymoon',
    nights: 6,
    hotelCategory: 'Boutique Resort',
    samplePriceInr: 58900,
    rating: 4.8,
    reviewCount: 118,
    popularityScore: 86,
    badgeText: 'Beachfront Villa',
    shortSummary: 'Ang Thong Marine Park sail, spa ritual for two, and Chao Phraya rooftop dinner in vibrant Bangkok.',
    hotelName: 'Bophut Pavilion Villas',
    hotelLocation: 'Koh Samui, Thailand',
    seasonalTags: ['Winter Sun', 'Spring Blossom'],
  }),
  makePkg({
    id: 'pkg-15',
    slug: 'vietnam-north-to-central-essence',
    title: 'Hanoi, Ha Long Bay & Hoi An Discovery',
    destSlug: 'vietnam',
    category: 'Cultural',
    nights: 6,
    hotelCategory: '4 Star',
    samplePriceInr: 49500,
    rating: 4.9,
    reviewCount: 204,
    popularityScore: 95,
    badgeText: 'Overnight Bay Cruise',
    shortSummary: 'Sail limestone karsts aboard a boutique junk boat, stroll Hoi An’s lantern alleys, and ride the Ba Na Hills cable car.',
    hotelName: 'Hoi An Silk Riverside Resort',
    hotelLocation: 'Hanoi, Ha Long & Hoi An',
    seasonalTags: ['Spring Blossom', 'Autumn Escape'],
    featured: true,
  }),
  makePkg({
    id: 'pkg-16',
    slug: 'vietnam-complete-family-trail',
    title: 'Complete Vietnam Family Trail (North to South)',
    destSlug: 'vietnam',
    category: 'Family',
    nights: 8,
    hotelCategory: '4 Star',
    samplePriceInr: 64900,
    rating: 4.8,
    reviewCount: 139,
    popularityScore: 88,
    badgeText: 'Domestic Flights Included',
    shortSummary: 'Covers Hanoi, Ha Long Bay, Da Nang beaches, Hoi An lantern workshops, and Ho Chi Minh City Mekong canals.',
    hotelName: 'Da Nang Oceanfront Suites',
    hotelLocation: 'Hanoi, Da Nang & Saigon',
    seasonalTags: ['Summer Break', 'Winter Sun'],
  }),
  makePkg({
    id: 'pkg-17',
    slug: 'japan-golden-route-sakura',
    title: 'Tokyo, Mt. Fuji & Kyoto Golden Route',
    destSlug: 'japan',
    category: 'Cultural',
    nights: 8,
    hotelCategory: '4 Star',
    samplePriceInr: 172000,
    rating: 4.9,
    reviewCount: 151,
    popularityScore: 94,
    badgeText: 'Shinkansen Included',
    shortSummary: 'Ride bullet trains past Mt. Fuji to Kyoto’s torii gates, Nara deer park, and Tokyo’s modern culinary districts.',
    hotelName: 'Shinjuku Prince & Kyoto Machiya',
    hotelLocation: 'Tokyo & Kyoto, Japan',
    seasonalTags: ['Spring Blossom', 'Autumn Escape'],
    featured: true,
  }),
  makePkg({
    id: 'pkg-18',
    slug: 'japan-luxury-ryokan-retreat',
    title: 'Japan Onsen Ryokan & Alpine Luxury',
    destSlug: 'japan',
    category: 'Luxury',
    nights: 9,
    hotelCategory: '5 Star',
    samplePriceInr: 265000,
    rating: 5.0,
    reviewCount: 64,
    popularityScore: 85,
    badgeText: 'Private Onsen Suite',
    shortSummary: 'Kaiseki multi-course dinners, private Hakone cedar hot-spring baths, and private tea ceremonies in Gion.',
    hotelName: 'Hakone Kowakien Ryokan',
    hotelLocation: 'Tokyo, Hakone & Kyoto',
    seasonalTags: ['Autumn Escape', 'Spring Blossom'],
  }),
  makePkg({
    id: 'pkg-19',
    slug: 'italy-rome-florence-amalfi',
    title: 'Rome, Tuscany & Amalfi Coast Classic',
    destSlug: 'italy',
    category: 'Honeymoon',
    nights: 8,
    hotelCategory: 'Boutique Resort',
    samplePriceInr: 158000,
    rating: 4.8,
    reviewCount: 117,
    popularityScore: 90,
    badgeText: 'High-Speed Rail',
    shortSummary: 'Private Colosseum access, Tuscan vineyard lunch, and coastal boat excursions between Positano and Capri.',
    hotelName: 'Sorrento Cliffside Villa',
    hotelLocation: 'Rome, Florence & Sorrento',
    seasonalTags: ['Spring Blossom', 'Autumn Escape'],
  }),
  makePkg({
    id: 'pkg-20',
    slug: 'italy-venice-rome-family',
    title: 'Italy Grand Heritage Family Tour',
    destSlug: 'italy',
    category: 'Family',
    nights: 7,
    hotelCategory: '4 Star',
    samplePriceInr: 142000,
    rating: 4.7,
    reviewCount: 93,
    popularityScore: 84,
    badgeText: 'Skip-the-Line Passes',
    shortSummary: 'Family-friendly pasta making in Florence, gondola rides in Venice, and Vatican Museum express entry.',
    hotelName: 'Trastevere Courtyard Hotel',
    hotelLocation: 'Venice, Florence & Rome',
    seasonalTags: ['Summer Break'],
  }),
  makePkg({
    id: 'pkg-21',
    slug: 'australia-reef-sydney-melbourne',
    title: 'Sydney, Great Barrier Reef & Melbourne',
    destSlug: 'australia',
    category: 'Family',
    nights: 9,
    hotelCategory: '4 Star',
    samplePriceInr: 184000,
    rating: 4.8,
    reviewCount: 86,
    popularityScore: 87,
    badgeText: 'Reef Cruise Included',
    shortSummary: 'Snorkel outer Great Barrier Reef pontoons, watch Phillip Island penguins, and cruise Sydney Harbour.',
    hotelName: 'Darling Harbour Regency',
    hotelLocation: 'Sydney, Cairns & Melbourne',
    seasonalTags: ['Autumn Escape', 'Spring Blossom'],
  }),
  makePkg({
    id: 'pkg-22',
    slug: 'australia-gold-coast-adventure',
    title: 'Queensland Reef, Rainforest & Coast',
    destSlug: 'australia',
    category: 'Adventure',
    nights: 7,
    hotelCategory: '4 Star',
    samplePriceInr: 162000,
    rating: 4.7,
    reviewCount: 62,
    popularityScore: 80,
    badgeText: 'Outdoor Explorer',
    shortSummary: 'Kuranda scenic skyrail, Daintree rainforest walk, surf lessons in Byron Bay, and hinterland trails.',
    hotelName: 'Cairns Esplanade Retreat',
    hotelLocation: 'Cairns & Gold Coast',
    seasonalTags: ['Winter Sun'],
  }),
  makePkg({
    id: 'pkg-23',
    slug: 'mauritius-lagoon-honeymoon',
    title: 'Mauritius Coral Lagoon Honeymoon',
    destSlug: 'mauritius',
    category: 'Honeymoon',
    nights: 6,
    hotelCategory: '5 Star',
    samplePriceInr: 86500,
    rating: 4.8,
    reviewCount: 121,
    popularityScore: 86,
    badgeText: 'Catamaran Day Included',
    shortSummary: 'Half-board beachfront resort with Ile aux Cerfs catamaran BBQ, Chamarel viewpoints, and sunset spa session.',
    hotelName: 'Belle Mare Lagoon Resort',
    hotelLocation: 'Belle Mare, Mauritius',
    seasonalTags: ['Winter Sun', 'Autumn Escape'],
  }),
  makePkg({
    id: 'pkg-24',
    slug: 'kashmir-dal-lake-gulmarg-magic',
    title: 'Kashmir Houseboat, Gulmarg & Pahalgam',
    destSlug: 'kashmir',
    category: 'Family',
    nights: 5,
    hotelCategory: '4 Star',
    samplePriceInr: 26900,
    rating: 4.9,
    reviewCount: 340,
    popularityScore: 98,
    badgeText: 'Houseboat Stay Included',
    shortSummary: 'Stay a night on an ornate Dal Lake houseboat, ride the Gulmarg Gondola, and picnic beside Pahalgam rivers.',
    hotelName: 'Khyber Valley & Heritage Houseboat',
    hotelLocation: 'Srinagar, Gulmarg & Pahalgam',
    seasonalTags: ['Spring Blossom', 'Winter Wonderland'],
    featured: true,
  }),
  makePkg({
    id: 'pkg-25',
    slug: 'kashmir-luxury-alpine-honeymoon',
    title: 'Kashmir Luxury Himalayan Honeymoon',
    destSlug: 'kashmir',
    category: 'Honeymoon',
    nights: 5,
    hotelCategory: '5 Star',
    samplePriceInr: 46500,
    rating: 4.9,
    reviewCount: 165,
    popularityScore: 94,
    badgeText: 'Private Shikara & Heated Chalet',
    shortSummary: 'Boutique riverside chalets, private sunset shikara tea on Dal Lake, and chauffeured mountain valley drives.',
    hotelName: 'Lalit Grand Palace & Gulmarg Chalet',
    hotelLocation: 'Srinagar & Gulmarg',
    seasonalTags: ['Winter Wonderland', 'Spring Blossom'],
  }),
  makePkg({
    id: 'pkg-26',
    slug: 'kerala-munnar-alleppey-escape',
    title: 'Kerala Tea Hills & Private Houseboat',
    destSlug: 'kerala',
    category: 'Honeymoon',
    nights: 5,
    hotelCategory: 'Boutique Resort',
    samplePriceInr: 25900,
    rating: 4.8,
    reviewCount: 280,
    popularityScore: 93,
    badgeText: 'Private Houseboat',
    shortSummary: 'Misty Munnar tea estates, Periyar spice plantations, and an overnight luxury houseboat across Alleppey canals.',
    hotelName: 'SpiceTree Munnar & Luxury Kettuvallam',
    hotelLocation: 'Munnar & Alleppey, Kerala',
    seasonalTags: ['Monsoon Getaway', 'Winter Sun'],
    featured: true,
  }),
  makePkg({
    id: 'pkg-27',
    slug: 'kerala-family-kochi-kumarakom',
    title: 'Kerala Backwaters & Coastal Heritage',
    destSlug: 'kerala',
    category: 'Family',
    nights: 6,
    hotelCategory: '4 Star',
    samplePriceInr: 28500,
    rating: 4.7,
    reviewCount: 148,
    popularityScore: 87,
    badgeText: 'Ayurveda & Wildlife',
    shortSummary: 'Fort Kochi heritage walk, Kathakali evening performance, Thekkady lake safari, and Kumarakom lagoon resort.',
    hotelName: 'Kumarakom Lagoon Village',
    hotelLocation: 'Kochi, Munnar & Kumarakom',
    seasonalTags: ['Winter Sun', 'Monsoon Getaway'],
  }),
  makePkg({
    id: 'pkg-28',
    slug: 'himachal-shimla-manali-mountain',
    title: 'Shimla, Manali & Atal Tunnel Escape',
    destSlug: 'himachal-pradesh',
    category: 'Adventure',
    nights: 6,
    hotelCategory: '4 Star',
    samplePriceInr: 23500,
    rating: 4.7,
    reviewCount: 224,
    popularityScore: 89,
    badgeText: 'Mountain SUV Included',
    shortSummary: 'Scenic cedar ridges in Shimla, Kullu river rafting, Solang Valley snow play, and Sissu waterfall drive.',
    hotelName: 'Timber Trail & Manali Cedar Lodge',
    hotelLocation: 'Shimla & Manali',
    seasonalTags: ['Summer Break', 'Winter Wonderland'],
  }),
  makePkg({
    id: 'pkg-29',
    slug: 'rajasthan-royal-palaces-udaipur',
    title: 'Royal Rajasthan: Jaipur, Jodhpur & Udaipur',
    destSlug: 'rajasthan',
    category: 'Cultural',
    nights: 6,
    hotelCategory: 'Boutique Resort',
    samplePriceInr: 34900,
    rating: 4.8,
    reviewCount: 196,
    popularityScore: 91,
    badgeText: 'Heritage Haveli Stays',
    shortSummary: 'Explore Amber Fort, Mehrangarh citadel, and sunset boat rides on Udaipur’s Lake Pichola from heritage havelis.',
    hotelName: 'Jagmandir Courtyard & Jaipur Haveli',
    hotelLocation: 'Jaipur, Jodhpur & Udaipur',
    seasonalTags: ['Winter Sun', 'Festive Break'],
  }),
  makePkg({
    id: 'pkg-30',
    slug: 'rajasthan-luxury-palace-retreat',
    title: 'Udaipur & Jaisalmer Luxury Desert Trail',
    destSlug: 'rajasthan',
    category: 'Luxury',
    nights: 5,
    hotelCategory: '5 Star',
    samplePriceInr: 68500,
    rating: 4.9,
    reviewCount: 84,
    popularityScore: 88,
    badgeText: 'Luxury Desert Tents',
    shortSummary: 'Lakefront palace suites in Udaipur paired with private stargazing dinners in luxury Thar desert camps.',
    hotelName: 'Fateh Prakash & Suryagarh Camp',
    hotelLocation: 'Udaipur & Jaisalmer',
    seasonalTags: ['Winter Sun'],
  }),
  makePkg({
    id: 'pkg-31',
    slug: 'andaman-havelock-coral-getaway',
    title: 'Andaman Havelock & Neil Coral Getaway',
    destSlug: 'andaman',
    category: 'Honeymoon',
    nights: 5,
    hotelCategory: '4 Star',
    samplePriceInr: 34500,
    rating: 4.8,
    reviewCount: 205,
    popularityScore: 92,
    badgeText: 'Makruzz Ferry Included',
    shortSummary: 'Sunset strolls on Radhanagar Beach, guided coral reef snorkeling at Elephant Beach, and serene Neil Island coves.',
    hotelName: 'Barefoot Beachfront Cottages',
    hotelLocation: 'Havelock & Neil Island',
    seasonalTags: ['Winter Sun', 'Beach Escape'],
  }),
  makePkg({
    id: 'pkg-32',
    slug: 'andaman-family-reef-explorer',
    title: 'Andaman Family Reef & Island Explorer',
    destSlug: 'andaman',
    category: 'Family',
    nights: 6,
    hotelCategory: '4 Star',
    samplePriceInr: 36900,
    rating: 4.7,
    reviewCount: 158,
    popularityScore: 86,
    badgeText: 'Glass-Bottom Boat Ride',
    shortSummary: 'Port Blair Cellular Jail light show, Ross Island heritage ruins, glass-bottom coral viewing, and Havelock beaches.',
    hotelName: 'SeaShell Havelock Resort',
    hotelLocation: 'Port Blair & Havelock',
    seasonalTags: ['Summer Break', 'Winter Sun'],
  }),
];

export const SEED_OFFERS: OfferRecord[] = [
  {
    id: 'offer-01',
    code: 'ASAPEARLY15',
    title: 'Early Bird International Advantage',
    subtitle: 'Save on Europe, Japan & Maldives trips booked 45+ days ahead',
    discountLabel: 'Up to ₹12,000 Off',
    discountAmountInr: 12000,
    minBookingInr: 95000,
    validTill: '2026-12-31',
    applicableType: 'international',
    terms: 'Sample promotional credit applied on quote estimate for bookings above ₹95,000.',
    active: true,
  },
  {
    id: 'offer-02',
    code: 'HONEYMOON5000',
    title: 'Complimentary Romantic Upgrade Credit',
    subtitle: 'Candlelit dinner or room decor credit on curated honeymoon stays',
    discountLabel: 'Flat ₹5,000 Off',
    discountAmountInr: 5000,
    minBookingInr: 50000,
    validTill: '2026-12-31',
    applicableType: 'honeymoon',
    terms: 'Valid on honeymoon packages and custom couple itineraries above ₹50,000.',
    active: true,
  },
  {
    id: 'offer-03',
    code: 'INDIAESCAPE',
    title: 'Domestic Winter & Spring Saver',
    subtitle: 'Instant quote discount on Kashmir, Kerala, Andaman & Rajasthan trips',
    discountLabel: 'Flat ₹3,500 Off',
    discountAmountInr: 3500,
    minBookingInr: 25000,
    validTill: '2026-12-31',
    applicableType: 'domestic',
    terms: 'Applicable on domestic packages of 4 nights or more.',
    active: true,
  },
  {
    id: 'offer-04',
    code: 'FAMILY4PLUS',
    title: 'Group & Family Value Credit',
    subtitle: 'Special savings when 4 or more travellers book together',
    discountLabel: 'Flat ₹8,000 Off',
    discountAmountInr: 8000,
    minBookingInr: 80000,
    validTill: '2026-12-31',
    applicableType: 'all',
    terms: 'Applicable on family bookings of 4+ passengers.',
    active: true,
  },
];

export const SEED_BLOGS: BlogRecord[] = [
  {
    id: 'blog-01',
    slug: 'how-to-pick-right-maldives-atoll',
    title: 'How to Pick the Right Maldives Atoll: Speedboat vs. Seaplane Transfers',
    category: 'Island Guides',
    author: 'Rhea Nair',
    authorRole: 'Senior Destination Specialist',
    publishedDate: 'November 18, 2026',
    readTime: '5 min read',
    destinationSlug: 'maldives',
    image: IMG.maldives,
    excerpt:
      'Choosing between North Male speedboat resorts and distant Baa Atoll seaplane sanctuaries comes down to arrival times, reef life, and budget.',
    content: [
      'When planning a Maldives holiday, most travellers focus purely on water villas—yet the atoll transfer logistics shape your first and last day just as much as the room category.',
      'Resorts in North and South Male Atoll lie 15 to 55 minutes away by speedboat. Because speedboats operate round the clock, late-evening flights can still transfer straight to the island without an overnight Male layover.',
      'Outer atolls such as Baa, Noonu, and Raa offer sweeping aerial lagoon views via 35-to-45-minute daytime seaplanes, richer coral biodiversity, and deeply secluded beaches. Seaplanes fly strictly during daylight hours, so pairing them with morning arrivals creates the smoothest connection.',
      'At ASAP Holidays, we match your preferred flight arrival window directly to the ideal resort transfer schedule before confirming live inventory.',
    ],
    featured: true,
  },
  {
    id: 'blog-02',
    slug: 'switzerland-scenic-rail-pass-checklist',
    title: 'Planning Switzerland by Train: Glacier Express, Jungfraujoch & Pass Tips',
    category: 'Europe Rail',
    author: 'Vikramaditya Rao',
    authorRole: 'Europe Route Planner',
    publishedDate: 'November 04, 2026',
    readTime: '6 min read',
    destinationSlug: 'switzerland',
    image: IMG.swiss,
    excerpt:
      'Why Switzerland’s integrated rail and lake-steamer network outperforms car rentals—and how to sequence Lucerne, Interlaken, and Zermatt.',
    content: [
      'Switzerland is built for effortless rail travel. Trains depart with clockwork precision, connect directly with alpine cableways and lake steamers, and deliver front-row views through panoramic windows.',
      'A classic 7-night triangle flows from Zurich to Lucerne (for Mt. Titlis), onward via the GoldenPass Express to Interlaken (gateway to Jungfraujoch and Lauterbrunnen), and down into car-free Zermatt beneath the Matterhorn.',
      'Booking panoramic seat reservations 60 to 90 days ahead for peak summer and winter travel ensures unobstructed window seating on the Glacier Express and Bernina Express.',
    ],
    featured: true,
  },
  {
    id: 'blog-03',
    slug: 'bali-split-stay-ubud-and-coast',
    title: 'Why Every Bali Itinerary Needs Both Ubud’s Jungle and Southern Cliffs',
    category: 'Southeast Asia',
    author: 'Ananya Deshmukh',
    authorRole: 'Curated Experiences Lead',
    publishedDate: 'October 22, 2026',
    readTime: '4 min read',
    destinationSlug: 'bali',
    image: IMG.bali,
    excerpt:
      'Skip hours in island traffic by splitting your stay between misty Ubud terraces and coastal Uluwatu or Seminyak.',
    content: [
      'Bali looks compact on a map, yet winding coastal and mountain roads mean day trips from south beaches to north waterfalls can take hours each way.',
      'Splitting a 6-night holiday into 3 nights in Ubud and 3 nights in Seminyak, Nusa Dua, or Uluwatu gives you calm rainforest mornings beside rice terraces followed by golden-hour ocean sunsets.',
      'Spend your Ubud mornings at Tegallalang before 8:30 AM, then dedicate your southern base to Nusa Penida boat excursions and clifftop temple performances.',
    ],
    featured: true,
  },
  {
    id: 'blog-04',
    slug: 'kashmir-seasonal-calendar-tulips-to-snow',
    title: 'Kashmir Across Four Seasons: Tulips in April to Powder Snow in January',
    category: 'India Highlights',
    author: 'Kabir Malhotra',
    authorRole: 'Himalayan Travel Advisor',
    publishedDate: 'October 09, 2026',
    readTime: '5 min read',
    destinationSlug: 'kashmir',
    image: IMG.kashmir,
    excerpt:
      'From Dal Lake lotus blooms and chinar autumn leaves to winter skiing in Gulmarg—find the month that matches your travel mood.',
    content: [
      'Few destinations transform as dramatically across the calendar as Kashmir. Spring awakens Srinagar’s Indira Gandhi Memorial Tulip Garden along the Zabarwan foothills.',
      'Summer brings mild valley temperatures ideal for Pahalgam horse trails and Sonamarg glacier walks, while October bathes Mughal Gardens in fiery crimson chinar leaves.',
      'From late December through February, Gulmarg turns into India’s premier alpine snow playground—just remember to book heated chalets and Gondola Phase 2 passes well ahead.',
    ],
    featured: false,
  },
  {
    id: 'blog-05',
    slug: 'santorini-and-athens-pacing-guide',
    title: 'Athens & Santorini in 7 Days: Avoiding Cruise Crowds & Finding Caldera Views',
    category: 'Mediterranean',
    author: 'Rhea Nair',
    authorRole: 'Senior Destination Specialist',
    publishedDate: 'September 27, 2026',
    readTime: '5 min read',
    destinationSlug: 'greece',
    image: IMG.santorini,
    excerpt:
      'Practical timing strategies for visiting the Acropolis, sailing the Aegean caldera, and picking quieter villages like Imerovigli.',
    content: [
      'Santorini’s cliffside villages feel magical at dawn and after twilight once day-trippers depart. Starting your Acropolis tour at 8:00 AM in Athens and booking Imerovigli or quieter Oia edges keeps the pace intimate.',
      'Pair your land explorations with an afternoon catamaran cruise that anchors near Red Beach and Hot Springs before drifting beneath Oia just as the sun drops into the Aegean.',
    ],
    featured: false,
  },
  {
    id: 'blog-06',
    slug: 'dubai-beyond-malls-desert-culture',
    title: 'Dubai Beyond the Skyscrapers: Al Fahidi Heritage, Desert Reserves & Yachts',
    category: 'Short Haul',
    author: 'Siddharth Menon',
    authorRole: 'Middle East Specialist',
    publishedDate: 'September 14, 2026',
    readTime: '4 min read',
    destinationSlug: 'dubai',
    image: IMG.dubai,
    excerpt:
      'Balance headline attractions like Burj Khalifa with quiet heritage lanes along Dubai Creek and conservation desert dining.',
    content: [
      'Beyond record-setting towers and indoor theme parks lies Old Dubai’s wind-tower courtyard neighborhood of Al Fahidi, where wooden abra boats ferry across the creek for a few dirhams.',
      'In the evening, swap crowded dune camps for conservation-zone desert safaris illuminated by brass lanterns and stargazing telescopes.',
    ],
    featured: false,
  },
];

export const SEED_ENQUIRIES: EnquiryRecord[] = [
  {
    id: 'enq-sample-1',
    source: 'custom_trip',
    name: 'Priya Menon (Sample)',
    email: 'priya.sample@example.com',
    phone: '+91 98200 11101',
    destination: 'Maldives',
    departureCity: 'Mumbai',
    travelDate: '2027-01-18',
    adults: 2,
    children: 0,
    durationNights: 5,
    hotelCategory: '5 Star',
    budgetInr: 190000,
    preferences: ['Overwater Villa', 'Snorkeling', 'Candlelit Dining'],
    notes: 'Sample enquiry record: Looking for seaplane transfer resort.',
    estimatedQuoteInr: 189000,
    status: 'Proposal Sent',
    createdAt: '2026-12-10T09:15:00.000Z',
    isSampleData: true,
  },
  {
    id: 'enq-sample-2',
    source: 'package',
    name: 'Rohan Desai (Sample)',
    email: 'rohan.sample@example.com',
    phone: '+91 98200 22202',
    destination: 'Switzerland',
    departureCity: 'Delhi',
    travelDate: '2027-05-12',
    adults: 2,
    children: 2,
    durationNights: 7,
    hotelCategory: '4 Star',
    budgetInr: 550000,
    preferences: ['Scenic Trains', 'Family Friendly', 'Alpine Peaks'],
    notes: 'Sample enquiry record: Family of 4 interested in Swiss Travel Pass.',
    estimatedQuoteInr: 524000,
    status: 'New',
    createdAt: '2026-12-12T14:30:00.000Z',
    isSampleData: true,
  },
];

export const SEED_BOOKING_REQUESTS: BookingRequestRecord[] = [
  {
    id: 'bk-sample-1',
    referenceCode: 'ASAP-2612-1042',
    packageId: 'pkg-04',
    packageSlug: 'bali-ubud-uluwatu-honeymoon',
    packageTitle: 'Bali Jungle Villas & Cliffside Sunsets',
    destinationName: 'Bali',
    departureCity: 'Bengaluru',
    travelDate: '2027-02-14',
    adults: 2,
    children: 0,
    hotelCategory: 'Boutique Resort',
    offerCode: 'HONEYMOON5000',
    estimatedSubtotalInr: 113800,
    estimatedDiscountInr: 5000,
    estimatedTotalInr: 108800,
    travellerName: 'Karan & Tanya Verma (Sample)',
    travellerEmail: 'karan.sample@example.com',
    travellerPhone: '+91 98200 33303',
    specialRequests: 'Sample booking request: Prefer Ubud private pool villa with morning flower bath.',
    status: 'Pending Advisor Verification',
    paymentIntegrationState: 'Quote Only — No Live Payment Captured',
    createdAt: '2026-12-13T11:20:00.000Z',
    isSampleData: true,
  },
];
