import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Compass,
  ShieldCheck,
  Sparkles,
  Star,
  Tag,
} from 'lucide-react';
import DestinationSearch from '../components/DestinationSearch';
import PackageCard from '../components/PackageCard';
import SmartImage from '../components/SmartImage';
import { ErrorState, LoadingGrid } from '../components/StateMessage';
import { useToast } from '../context/ToastContext';
import { useTravelData } from '../context/TravelDataContext';
import {
  SAMPLE_TESTIMONIALS,
  TOURISM_BOARD_PARTNERS,
  WHY_CHOOSE_POINTS,
} from '../data/staticContent';
import { useSeo } from '../hooks/useSeo';
import { formatInr } from '../services/api';
import './HomePage.css';

const VIBE_FILTERS = [
  { id: 'all', label: 'All Vibes' },
  { id: 'Honeymoon', label: 'Honeymoon' },
  { id: 'Family', label: 'Family' },
  { id: 'Adventure', label: 'Adventure' },
  { id: 'Cultural', label: 'Culture' },
  { id: 'Luxury', label: 'Luxury' },
  { id: 'domestic', label: 'India Escapes' },
];

export default function HomePage() {
  const { showToast } = useToast();
  const { destinations, packages, offers, loading, error, refreshCatalog } = useTravelData();

  useSeo({
    title: 'ASAP Holidays – Tailor-Made International & Domestic Travel Packages',
    description:
      'Plan tailor-made international and domestic holidays with ASAP Holidays. Explore Maldives, Bali, Switzerland, Greece, Dubai, and Kashmir packages.',
  });

  const [activeVibe, setActiveVibe] = useState('all');
  const [activeQuickSlug, setActiveQuickSlug] = useState('maldives');

  const favTrackRef = useRef(null);
  const topBookingsRef = useRef(null);
  const offersTrackRef = useRef(null);
  const partnersTrackRef = useRef(null);

  const scrollTrack = (ref, dir) => {
    if (!ref.current) return;
    const step = Math.max(280, Math.round(ref.current.clientWidth * 0.72));
    ref.current.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  const favouriteDestinations = useMemo(() => {
    const sorted = [...destinations].sort((a, b) => (b.trendingScore || 0) - (a.trendingScore || 0));
    return sorted.slice(0, 10);
  }, [destinations]);

  const topBookingDestinations = useMemo(() => {
    return destinations.filter((d) => Boolean(d.sampleRecentBookingsLabel)).slice(0, 8);
  }, [destinations]);

  const vibePackages = useMemo(() => {
    if (activeVibe === 'all') return packages.slice(0, 6);
    if (activeVibe === 'domestic') return packages.filter((p) => p.type === 'domestic').slice(0, 6);
    return packages.filter((p) => p.category === activeVibe).slice(0, 6);
  }, [packages, activeVibe]);

  const copyOfferCode = (code) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(code).catch(() => {});
    }
    showToast(`Offer code ${code} copied for your quote request.`, 'success');
  };

  return (
    <div className="home-page">
      {/* Hero Section: Centered headline + script accent + 54px rounded search bar */}
      <section className="pyt-hero">
        <div className="pyt-hero-media">
          <SmartImage
            src="/src/assets/images/hero_maldives_lagoon_1797352475012.jpg"
            alt="Overwater lagoon villas at sunset with ASAP Holidays"
            priority
          />
          <div className="pyt-hero-scrim" aria-hidden="true" />
        </div>

        <div className="asap-container pyt-hero-inner">
          <h1 className="pyt-hero-title">
            Tailor-made holidays{' '}
            <span className="pyt-hero-script">Planned by humans</span>
          </h1>
          <p className="pyt-hero-sub">
            100% customisable international &amp; domestic itineraries verified before you pay.
          </p>

          <div className="pyt-hero-search-wrap">
            <DestinationSearch variant="hero" placeholder="Search destinations, cities or themes..." />
          </div>

          <div className="pyt-hero-actions">
            <Link to="/customize-trip" className="pyt-hero-plan-link">
              <Sparkles size={15} />
              Start planning a custom trip
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* Section 1: Explore the world's favourites (Dark left chip column + horizontal 16:9 carousel) */}
      <section className="pyt-favourites">
        <div className="asap-container pyt-favourites-layout">
          <div className="pyt-favourites-sidebar">
            <span className="pyt-section-eyebrow">Curated Destinations</span>
            <h2>Explore the world&apos;s favourites</h2>
            <p>
              Pick a trending escape to inspect visa rules, ideal durations, and sample fares.
            </p>

            <div className="pyt-fav-chips">
              {favouriteDestinations.slice(0, 8).map((dest) => (
                <Link
                  key={dest.id}
                  to={`/destinations/${dest.slug}`}
                  className={`pyt-fav-chip ${activeQuickSlug === dest.slug ? 'is-active' : ''}`}
                  onMouseEnter={() => setActiveQuickSlug(dest.slug)}
                >
                  {dest.name.toUpperCase()}
                </Link>
              ))}
            </div>

            <Link to="/destinations" className="pyt-fav-all-link">
              Explore all {destinations.length} destinations
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="pyt-carousel-shell">
            <div className="pyt-carousel-controls-top">
              <button
                type="button"
                className="pyt-arrow-btn pyt-arrow-btn--dark"
                aria-label="Scroll favourite destinations left"
                onClick={() => scrollTrack(favTrackRef, -1)}
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                className="pyt-arrow-btn pyt-arrow-btn--dark"
                aria-label="Scroll favourite destinations right"
                onClick={() => scrollTrack(favTrackRef, 1)}
              >
                <ChevronRight size={18} />
              </button>
            </div>

            <div className="pyt-fav-track" ref={favTrackRef}>
              {favouriteDestinations.map((dest) => (
                <Link
                  key={dest.id}
                  to={`/destinations/${dest.slug}`}
                  className={`pyt-fav-card ${activeQuickSlug === dest.slug ? 'is-highlighted' : ''}`}
                >
                  <div className="pyt-fav-card-media">
                    <SmartImage src={dest.image} alt={`${dest.name} holiday destination`} />
                    <div className="pyt-fav-card-grad" aria-hidden="true" />
                    <span className="pyt-fav-card-badge">
                      {dest.type === 'domestic' ? 'India' : dest.region}
                    </span>
                  </div>
                  <div className="pyt-fav-card-body">
                    <div className="pyt-fav-card-row">
                      <strong>{dest.name}</strong>
                      <span className="tabular-nums">From {formatInr(dest.startingPriceInr)}</span>
                    </div>
                    <small>{dest.idealDuration} · {dest.bestTime}</small>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Why choose ASAP Holidays? (Soft mint tint proof pillars) */}
      <section className="pyt-why-section">
        <div className="asap-container">
          <div className="pyt-why-header">
            <div>
              <span className="asap-section-kicker">The ASAP Advantage</span>
              <h2 className="asap-section-title">Why choose ASAP Holidays?</h2>
            </div>
            <Link to="/about" className="asap-link-arrow">
              How our planning works
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="pyt-why-grid">
            {WHY_CHOOSE_POINTS.map((point) => (
              <div key={point.number} className="pyt-why-card">
                <div className="pyt-why-head">
                  <span className="pyt-why-num tabular-nums">{point.number}</span>
                  <ShieldCheck size={17} className="pyt-why-icon" aria-hidden="true" />
                </div>
                <h3>{point.title}</h3>
                <p>{point.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Top bookings (Horizontal carousel with sample recent booking counts) */}
      <section className="pyt-section">
        <div className="asap-container">
          <div className="pyt-section-header">
            <div>
              <h2 className="asap-section-title">Top bookings</h2>
              <p className="asap-section-subtitle">
                Sample ASAP Holidays booking activity from the last 30 days
              </p>
            </div>
            <div className="pyt-section-nav-group">
              <button
                type="button"
                className="pyt-arrow-btn"
                aria-label="Scroll top bookings left"
                onClick={() => scrollTrack(topBookingsRef, -1)}
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                className="pyt-arrow-btn"
                aria-label="Scroll top bookings right"
                onClick={() => scrollTrack(topBookingsRef, 1)}
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          <div className="pyt-horizontal-track" ref={topBookingsRef}>
            {topBookingDestinations.map((dest) => (
              <Link key={dest.id} to={`/destinations/${dest.slug}`} className="pyt-booking-card">
                <div className="pyt-booking-media">
                  <SmartImage src={dest.image} alt={dest.name} />
                </div>
                <div className="pyt-booking-body">
                  <h3>{dest.name}</h3>
                  <p className="pyt-booking-sample">{dest.sampleRecentBookingsLabel}</p>
                  <div className="pyt-booking-price tabular-nums">
                    From {formatInr(dest.startingPriceInr)} <span>per person (sample)</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Offers for you (Horizontal promo carousel with copyable coupon codes) */}
      <section className="pyt-section pyt-section--light">
        <div className="asap-container">
          <div className="pyt-section-header">
            <div>
              <h2 className="asap-section-title">Offers for you</h2>
              <p className="asap-section-subtitle">
                Apply a sample promotional code on your booking request or custom trip builder
              </p>
            </div>
            <div className="pyt-section-nav-group">
              <button
                type="button"
                className="pyt-arrow-btn"
                aria-label="Scroll offers left"
                onClick={() => scrollTrack(offersTrackRef, -1)}
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                className="pyt-arrow-btn"
                aria-label="Scroll offers right"
                onClick={() => scrollTrack(offersTrackRef, 1)}
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          <div className="pyt-offers-track" ref={offersTrackRef}>
            {offers.map((offer) => (
              <div key={offer.id} className="pyt-offer-card">
                <div className="pyt-offer-top">
                  <span className="pyt-offer-badge">{offer.discountLabel}</span>
                  <button
                    type="button"
                    className="pyt-offer-code-btn"
                    onClick={() => copyOfferCode(offer.code)}
                  >
                    <Tag size={13} />
                    {offer.code}
                  </button>
                </div>
                <h3>{offer.title}</h3>
                <p>{offer.subtitle}</p>
                <div className="pyt-offer-meta tabular-nums">
                  Min. estimate {formatInr(offer.minBookingInr)} · Valid till {offer.validTill}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Explore as per your vibe (Interactive category pills + filtered curated packages) */}
      <section className="pyt-section">
        <div className="asap-container">
          <div className="pyt-section-header">
            <div>
              <h2 className="asap-section-title">Explore as per your vibe</h2>
              <p className="asap-section-subtitle">
                Switch travel styles to preview sample itineraries tailored to your pace
              </p>
            </div>
            <Link to="/packages" className="asap-link-arrow">
              Browse all {packages.length} packages
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="pyt-vibe-pills" role="tablist" aria-label="Travel vibes">
            {VIBE_FILTERS.map((vibe) => (
              <button
                key={vibe.id}
                type="button"
                role="tab"
                aria-selected={activeVibe === vibe.id}
                className={`pyt-vibe-pill ${activeVibe === vibe.id ? 'is-active' : ''}`}
                onClick={() => setActiveVibe(vibe.id)}
              >
                {vibe.label}
              </button>
            ))}
          </div>

          {loading ? (
            <LoadingGrid count={6} />
          ) : error ? (
            <ErrorState message={error} onRetry={refreshCatalog} />
          ) : (
            <div className="pyt-vibe-grid">
              {vibePackages.map((pkg) => (
                <PackageCard key={pkg.id} pkg={pkg} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Section 6: TOURISM BOARD PARTNERS */}
      <section className="pyt-section pyt-section--light">
        <div className="asap-container">
          <div className="pyt-section-header">
            <div>
              <h2 className="pyt-uppercase-heading">TOURISM BOARD PARTNERS</h2>
              <p className="asap-section-subtitle">
                Curated destination routes built around official seasonal highlights
              </p>
            </div>
            <div className="pyt-section-nav-group">
              <button
                type="button"
                className="pyt-arrow-btn"
                aria-label="Scroll tourism partners left"
                onClick={() => scrollTrack(partnersTrackRef, -1)}
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                className="pyt-arrow-btn"
                aria-label="Scroll tourism partners right"
                onClick={() => scrollTrack(partnersTrackRef, 1)}
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          <div className="pyt-partners-track" ref={partnersTrackRef}>
            {TOURISM_BOARD_PARTNERS.map((partner) => (
              <Link key={partner.id} to={`/destinations/${partner.slug}`} className="pyt-partner-card">
                <div className="pyt-partner-kicker">{partner.tagline}</div>
                <h3>{partner.board}</h3>
                <p>{partner.focus}</p>
                <span className="pyt-partner-link">
                  Explore packages <ArrowRight size={13} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7: REAL TRIPS, REAL PEOPLE (Dark band with sample traveller review cards) */}
      <section className="pyt-real-trips">
        <div className="asap-container">
          <div className="pyt-real-trips-head">
            <h2 className="pyt-real-trips-title">REAL TRIPS, REAL PEOPLE</h2>
            <p>
              Sample traveller stories showing how ASAP Holidays sequences flights, transfers, and stays.
            </p>
          </div>

          <div className="pyt-stories-grid">
            {SAMPLE_TESTIMONIALS.map((story) => (
              <article key={story.id} className="pyt-story-card">
                <div className="pyt-story-rating">
                  <Star size={14} fill="currentColor" />
                  <span className="tabular-nums">{story.rating}</span>
                  <span aria-hidden="true">·</span>
                  <span>{story.trip}</span>
                </div>
                <blockquote>“{story.quote}”</blockquote>
                <div className="pyt-story-footer">
                  <strong>{story.name}</strong>
                  <span>{story.city} · Sample Verified Review</span>
                </div>
              </article>
            ))}
          </div>

          <div className="pyt-real-trips-cta">
            <Link to="/customize-trip" className="asap-btn asap-btn--primary">
              <Compass size={16} />
              Customize Your Trip Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
