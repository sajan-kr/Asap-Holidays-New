import crypto from 'crypto';
import path from 'path';

const WORKSPACE_ROOT = process.cwd();
const DATA_DIR = path.resolve(WORKSPACE_ROOT, 'data');

function resolveSafeDbPath(rawPath: string | undefined): string {
  const candidate = rawPath && rawPath.trim() ? rawPath.trim() : './data/asap-holidays.json';
  const resolved = path.resolve(WORKSPACE_ROOT, candidate);
  if (!resolved.startsWith(DATA_DIR + path.sep) && resolved !== path.join(DATA_DIR, 'asap-holidays.json')) {
    return path.join(DATA_DIR, 'asap-holidays.json');
  }
  return resolved;
}

const EPHEMERAL_SESSION_SECRET = crypto.randomBytes(32).toString('hex');

export const config = {
  port: Number(process.env.PORT) || 3000,
  nodeEnv: process.env.NODE_ENV || 'development',
  dbMode: process.env.DB_MODE === 'postgres' && process.env.DATABASE_URL ? 'postgres' : 'local',
  dbFilePath: resolveSafeDbPath(process.env.DB_FILE_PATH),
  dataDir: DATA_DIR,
  databaseUrlConfigured: Boolean(process.env.DATABASE_URL && process.env.DATABASE_URL.trim()),
  sessionSecret:
    process.env.SESSION_SECRET && process.env.SESSION_SECRET.trim().length >= 16
      ? process.env.SESSION_SECRET.trim()
      : EPHEMERAL_SESSION_SECRET,
  adminPasscode: process.env.ADMIN_PASSCODE ? process.env.ADMIN_PASSCODE.trim() : '',
  whatsappNumber: process.env.WHATSAPP_BUSINESS_NUMBER || '919820012345',
  integrations: {
    paymentProvider: process.env.PAYMENT_PROVIDER || 'stripe_or_razorpay',
    paymentConfigured: Boolean(process.env.PAYMENT_API_KEY && process.env.PAYMENT_API_KEY.trim()),
    hotelApiConfigured: Boolean(
      process.env.HOTEL_INVENTORY_API_KEY && process.env.HOTEL_INVENTORY_API_KEY.trim()
    ),
    flightApiConfigured: Boolean(
      process.env.FLIGHT_NDC_API_KEY && process.env.FLIGHT_NDC_API_KEY.trim()
    ),
  },
};
