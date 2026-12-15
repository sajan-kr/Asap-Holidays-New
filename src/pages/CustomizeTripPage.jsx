import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Check, CheckCircle2, ChevronLeft, ChevronRight, Minus, Plus, RotateCcw } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { useTravelData } from '../context/TravelDataContext';
import { CUSTOMIZER_ACTIVITIES, CUSTOMIZER_PREFERENCES, DEPARTURE_CITIES } from '../data/staticContent';
import { useSeo } from '../hooks/useSeo';
import { api, formatInr } from '../services/api';
import './CustomizeTripPage.css';

const STORAGE_KEY = 'asap_custom_trip_draft_v2';

const STEP_LABELS = [
  'Destination',
  'Departure City',
  'Travel Dates',
  'Travellers',
  'Duration',
  'Hotel Tier',
  'Activities',
  'Preferences',
  'Budget',
  'Contact Info',
  'Trip Summary',
];

const TOTAL_STEPS = STEP_LABELS.length;

export default function CustomizeTripPage() {
  const [searchParams] = useSearchParams();
  const { destinations } = useTravelData();
  const { token, user } = useAuth();
  const { showToast } = useToast();

  useSeo({
    title: 'Customize Your Trip | 11-Step Holiday Planner | ASAP Holidays',
    description:
      'Build a tailor-made holiday itinerary step by step. Choose your destination, departure city, nights, hotel tier, activities, and budget for an instant sample estimate.',
  });

  const [step, setStep] = useState(1);
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedEnquiry, setSubmittedEnquiry] = useState(null);

  const [draft, setDraft] = useState(() => {
    const preDest = searchParams.get('destination') || '';
    const preNights = Number(searchParams.get('nights')) || 5;
    const preHotel = searchParams.get('hotel') || '4 Star';

    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          ...parsed,
          destination: preDest || parsed.destination || 'Maldives',
          durationNights: searchParams.get('nights') ? preNights : parsed.durationNights || 5,
          hotelCategory: searchParams.get('hotel') ? preHotel : parsed.hotelCategory || '4 Star',
          activities: Array.isArray(parsed.activities) ? parsed.activities : ['Snorkeling, Diving & Lagoon Cruises'],
          preferences: Array.isArray(parsed.preferences)
            ? parsed.preferences
            : ['Private Pool Villa / Luxury Stay', 'Relaxed Leisure Pacing'],
        };
      }
    } catch {
      // Ignore invalid local draft
    }
    return {
      destination: preDest || 'Maldives',
      departureCity: 'Mumbai',
      travelDate: '',
      dateFlexibility: 'Exact Dates',
      adults: 2,
      children: 0,
      durationNights: preNights,
      hotelCategory: preHotel,
      activities: ['Snorkeling, Diving & Lagoon Cruises'],
      preferences: ['Private Pool Villa / Luxury Stay', 'Relaxed Leisure Pacing'],
      budgetInr: 150000,
      name: user?.name || '',
      email: user?.email || '',
      phone: user?.phone || '',
      notes: '',
    };
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
    } catch {
      // Ignore storage error
    }
  }, [draft]);

  const updateField = (field, value) => {
    setDraft((prev) => ({ ...prev, [field]: value }));
    if (formError) setFormError('');
  };

  const toggleListItem = (field, item) => {
    setDraft((prev) => {
      const list = Array.isArray(prev[field]) ? prev[field] : [];
      const exists = list.includes(item);
      return {
        ...prev,
        [field]: exists ? list.filter((entry) => entry !== item) : [...list, item],
      };
    });
  };

  const selectedDestObj = useMemo(
    () =>
      destinations.find(
        (d) => d.name.toLowerCase() === String(draft.destination).toLowerCase()
      ) || destinations[0],
    [destinations, draft.destination]
  );

  const estimatedQuoteInr = useMemo(() => {
    const basePerNight = selectedDestObj
      ? Math.round(selectedDestObj.startingPriceInr / 5)
      : 12000;
    const tierFactor =
      draft.hotelCategory === '5 Star'
        ? 1.45
        : draft.hotelCategory === 'Boutique Resort'
        ? 1.25
        : draft.hotelCategory === '3 Star'
        ? 0.82
        : 1;
    const activitiesPerPerson = (draft.activities?.length || 0) * 3800;
    const perAdult = Math.round(basePerNight * draft.durationNights * tierFactor) + activitiesPerPerson;
    const perChild = Math.round(perAdult * 0.62);
    return draft.adults * perAdult + draft.children * perChild;
  }, [selectedDestObj, draft.durationNights, draft.hotelCategory, draft.adults, draft.children, draft.activities]);

  const validateStep = (currentStep) => {
    if (currentStep === 1 && !draft.destination.trim()) {
      return 'Please select a destination to continue.';
    }
    if (currentStep === 2 && !draft.departureCity.trim()) {
      return 'Please select your departure city.';
    }
    if (currentStep === 3 && !draft.travelDate) {
      return 'Please pick a preferred departure date (you can mark it flexible below).';
    }
    if (currentStep === 10) {
      if (!draft.name.trim()) return 'Please enter your full name.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email.trim())) {
        return 'Please enter a valid email address.';
      }
      if (draft.phone.trim().length < 7) return 'Please enter a valid phone number.';
    }
    return '';
  };

  const handleNext = () => {
    const err = validateStep(step);
    if (err) {
      setFormError(err);
      return;
    }
    setFormError('');
    setStep((s) => Math.min(TOTAL_STEPS, s + 1));
  };

  const handlePrev = () => {
    setFormError('');
    setStep((s) => Math.max(1, s - 1));
  };

  const handleSubmit = async () => {
    const err = validateStep(10);
    if (err) {
      setStep(10);
      setFormError(err);
      return;
    }
    setSubmitting(true);
    setFormError('');
    try {
      const res = await api.submitEnquiry(
        {
          source: 'custom_trip',
          name: draft.name.trim(),
          email: draft.email.trim(),
          phone: draft.phone.trim(),
          destination: draft.destination,
          departureCity: draft.departureCity,
          travelDate: `${draft.travelDate} (${draft.dateFlexibility})`,
          adults: draft.adults,
          children: draft.children,
          durationNights: draft.durationNights,
          hotelCategory: draft.hotelCategory,
          budgetInr: draft.budgetInr,
          activities: draft.activities,
          preferences: draft.preferences,
          notes: draft.notes,
          estimatedQuoteInr,
        },
        token
      );
      setSubmittedEnquiry(res.enquiry);
      localStorage.removeItem(STORAGE_KEY);
      showToast('Custom trip request submitted!', 'success');
    } catch (errSubmit) {
      setFormError(errSubmit.message || 'Could not submit your custom trip request.');
    } finally {
      setSubmitting(false);
    }
  };

  const resetPlanner = () => {
    localStorage.removeItem(STORAGE_KEY);
    setSubmittedEnquiry(null);
    setStep(1);
    setDraft((prev) => ({
      ...prev,
      travelDate: '',
      notes: '',
    }));
  };

  if (submittedEnquiry) {
    return (
      <div className="custom-trip-page">
        <section className="asap-section">
          <div className="asap-container">
            <div className="custom-success-card">
              <CheckCircle2 size={38} />
              <h1>Custom Trip Request Logged</h1>
              <p>
                Thank you, <strong>{submittedEnquiry.name}</strong>. Your custom{' '}
                <strong>{submittedEnquiry.destination}</strong> plan (Reference:{' '}
                <strong className="tabular-nums">{submittedEnquiry.id}</strong>) has been saved to
                our advisor desk.
              </p>
              <div className="custom-success-summary">
                <div>
                  <small>Departure</small>
                  <strong>{submittedEnquiry.departureCity}</strong>
                </div>
                <div>
                  <small>Duration &amp; Stay</small>
                  <strong>
                    {submittedEnquiry.durationNights} Nights · {submittedEnquiry.hotelCategory}
                  </strong>
                </div>
                <div>
                  <small>Travellers</small>
                  <strong>
                    {submittedEnquiry.adults} Adults, {submittedEnquiry.children} Children
                  </strong>
                </div>
                <div>
                  <small>Sample Estimate</small>
                  <strong className="tabular-nums">
                    {formatInr(submittedEnquiry.estimatedQuoteInr)}
                  </strong>
                </div>
              </div>
              <p className="sample-disclosure">
                This is a sample quote estimate. No live payment has been charged—an ASAP Holidays
                specialist will verify live flight and hotel rates before sharing your final booking link.
              </p>
              <div className="custom-success-actions">
                <button type="button" className="asap-btn asap-btn--outline" onClick={resetPlanner}>
                  <RotateCcw size={15} />
                  Plan Another Trip
                </button>
                <Link to="/packages" className="asap-btn asap-btn--primary">
                  Browse Curated Packages
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  const progressPct = Math.round((step / TOTAL_STEPS) * 100);

  return (
    <div className="custom-trip-page">
      <section className="custom-trip-hero">
        <div className="asap-container">
          <div className="custom-hero-top">
            <div>
              <div className="asap-section-kicker">{TOTAL_STEPS}-Step Interactive Trip Builder</div>
              <h1>Customize Your Holiday</h1>
            </div>
            <div className="custom-progress-meta tabular-nums">
              Step {step} of {TOTAL_STEPS} · {progressPct}% Complete
            </div>
          </div>

          <div
            className="custom-progress-bar"
            role="progressbar"
            aria-valuenow={progressPct}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <div className="custom-progress-fill" style={{ width: `${progressPct}%` }} />
          </div>

          <div className="custom-step-pills">
            {STEP_LABELS.map((label, idx) => {
              const stepNum = idx + 1;
              const isCurrent = step === stepNum;
              const isDone = step > stepNum;
              return (
                <button
                  key={label}
                  type="button"
                  className={`custom-step-btn ${isCurrent ? 'is-current' : ''} ${isDone ? 'is-done' : ''}`}
                  onClick={() => {
                    if (stepNum <= step) {
                      setFormError('');
                      setStep(stepNum);
                    }
                  }}
                  disabled={stepNum > step}
                >
                  <span className="tabular-nums">{isDone ? '✓' : stepNum}</span>
                  <span>{label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="asap-section">
        <div className="asap-container custom-planner-grid">
          <div className="custom-step-card">
            {formError && (
              <div className="enquiry-form-error" role="alert" style={{ marginBottom: '16px' }}>
                {formError}
              </div>
            )}

            {/* Step 1: Select Destination */}
            {step === 1 && (
              <div className="custom-step-pane">
                <h2>1. Where would you like to travel?</h2>
                <p>Choose from our 16 flagship international and domestic destinations.</p>
                <div className="custom-option-grid">
                  {destinations.map((dest) => (
                    <button
                      key={dest.id}
                      type="button"
                      className={`custom-choice-card ${draft.destination === dest.name ? 'is-selected' : ''}`}
                      onClick={() => updateField('destination', dest.name)}
                    >
                      <strong>{dest.name}</strong>
                      <small>{dest.country} · Sample from {formatInr(dest.startingPriceInr)}</small>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 2: Select Departure City */}
            {step === 2 && (
              <div className="custom-step-pane">
                <h2>2. Which city will you depart from?</h2>
                <p>Helps our planners suggest convenient direct or one-stop flight timings.</p>
                <div className="custom-option-grid">
                  {DEPARTURE_CITIES.map((city) => (
                    <button
                      key={city}
                      type="button"
                      className={`custom-choice-card ${draft.departureCity === city ? 'is-selected' : ''}`}
                      onClick={() => updateField('departureCity', city)}
                    >
                      <strong>{city}</strong>
                      <small>Domestic &amp; International departures</small>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 3: Select Travel Dates */}
            {step === 3 && (
              <div className="custom-step-pane">
                <h2>3. When are you planning to depart?</h2>
                <p>Pick your ideal departure date and tell us whether your schedule is flexible.</p>
                <div className="custom-date-fields">
                  <label className="enquiry-field">
                    <span>Preferred Departure Date *</span>
                    <input
                      type="date"
                      value={draft.travelDate}
                      min={new Date().toISOString().split('T')[0]}
                      onChange={(e) => updateField('travelDate', e.target.value)}
                    />
                  </label>
                  <div className="custom-flex-options">
                    {['Exact Dates', 'Flexible (±3 Days)', 'Flexible Month'].map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        className={`custom-choice-card ${draft.dateFlexibility === opt ? 'is-selected' : ''}`}
                        onClick={() => updateField('dateFlexibility', opt)}
                      >
                        <strong>{opt}</strong>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Step 4: Select Travellers */}
            {step === 4 && (
              <div className="custom-step-pane">
                <h2>4. Who is travelling on this holiday?</h2>
                <p>Specify adults and children so room occupancy and pricing estimates stay accurate.</p>
                <div className="custom-counter-list">
                  <div className="custom-counter-row">
                    <div>
                      <strong>Adults</strong>
                      <small>Age 12+ years</small>
                    </div>
                    <div className="pkg-stepper">
                      <button
                        type="button"
                        onClick={() => updateField('adults', Math.max(1, draft.adults - 1))}
                        aria-label="Decrease adults"
                      >
                        <Minus size={15} />
                      </button>
                      <span className="tabular-nums">{draft.adults}</span>
                      <button
                        type="button"
                        onClick={() => updateField('adults', Math.min(14, draft.adults + 1))}
                        aria-label="Increase adults"
                      >
                        <Plus size={15} />
                      </button>
                    </div>
                  </div>

                  <div className="custom-counter-row">
                    <div>
                      <strong>Children</strong>
                      <small>Age 2 – 11 years</small>
                    </div>
                    <div className="pkg-stepper">
                      <button
                        type="button"
                        onClick={() => updateField('children', Math.max(0, draft.children - 1))}
                        aria-label="Decrease children"
                      >
                        <Minus size={15} />
                      </button>
                      <span className="tabular-nums">{draft.children}</span>
                      <button
                        type="button"
                        onClick={() => updateField('children', Math.min(10, draft.children + 1))}
                        aria-label="Increase children"
                      >
                        <Plus size={15} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 5: Duration */}
            {step === 5 && (
              <div className="custom-step-pane">
                <h2>5. How many nights would you like to stay?</h2>
                <p>Recommended for {draft.destination}: {selectedDestObj?.idealDuration || '5 – 7 Nights'}.</p>
                <div className="custom-option-grid">
                  {[3, 4, 5, 6, 7, 8, 9, 10].map((nights) => (
                    <button
                      key={nights}
                      type="button"
                      className={`custom-choice-card ${draft.durationNights === nights ? 'is-selected' : ''}`}
                      onClick={() => updateField('durationNights', nights)}
                    >
                      <strong className="tabular-nums">{nights} Nights / {nights + 1} Days</strong>
                      <small>{nights <= 4 ? 'Quick getaway' : nights <= 7 ? 'Balanced pace' : 'In-depth tour'}</small>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 6: Hotel Preferences */}
            {step === 6 && (
              <div className="custom-step-pane">
                <h2>6. Select your preferred stay category</h2>
                <p>Every property is vetted for location, cleanliness, and transfer convenience.</p>
                <div className="custom-option-grid">
                  {[
                    { id: '3 Star', desc: 'Clean, central comfort stays' },
                    { id: '4 Star', desc: 'Handpicked upscale resorts & hotels' },
                    { id: 'Boutique Resort', desc: 'Private villas, chalets & heritage stays' },
                    { id: '5 Star', desc: 'Flagship luxury resorts & suites' },
                  ].map((tier) => (
                    <button
                      key={tier.id}
                      type="button"
                      className={`custom-choice-card ${draft.hotelCategory === tier.id ? 'is-selected' : ''}`}
                      onClick={() => updateField('hotelCategory', tier.id)}
                    >
                      <strong>{tier.id}</strong>
                      <small>{tier.desc}</small>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 7: Activities */}
            {step === 7 && (
              <div className="custom-step-pane">
                <h2>7. Choose sightseeing &amp; activities to include</h2>
                <p>Add guided excursions, cruises, or passes. Your sample estimate adjusts automatically.</p>
                <div className="custom-option-grid">
                  {CUSTOMIZER_ACTIVITIES.map((act) => {
                    const active = draft.activities.includes(act.label);
                    return (
                      <button
                        key={act.id}
                        type="button"
                        className={`custom-choice-card ${active ? 'is-selected' : ''}`}
                        onClick={() => toggleListItem('activities', act.label)}
                      >
                        <strong className="custom-pref-title">
                          {active && <Check size={15} />}
                          {act.label}
                        </strong>
                        <small>{act.tag}</small>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Step 8: Travel Preferences */}
            {step === 8 && (
              <div className="custom-step-pane">
                <h2>8. Pick experiences &amp; pacing preferences</h2>
                <p>Select as many priorities as you like so our planner tailors your daily flow.</p>
                <div className="custom-option-grid">
                  {CUSTOMIZER_PREFERENCES.map((pref) => {
                    const active = draft.preferences.includes(pref);
                    return (
                      <button
                        key={pref}
                        type="button"
                        className={`custom-choice-card ${active ? 'is-selected' : ''}`}
                        onClick={() => toggleListItem('preferences', pref)}
                      >
                        <strong className="custom-pref-title">
                          {active && <Check size={15} />}
                          {pref}
                        </strong>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Step 9: Budget */}
            {step === 9 && (
              <div className="custom-step-pane">
                <h2>9. What is your comfortable total trip budget?</h2>
                <p>Adjust your target overall budget so we balance hotel tiers and activities accordingly.</p>
                <div className="custom-budget-box">
                  <div className="custom-budget-val tabular-nums">{formatInr(draft.budgetInr)}</div>
                  <input
                    type="range"
                    min={30000}
                    max={800000}
                    step={10000}
                    value={draft.budgetInr}
                    onChange={(e) => updateField('budgetInr', Number(e.target.value))}
                    className="pkg-range-slider"
                    aria-label="Target total holiday budget"
                  />
                  <div className="pkg-range-bounds tabular-nums">
                    <span>₹30,000</span>
                    <span>₹8,00,000</span>
                  </div>
                </div>
              </div>
            )}

            {/* Step 10: Contact Info */}
            {step === 10 && (
              <div className="custom-step-pane">
                <h2>10. Where should we send your custom itinerary?</h2>
                <p>No spam—used solely by an ASAP Holidays specialist to share your tailored quote.</p>
                <div className="enquiry-form-grid">
                  <label className="enquiry-field">
                    <span>Full Name *</span>
                    <input
                      type="text"
                      value={draft.name}
                      onChange={(e) => updateField('name', e.target.value)}
                      placeholder="Your full name"
                    />
                  </label>
                  <label className="enquiry-field">
                    <span>Email Address *</span>
                    <input
                      type="email"
                      value={draft.email}
                      onChange={(e) => updateField('email', e.target.value)}
                      placeholder="you@example.com"
                    />
                  </label>
                  <label className="enquiry-field">
                    <span>Phone / WhatsApp *</span>
                    <input
                      type="tel"
                      value={draft.phone}
                      onChange={(e) => updateField('phone', e.target.value)}
                      placeholder="+91 98200 12345"
                    />
                  </label>
                </div>
                <label className="enquiry-field" style={{ marginTop: '12px' }}>
                  <span>Special Notes (Anniversary, dietary, flight timing, etc.)</span>
                  <textarea
                    rows={3}
                    value={draft.notes}
                    onChange={(e) => updateField('notes', e.target.value)}
                    placeholder="Optional notes for your trip planner..."
                  />
                </label>
              </div>
            )}

            {/* Step 11: Trip Summary & Submit */}
            {step === 11 && (
              <div className="custom-step-pane">
                <h2>11. Trip Summary &amp; Submit Request</h2>
                <p>Verify every detail below before sending your custom itinerary request.</p>
                <div className="custom-review-table">
                  <div><span>Destination</span><strong>{draft.destination}</strong></div>
                  <div><span>Departure City</span><strong>{draft.departureCity}</strong></div>
                  <div><span>Travel Date</span><strong>{draft.travelDate} ({draft.dateFlexibility})</strong></div>
                  <div><span>Travellers</span><strong>{draft.adults} Adults, {draft.children} Children</strong></div>
                  <div><span>Duration</span><strong>{draft.durationNights} Nights / {draft.durationNights + 1} Days</strong></div>
                  <div><span>Stay Category</span><strong>{draft.hotelCategory}</strong></div>
                  <div><span>Activities</span><strong>{draft.activities.join(', ') || 'Advisor Recommended'}</strong></div>
                  <div><span>Target Budget</span><strong className="tabular-nums">{formatInr(draft.budgetInr)}</strong></div>
                  <div><span>Preferences</span><strong>{draft.preferences.join(', ') || 'Standard'}</strong></div>
                  <div><span>Contact</span><strong>{draft.name} · {draft.email} · {draft.phone}</strong></div>
                </div>
              </div>
            )}

            <div className="custom-step-nav">
              <button
                type="button"
                className="asap-btn asap-btn--outline"
                onClick={handlePrev}
                disabled={step === 1}
              >
                <ChevronLeft size={16} />
                Previous
              </button>

              {step < TOTAL_STEPS ? (
                <button type="button" className="asap-btn asap-btn--primary" onClick={handleNext}>
                  Next Step
                  <ChevronRight size={16} />
                </button>
              ) : (
                <button
                  type="button"
                  className="asap-btn asap-btn--primary"
                  onClick={handleSubmit}
                  disabled={submitting}
                >
                  {submitting ? 'Submitting Request...' : 'Submit Custom Trip Request'}
                </button>
              )}
            </div>
          </div>

          {/* Live Dynamic Summary Sidebar */}
          <aside className="custom-summary-sidebar">
            <div className="custom-summary-card">
              <div className="custom-summary-kicker">Live Trip Summary</div>
              <h3>{draft.destination} Custom Plan</h3>
              <ul className="custom-summary-list">
                <li><span>From</span><strong>{draft.departureCity}</strong></li>
                <li><span>Date</span><strong>{draft.travelDate || 'Not selected yet'}</strong></li>
                <li><span>Travellers</span><strong>{draft.adults} Adults, {draft.children} Children</strong></li>
                <li><span>Duration</span><strong>{draft.durationNights} Nights</strong></li>
                <li><span>Stay</span><strong>{draft.hotelCategory}</strong></li>
                <li><span>Activities</span><strong>{draft.activities.length} selected</strong></li>
              </ul>

              <div className="custom-estimate-box">
                <small>Estimated Sample Package Cost</small>
                <strong className="tabular-nums">{formatInr(estimatedQuoteInr)}</strong>
                <p className="sample-disclosure">
                  Sample algorithmic estimate for land + stay planning. Live airfares and room rates are verified before billing. Your draft saves automatically.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
