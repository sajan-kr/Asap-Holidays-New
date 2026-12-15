import { config } from './config.js';

export function getIntegrationStatus() {
  return {
    payment: {
      provider: config.integrations.paymentProvider,
      mode: config.integrations.paymentConfigured ? 'live' : 'request_only',
      configured: config.integrations.paymentConfigured,
      endpointDoc:
        'Connect Stripe Checkout or Razorpay Orders in server/integrations.js using PAYMENT_API_KEY.',
    },
    hotelInventory: {
      mode: config.integrations.hotelApiConfigured ? 'live' : 'curated_sample',
      configured: config.integrations.hotelApiConfigured,
      endpointDoc:
        'Connect Hotelbeds, Expedia Rapid, or Amadeus Hotel Search using HOTEL_INVENTORY_API_KEY.',
    },
    flightNdc: {
      mode: config.integrations.flightApiConfigured ? 'live' : 'curated_sample',
      configured: config.integrations.flightApiConfigured,
      endpointDoc: 'Connect Amadeus Flight Offers or Sabre NDC using FLIGHT_NDC_API_KEY.',
    },
    database: {
      mode: config.dbMode,
      postgresConfigured: config.databaseUrlConfigured,
    },
  };
}

export async function createPaymentIntentPlaceholder(payload) {
  return {
    provider: config.integrations.paymentProvider,
    livePaymentAvailable: config.integrations.paymentConfigured,
    paymentStatus: 'not_charged_quote_only',
    reference: payload.bookingReference,
    estimatedAmount: payload.estimatedTotalInr,
    message:
      'Live payment checkout is disabled in sample mode. Your booking request has been logged for advisor verification and live supplier confirmation.',
  };
}
