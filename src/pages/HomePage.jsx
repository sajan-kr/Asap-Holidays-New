import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Compass,
  ShieldCheck,
  Sparkles,
  Star,
  Tag,
} from 'lucide-react';
import DestinationCard from '../components/DestinationCard';
import DestinationSearch from '../components/DestinationSearch';
import PackageCard from '../components/PackageCard';
import SmartImage from '../components/SmartImage';
import { ErrorState, LoadingGrid } from '../components/StateMessage';
import { useTravelData } from '../context/TravelDataContext';
import { useToast } from '../context/ToastContext';
import {
  BUDGET_BRACKETS,
  HOMEPAGE_FAQS,
  SAMPLE_TESTIMONIALS,
  SEASONAL_RECOMMENDATIONS,
  TRAVEL_CATEGORIES,
  TRUST_HIGHLIGHTS,
  WHY_CHOOSE_POINTS,
} from '../data/staticContent';
import { useSeo } from '../hooks/useSeo';
import { formatInr } from '../services/api';
import './HomePage.css';

export default function HomePage() {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const { destinations, packages, offers, blogs, loading, error, refreshCatalog } = useTravelData();

  useSeo({
    title: 'ASAP Holidays – Tailor-Made International & Domestic Travel Packages',
    description:
      'Discover custom international and domestic holidays with ASAP Holidays. Explore Maldives, Bali, Switzerland, Greece, Dubai, and Kashmir packages.',
  });

  const [activeCategory, setActiveCategory] = useState('all');
  const [activeBudgetId, setActiveBudgetId] = useState(BUDGET_BRACKETS[1].id);
  const [activeSeasonIndex, setActiveSeasonIndex] = useState(0);
  const [testimonialIndex, setTestimonialIndex] = useState(0);
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const featuredInternational = useMemo(() => {
    const intl = packages.filter((p) => p.type === 'international');
    const filtered =
      activeCategory === 'all' ? intl : intl.filter((p) => p.category === activeCategory);
    return (filtered.length ? filtered : intl).slice(0, 6);
  }, [packages, activeCategory]);

  const creativeGridDestinations = useMemo(
    () => destinations.filter((d) => d.featured).slice(0, 6),
    [destinations]
  );

  const selectedBudget =
    BUDGET_BRACKETS.find((b) => b.id === activeBudgetId) || BUDGET_BRACKETS[0];

  const budgetPackages = useMemo(
    () =>
      packages
        .filter(
          (p) =>
            p.samplePriceInr >= selectedBudget.min && p.samplePriceInr <= selectedBudget.max
        )
        .slice(0, 3),
    [packages, selectedBudget]
  );

  const trendingHoneymoonFamily = useMemo(() => {
    const honey = packages.filter((p) => p.category === 'Honeymoon').slice(0, 3);
    const family = packages.filter((p) => p.category === 'Family').slice(0, 3);
    return [...honey, ...family].slice(0, 6);
  }, [packages]);

  const domesticPackages = useMemo(
    () => packages.filter((p) => p.type === 'domestic').slice(0, 6),
    [packages]
  );

  const specialtyCategories = useMemo(
    () => [
      {
        title: 'Adventure & Islands',
        subtitle: 'Reef dives, mountain trails, and scenic alpine passes',
        filter: 'Adventure',
        packages: packages.filter((p) => p.category === 'Adventure').slice(0, 2),
      },
      {
        title: 'Luxury Suites & Villas',
        subtitle: 'Seaplane water villas, first-class rail, and palace hotels',
        filter: 'Luxury',
        packages: packages.filter((p) => p.category === 'Luxury').slice(0, 2),
      },
      {
        title: 'Cultural & Heritage Trails',
        subtitle: 'Historic quarters, river cruises, and local culinary routes',
        filter: 'Cultural',
        packages: packages.filter((p) => p.category === 'Cultural').slice(0, 2),
      },
    ],
    [packages]
  );

  const activeSeason = SEASONAL_RECOMMENDATIONS[activeSeasonIndex];
  const seasonalDestinations = useMemo(
    () => destinations.filter((d) => activeSeason.destinations.includes(d.slug)).slice(0, 4),
    [destinations, activeSeason]
  );

  const currentTestimonial = SAMPLE_TESTIMONIALS[testimonialIndex];

  const copyOfferCode = (code) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(code).catch(() => {});
    }
    showToast(`Offer code ${code} copied for your quote request.`, 'success');
  };

  return (
    <div className="home-page">
      {/* 1 & 2 & 3 & 4: Immersive Hero + Autocomplete Search + Start Planning CTA */}
      <section className="home-hero">
        <div className="home-hero-bg">
          <SmartImage
            src="/src/assets/images/hero_maldives_lagoon_1797352475012.jpg"
            alt="Overwater lagoon villas at sunset with ASAP Holidays"
            priority
          />
          <div className="home-hero-scrim" aria-hidden="true" />
        </div>

        <div className="asap-container home-hero-content">
          <div className="home-hero-copy">
            <div className="home-hero-kicker">Tailor-made holidays · International &amp; Domestic</div>
            <h1 className="home-hero-title">
              Design holidays built around how you actually want to travel.
            </h1>
            <p className="home-hero-subtitle">
              Browse 30+ customizable itineraries across 16 destinations, adjust stays and pacing
              in real time, and verify live inventory before paying a rupee.
            </p>

            <div className="home-hero-search-row">
              <DestinationSearch variant="hero" />
              <Link to="/customize-trip" className="asap-btn asap-btn--secondary home-hero-plan-btn">
                <Sparkles size={16} />
                Start Planning
              </Link>
            </div>

            <div className="home-hero-quick-links">
              <span>Popular now:</span>
              <Link to="/destinations/maldives">Maldives</Link>
              <Link to="/destinations/bali">Bali</Link>
              <Link to="/destinations/switzerland">Switzerland</Link>
              <Link to="/destinations/kashmir">Kashmir</Link>
              <Link to="/destinations/dubai">Dubai</Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5: Interactive Travel Category Chips */}
      <section className="home-category-bar">
        <div className="asap-container home-category-bar-inner">
          <div className="home-category-chips" role="tablist" aria-label="Travel categories">
            {TRAVEL_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeCategory === cat.id}
                className={`home-chip ${activeCategory === cat.id ? 'is-active' : ''}`}
                onClick={() => setActiveCategory(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>
          <Link to="/packages" className="asap-link-arrow">
            Browse all {packages.length} packages
            <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      {/* 6: Customer Trust & Service Highlights */}
      <section className="home-trust-strip">
        <div className="asap-container home-trust-grid">
          {TRUST_HIGHLIGHTS.map((item, idx) => (
            <div key={idx} className="home-trust-item">
              <ShieldCheck size={18} className="home-trust-icon" aria-hidden="true" />
              <div>
                <strong>{item.title}</strong>
                <p>{item.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7: Featured International Holiday Packages */}
      <section className="asap-section">
        <div className="asap-container">
          <div className="asap-section-header">
            <div>
              <div className="asap-section-kicker">Global Getaways</div>
              <h2 className="asap-section-title">
                Featured International Holiday Packages
              </h2>
              <p className="asap-section-subtitle">
                Sample starting fares per person with handpicked hotels, private airport transfers,
                and curated local excursions.
              </p>
            </div>
            <Link to="/international-holidays" className="asap-link-arrow">
              View international holidays
              <ArrowRight size={15} />
            </Link>
          </div>

          {loading ? (
            <LoadingGrid count={6} />
          ) : error ? (
            <ErrorState message={error} onRetry={refreshCatalog} />
          ) : (
            <div className="home-pkg-grid">
              {featuredInternational.map((pkg) => (
                <PackageCard key={pkg.id} pkg={pkg} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 8: Creative Destination Image Grid */}
      <section className="asap-section asap-section--muted">
        <div className="asap-container">
          <div className="asap-section-header">
            <div>
              <div className="asap-section-kicker">Where to Next</div>
              <h2 className="asap-section-title">Curated Destinations Across the Globe</h2>
              <p className="asap-section-subtitle">
                Explore visa-ready islands, scenic European rail routes, and serene Himalayan valleys.
              </p>
            </div>
            <Link to="/destinations" className="asap-link-arrow">
              Explore all {destinations.length} destinations
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="home-bento-grid">
            {creativeGridDestinations.map((dest, idx) => (
              <div
                key={dest.id}
                className={`home-bento-cell ${idx === 0 || idx === 3 ? 'is-wide' : ''}`}
              >
                <DestinationCard destination={dest} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9: Interactive Budget-Based Package Discovery */}
      <section className="asap-section">
        <div className="asap-container">
          <div className="asap-section-header">
            <div>
              <div className="asap-section-kicker">Smart Discovery</div>
              <h2 className="asap-section-title">Discover Holidays by Your Budget</h2>
              <p className="asap-section-subtitle">
                Select a per-person sample fare bracket to preview matching curated trips.
              </p>
            </div>
            <Link to="/packages" className="asap-link-arrow">
              Open full budget filter
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="home-budget-tabs" role="tablist" aria-label="Budget brackets">
            {BUDGET_BRACKETS.map((bracket) => (
              <button
                key={bracket.id}
                type="button"
                role="tab"
                aria-selected={activeBudgetId === bracket.id}
                className={`home-budget-tab ${activeBudgetId === bracket.id ? 'is-active' : ''}`}
                onClick={() => setActiveBudgetId(bracket.id)}
              >
                <strong className="tabular-nums">{bracket.label}</strong>
                <span>{bracket.hint}</span>
              </button>
            ))}
          </div>

          <div className="home-pkg-grid">
            {budgetPackages.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
        </div>
      </section>

      {/* 10: Trending Honeymoon & Family Packages */}
      <section className="asap-section asap-section--muted">
        <div className="asap-container">
          <div className="asap-section-header">
            <div>
              <div className="asap-section-kicker">Most Requested</div>
              <h2 className="asap-section-title">Trending Honeymoon &amp; Family Packages</h2>
              <p className="asap-section-subtitle">
                Balanced for intimate private villa escapes and effortless multi-generation family travel.
              </p>
            </div>
            <div className="home-header-pair-links">
              <Link to="/honeymoon-packages" className="asap-link-arrow">
                Honeymoon <ArrowRight size={14} />
              </Link>
              <Link to="/family-packages" className="asap-link-arrow">
                Family <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          <div className="home-pkg-grid">
            {trendingHoneymoonFamily.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
        </div>
      </section>

      {/* 11: Domestic Holiday Packages */}
      <section className="asap-section">
        <div className="asap-container">
          <div className="asap-section-header">
            <div>
              <div className="asap-section-kicker">Explore India</div>
              <h2 className="asap-section-title">Curated Domestic Holiday Packages</h2>
              <p className="asap-section-subtitle">
                From Dal Lake houseboats and Kerala backwaters to Andaman reefs and royal palaces.
              </p>
            </div>
            <Link to="/domestic-holidays" className="asap-link-arrow">
              View all domestic escapes
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="home-pkg-grid">
            {domesticPackages.map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
          </div>
        </div>
      </section>

      {/* 12: Seasonal Travel Recommendations */}
      <section className="asap-section asap-section--muted">
        <div className="asap-container">
          <div className="asap-section-header">
            <div>
              <div className="asap-section-kicker">Calendar Planning</div>
              <h2 className="asap-section-title">Seasonal Travel Recommendations</h2>
              <p className="asap-section-subtitle">
                Match your departure month to optimal weather windows across Asia, Europe, and India.
              </p>
            </div>
          </div>

          <div className="home-season-tabs">
            {SEASONAL_RECOMMENDATIONS.map((item, idx) => (
              <button
                key={item.season}
                type="button"
                className={`home-chip ${activeSeasonIndex === idx ? 'is-active' : ''}`}
                onClick={() => setActiveSeasonIndex(idx)}
              >
                {item.season}
              </button>
            ))}
          </div>

          <div className="home-season-panel">
            <div className="home-season-copy">
              <h3>{activeSeason.title}</h3>
              <p>{activeSeason.summary}</p>
              <button
                type="button"
                className="asap-btn asap-btn--primary asap-btn--sm"
                onClick={() => navigate('/customize-trip')}
              >
                Plan for {activeSeason.tag}
              </button>
            </div>
            <div className="home-season-cards">
              {seasonalDestinations.map((dest) => (
                <DestinationCard key={dest.id} destination={dest} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 13: Customer Testimonial Carousel */}
      <section className="asap-section">
        <div className="asap-container">
          <div className="asap-section-header">
            <div>
              <div className="asap-section-kicker">Traveller Stories</div>
              <h2 className="asap-section-title">Designed for Smooth Arrivals &amp; Zero Guesswork</h2>
              <p className="asap-section-subtitle">
                Sample traveller stories illustrating how our advisors pace transfers, hotels, and flights.
              </p>
            </div>
            <div className="home-carousel-controls">
              <button
                type="button"
                className="home-carousel-btn"
                aria-label="Previous testimonial"
                onClick={() =>
                  setTestimonialIndex(
                    (prev) => (prev - 1 + SAMPLE_TESTIMONIALS.length) % SAMPLE_TESTIMONIALS.length
                  )
                }
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                className="home-carousel-btn"
                aria-label="Next testimonial"
                onClick={() =>
                  setTestimonialIndex((prev) => (prev + 1) % SAMPLE_TESTIMONIALS.length)
                }
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>

          <div className="home-testimonial-card">
            <div className="home-testimonial-stars">
              <Star size={16} fill="currentColor" />
              <span className="tabular-nums">{currentTestimonial.rating} / 5.0</span>
              <span aria-hidden="true">·</span>
              <span>{currentTestimonial.trip}</span>
            </div>
            <blockquote>“{currentTestimonial.quote}”</blockquote>
            <div className="home-testimonial-author">
              <strong>{currentTestimonial.name}</strong>
              <span>{currentTestimonial.city} · Sample Verified Review</span>
            </div>
          </div>
        </div>
      </section>

      {/* 14: Why Choose ASAP Holidays */}
      <section className="asap-section asap-section--muted">
        <div className="asap-container">
          <div className="asap-section-header">
            <div>
              <div className="asap-section-kicker">The ASAP Standard</div>
              <h2 className="asap-section-title">Why Travellers Plan with ASAP Holidays</h2>
            </div>
            <Link to="/about" className="asap-link-arrow">
              About our planning process
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="home-why-grid">
            {WHY_CHOOSE_POINTS.map((point) => (
              <div key={point.number} className="home-why-card">
                <div className="home-why-num tabular-nums">{point.number}</div>
                <h3>{point.title}</h3>
                <p>{point.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 15: Holiday Offers & Deals */}
      <section className="asap-section">
        <div className="asap-container">
          <div className="asap-section-header">
            <div>
              <div className="asap-section-kicker">Seasonal Savings</div>
              <h2 className="asap-section-title">Holiday Offers &amp; Quote Credits</h2>
              <p className="asap-section-subtitle">
                Apply a sample promotional code during booking request or trip customization.
              </p>
            </div>
          </div>

          <div className="home-offers-grid">
            {offers.map((offer) => (
              <div key={offer.id} className="home-offer-card">
                <div className="home-offer-top">
                  <span className="home-offer-amount">{offer.discountLabel}</span>
                  <button
                    type="button"
                    className="home-offer-code"
                    onClick={() => copyOfferCode(offer.code)}
                  >
                    <Tag size={13} />
                    {offer.code}
                  </button>
                </div>
                <h3>{offer.title}</h3>
                <p>{offer.subtitle}</p>
                <div className="home-offer-meta">
                  Min. estimate {formatInr(offer.minBookingInr)} · Valid till {offer.validTill}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 16: Adventure, Luxury & Cultural Categories */}
      <section className="asap-section asap-section--muted">
        <div className="asap-container">
          <div className="asap-section-header">
            <div>
              <div className="asap-section-kicker">Travel Styles</div>
              <h2 className="asap-section-title">Adventure, Luxury &amp; Cultural Journeys</h2>
            </div>
          </div>

          <div className="home-style-grid">
            {specialtyCategories.map((group) => (
              <div key={group.title} className="home-style-col">
                <div className="home-style-head">
                  <div>
                    <h3>{group.title}</h3>
                    <p>{group.subtitle}</p>
                  </div>
                  <Link
                    to={`/packages?category=${encodeURIComponent(group.filter)}`}
                    className="asap-link-arrow"
                  >
                    Explore <ArrowRight size={14} />
                  </Link>
                </div>
                <div className="home-style-list">
                  {group.packages.map((pkg) => (
                    <Link key={pkg.id} to={`/packages/${pkg.slug}`} className="home-style-item">
                      <div className="home-style-thumb">
                        <SmartImage src={pkg.image} alt={pkg.title} />
                      </div>
                      <div className="home-style-info">
                        <strong>{pkg.title}</strong>
                        <span>
                          {pkg.nights}N/{pkg.days}D · Sample {formatInr(pkg.samplePriceInr)}
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 17: Travel Blogs */}
      <section className="asap-section">
        <div className="asap-container">
          <div className="asap-section-header">
            <div>
              <div className="asap-section-kicker">Travel Journal</div>
              <h2 className="asap-section-title">Practical Guides from Our Route Planners</h2>
            </div>
            <Link to="/blog" className="asap-link-arrow">
              Read all articles
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="home-blog-grid">
            {blogs.slice(0, 3).map((post) => (
              <article key={post.id} className="home-blog-card">
                <Link to={`/blog/${post.slug}`} className="home-blog-media">
                  <SmartImage src={post.image} alt={post.title} />
                </Link>
                <div className="home-blog-body">
                  <div className="home-blog-meta">
                    <span>{post.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3>
                    <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                  </h3>
                  <p>{post.excerpt}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 18: Frequently Asked Questions + Final Planner Banner */}
      <section className="asap-section asap-section--muted">
        <div className="asap-container home-faq-layout">
          <div>
            <div className="asap-section-kicker">Good to Know</div>
            <h2 className="asap-section-title">Frequently Asked Questions</h2>
            <p className="asap-section-subtitle">
              Clear answers on sample pricing, custom itineraries, visas, and advisor verification.
            </p>
            <div className="home-faq-cta-card">
              <Compass size={22} />
              <div>
                <strong>Need a bespoke multi-city route?</strong>
                <p>Use our 10-step planner to get an instant sample estimate and advisor callback.</p>
              </div>
              <Link to="/customize-trip" className="asap-btn asap-btn--primary asap-btn--sm">
                Customize Your Trip
              </Link>
            </div>
          </div>

          <div className="home-faq-list">
            {HOMEPAGE_FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={idx} className={`home-faq-item ${isOpen ? 'is-open' : ''}`}>
                  <button
                    type="button"
                    className="home-faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                  >
                    <span>{faq.q}</span>
                    <ChevronDown size={18} />
                  </button>
                  {isOpen && <div className="home-faq-answer">{faq.a}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
