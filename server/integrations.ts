import { config } from './config.ts';

export interface IntegrationStatus {
  payment: {
    provider: string;
    mode: 'live' | 'request_only';
    configured: boolean;
    endpointDoc: string;
  };
  hotelInventory: {
    mode: 'live' | 'curated_sample';
    configured: boolean;
    endpointDoc: string;
  };
  flightNdc: {
    mode: 'live' | 'curated_sample';
    configured: boolean;
    endpointDoc: string;
  };
  database: {
    mode: string;
    postgresConfigured: boolean;
  };
}

export function getIntegrationStatus(): IntegrationStatus {
  return {
    payment: {
      provider: config.integrations.paymentProvider,
      mode: config.integrations.paymentConfigured ? 'live' : 'request_only',
      configured: config.integrations.paymentConfigured,
      endpointDoc: 'Connect Stripe Checkout or Razorpay Orders in server/integrations.ts using PAYMENT_API_KEY.',
    },
    hotelInventory: {
      mode: config.integrations.hotelApiConfigured ? 'live' : 'curated_sample',
      configured: config.integrations.hotelApiConfigured,
      endpointDoc: 'Connect Hotelbeds, Expedia Rapid, or Amadeus Hotel Search using HOTEL_INVENTORY_API_KEY.',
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

/**
 * Integration hook for real payment intent creation.
 * Never simulates a captured payment; returns a pending advisor-verification state
 * until a real payment provider SDK is wired via PAYMENT_API_KEY.
 */
export async function createPaymentIntentPlaceholder(payload: {
  bookingReference: string;
  estimatedTotalInr: number;
  customerEmail: string;
}) {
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
