import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, FileCheck2, Search } from 'lucide-react';
import EnquiryForm from '../components/EnquiryForm';
import { useTravelData } from '../context/TravelDataContext';
import { VISA_GUIDE_LIST } from '../data/staticContent';
import { useSeo } from '../hooks/useSeo';
import './VisaServicesPage.css';

export default function VisaServicesPage() {
  const { destinations } = useTravelData();
  const [query, setQuery] = useState('');
  const [visaFilter, setVisaFilter] = useState('all');

  useSeo({
    title: 'Tourist Visa Assistance & Entry Requirements | ASAP Holidays',
    description:
      'Review tourist visa processing timelines, visa-free destinations for Indian passport holders, and concierge documentation support at ASAP Holidays.',
  });

  const intlDestinations = useMemo(() => {
    const q = query.trim().toLowerCase();
    return destinations
      .filter((d) => d.type === 'international')
      .filter((d) => {
        if (visaFilter === 'visa-free' && !d.visaFree) return false;
        if (visaFilter === 'advance-visa' && d.visaFree) return false;
        if (!q) return true;
        return (
          d.name.toLowerCase().includes(q) ||
          d.country.toLowerCase().includes(q) ||
          (d.visaPolicy || '').toLowerCase().includes(q)
        );
      });
  }, [destinations, query, visaFilter]);

  return (
    <div className="visa-page">
      <section className="pkg-listing-hero">
        <div className="asap-container">
          <div className="dest-page-breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>Visa Services</span>
          </div>
          <h1>Tourist Visa Guidance &amp; Documentation</h1>
          <p>
            End-to-end itinerary letters, confirmed hotel vouchers, VFS slot guidance, and visa-free
            arrival readiness included with your ASAP Holidays booking.
          </p>
        </div>
      </section>

      <section className="asap-section">
        <div className="asap-container">
          <div className="asap-section-header">
            <div>
              <div className="asap-section-kicker">Regional Guidelines</div>
              <h2 className="asap-section-title">How We Support Your Visa Application</h2>
            </div>
          </div>

          <div className="visa-guides-grid">
            {VISA_GUIDE_LIST.map((item) => (
              <article key={item.id} className="visa-guide-card">
                <div className="visa-guide-head">
                  <FileCheck2 size={18} />
                  <span>{item.timeline}</span>
                </div>
                <h3>{item.region}</h3>
                <p className="visa-countries">{item.countries}</p>
                <p className="visa-support-copy">{item.assistance}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="asap-section asap-section--muted">
        <div className="asap-container">
          <div className="visa-checker-head">
            <div>
              <div className="asap-section-kicker">Destination Lookup</div>
              <h2 className="asap-section-title">Entry &amp; Visa Summary by Country</h2>
            </div>

            <div className="visa-checker-controls">
              <div className="visa-search-input">
                <Search size={15} />
                <input
                  type="text"
                  placeholder="Search country (e.g. Switzerland, Thailand)..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>

              <div className="visa-filter-btns">
                {[
                  { id: 'all', label: 'All International' },
                  { id: 'visa-free', label: 'Visa-Free / On Arrival' },
                  { id: 'advance-visa', label: 'Embassy / e-Visa' },
                ].map((btn) => (
                  <button
                    key={btn.id}
                    type="button"
                    className={`visa-filter-btn ${visaFilter === btn.id ? 'is-active' : ''}`}
                    onClick={() => setVisaFilter(btn.id)}
                  >
                    {btn.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="visa-country-grid">
            {intlDestinations.map((dest) => (
              <div key={dest.id} className="visa-country-card">
                <div className="visa-country-top">
                  <div>
                    <strong>{dest.name}</strong>
                    <small>{dest.country}</small>
                  </div>
                  <span className={`visa-badge ${dest.visaFree ? 'is-easy' : ''}`}>
                    {dest.visaFree ? 'Visa-Free / VOA' : 'e-Visa / Sticker'}
                  </span>
                </div>
                <p>{dest.visaPolicy}</p>
                <div className="visa-country-foot">
                  <span>Best time: {dest.bestTime}</span>
                  <Link to={`/destinations/${dest.slug}`}>Explore {dest.name} →</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="asap-section">
        <div className="asap-container visa-consult-grid">
          <div className="visa-consult-copy">
            <div className="asap-section-kicker">Advisory Note</div>
            <h2>Passport &amp; Filing Checklist</h2>
            <p>
              Visa decisions and timelines remain at the discretion of each destination’s embassy or
              consulate. Our specialists prepare verified holiday documents so your application packet
              is accurate on first submission.
            </p>
            <ul className="visa-checklist">
              <li>
                <Check size={16} />
                <span>Passport valid for at least 6 months beyond your return date</span>
              </li>
              <li>
                <Check size={16} />
                <span>Confirmed round-trip flight &amp; hotel reservation letters</span>
              </li>
              <li>
                <Check size={16} />
                <span>Day-by-day sightseeing cover letter &amp; travel insurance summary</span>
              </li>
              <li>
                <Check size={16} />
                <span>Country-specific financial &amp; employment document review</span>
              </li>
            </ul>
          </div>

          <div className="visa-consult-form-wrap">
            <EnquiryForm
              source="visa"
              defaultDestination="Visa Documentation Assistance"
              heading="Request Visa Guidance"
              subtitle="Share your target country and travel month for document timelines."
            />
          </div>
        </div>
      </section>
    </div>
  );
}
