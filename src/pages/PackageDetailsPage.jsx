import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  Building2,
  Check,
  ChevronDown,
  Heart,
  Image as ImageIcon,
  Minus,
  Plus,
  ShieldAlert,
  Sparkles,
  Star,
  X,
} from 'lucide-react';
import EnquiryForm from '../components/EnquiryForm';
import LightboxModal from '../components/LightboxModal';
import PackageCard from '../components/PackageCard';
import SmartImage from '../components/SmartImage';
import { ErrorState, LoadingGrid } from '../components/StateMessage';
import { useWishlist } from '../context/WishlistContext';
import { useSeo } from '../hooks/useSeo';
import { api, formatInr } from '../services/api';
import './PackageDetailsPage.css';

export default function PackageDetailsPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { isWishlisted, toggleWishlist } = useWishlist();

  const [pkg, setPkg] = useState(null);
  const [related, setRelated] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [openDays, setOpenDays] = useState([1, 2]);
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [hotelTier, setHotelTier] = useState('4 Star');

  useSeo({
    title: pkg ? `${pkg.title} | ASAP Holidays` : 'Holiday Package Details | ASAP Holidays',
    description: pkg ? pkg.shortSummary : 'Explore detailed itinerary, hotel tiers, inclusions, and sample pricing.',
  });

  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      setError('');
      try {
        const data = await api.getPackageBySlug(slug);
        if (!active) return;
        setPkg(data.package);
        setRelated(data.related || []);
        setHotelTier(data.package.hotelCategory || '4 Star');
        setOpenDays([1, 2]);
      } catch (err) {
        if (!active) return;
        setError(err.message || 'Could not load holiday package.');
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, [slug]);

  const dynamicPricing = useMemo(() => {
    if (!pkg) return { perAdult: 0, perChild: 0, total: 0 };
    const baseTierMultiplier =
      pkg.hotelCategory === '5 Star' ? 1.25 : pkg.hotelCategory === 'Boutique Resort' ? 1.15 : pkg.hotelCategory === '3 Star' ? 0.85 : 1;
    const targetMultiplier =
      hotelTier === '5 Star' ? 1.25 : hotelTier === 'Boutique Resort' ? 1.15 : hotelTier === '3 Star' ? 0.85 : 1;

    const perAdult = Math.round((pkg.samplePriceInr / baseTierMultiplier) * targetMultiplier);
    const perChild = Math.round(perAdult * 0.65);
    const total = adults * perAdult + children * perChild;
    return { perAdult, perChild, total };
  }, [pkg, hotelTier, adults, children]);

  const toggleDay = (dayNum) => {
    setOpenDays((prev) =>
      prev.includes(dayNum) ? prev.filter((d) => d !== dayNum) : [...prev, dayNum]
    );
  };

  if (loading) {
    return (
      <div className="asap-container" style={{ padding: '48px 24px' }}>
        <LoadingGrid count={3} />
      </div>
    );
  }

  if (error || !pkg) {
    return (
      <div className="asap-container" style={{ padding: '64px 24px' }}>
        <ErrorState message={error || 'Package not found.'} />
      </div>
    );
  }

  const gallery = pkg.gallery && pkg.gallery.length ? pkg.gallery : [pkg.image];
  const saved = isWishlisted(pkg.id);

  return (
    <div className="pkg-details-page">
      {/* Hero Banner */}
      <section className="pkg-details-hero">
        <div className="pkg-details-hero-bg">
          <SmartImage src={pkg.image} alt={pkg.title} priority />
          <div className="pkg-details-hero-scrim" aria-hidden="true" />
        </div>
        <div className="asap-container pkg-details-hero-content">
          <div className="dest-details-crumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to="/packages">Packages</Link>
            <span>/</span>
            <Link to={`/destinations/${pkg.destinationSlug}`}>{pkg.destinationName}</Link>
            <span>/</span>
            <span>{pkg.title}</span>
          </div>

          <div className="pkg-details-meta-line">
            <span>{pkg.destinationName}, {pkg.country}</span>
            <span aria-hidden="true">·</span>
            <span>{pkg.nights} Nights / {pkg.days} Days</span>
            <span aria-hidden="true">·</span>
            <span>{pkg.category}</span>
            <span aria-hidden="true">·</span>
            <span>
              <Star size={13} fill="currentColor" style={{ display: 'inline', verticalAlign: '-2px', color: '#ffb866' }} />{' '}
              {pkg.rating} ({pkg.reviewCount} sample reviews)
            </span>
          </div>

          <h1>{pkg.title}</h1>
          <p>{pkg.shortSummary}</p>

          <div className="pkg-details-hero-btns">
            <button
              type="button"
              className="asap-btn asap-btn--outline asap-btn--sm"
              onClick={() => setLightboxIndex(0)}
            >
              <ImageIcon size={15} />
              View Photo Gallery ({gallery.length})
            </button>
            <button
              type="button"
              className="asap-btn asap-btn--outline asap-btn--sm"
              onClick={() => toggleWishlist(pkg.id, pkg.title)}
            >
              <Heart size={15} fill={saved ? 'currentColor' : 'none'} />
              {saved ? 'Saved in Wishlist' : 'Save to Wishlist'}
            </button>
          </div>
        </div>
      </section>

      <section className="asap-section">
        <div className="asap-container pkg-details-grid">
          {/* Main Left Column */}
          <div className="pkg-main-col">
            {/* Interactive Gallery Strip */}
            <div className="pkg-gallery-strip">
              {gallery.map((src, idx) => (
                <button
                  key={`${src}-${idx}`}
                  type="button"
                  className="pkg-gallery-thumb"
                  onClick={() => setLightboxIndex(idx)}
                  aria-label={`Open photo ${idx + 1} in lightbox`}
                >
                  <SmartImage src={src} alt={`${pkg.title} highlight ${idx + 1}`} />
                </button>
              ))}
            </div>

            {/* Package Overview & Highlights */}
            <div className="pkg-block">
              <h2>Package Overview &amp; Highlights</h2>
              <p className="pkg-overview-text">{pkg.shortSummary}</p>
              <div className="pkg-highlights-grid">
                {pkg.highlights.map((item) => (
                  <div key={item} className="pkg-highlight-item">
                    <Check size={16} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Day-Wise Expandable Itinerary */}
            <div className="pkg-block">
              <div className="pkg-block-head">
                <h2>Day-Wise Itinerary</h2>
                <button
                  type="button"
                  className="pkg-text-action"
                  onClick={() =>
                    setOpenDays(
                      openDays.length === pkg.itinerary.length
                        ? [1]
                        : pkg.itinerary.map((d) => d.day)
                    )
                  }
                >
                  {openDays.length === pkg.itinerary.length ? 'Collapse All' : 'Expand All Days'}
                </button>
              </div>

              <div className="pkg-itinerary-list">
                {pkg.itinerary.map((day) => {
                  const isOpen = openDays.includes(day.day);
                  return (
                    <div key={day.day} className={`pkg-day-card ${isOpen ? 'is-open' : ''}`}>
                      <button
                        type="button"
                        className="pkg-day-trigger"
                        aria-expanded={isOpen}
                        onClick={() => toggleDay(day.day)}
                      >
                        <div className="pkg-day-heading">
                          <span className="pkg-day-num tabular-nums">Day {day.day}</span>
                          <strong>{day.title}</strong>
                        </div>
                        <ChevronDown size={18} />
                      </button>
                      {isOpen && (
                        <div className="pkg-day-body">
                          <p>{day.summary}</p>
                          <div className="pkg-day-meta">
                            <span><strong>Stay:</strong> {day.stay}</span>
                            <span><strong>Meals:</strong> {day.meals}</span>
                          </div>
                          {day.activities?.length > 0 && (
                            <ul className="pkg-day-activities">
                              {day.activities.map((act) => (
                                <li key={act}>{act}</li>
                              ))}
                            </ul>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Hotel Information */}
            <div className="pkg-block">
              <h2>Featured Accommodation</h2>
              <div className="pkg-hotel-grid">
                {pkg.hotelInfo.map((hotel) => (
                  <div key={hotel.name} className="pkg-hotel-card">
                    <div className="pkg-hotel-top">
                      <Building2 size={18} />
                      <div>
                        <strong>{hotel.name}</strong>
                        <small>{hotel.tier} · {hotel.location}</small>
                      </div>
                    </div>
                    <div className="pkg-hotel-amenities">
                      {hotel.amenities.join(' · ')}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Activities & Sightseeing */}
            <div className="pkg-block">
              <h2>Activities &amp; Sightseeing</h2>
              <ul className="pkg-activities-list">
                {pkg.activities.map((act) => (
                  <li key={act}>
                    <Check size={15} />
                    <span>{act}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Inclusions & Exclusions */}
            <div className="pkg-block pkg-inc-exc-grid">
              <div className="pkg-inc-box">
                <h3>What’s Included</h3>
                <ul>
                  {pkg.inclusions.map((inc) => (
                    <li key={inc}>
                      <Check size={15} className="is-inc" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="pkg-exc-box">
                <h3>What’s Excluded</h3>
                <ul>
                  {pkg.exclusions.map((exc) => (
                    <li key={exc}>
                      <X size={15} className="is-exc" />
                      <span>{exc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Sample Customer Reviews */}
            <div className="pkg-block">
              <div className="pkg-block-head">
                <h2>Traveller Reviews</h2>
                <span className="sample-disclosure">Sample traveller feedback</span>
              </div>
              <div className="pkg-reviews-grid">
                {pkg.reviews.map((rev) => (
                  <div key={rev.id} className="pkg-review-card">
                    <div className="pkg-review-top">
                      <strong>{rev.author}</strong>
                      <span className="tabular-nums">★ {rev.rating}</span>
                    </div>
                    <div className="pkg-review-meta">
                      {rev.city} · {rev.travelType} · {rev.date}
                    </div>
                    <p>{rev.comment}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Travel Policies */}
            <div className="pkg-block">
              <h2>Travel &amp; Booking Policies</h2>
              <div className="pkg-policy-list">
                <div>
                  <strong>Cancellation &amp; Rescheduling</strong>
                  <p>{pkg.policies.cancellation}</p>
                </div>
                <div>
                  <strong>Booking &amp; Live Inventory Verification</strong>
                  <p>{pkg.policies.paymentSchedule}</p>
                </div>
                <div>
                  <strong>Visa &amp; Passport Requirements</strong>
                  <p>{pkg.policies.visaAndDocs}</p>
                </div>
              </div>
            </div>

            {/* Package Enquiry Form */}
            <div className="pkg-block pkg-enquiry-wrap">
              <EnquiryForm
                defaultDestination={`${pkg.destinationName} (${pkg.title})`}
                source="package"
                heading="Have Questions About This Itinerary?"
                subtitle="Ask our destination team to adjust flights, room upgrades, or extra nights."
              />
            </div>
          </div>

          {/* Sticky Pricing & Booking Sidebar */}
          <aside className="pkg-sidebar-col">
            <div className="pkg-sticky-card">
              <div className="pkg-price-header">
                <div>
                  <span className="sample-disclosure">Sample estimated fare</span>
                  <div className="pkg-sidebar-price tabular-nums">
                    {formatInr(dynamicPricing.perAdult)}
                    <span> / adult</span>
                  </div>
                </div>
                <div className="pkg-sidebar-strike tabular-nums">
                  {formatInr(pkg.originalPriceInr)}
                </div>
              </div>

              <div className="pkg-calc-controls">
                <div className="pkg-calc-row">
                  <span>Adults (12+ yrs)</span>
                  <div className="pkg-stepper">
                    <button
                      type="button"
                      aria-label="Decrease adults"
                      onClick={() => setAdults((n) => Math.max(1, n - 1))}
                    >
                      <Minus size={14} />
                    </button>
                    <span className="tabular-nums">{adults}</span>
                    <button
                      type="button"
                      aria-label="Increase adults"
                      onClick={() => setAdults((n) => Math.min(12, n + 1))}
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>

                <div className="pkg-calc-row">
                  <span>Children (2–11 yrs)</span>
                  <div className="pkg-stepper">
                    <button
                      type="button"
                      aria-label="Decrease children"
                      onClick={() => setChildren((n) => Math.max(0, n - 1))}
                    >
                      <Minus size={14} />
                    </button>
                    <span className="tabular-nums">{children}</span>
                    <button
                      type="button"
                      aria-label="Increase children"
                      onClick={() => setChildren((n) => Math.min(10, n + 1))}
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>

                <label className="pkg-tier-select">
                  <span>Stay Category</span>
                  <select value={hotelTier} onChange={(e) => setHotelTier(e.target.value)}>
                    <option value="3 Star">3 Star Comfort</option>
                    <option value="4 Star">4 Star Handpicked</option>
                    <option value="Boutique Resort">Boutique Resort / Villa</option>
                    <option value="5 Star">5 Star Luxury</option>
                  </select>
                </label>
              </div>

              <div className="pkg-total-box">
                <div>
                  <small>Estimated Trip Total ({adults + children} travellers)</small>
                  <strong className="tabular-nums">{formatInr(dynamicPricing.total)}</strong>
                </div>
                <p className="sample-disclosure">
                  Sample estimate only. No live card charge occurs until an advisor verifies real-time hotel &amp; flight rates.
                </p>
              </div>

              <div className="pkg-sidebar-actions">
                <button
                  type="button"
                  className="asap-btn asap-btn--primary"
                  onClick={() =>
                    navigate(
                      `/booking/${pkg.slug}?adults=${adults}&children=${children}&hotel=${encodeURIComponent(hotelTier)}`
                    )
                  }
                >
                  Proceed to Booking Request
                </button>
                <button
                  type="button"
                  className="asap-btn asap-btn--outline"
                  onClick={() =>
                    navigate(
                      `/customize-trip?destination=${encodeURIComponent(pkg.destinationName)}&nights=${pkg.nights}&hotel=${encodeURIComponent(hotelTier)}`
                    )
                  }
                >
                  <Sparkles size={15} />
                  Customize This Package
                </button>
              </div>

              <div className="pkg-sidebar-note">
                <ShieldAlert size={15} />
                <span>Free itinerary edits before final supplier confirmation.</span>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Related Packages */}
      {related.length > 0 && (
        <section className="asap-section asap-section--muted">
          <div className="asap-container">
            <div className="asap-section-header">
              <div>
                <div className="asap-section-kicker">More Ideas</div>
                <h2 className="asap-section-title">Related Holiday Packages</h2>
              </div>
              <Link to="/packages" className="asap-link-arrow">
                Browse all packages
              </Link>
            </div>
            <div className="dest-packages-grid">
              {related.map((item) => (
                <PackageCard key={item.id} pkg={item} />
              ))}
            </div>
          </div>
        </section>
      )}

      <LightboxModal
        images={gallery}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
        title={pkg.title}
      />
    </div>
  );
}
