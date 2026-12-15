import { Link } from 'react-router-dom';
import { WHY_CHOOSE_POINTS } from '../data/staticContent';
import { useSeo } from '../hooks/useSeo';
import SmartImage from '../components/SmartImage';
import './AboutPage.css';

export default function AboutPage() {
  useSeo({
    title: 'About ASAP Holidays | Tailor-Made Travel Designers',
    description:
      'Learn how ASAP Holidays plans custom international and domestic itineraries with honest sample estimates and advisor inventory checks.',
  });

  return (
    <div className="about-page">
      <section className="pkg-listing-hero">
        <div className="asap-container">
          <div className="dest-page-breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>About Us</span>
          </div>
          <h1>About ASAP Holidays</h1>
          <p>
            We design realistic, deeply customizable holidays built around flight arrival windows,
            hotel locations, and transparent pricing.
          </p>
        </div>
      </section>

      <section className="asap-section">
        <div className="asap-container about-split">
          <div className="about-copy">
            <h2>Built to Replace Rigid Group Bus Tours</h2>
            <p>
              Most travel packages force every traveller onto the same rigid schedule and generic
              airport hotels. ASAP Holidays was designed around modular itinerary planning—giving
              couples, families, and solo explorers full control over stay tiers, pacing, and local
              experiences.
            </p>
            <p>
              Before any payment is requested, our destination specialists verify live resort
              availability, ferry or rail seats, and visa timelines so there are zero last-minute
              surprises.
            </p>
            <div className="about-ctas">
              <Link to="/customize-trip" className="asap-btn asap-btn--primary">
                Customize Your Trip
              </Link>
              <Link to="/contact-us" className="asap-btn asap-btn--outline">
                Speak with an Advisor
              </Link>
            </div>
          </div>

          <div className="about-media">
            <SmartImage
              src="/src/assets/images/dest_swiss_alps_1797352475388.jpg"
              alt="Scenic alpine railway curated by ASAP Holidays"
            />
          </div>
        </div>
      </section>

      <section className="asap-section asap-section--muted">
        <div className="asap-container">
          <div className="asap-section-header">
            <div>
              <div className="asap-section-kicker">Our Principles</div>
              <h2 className="asap-section-title">How We Craft Every Itinerary</h2>
            </div>
          </div>
          <div className="about-why-grid">
            {WHY_CHOOSE_POINTS.map((point) => (
              <div key={point.number} className="about-why-card">
                <div className="about-why-num tabular-nums">{point.number}</div>
                <h3>{point.title}</h3>
                <p>{point.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="careers" className="asap-section">
        <div className="asap-container about-careers-card">
          <div>
            <div className="asap-section-kicker">Careers at ASAP Holidays</div>
            <h2>Join Our Destination Planning &amp; Concierge Teams</h2>
            <p>
              We work with route designers, visa documentation specialists, and travel operations
              coordinators across Bengaluru, Mumbai, and New Delhi. Write to our desk with your
              destination specialty and sample itinerary portfolio.
            </p>
          </div>
          <Link to="/contact-us" className="asap-btn asap-btn--secondary">
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  );
}
