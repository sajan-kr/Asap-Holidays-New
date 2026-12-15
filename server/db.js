import fs from 'fs';
import path from 'path';
import { config } from './config.js';
import {
  SEED_BLOGS,
  SEED_BOOKING_REQUESTS,
  SEED_DESTINATIONS,
  SEED_ENQUIRIES,
  SEED_OFFERS,
  SEED_PACKAGES,
} from './seedData.js';

const CATALOG_VERSION = 4;

function createInitialDb() {
  return {
    catalogVersion: CATALOG_VERSION,
    destinations: [...SEED_DESTINATIONS],
    packages: [...SEED_PACKAGES],
    offers: [...SEED_OFFERS],
    blogs: [...SEED_BLOGS],
    enquiries: [...SEED_ENQUIRIES],
    bookings: [...SEED_BOOKING_REQUESTS],
    newsletterSubscribers: [],
    users: [],
    adminBootstrapClaimed: false,
  };
}

function refreshCatalogWithSeeds(existing = [], seeds = []) {
  const seedIds = new Set(seeds.map((s) => s.id));
  const seedSlugs = new Set(seeds.map((s) => s.slug).filter(Boolean));
  const customEntries = existing.filter(
    (item) => item && !seedIds.has(item.id) && (!item.slug || !seedSlugs.has(item.slug))
  );
  return [...seeds, ...customEntries];
}

class LocalJsonDatabase {
  constructor(filePath) {
    this.filePath = filePath;
    this.state = this.loadOrInitialize();
  }

  loadOrInitialize() {
    try {
      fs.mkdirSync(path.dirname(this.filePath), { recursive: true });
      if (fs.existsSync(this.filePath)) {
        const raw = fs.readFileSync(this.filePath, 'utf8');
        const parsed = JSON.parse(raw);
        const initial = createInitialDb();

        if (parsed.catalogVersion !== CATALOG_VERSION) {
          const upgraded = {
            catalogVersion: CATALOG_VERSION,
            destinations: refreshCatalogWithSeeds(parsed.destinations, SEED_DESTINATIONS),
            packages: refreshCatalogWithSeeds(parsed.packages, SEED_PACKAGES),
            offers: refreshCatalogWithSeeds(parsed.offers, SEED_OFFERS),
            blogs: refreshCatalogWithSeeds(parsed.blogs, SEED_BLOGS),
            enquiries: Array.isArray(parsed.enquiries) ? parsed.enquiries : initial.enquiries,
            bookings: Array.isArray(parsed.bookings) ? parsed.bookings : initial.bookings,
            newsletterSubscribers: Array.isArray(parsed.newsletterSubscribers)
              ? parsed.newsletterSubscribers
              : [],
            users: Array.isArray(parsed.users) ? parsed.users : [],
            adminBootstrapClaimed: Boolean(parsed.adminBootstrapClaimed),
          };
          this.persistSync(upgraded);
          return upgraded;
        }

        return {
          catalogVersion: CATALOG_VERSION,
          destinations:
            Array.isArray(parsed.destinations) && parsed.destinations.length
              ? parsed.destinations
              : initial.destinations,
          packages:
            Array.isArray(parsed.packages) && parsed.packages.length
              ? parsed.packages
              : initial.packages,
          offers:
            Array.isArray(parsed.offers) && parsed.offers.length
              ? parsed.offers
              : initial.offers,
          blogs:
            Array.isArray(parsed.blogs) && parsed.blogs.length
              ? parsed.blogs
              : initial.blogs,
          enquiries: Array.isArray(parsed.enquiries) ? parsed.enquiries : initial.enquiries,
          bookings: Array.isArray(parsed.bookings) ? parsed.bookings : initial.bookings,
          newsletterSubscribers: Array.isArray(parsed.newsletterSubscribers)
            ? parsed.newsletterSubscribers
            : [],
          users: Array.isArray(parsed.users) ? parsed.users : [],
          adminBootstrapClaimed: Boolean(parsed.adminBootstrapClaimed),
        };
      }
    } catch {
      // Fallback to fresh seeded DB
    }
    const fresh = createInitialDb();
    this.persistSync(fresh);
    return fresh;
  }

  persistSync(nextState) {
    fs.mkdirSync(path.dirname(this.filePath), { recursive: true });
    const tmpPath = `${this.filePath}.${process.pid}.tmp`;
    fs.writeFileSync(tmpPath, JSON.stringify(nextState, null, 2), 'utf8');
    fs.renameSync(tmpPath, this.filePath);
  }

  read() {
    return this.state;
  }

  mutate(updater) {
    const result = updater(this.state);
    this.persistSync(this.state);
    return result;
  }
}

export const db = new LocalJsonDatabase(config.dbFilePath);
