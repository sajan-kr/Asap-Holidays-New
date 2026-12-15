/**
 * Client-side integration descriptors for Payment, Hotel Inventory, and Flight NDC providers.
 * Live API keys and payment gateway secrets remain strictly on the Node.js Express server.
 */
export const INTEGRATION_POINTS = [
  {
    key: 'payment',
    title: 'Payment Gateway Adapter',
    providers: 'Stripe Checkout / Razorpay Orders',
    behavior:
      'Booking submissions create an advisor-verified request without capturing funds until live supplier inventory is confirmed.',
  },
  {
    key: 'hotelInventory',
    title: 'Hotel & Resort Inventory API',
    providers: 'Hotelbeds / Expedia Rapid / Amadeus Hotel',
    behavior:
      'Catalog displays curated sample starting rates; live room allotment and dynamic rates plug into /server/integrations.ts.',
  },
  {
    key: 'flightNdc',
    title: 'Flight & Airfare NDC API',
    providers: 'Amadeus Flight Offers / Sabre NDC',
    behavior:
      'Departure city airfares are estimated in sample mode and verified live by an ASAP Holidays specialist prior to ticketing.',
  },
];
