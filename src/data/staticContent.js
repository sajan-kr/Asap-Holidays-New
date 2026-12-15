export const DEPARTURE_CITIES = [
  'Mumbai',
  'Delhi NCR',
  'Bengaluru',
  'Chennai',
  'Hyderabad',
  'Pune',
  'Kolkata',
  'Ahmedabad',
  'Kochi',
];

export const TRAVEL_CATEGORIES = [
  { id: 'all', label: 'All Holidays', description: 'Every curated itinerary' },
  { id: 'Honeymoon', label: 'Honeymoon', description: 'Private villas & romantic pacing' },
  { id: 'Family', label: 'Family', description: 'All-ages comfort & transfers' },
  { id: 'Luxury', label: 'Luxury', description: '5-star suites & private chauffeurs' },
  { id: 'Group Tours', label: 'Group Tours', description: 'Guided small-group departures' },
  { id: 'Cruise', label: 'Cruise Holidays', description: 'Ocean & fjord sailings' },
  { id: 'Adventure', label: 'Adventure', description: 'Reefs, trails & alpine passes' },
  { id: 'Cultural', label: 'Cultural', description: 'Heritage cities & local craft' },
];

export const ANNOUNCEMENT_ITEMS = [
  {
    id: 'ann-1',
    text: 'Sample Offer: Save up to ₹12,500 on 2026–27 International & India escapes — Code: LUXURYVIP',
    link: '/deals',
    linkLabel: 'View Travel Deals',
  },
];

export const VISA_GUIDE_LIST = [
  {
    id: 'visa-schengen',
    region: 'Europe (Schengen)',
    countries: 'Switzerland, France, Italy, Austria, Spain, Greece',
    timeline: '15 – 21 working days',
    assistance: 'Appointment booking, confirmed hotel vouchers, day-wise travel itinerary & insurance checklist.',
  },
  {
    id: 'visa-uae',
    region: 'Dubai & UAE',
    countries: 'Dubai, Abu Dhabi',
    timeline: '3 – 5 working days (e-Visa)',
    assistance: 'Online e-Visa filing with passport scan, return airfare block & confirmed hotel stay.',
  },
  {
    id: 'visa-free-easy',
    region: 'Visa-Free & On-Arrival Destinations',
    countries: 'Maldives, Thailand, Mauritius, Seychelles, Sri Lanka, Bali, Malaysia, Kazakhstan',
    timeline: 'Arrival / e-Arrival card',
    assistance: 'Pre-departure digital arrival card preparation, return ticket compliance & resort confirmation letters.',
  },
  {
    id: 'visa-apac',
    region: 'Japan, Australia, Singapore & Vietnam',
    countries: 'Japan, Australia, Singapore, Vietnam',
    timeline: '5 – 15 working days',
    assistance: 'Authorized agent e-Visa / sticker submission, day-wise itinerary letters & bank statement guidelines.',
  },
];

export const BUDGET_BRACKETS = [
  { id: 'under-40k', label: 'Under ₹40,000', min: 0, max: 40000, hint: 'Quick domestic & Thailand breaks' },
  { id: '40k-75k', label: '₹40,000 – ₹75,000', min: 40000, max: 75000, hint: 'Bali, Vietnam, Dubai & Andaman' },
  { id: '75k-130k', label: '₹75,000 – ₹1,30,000', min: 75000, max: 130000, hint: 'Maldives, Mauritius & Greece' },
  { id: 'above-130k', label: '₹1,30,000+', min: 130000, max: 400000, hint: 'Switzerland, Japan, Italy & Australia' },
];

export const SEASONAL_RECOMMENDATIONS = [
  {
    season: 'Winter Sun (Nov – Feb)',
    tag: 'Winter Sun',
    title: 'Warm Lagoons & Desert Evenings',
    summary: 'Calm Indian Ocean visibility in Maldives and Andaman, crisp twilight safaris in Dubai, and palace trails across Rajasthan.',
    destinations: ['maldives', 'dubai', 'thailand', 'rajasthan', 'andaman'],
  },
  {
    season: 'Spring Blossom (Mar – May)',
    tag: 'Spring Blossom',
    title: 'Cherry Blossoms, Tulips & Alpine Thaw',
    summary: 'Catch Kyoto sakura avenues, Srinagar’s tulip terraces, and clear Mediterranean mornings in Greece and Italy.',
    destinations: ['japan', 'kashmir', 'greece', 'switzerland', 'bali'],
  },
  {
    season: 'Summer Escapes (Jun – Aug)',
    tag: 'Summer Break',
    title: 'High-Altitude Peaks & Dry Island Coasts',
    summary: 'Peak dry season in Bali, sunny Swiss panoramic trains, and misty pine valleys across Himachal Pradesh.',
    destinations: ['bali', 'switzerland', 'himachal-pradesh', 'australia'],
  },
  {
    season: 'Autumn & Festive (Sep – Oct)',
    tag: 'Autumn Escape',
    title: 'Golden Chinar Leaves & Shoulder-Season Europe',
    summary: 'Pleasant temperatures in Vietnam, crowd-free Italian piazzas, and lush post-monsoon greenery in Kerala.',
    destinations: ['vietnam', 'italy', 'kerala', 'kashmir'],
  },
];

export const TRUST_HIGHLIGHTS = [
  {
    title: '100% Custom Pacing',
    detail: 'Adjust nights, hotel tiers, and sightseeing slots before locking live supplier inventory.',
  },
  {
    title: 'Transparent Price Breakdown',
    detail: 'Sample per-person estimates upfront with itemized inclusions and zero hidden markups.',
  },
  {
    title: 'Visa & Logistics Guidance',
    detail: 'Step-by-step Schengen, UAE, Vietnam, and Australia documentation support from specialists.',
  },
  {
    title: 'Dedicated Concierge Support',
    detail: 'Single point of contact from airport arrival transfers through your final return flight.',
  },
];

export const WHY_CHOOSE_POINTS = [
  {
    number: '01',
    title: 'Route-Tested Itineraries',
    description: 'Every day-wise plan is timed around real ferry schedules, scenic train departures, and transfer distances—never unrealistic checklists.',
  },
  {
    number: '02',
    title: 'Handpicked Stays Over Generic Chains',
    description: 'From Ubud jungle villas and Dal Lake heritage houseboats to central European railway hotels, stays are vetted for location and comfort.',
  },
  {
    number: '03',
    title: 'Honest Live Inventory Verification',
    description: 'Sample prices update to verified live quotes before you pay anything, ensuring zero surprise airline or hotel surcharges.',
  },
  {
    number: '04',
    title: 'Human Specialists on WhatsApp',
    description: 'Reach real destination planners for last-minute transfer adjustments, special celebration setups, or dietary notes.',
  },
];

export const SAMPLE_TESTIMONIALS = [
  {
    id: 'test-1',
    name: 'Siddharth & Kavya Iyer',
    trip: 'Maldives 5N Overwater Escape',
    city: 'Chennai',
    rating: 4.9,
    quote:
      'Sample traveller review: ASAP Holidays matched our morning arrival flight straight to the seaplane lounge so we reached our water villa before lunch without waiting in Male.',
  },
  {
    id: 'test-2',
    name: 'Nikhil Bhatia & Family',
    trip: 'Switzerland 7N Panoramic Rail',
    city: 'New Delhi',
    rating: 4.9,
    quote:
      'Sample traveller review: Traveling with two kids and grandparents was effortless because every Swiss Travel Pass transfer and mountain excursion was pre-sequenced.',
  },
  {
    id: 'test-3',
    name: 'Divya Krishnan',
    trip: 'Bali 6N Split-Stay Honeymoon',
    city: 'Bengaluru',
    rating: 4.8,
    quote:
      'Sample traveller review: Splitting three nights in Ubud and three nights in Uluwatu saved us hours of driving and gave us both misty jungle mornings and ocean sunsets.',
  },
  {
    id: 'test-4',
    name: 'Harshvardhan Joshi',
    trip: 'Kashmir 5N Heritage & Gulmarg',
    city: 'Pune',
    rating: 4.8,
    quote:
      'Sample traveller review: Our private shikara at dawn and pre-booked Gulmarg Gondola slots made the entire family trip smooth even during peak season.',
  },
  {
    id: 'test-5',
    name: 'Anjali & Devendra Kulkarni',
    trip: 'Greece 7N Athens & Santorini',
    city: 'Mumbai',
    rating: 4.9,
    quote:
      'Sample traveller review: Our advisor booked early-morning Acropolis entry and an Imerovigli sunset terrace away from cruise ship crowds.',
  },
  {
    id: 'test-6',
    name: 'Pranav & Shreya Nambiar',
    trip: 'Japan 8N Cherry Blossom Rail',
    city: 'Hyderabad',
    rating: 4.9,
    quote:
      'Sample traveller review: Open-jaw flights into Tokyo and out of Osaka plus luggage forwarding between hotels made Shinkansen travel completely seamless.',
  },
  {
    id: 'test-7',
    name: 'Meenakshi Sundaram & Group',
    trip: 'Dubai 5N Marina & Yas Island',
    city: 'Coimbatore',
    rating: 4.8,
    quote:
      'Sample traveller review: Travelling as a multi-family group of eight, private van transfers and pre-reserved Burj Khalifa sunset slots saved huge time.',
  },
  {
    id: 'test-8',
    name: 'Varun & Tanya Malhotra',
    trip: 'Vietnam 6N Ha Long & Hoi An',
    city: 'Gurugram',
    rating: 4.9,
    quote:
      'Sample traveller review: An overnight balcony cabin on Ha Long Bay paired with riverside lantern walks in Hoi An hit the exact balance we wanted.',
  },
  {
    id: 'test-9',
    name: 'Farhan & Sana Qureshi',
    trip: 'Kerala 5N Munnar & Houseboat',
    city: 'Ahmedabad',
    rating: 4.8,
    quote:
      'Sample traveller review: Waking up over tea hills in Munnar and dining on freshly cooked Kerala fare aboard our private Alleppey houseboat was unforgettable.',
  },
  {
    id: 'test-10',
    name: 'Rohan Chatterjee',
    trip: 'Singapore & Cruise 5N Escape',
    city: 'Kolkata',
    rating: 4.9,
    quote:
      'Sample traveller review: Combining Sentosa family attractions with a three-night Penang ocean cruise gave our parents and kids a balanced holiday.',
  },
];

export const HOMEPAGE_FAQS = [
  {
    q: 'Are the package prices shown on ASAP Holidays final live rates?',
    a: 'All prices displayed across packages and the custom trip estimator are clearly labeled sample starting rates per person. Once you submit a booking request or custom itinerary, our destination advisor verifies live airline fares and hotel inventory before sharing your final payable quote.',
  },
  {
    q: 'Can I customize hotel categories, nights, or activities in any package?',
    a: 'Yes. Every itinerary can be tailored using the multi-step Customize Your Trip planner or directly from any package details page. You can upgrade hotels, add extra nights, or swap sightseeing excursions.',
  },
  {
    q: 'Do you charge my card immediately when I submit a booking request?',
    a: 'No. We never simulate live payments or charge cards without verified availability. Submitting a booking request generates a reference code and notifies an ASAP Holidays specialist to confirm live room and flight inventory first.',
  },
  {
    q: 'Does ASAP Holidays assist with international tourist visas?',
    a: 'Yes. We provide complete checklist guidance, hotel voucher confirmations, day-wise itinerary letters, and appointment scheduling assistance for Schengen, Japan, UAE, Vietnam, Australia, and other destinations.',
  },
  {
    q: 'What is included in a typical ASAP Holidays land or holiday package?',
    a: 'Packages include vetted hotel stays, daily breakfast, private airport transfers, and curated guided sightseeing. International or domestic flights can be bundled into your final verified quote upon request.',
  },
];

export const CUSTOMIZER_PREFERENCES = [
  'Private Pool Villa / Luxury Stay',
  'Scenic Train & Road Drives',
  'Snorkeling & Water Sports',
  'Heritage & Cultural Walks',
  'Relaxed Leisure Pacing',
  'Local Food & Cafe Trails',
  'Kid-Friendly Attractions',
  'Candlelit / Celebration Dinner',
];

export const CUSTOMIZER_ACTIVITIES = [
  { id: 'act-water-sports', label: 'Snorkeling, Diving & Lagoon Cruises', tag: 'Water & Reef' },
  { id: 'act-mountain-rail', label: 'Cable Cars & Scenic Alpine Trains', tag: 'Mountains' },
  { id: 'act-desert-safari', label: 'Evening Desert Safari & Dune Dining', tag: 'Desert' },
  { id: 'act-city-heritage', label: 'Guided Old-Town & Museum Walks', tag: 'Culture' },
  { id: 'act-island-hop', label: 'Full-Day Catamaran & Island Hopping', tag: 'Islands' },
  { id: 'act-wellness-spa', label: 'Couple Spa & Wellness Retreat Morning', tag: 'Leisure' },
  { id: 'act-theme-parks', label: 'Theme Parks & Family Wildlife Reserves', tag: 'Family' },
  { id: 'act-culinary', label: 'Street Food Tour & Sunset Dining', tag: 'Culinary' },
];

export const TOURISM_BOARD_PARTNERS = [
  {
    id: 'tb-maldives',
    board: 'Visit Maldives',
    tagline: 'Sunny Side of Life',
    slug: 'maldives',
    focus: 'Overwater atolls & coral reef escapes',
  },
  {
    id: 'tb-swiss',
    board: 'Switzerland Tourism',
    tagline: 'Get Natural · Grand Train Tour',
    slug: 'switzerland',
    focus: 'Glacier Express & alpine passes',
  },
  {
    id: 'tb-bali',
    board: 'Wonderful Indonesia',
    tagline: 'Bali & Beyond',
    slug: 'bali',
    focus: 'Ubud rice terraces & island villas',
  },
  {
    id: 'tb-dubai',
    board: 'Dubai Economy & Tourism',
    tagline: 'Visit Dubai',
    slug: 'dubai',
    focus: 'Desert dunes, marinas & family parks',
  },
  {
    id: 'tb-greece',
    board: 'Visit Greece',
    tagline: 'All Time Classic',
    slug: 'greece',
    focus: 'Athens heritage & Cycladic calderas',
  },
  {
    id: 'tb-kerala',
    board: 'Kerala Tourism',
    tagline: "God's Own Country",
    slug: 'kerala',
    focus: 'Alleppey backwaters & Munnar tea hills',
  },
  {
    id: 'tb-japan',
    board: 'Japan National Tourism',
    tagline: 'Endless Discovery',
    slug: 'japan',
    focus: 'Tokyo, Kyoto shrines & bullet trains',
  },
  {
    id: 'tb-kashmir',
    board: 'Jammu & Kashmir Tourism',
    tagline: 'Paradise on Earth',
    slug: 'kashmir',
    focus: 'Dal Lake houseboats & Gulmarg snow',
  },
];


