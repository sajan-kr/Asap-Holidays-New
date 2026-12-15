import fs from 'fs';
import path from 'path';
import type { AuthUser } from './auth.ts';
import { config } from './config.ts';
import {
  SEED_BLOGS,
  SEED_BOOKING_REQUESTS,
  SEED_DESTINATIONS,
  SEED_ENQUIRIES,
  SEED_OFFERS,
  SEED_PACKAGES,
  type BlogRecord,
  type BookingRequestRecord,
  type DestinationRecord,
  type EnquiryRecord,
  type OfferRecord,
  type PackageRecord,
} from './seedData.ts';

export interface DatabaseSchema {
  destinations: DestinationRecord[];
  packages: PackageRecord[];
  offers: OfferRecord[];
  blogs: BlogRecord[];
  enquiries: EnquiryRecord[];
  bookings: BookingRequestRecord[];
  users: AuthUser[];
  adminBootstrapClaimed: boolean;
}

function createInitialDb(): DatabaseSchema {
  return {
    destinations: [...SEED_DESTINATIONS],
    packages: [...SEED_PACKAGES],
    offers: [...SEED_OFFERS],
    blogs: [...SEED_BLOGS],
    enquiries: [...SEED_ENQUIRIES],
    bookings: [...SEED_BOOKING_REQUESTS],
    users: [],
    adminBootstrapClaimed: false,
  };
}

class LocalJsonDatabase {
  private filePath: string;
  private state: DatabaseSchema;

  constructor(filePath: string) {
    this.filePath = filePath;
    this.state = this.loadOrInitialize();
  }

  private loadOrInitialize(): DatabaseSchema {
    try {
      fs.mkdirSync(path.dirname(this.filePath), { recursive: true });
      if (fs.existsSync(this.filePath)) {
        const raw = fs.readFileSync(this.filePath, 'utf8');
        const parsed = JSON.parse(raw) as Partial<DatabaseSchema>;
        const initial = createInitialDb();
        return {
          destinations: Array.isArray(parsed.destinations) && parsed.destinations.length ? parsed.destinations : initial.destinations,
          packages: Array.isArray(parsed.packages) && parsed.packages.length ? parsed.packages : initial.packages,
          offers: Array.isArray(parsed.offers) && parsed.offers.length ? parsed.offers : initial.offers,
          blogs: Array.isArray(parsed.blogs) && parsed.blogs.length ? parsed.blogs : initial.blogs,
          enquiries: Array.isArray(parsed.enquiries) ? parsed.enquiries : initial.enquiries,
          bookings: Array.isArray(parsed.bookings) ? parsed.bookings : initial.bookings,
          users: Array.isArray(parsed.users) ? parsed.users : [],
          adminBootstrapClaimed: Boolean(parsed.adminBootstrapClaimed),
        };
      }
    } catch {
      // Fall back to fresh seeded database if file is missing or unreadable
    }
    const fresh = createInitialDb();
    this.persistSync(fresh);
    return fresh;
  }

  private persistSync(nextState: DatabaseSchema) {
    fs.mkdirSync(path.dirname(this.filePath), { recursive: true });
    const tmpPath = `${this.filePath}.${process.pid}.tmp`;
    fs.writeFileSync(tmpPath, JSON.stringify(nextState, null, 2), 'utf8');
    fs.renameSync(tmpPath, this.filePath);
  }

  read(): DatabaseSchema {
    return this.state;
  }

  mutate<T>(updater: (db: DatabaseSchema) => T): T {
    const result = updater(this.state);
    this.persistSync(this.state);
    return result;
  }
}

export const db = new LocalJsonDatabase(config.dbFilePath);
