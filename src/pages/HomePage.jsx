import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Compass,
  FileCheck2,
  Headphones,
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
  HOMEPAGE_FAQS,
  SAMPLE_TESTIMONIALS,
  TRUST_HIGHLIGHTS,
  WHY_CHOOSE_POINTS,
} from '../data/staticContent';
import { useSeo } from '../hooks/useSeo';
import { formatInr } from '../services/api';
import './HomePage.css';

const HERO_SLIDES = [
  {
    id: 'slide-maldives',
    src: '/src/assets/images/hero_maldives_lagoon_1797352475012.jpg',
    alt: 'Overwater turquoise lagoon villas in Maldives',
    caption: 'Maldives · Overwater Lagoons',
    slug: 'maldives',
  },
  {
    id: 'slide-swiss',
    src: '/src/assets/images/dest_swiss_alps_1797352475388.jpg',
    alt: 'Alpine train winding through Swiss valleys',
    caption: 'Switzerland · Scenic Rail Journeys',
    slug: 'switzerland',
  },
  {
    id: 'slide-santorini',
    src: '/src/assets/images/dest_santorini_sunset_1797352475397.jpg',
    alt: 'Caldera sunset terraces overlooking the Aegean Sea in Santorini',
    caption: 'Greece · Aegean Caldera Escapes',
    slug: 'greece',
  },
];

const PACKAGE_TABS = [
  { id: 'all', label: 'Bestselling' },
  { id: 'Honeymoon', label: 'Honeymoon' },
  { id: 'Family', label: 'Family' },
  { id: 'Group Tours', label: 'Group Tours' },
  { id: 'Luxury', label: 'Luxury' },
  { id: 'Cruise', label: 'Cruises' },
];

const TRAVEL_STYLES = [
  {
    title: 'Honeymoon & Romance',
    summary: 'Overwater pool villas, sunset dinners, and unhurried private island pacing.',
    to: '/honeymoon-packages',
    image: '/src/assets/images/hero_maldives_lagoon_1797352475012.jpg',
  },
  {
    title: 'Family Vacations',
    summary: 'Multi-generational comfort, central stays, and pre-booked attraction passes.',
    to: '/family-packages',
    image: '/src/assets/images/dest_dubai_desert_1797352476527.jpg',
  },
  {
    title: 'Guided Group Tours',
    summary: 'Fixed-departure circuits with veteran tour directors and luxury coaches.',
    to: '/group-tours',
    image: '/src/assets/images/dest_europe_paris_1797356484431.jpg',
  },
  {
    title: 'Luxury Experiences',
    summary: '5-star heritage palaces, boutique chalets, and chauffeur-driven city hops.',
    to: '/luxury-holidays',
    image: '/src/assets/images/dest_santorini_sunset_1797352475397.jpg',
  },
  {
    title: 'Ocean & Coastal Cruises',
    summary: 'Balcony ocean staterooms with full-board dining and curated port shore days.',
    to: '/cruise-holidays',
    image: '/src/assets/images/dest_ocean_cruise_1797359723118.jpg',
  },
  {
    title: 'Adventure & Culture',
    summary: 'Alpine passes, coral snorkelling, ancient temples, and culinary trails.',
    to: '/packages?category=Adventure',
    image: '/src/assets/images/dest_turkey_cappadocia_1797359722518.jpg',
  },
];

const TRUST_ICONS = [Compass, ShieldCheck, FileCheck2, Headphones];

export default function HomePage() {
  const { showToast } = useToast();
  const { destinations, packages, offers, blogs, loading, error, refreshCatalog } = useTravelData();

  useSeo({
    title: 'ASAP Holidays – Your Dream Holiday. Beautifully Planned.',
    description:
      'Discover extraordinary destinations, personalized itineraries, transparent sample fares, and dedicated travel assistance with ASAP Holidays.',
  });

  const [heroIndex, setHeroIndex] = useState(0);
  const [activeTab, setActiveTab] = useState('all');
  const [openFaqIdx, setOpenFaqIdx] = useState(0);

  const intlEditorial = useMemo(() => {
    return destinations
      .filter((d) => d.type === 'international')
      .sort((a, b) => (b.trendingScore || 0) - (a.trendingScore || 0))
      .slice(0, 6);
  }, [destinations]);

  const domesticEditorial = useMemo(() => {
    return destinations
      .filter((d) => d.type === 'domestic')
      .sort((a, b) => (b.trendingScore || 0) - (a.trendingScore || 0))
      .slice(0, 5);
  }, [destinations]);

  const featuredPackages = useMemo(() => {
    const list =
      activeTab === 'all'
        ? [...packages].sort((a, b) => (b.popularityScore || 0) - (a.popularityScore || 0))
        : packages.filter((p) => p.category === activeTab);
    return list.slice(0, 8);
  }, [packages, activeTab]);

  const honeymoonPackages = useMemo(
    () => packages.filter((p) => p.category === 'Honeymoon').slice(0, 4),
    [packages]
  );

  const luxuryPackages = useMemo(
    () => packages.filter((p) => p.category === 'Luxury').slice(0, 4),
    [packages]
  );

  const leadBlog = blogs[0] || null;
  const secondaryBlogs = blogs.slice(1, 4);

  const copyOfferCode = (code) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(code).catch(() => {});
    }
    showToast(`Promo code ${code} copied for your holiday quote.`, 'success');
  };

  const currentSlide = HERO_SLIDES[heroIndex] || HERO_SLIDES[0];

  const handleSlideStep = (delta) => {
    setHeroIndex((prev) => (prev + delta + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  return (
    <div className="home-page">
      {/* 2 & 3. Immersive Hero Section + Floating Search Panel */}
      <section className="hero-editorial">
        <div className="hero-media-frame">
          <SmartImage src={currentSlide.src} alt={currentSlide.alt} priority />
          <div className="hero-contrast-scrim" aria-hidden="true" />
        </div>

        <div className="asap-container hero-content-wrap">
          <div className="hero-top-grid">
            <div className="hero-copy-block">
              <div className="hero-kicker">Tailor-Made International &amp; India Holidays</div>
              <h1>Extraordinary Journeys. Effortlessly Planned.</h1>
              <p>
                Discover personalized holidays, remarkable destinations and seamless travel
                experiences with ASAP Holidays.
              </p>

              <div className="hero-cta-row">
                <Link to="/customize-trip" className="asap-btn asap-btn--primary">
                  <Sparkles size={15} aria-hidden="true" />
                  Plan My Holiday
                </Link>
                <Link to="/packages" className="hero-ghost-btn">
                  Explore {packages.length}+ Packages
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>

              <div className="hero-trust-inline">
                <span>42 Global &amp; India Destinations</span>
                <span aria-hidden="true">·</span>
                <span>Custom Flight &amp; Stay Pacing</span>
                <span aria-hidden="true">·</span>
                <span>Advisor Verification Before Payment</span>
              </div>
            </div>

            <div className="hero-slide-controls" aria-label="Hero showcase navigation">
              <Link to={`/destinations/${currentSlide.slug}`} className="hero-slide-caption">
                Featured: <strong>{currentSlide.caption}</strong> →
              </Link>
              <div className="hero-slide-btns">
                <button
                  type="button"
                  aria-label="Previous destination backdrop"
                  onClick={() => handleSlideStep(-1)}
                >
                  <ChevronLeft size={16} />
                </button>
                <span className="tabular-nums">
                  {heroIndex + 1} / {HERO_SLIDES.length}
                </span>
                <button
                  type="button"
                  aria-label="Next destination backdrop"
                  onClick={() => handleSlideStep(1)}
                >
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </div>

          <div className="hero-floating-search">
            <DestinationSearch variant="advanced" />
          </div>
        </div>
      </section>

      {/* 4. Business Trust Indicators */}
      <section className="trust-strip-section">
        <div className="asap-container trust-strip-grid">
          {TRUST_HIGHLIGHTS.map((item, idx) => {
            const Icon = TRUST_ICONS[idx % TRUST_ICONS.length];
            return (
              <div key={item.title} className="trust-strip-item">
                <div className="trust-strip-icon">
                  <Icon size={18} aria-hidden="true" />
                </div>
                <div>
                  <strong>{item.title}</strong>
                  <p>{item.detail}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. Trending International Destinations (Tourlane-inspired Editorial Mosaic) */}
      <section className="asap-section">
        <div className="asap-container">
          <div className="asap-section-header">
            <div>
              <div className="asap-section-kicker">Global Horizon</div>
              <h2 className="asap-section-title">Trending International Destinations</h2>
              <p className="asap-section-subtitle">
                Editorial picks combining island sanctuaries, scenic European rail routes, and vibrant Asian cities.
              </p>
            </div>
            <Link to="/international-holidays" className="asap-link-arrow">
              All International Destinations
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="intl-editorial-mosaic">
            {intlEditorial.map((dest, idx) => {
              const slotClass =
                idx === 0
                  ? 'is-featured'
                  : idx === 1 || idx === 2
                  ? 'is-portrait'
                  : 'is-landscape';
              return (
                <Link
                  key={dest.id}
                  to={`/destinations/${dest.slug}`}
                  className={`editorial-dest-card ${slotClass}`}
                >
                  <SmartImage src={dest.image} alt={`${dest.name}, ${dest.country}`} />
                  <div className="editorial-dest-scrim" aria-hidden="true" />
                  <div className="editorial-dest-content">
                    <div className="editorial-dest-meta">
                      {dest.country} · {dest.idealDuration}
                    </div>
                    <h3>{dest.name}</h3>
                    <div className="editorial-dest-bottom">
                      <span className="tabular-nums">From {formatInr(dest.startingPriceInr)}</span>
                      <span className="editorial-dest-link">
                        Explore Destination <ArrowRight size={14} />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Bestselling Holiday Packages */}
      <section className="asap-section asap-section--muted">
        <div className="asap-container">
          <div className="asap-section-header">
            <div>
              <div className="asap-section-kicker">Curated Packages</div>
              <h2 className="asap-section-title">Bestselling Holiday Packages</h2>
              <p className="asap-section-subtitle">
                Transparent per-person sample fares across curated stays, guided tours, and custom itineraries.
              </p>
            </div>
            <Link to="/packages" className="asap-link-arrow">
              View all {packages.length} packages
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="home-tabs-row" role="tablist" aria-label="Package style tabs">
            {PACKAGE_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                className={`home-tab-btn ${activeTab === tab.id ? 'is-active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {loading ? (
            <LoadingGrid count={8} />
          ) : error ? (
            <ErrorState message={error} onRetry={refreshCatalog} />
          ) : (
            <div className="home-pkg-grid">
              {featuredPackages.map((pkg) => (
                <PackageCard key={pkg.id} pkg={pkg} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 7. Exclusive Travel Offers */}
      <section className="asap-section asap-section--warm offers-band">
        <div className="asap-container">
          <div className="asap-section-header">
            <div>
              <div className="asap-section-kicker">Seasonal Savings</div>
              <h2 className="asap-section-title">Exclusive Travel Offers</h2>
              <p className="asap-section-subtitle">
                Copy any sample promotional code to include with your booking request or custom trip quote.
              </p>
            </div>
            <Link to="/deals" className="asap-link-arrow">
              View all {offers.length} travel deals
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="home-offers-grid">
            {offers.slice(0, 4).map((offer) => (
              <div key={offer.id} className="home-offer-card">
                <div className="home-offer-top">
                  <span className="home-offer-discount">{offer.discountLabel}</span>
                  <button
                    type="button"
                    className="home-offer-code"
                    onClick={() => copyOfferCode(offer.code)}
                  >
                    <Tag size={13} aria-hidden="true" />
                    {offer.code}
                  </button>
                </div>
                <h3>{offer.title}</h3>
                <p>{offer.subtitle}</p>
                <div className="home-offer-meta tabular-nums">
                  Min. estimate {formatInr(offer.minBookingInr)} · Valid till {offer.validTill}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Explore India (Distinct Split Editorial Layout) */}
      <section className="asap-section">
        <div className="asap-container explore-india-split">
          <div className="explore-india-intro">
            <div className="asap-section-kicker">Domestic Escapes</div>
            <h2 className="asap-section-title">Explore India</h2>
            <p className="asap-section-subtitle">
              From Kashmir alpine meadows and heritage Rajasthan forts to Kerala backwaters and Andaman coral lagoons.
            </p>

            <ul className="explore-india-index">
              {domesticEditorial.map((dest) => (
                <li key={dest.id}>
                  <Link to={`/destinations/${dest.slug}`}>
                    <span>{dest.name}</span>
                    <em className="tabular-nums">From {formatInr(dest.startingPriceInr)}</em>
                  </Link>
                </li>
              ))}
            </ul>

            <Link to="/domestic-holidays" className="asap-btn asap-btn--secondary">
              View All India Packages
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="explore-india-grid">
            {domesticEditorial.map((dest, idx) => (
              <Link
                key={dest.id}
                to={`/destinations/${dest.slug}`}
                className={`editorial-dest-card ${idx === 0 ? 'is-india-lead' : 'is-landscape'}`}
              >
                <SmartImage src={dest.image} alt={`${dest.name} holiday escape`} />
                <div className="editorial-dest-scrim" aria-hidden="true" />
                <div className="editorial-dest-content">
                  <div className="editorial-dest-meta">
                    {dest.region} · {dest.idealDuration}
                  </div>
                  <h3>{dest.name}</h3>
                  <div className="editorial-dest-bottom">
                    <span className="tabular-nums">From {formatInr(dest.startingPriceInr)}</span>
                    <span className="editorial-dest-link">
                      Explore Destination <ArrowRight size={14} />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Holidays by Travel Style */}
      <section className="asap-section asap-section--muted">
        <div className="asap-container">
          <div className="asap-section-header">
            <div>
              <div className="asap-section-kicker">Tailored Experiences</div>
              <h2 className="asap-section-title">Holidays by Travel Style</h2>
              <p className="asap-section-subtitle">
                Choose the pace, hotel character, and group format that matches how you love to travel.
              </p>
            </div>
          </div>

          <div className="travel-styles-grid">
            {TRAVEL_STYLES.map((style) => (
              <Link key={style.title} to={style.to} className="travel-style-card">
                <div className="travel-style-thumb">
                  <SmartImage src={style.image} alt={style.title} />
                </div>
                <div className="travel-style-body">
                  <h3>{style.title}</h3>
                  <p>{style.summary}</p>
                  <span className="travel-style-cta">
                    Explore style <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Honeymoon and Romantic Escapes */}
      <section className="asap-section asap-section--warm">
        <div className="asap-container">
          <div className="asap-section-header">
            <div>
              <div className="asap-section-kicker">For Couples</div>
              <h2 className="asap-section-title">Honeymoon &amp; Romantic Escapes</h2>
              <p className="asap-section-subtitle">
                Unhurried island villas, scenic cliffside terraces, and private transfers crafted for two.
              </p>
            </div>
            <Link to="/honeymoon-packages" className="asap-link-arrow">
              All Honeymoon Packages
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="home-pkg-grid">
            {honeymoonPackages.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
        </div>
      </section>

      {/* 11. Luxury Travel Experiences (Dark Editorial Contrast Band) */}
      <section className="asap-section luxury-contrast-band">
        <div className="asap-container">
          <div className="asap-section-header">
            <div>
              <div className="asap-section-kicker" style={{ color: '#ffb866' }}>Signature Collection</div>
              <h2 className="asap-section-title" style={{ color: '#ffffff' }}>
                Luxury Travel Experiences
              </h2>
              <p className="asap-section-subtitle" style={{ color: '#cbd5e1' }}>
                Handpicked 5-star suites, private seaplane or chauffeur transfers, and concierge sightseeing.
              </p>
            </div>
            <Link to="/luxury-holidays" className="asap-link-arrow" style={{ color: '#ffffff' }}>
              Explore Luxury Collection
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="home-pkg-grid">
            {luxuryPackages.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
        </div>
      </section>

      {/* 12. Personalized Holiday Planning Studio */}
      <section className="asap-section">
        <div className="asap-container planner-studio-grid">
          <div className="planner-studio-media">
            <SmartImage
              src="/src/assets/images/dest_bali_terraces_1797352477072.jpg"
              alt="Custom Bali terrace holiday itinerary planning"
            />
          </div>

          <div className="planner-studio-copy">
            <div className="asap-section-kicker">Interactive Trip Builder</div>
            <h2 className="asap-section-title">Personalized Holiday Planning, Step by Step</h2>
            <p className="asap-section-subtitle">
              Build your custom holiday around your departure city, travel dates, stay category, and
              favourite experiences—and review an instant sample budget before talking to an advisor.
            </p>

            <div className="planner-studio-list">
              <div>
                <strong className="tabular-nums">01. Route &amp; Dates</strong>
                <span>Choose destinations, flights hub, duration, and adult/child travellers.</span>
              </div>
              <div>
                <strong className="tabular-nums">02. Stays &amp; Activities</strong>
                <span>Select 3-Star to 5-Star resorts, pacing preferences, and must-do experiences.</span>
              </div>
              <div>
                <strong className="tabular-nums">03. Advisor Verification</strong>
                <span>Receive live flight &amp; hotel availability verification with zero card charges.</span>
              </div>
            </div>

            <div className="planner-studio-actions">
              <Link to="/customize-trip" className="asap-btn asap-btn--primary">
                Launch Trip Customizer
                <ArrowRight size={15} />
              </Link>
              <Link to="/visa-services" className="asap-btn asap-btn--outline">
                Check Visa Guidelines
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 13. Why Travel With ASAP Holidays */}
      <section className="asap-section asap-section--muted">
        <div className="asap-container">
          <div className="asap-section-header">
            <div>
              <div className="asap-section-kicker">The ASAP Standard</div>
              <h2 className="asap-section-title">Why Travel With ASAP Holidays</h2>
            </div>
            <Link to="/about-us" className="asap-link-arrow">
              About ASAP Holidays
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="why-pillars-grid">
            {WHY_CHOOSE_POINTS.map((point) => (
              <div key={point.number} className="why-pillar-item">
                <span className="why-pillar-num tabular-nums">{point.number}</span>
                <h3>{point.title}</h3>
                <p>{point.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 14. Customer Travel Stories */}
      <section id="reviews" className="asap-section">
        <div className="asap-container">
          <div className="asap-section-header">
            <div>
              <div className="asap-section-kicker">Traveller Feedback</div>
              <h2 className="asap-section-title">Customer Travel Stories</h2>
              <p className="asap-section-subtitle">
                Clearly labeled sample customer reviews illustrating how ASAP Holidays coordinates multi-city routes.
              </p>
            </div>
          </div>

          <div className="stories-editorial-grid">
            {SAMPLE_TESTIMONIALS.slice(0, 6).map((story) => (
              <article key={story.id} className="story-editorial-card">
                <div className="story-editorial-top">
                  <span className="story-stars tabular-nums">
                    <Star size={14} fill="currentColor" aria-hidden="true" />
                    {story.rating}
                  </span>
                  <span className="story-trip-name">{story.trip}</span>
                </div>
                <blockquote>“{story.quote}”</blockquote>
                <div className="story-author-line">
                  <strong>{story.name}</strong>
                  <span>{story.city} · Sample Customer Review</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 15. Travel Inspiration and Blogs (Asymmetric Editorial Magazine Layout) */}
      <section className="asap-section asap-section--muted">
        <div className="asap-container">
          <div className="asap-section-header">
            <div>
              <div className="asap-section-kicker">Field Notes</div>
              <h2 className="asap-section-title">Travel Inspiration &amp; Blogs</h2>
              <p className="asap-section-subtitle">
                Destination guides, scenic rail tips, and seasonal calendars prepared by travel planners.
              </p>
            </div>
            <Link to="/blog" className="asap-link-arrow">
              Read all {blogs.length} articles
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="blog-editorial-grid">
            {leadBlog && (
              <Link to={`/blog/${leadBlog.slug}`} className="blog-lead-card">
                <div className="blog-lead-media">
                  <SmartImage src={leadBlog.image} alt={leadBlog.title} />
                </div>
                <div className="blog-lead-body">
                  <div className="blog-meta-line">
                    <span>{leadBlog.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{leadBlog.readTime}</span>
                  </div>
                  <h3>{leadBlog.title}</h3>
                  <p>{leadBlog.excerpt}</p>
                  <span className="blog-read-more">
                    Read travel guide <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            )}

            <div className="blog-side-stack">
              {secondaryBlogs.map((blog) => (
                <Link key={blog.id} to={`/blog/${blog.slug}`} className="blog-row-card">
                  <div className="blog-row-media">
                    <SmartImage src={blog.image} alt={blog.title} />
                  </div>
                  <div className="blog-row-body">
                    <div className="blog-meta-line">
                      <span>{blog.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{blog.readTime}</span>
                    </div>
                    <h3>{blog.title}</h3>
                    <p>{blog.excerpt}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 16. Frequently Asked Questions */}
      <section id="faqs" className="asap-section">
        <div className="asap-container faq-split-grid">
          <div className="faq-intro-col">
            <div className="asap-section-kicker">Helpful Answers</div>
            <h2 className="asap-section-title">Frequently Asked Questions</h2>
            <p className="asap-section-subtitle">
              Clear answers on sample pricing, custom itineraries, visa documentation, and live quote verification.
            </p>
            <div style={{ marginTop: '20px' }}>
              <Link to="/contact-us" className="asap-btn asap-btn--outline asap-btn--sm">
                Ask a Question
              </Link>
            </div>
          </div>

          <div className="faq-accordion-col">
            {HOMEPAGE_FAQS.map((faq, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div key={faq.q} className={`home-faq-item ${isOpen ? 'is-open' : ''}`}>
                  <button
                    type="button"
                    className="home-faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIdx(isOpen ? -1 : idx)}
                  >
                    <span>{faq.q}</span>
                    <ChevronDown size={17} />
                  </button>
                  {isOpen && <p className="home-faq-answer">{faq.a}</p>}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
