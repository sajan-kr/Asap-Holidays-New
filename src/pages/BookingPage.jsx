import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { ShieldCheck, Tag } from 'lucide-react';
import SmartImage from '../components/SmartImage';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { useTravelData } from '../context/TravelDataContext';
import { DEPARTURE_CITIES } from '../data/staticContent';
import { useSeo } from '../hooks/useSeo';
import { api, formatInr } from '../services/api';
import { INTEGRATION_POINTS } from '../services/integrations';
import './BookingPage.css';

const BOOKING_PREFS_KEY = 'asap_booking_prefs_v1';

function readBookingPrefs() {
  try {
    const raw = localStorage.getItem(BOOKING_PREFS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export default function BookingPage() {
  const { slug } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { packages, offers } = useTravelData();
  const { token, user } = useAuth();
  const { showToast } = useToast();

  useSeo({
    title: 'Booking Request | ASAP Holidays',
    description:
      'Submit a holiday booking request with ASAP Holidays. Sample estimates are verified against live airline and hotel inventory before payment.',
  });

  const savedPrefs = useMemo(() => readBookingPrefs(), []);

  const initialPkg = useMemo(() => {
    if (slug) {
      return packages.find((p) => p.slug === slug || p.id === slug) || packages[0];
    }
    return packages[0];
  }, [packages, slug]);

  const [selectedPkgId, setSelectedPkgId] = useState(initialPkg?.id || '');
  const [departureCity, setDepartureCity] = useState(savedPrefs.departureCity || 'Mumbai');
  const [travelDate, setTravelDate] = useState(savedPrefs.travelDate || '');
  const [adults, setAdults] = useState(Number(searchParams.get('adults')) || Number(savedPrefs.adults) || 2);
  const [children, setChildren] = useState(
    searchParams.has('children') ? Number(searchParams.get('children')) || 0 : Number(savedPrefs.children) || 0
  );
  const [hotelCategory, setHotelCategory] = useState(
    searchParams.get('hotel') || savedPrefs.hotelCategory || '4 Star'
  );
  const [offerCode, setOfferCode] = useState(savedPrefs.offerCode || '');
  const [travellerName, setTravellerName] = useState(user?.name || '');
  const [travellerEmail, setTravellerEmail] = useState(user?.email || '');
  const [travellerPhone, setTravellerPhone] = useState(user?.phone || '');
  const [specialRequests, setSpecialRequests] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (initialPkg && !selectedPkgId) {
      setSelectedPkgId(initialPkg.id);
      setHotelCategory(searchParams.get('hotel') || savedPrefs.hotelCategory || initialPkg.hotelCategory);
    }
  }, [initialPkg, selectedPkgId, searchParams, savedPrefs.hotelCategory]);

  useEffect(() => {
    try {
      localStorage.setItem(
        BOOKING_PREFS_KEY,
        JSON.stringify({
          departureCity,
          travelDate,
          adults,
          children,
          hotelCategory,
          offerCode,
        })
      );
    } catch {
      // Ignore storage error
    }
  }, [departureCity, travelDate, adults, children, hotelCategory, offerCode]);

  const activePkg = useMemo(
    () => packages.find((p) => p.id === selectedPkgId) || initialPkg,
    [packages, selectedPkgId, initialPkg]
  );

  const pricing = useMemo(() => {
    if (!activePkg) return { subtotal: 0, discount: 0, total: 0, matchedOffer: null };
    const mult =
      hotelCategory === '5 Star'
        ? 1.25
        : hotelCategory === 'Boutique Resort'
        ? 1.15
        : hotelCategory === '3 Star'
        ? 0.85
        : 1;
    const perAdult = Math.round(activePkg.samplePriceInr * mult);
    const perChild = Math.round(perAdult * 0.65);
    const subtotal = adults * perAdult + children * perChild;

    const codeUpper = offerCode.trim().toUpperCase();
    const matchedOffer = offers.find(
      (o) => o.active && o.code.toUpperCase() === codeUpper && subtotal >= o.minBookingInr
    );
    const discount = matchedOffer ? matchedOffer.discountAmountInr : 0;
    return {
      subtotal,
      discount,
      total: Math.max(0, subtotal - discount),
      matchedOffer,
    };
  }, [activePkg, hotelCategory, adults, children, offerCode, offers]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!activePkg) return;
    if (!travellerName.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(travellerEmail.trim())) {
      setError('Please enter a valid primary traveller name and email address.');
      return;
    }
    if (travellerPhone.trim().length < 7) {
      setError('Please enter a valid phone / WhatsApp number.');
      return;
    }
    if (!travelDate) {
      setError('Please choose your preferred travel departure date.');
      return;
    }

    setSubmitting(true);
    setError('');
    try {
      const res = await api.submitBookingRequest(
        {
          packageId: activePkg.id,
          departureCity,
          travelDate,
          adults,
          children,
          hotelCategory,
          offerCode: offerCode.trim().toUpperCase(),
          travellerName: travellerName.trim(),
          travellerEmail: travellerEmail.trim(),
          travellerPhone: travellerPhone.trim(),
          specialRequests: specialRequests.trim(),
        },
        token
      );
      showToast('Booking request created for advisor verification.', 'success');
      navigate('/booking-confirmation', {
        state: {
          booking: res.booking,
          paymentIntegration: res.paymentIntegration,
        },
      });
    } catch (err) {
      setError(err.message || 'Unable to submit booking request.');
    } finally {
      setSubmitting(false);
    }
  };

  if (!activePkg) {
    return (
      <div className="asap-container" style={{ padding: '64px 24px' }}>
        <p>Loading booking configurator...</p>
      </div>
    );
  }

  return (
    <div className="booking-page">
      <section className="pkg-listing-hero">
        <div className="asap-container">
          <div className="dest-page-breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to="/packages">Packages</Link>
            <span>/</span>
            <span>Booking Request</span>
          </div>
          <h1>Submit Holiday Booking Request</h1>
          <p>
            No card is charged today. Submitting this request locks your itinerary preferences for live airline &amp; hotel inventory verification by an ASAP Holidays specialist.
          </p>
        </div>
      </section>

      <section className="asap-section">
        <div className="asap-container booking-layout">
          <form className="booking-form-card" onSubmit={handleSubmit} noValidate>
            <h2>1. Trip &amp; Stay Configuration</h2>

            {error && (
              <div className="enquiry-form-error" role="alert">
                {error}
              </div>
            )}

            <div className="enquiry-form-grid">
              <label className="enquiry-field">
                <span>Selected Package</span>
                <select
                  value={activePkg.id}
                  onChange={(e) => setSelectedPkgId(e.target.value)}
                >
                  {packages.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.title} ({p.nights}N/{p.days}D)
                    </option>
                  ))}
                </select>
              </label>

              <label className="enquiry-field">
                <span>Departure City</span>
                <select
                  value={departureCity}
                  onChange={(e) => setDepartureCity(e.target.value)}
                >
                  {DEPARTURE_CITIES.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
              </label>

              <label className="enquiry-field">
                <span>Preferred Departure Date *</span>
                <input
                  type="date"
                  value={travelDate}
                  min={new Date().toISOString().split('T')[0]}
                  onChange={(e) => setTravelDate(e.target.value)}
                  required
                />
              </label>

              <label className="enquiry-field">
                <span>Hotel Category</span>
                <select
                  value={hotelCategory}
                  onChange={(e) => setHotelCategory(e.target.value)}
                >
                  <option value="3 Star">3 Star Comfort</option>
                  <option value="4 Star">4 Star Handpicked</option>
                  <option value="Boutique Resort">Boutique Resort</option>
                  <option value="5 Star">5 Star Luxury</option>
                </select>
              </label>

              <label className="enquiry-field">
                <span>Adults (12+ yrs)</span>
                <input
                  type="number"
                  min={1}
                  max={16}
                  value={adults}
                  onChange={(e) => setAdults(Math.max(1, Number(e.target.value) || 1))}
                />
              </label>

              <label className="enquiry-field">
                <span>Children (2–11 yrs)</span>
                <input
                  type="number"
                  min={0}
                  max={12}
                  value={children}
                  onChange={(e) => setChildren(Math.max(0, Number(e.target.value) || 0))}
                />
              </label>
            </div>

            <h2 style={{ marginTop: '24px' }}>2. Primary Traveller Details</h2>
            <div className="enquiry-form-grid">
              <label className="enquiry-field">
                <span>Full Name (as per Passport/ID) *</span>
                <input
                  type="text"
                  value={travellerName}
                  onChange={(e) => setTravellerName(e.target.value)}
                  placeholder="Full name"
                  required
                />
              </label>

              <label className="enquiry-field">
                <span>Email Address *</span>
                <input
                  type="email"
                  value={travellerEmail}
                  onChange={(e) => setTravellerEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                />
              </label>

              <label className="enquiry-field">
                <span>Phone / WhatsApp *</span>
                <input
                  type="tel"
                  value={travellerPhone}
                  onChange={(e) => setTravellerPhone(e.target.value)}
                  placeholder="+91 98200 12345"
                  required
                />
              </label>

              <label className="enquiry-field">
                <span>Promo Offer Code (Optional)</span>
                <input
                  type="text"
                  value={offerCode}
                  onChange={(e) => setOfferCode(e.target.value)}
                  placeholder="e.g. ASAPEARLY15"
                />
              </label>
            </div>

            <label className="enquiry-field" style={{ marginTop: '12px' }}>
              <span>Special Requests (Bedding, flight preferences, celebration)</span>
              <textarea
                rows={3}
                value={specialRequests}
                onChange={(e) => setSpecialRequests(e.target.value)}
                placeholder="Any notes for rooming, meals, or airport transfers..."
              />
            </label>

            <div className="booking-integration-notice">
              <ShieldCheck size={18} />
              <div>
                <strong>Live Payment &amp; Inventory Verification Policy</strong>
                <p>
                  ASAP Holidays does not simulate instant payment capture on unverified inventory. Your booking request creates a formal quote reference and queues live hotel/flight confirmation.
                </p>
              </div>
            </div>

            <button
              type="submit"
              className="asap-btn asap-btn--primary"
              disabled={submitting}
              style={{ marginTop: '8px' }}
            >
              {submitting ? 'Submitting Booking Request...' : 'Submit Booking Request for Verification'}
            </button>
          </form>

          <aside className="booking-summary-col">
            <div className="booking-summary-card">
              <div className="booking-summary-img">
                <SmartImage src={activePkg.image} alt={activePkg.title} />
              </div>
              <div className="booking-summary-body">
                <div className="booking-summary-meta">
                  {activePkg.destinationName} · {activePkg.nights}N/{activePkg.days}D
                </div>
                <h3>{activePkg.title}</h3>

                <div className="booking-price-rows">
                  <div>
                    <span>Sample Subtotal ({adults}A, {children}C)</span>
                    <strong className="tabular-nums">{formatInr(pricing.subtotal)}</strong>
                  </div>
                  {pricing.discount > 0 && (
                    <div className="is-discount">
                      <span>
                        <Tag size={13} style={{ display: 'inline', marginRight: '4px' }} />
                        Offer ({pricing.matchedOffer?.code})
                      </span>
                      <strong className="tabular-nums">-{formatInr(pricing.discount)}</strong>
                    </div>
                  )}
                  <div className="is-total">
                    <span>Estimated Quote Total</span>
                    <strong className="tabular-nums">{formatInr(pricing.total)}</strong>
                  </div>
                </div>

                <p className="sample-disclosure">
                  Sample fare estimate. Subject to live airline &amp; resort availability at verification time.
                </p>

                <div className="booking-api-box">
                  <strong>API Integration Readiness</strong>
                  <ul>
                    {INTEGRATION_POINTS.map((item) => (
                      <li key={item.key}>
                        <span>{item.title}:</span> {item.providers}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
