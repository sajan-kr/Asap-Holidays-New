import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Calendar, Check, ChevronDown, Compass, FileText, Globe, Sparkles } from 'lucide-react';
import EnquiryForm from '../components/EnquiryForm';
import PackageCard from '../components/PackageCard';
import SmartImage from '../components/SmartImage';
import { EmptyState, ErrorState, LoadingGrid } from '../components/StateMessage';
import { useSeo } from '../hooks/useSeo';
import { api, formatInr } from '../services/api';
import './DestinationDetailsPage.css';

export default function DestinationDetailsPage() {
  const { slug } = useParams();
  const [destination, setDestination] = useState(null);
  const [packages, setPackages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [openFaq, setOpenFaq] = useState(0);

  useSeo({
    title: destination
      ? `${destination.name} Holiday Packages | ASAP Holidays`
      : 'Destination Details | ASAP Holidays',
    description: destination
      ? destination.tagline
      : 'Explore curated itineraries, best travel months, attractions, tips, and visa requirements.',
  });

  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      setError('');
      try {
        const data = await api.getDestinationBySlug(slug);
        if (!active) return;
        setDestination(data.destination);
        setPackages(data.packages || []);
        setOpenFaq(0);
      } catch (err) {
        if (!active) return;
        setError(err.message || 'Destination could not be loaded.');
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="asap-container" style={{ padding: '48px 24px' }}>
        <LoadingGrid count={3} />
      </div>
    );
  }

  if (error || !destination) {
    return (
      <div className="asap-container" style={{ padding: '64px 24px' }}>
        <ErrorState message={error || 'Destination not found.'} />
      </div>
    );
  }

  const attractions = destination.attractions?.length ? destination.attractions : destination.highlights;
  const travelTips = destination.travelTips || [];
  const faqs = destination.faqs || [];

  return (
    <div className="dest-details-page">
      <section className="dest-details-hero">
        <div className="dest-details-hero-bg">
          <SmartImage src={destination.image} alt={destination.name} priority />
          <div className="dest-details-scrim" aria-hidden="true" />
        </div>
        <div className="asap-container dest-details-hero-inner">
          <div className="dest-details-crumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to="/destinations">Destinations</Link>
            <span>/</span>
            <span>{destination.name}</span>
          </div>
          <h1>{destination.name} Holidays</h1>
          <p>{destination.tagline}</p>
          <div className="dest-details-actions">
            <Link
              to={`/customize-trip?destination=${encodeURIComponent(destination.name)}`}
              className="asap-btn asap-btn--primary"
            >
              <Sparkles size={16} />
              Customize {destination.name} Trip
            </Link>
            <a href="#dest-packages" className="asap-btn asap-btn--outline">
              View {packages.length} Packages
            </a>
          </div>
        </div>
      </section>

      <section className="dest-details-facts">
        <div className="asap-container dest-facts-grid">
          <div className="dest-fact-item">
            <Calendar size={18} />
            <div>
              <small>Best Time to Visit</small>
              <strong>{destination.bestTime}</strong>
            </div>
          </div>
          <div className="dest-fact-item">
            <Globe size={18} />
            <div>
              <small>Ideal Duration</small>
              <strong>{destination.idealDuration}</strong>
            </div>
          </div>
          <div className="dest-fact-item">
            <FileText size={18} />
            <div>
              <small>Visa &amp; Entry</small>
              <strong>{destination.visaPolicy}</strong>
            </div>
          </div>
          <div className="dest-fact-item">
            <span className="dest-fact-currency">{destination.currency}</span>
            <div>
              <small>Sample Starting Fare</small>
              <strong className="tabular-nums">From {formatInr(destination.startingPriceInr)}</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="asap-section">
        <div className="asap-container dest-overview-layout">
          <div>
            <h2 className="asap-section-title">Why Visit {destination.name}</h2>
            <p className="dest-overview-desc">{destination.description}</p>

            <h3 className="dest-highlights-heading">Top Attractions &amp; Experiences</h3>
            <ul className="dest-highlights-list">
              {attractions.map((item) => (
                <li key={item}>
                  <Check size={16} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {travelTips.length > 0 && (
              <div className="dest-tips-wrap">
                <h3 className="dest-highlights-heading">Practical Travel Tips</h3>
                <ul className="dest-tips-list">
                  {travelTips.map((tip) => (
                    <li key={tip}>
                      <Compass size={15} />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="dest-enquiry-card">
            <EnquiryForm
              defaultDestination={destination.name}
              source="package"
              heading={`Plan Your ${destination.name} Trip`}
              subtitle="Get a sample itinerary adjusted to your departure city and travel dates."
            />
          </div>
        </div>
      </section>

      <section id="dest-packages" className="asap-section asap-section--muted">
        <div className="asap-container">
          <div className="asap-section-header">
            <div>
              <div className="asap-section-kicker">Curated Itineraries</div>
              <h2 className="asap-section-title">{destination.name} Holiday Packages</h2>
              <p className="asap-section-subtitle">
                Sample starting fares per person. Click any package to inspect day-wise plans and request live inventory checks.
              </p>
            </div>
          </div>

          {packages.length === 0 ? (
            <EmptyState
              title={`Custom ${destination.name} trips available`}
              description="Use our 9-step trip planner to build a fresh itinerary for this destination."
            />
          ) : (
            <div className="dest-packages-grid">
              {packages.map((pkg) => (
                <PackageCard key={pkg.id} pkg={pkg} />
              ))}
            </div>
          )}
        </div>
      </section>

      {faqs.length > 0 && (
        <section className="asap-section">
          <div className="asap-container dest-faq-wrap">
            <h2 className="asap-section-title">{destination.name} Travel FAQs</h2>
            <div className="dest-faq-list">
              {faqs.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className={`dest-faq-item ${isOpen ? 'is-open' : ''}`}>
                    <button
                      type="button"
                      className="dest-faq-trigger"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    >
                      <span>{item.q}</span>
                      <ChevronDown size={17} />
                    </button>
                    {isOpen && <p className="dest-faq-answer">{item.a}</p>}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
