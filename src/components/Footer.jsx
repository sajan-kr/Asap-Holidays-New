import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUp,
  ChevronDown,
  Lock,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import AsapLogo from '../assets/AsapLogo';
import SmartImage from './SmartImage';
import { api } from '../services/api';
import './Footer.css';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [consent, setConsent] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState({ type: '', text: '' });

  const [mobileOpenCols, setMobileOpenCols] = useState({
    intl: false,
    domestic: false,
    company: false,
  });

  const toggleMobileCol = (key) => {
    setMobileOpenCols((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSubscribe = async (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setFeedback({ type: 'error', text: 'Please enter a valid email address.' });
      return;
    }
    if (!consent) {
      setFeedback({ type: 'error', text: 'Please accept the privacy notice before subscribing.' });
      return;
    }
    setSubmitting(true);
    setFeedback({ type: '', text: '' });
    try {
      const res = await api.subscribeNewsletter(trimmed);
      setEmail('');
      setConsent(false);
      setFeedback({
        type: 'success',
        text: res.staticPreviewMode
          ? 'Saved locally in static preview mode. Live email dispatch connects with a configured backend.'
          : res.alreadySubscribed
          ? 'You are already subscribed to ASAP Holidays updates.'
          : 'Subscribed! Travel inspiration and seasonal offers will reach your inbox.',
      });
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err.message || 'Unable to process your subscription right now.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="asap-footer-wrapper">
      {/* Level 1: Pre-Footer Consultation Banner */}
      <section className="pre-footer-banner" aria-label="Travel consultation">
        <div className="asap-container pre-footer-grid">
          <div className="pre-footer-copy">
            <span className="pre-footer-kicker">Custom Holiday Consultation</span>
            <h2>Your Next Adventure Starts Here.</h2>
            <p>
              Tell us where you want to go, and our travel experts will help you create your perfect
              holiday.
            </p>
            <div className="pre-footer-actions">
              <Link to="/customize-trip" className="asap-btn asap-btn--primary">
                Plan My Holiday
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link to="/contact-us" className="asap-btn asap-btn--outline">
                Talk to a Travel Expert
              </Link>
            </div>
          </div>

          <div className="pre-footer-media">
            <SmartImage
              src="/src/assets/images/dest_santorini_sunset_1797352475397.jpg"
              alt="Tailor-made sunset coastal escape planned by ASAP Holidays"
            />
          </div>
        </div>
      </section>

      {/* Level 2, 3 & 4: Main Multi-Level Dark Footer */}
      <footer className="asap-footer">
        <div className="asap-container">
          {/* Level 2: Five Professionally Aligned Columns */}
          <div className="asap-footer-grid">
            {/* Column 1: Brand Information */}
            <div className="asap-footer-brand-col">
              <Link to="/" className="asap-footer-logo" aria-label="ASAP Holidays Home">
                <AsapLogo theme="dark" />
              </Link>
              <p className="asap-footer-intro">
                Discover the world with personalized holidays, thoughtfully crafted itineraries and
                dedicated travel assistance. Your journey begins with ASAP Holidays.
              </p>

              <ul className="asap-footer-contact">
                <li>
                  <Phone size={14} aria-hidden="true" />
                  <a href="tel:+919820012345">+91 98200 12345 (Sample Desk)</a>
                </li>
                <li>
                  <Mail size={14} aria-hidden="true" />
                  <a href="mailto:hello@asapholidays.example.com">hello@asapholidays.example.com</a>
                </li>
                <li>
                  <MapPin size={14} aria-hidden="true" />
                  <span>MG Road, Bengaluru · Mumbai · New Delhi</span>
                </li>
              </ul>

              <div className="asap-footer-socials" aria-label="Social media channels">
                <a
                  href="https://www.instagram.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="ASAP Holidays on Instagram"
                >
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                </a>
                <a
                  href="https://www.facebook.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="ASAP Holidays on Facebook"
                >
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                </a>
                <a
                  href="https://www.youtube.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="ASAP Holidays on YouTube"
                >
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                    <path d="m10 15 5-3-5-3z" />
                  </svg>
                </a>
                <a
                  href="https://www.linkedin.com/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="ASAP Holidays on LinkedIn"
                >
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect width="4" height="12" x="2" y="9" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </a>
              </div>
            </div>

            {/* Column 2: International Holidays */}
            <div className={`asap-footer-col ${mobileOpenCols.intl ? 'is-open' : ''}`}>
              <button
                type="button"
                className="asap-footer-col-trigger"
                aria-expanded={mobileOpenCols.intl}
                onClick={() => toggleMobileCol('intl')}
              >
                <span>International Holidays</span>
                <ChevronDown size={16} />
              </button>
              <h4 className="asap-footer-heading">International Holidays</h4>
              <ul className="asap-footer-links">
                <li><Link to="/destinations/maldives">Maldives</Link></li>
                <li><Link to="/destinations/dubai">Dubai</Link></li>
                <li><Link to="/destinations/bali">Bali</Link></li>
                <li><Link to="/destinations/thailand">Thailand</Link></li>
                <li><Link to="/destinations/singapore">Singapore</Link></li>
                <li><Link to="/destinations/vietnam">Vietnam</Link></li>
                <li><Link to="/destinations/switzerland">Europe</Link></li>
                <li><Link to="/destinations/mauritius">Mauritius</Link></li>
                <li><Link to="/international-holidays" className="is-accent-link">View All Destinations</Link></li>
              </ul>
            </div>

            {/* Column 3: Domestic Holidays */}
            <div className={`asap-footer-col ${mobileOpenCols.domestic ? 'is-open' : ''}`}>
              <button
                type="button"
                className="asap-footer-col-trigger"
                aria-expanded={mobileOpenCols.domestic}
                onClick={() => toggleMobileCol('domestic')}
              >
                <span>Domestic Holidays</span>
                <ChevronDown size={16} />
              </button>
              <h4 className="asap-footer-heading">Domestic Holidays</h4>
              <ul className="asap-footer-links">
                <li><Link to="/destinations/kashmir">Kashmir</Link></li>
                <li><Link to="/destinations/himachal-pradesh">Himachal Pradesh</Link></li>
                <li><Link to="/destinations/kerala">Kerala</Link></li>
                <li><Link to="/destinations/goa">Goa</Link></li>
                <li><Link to="/destinations/rajasthan">Rajasthan</Link></li>
                <li><Link to="/destinations/andaman">Andaman</Link></li>
                <li><Link to="/destinations/sikkim">North East India</Link></li>
                <li><Link to="/domestic-holidays" className="is-accent-link">View All India Packages</Link></li>
              </ul>
            </div>

            {/* Column 4: Company and Support */}
            <div className={`asap-footer-col ${mobileOpenCols.company ? 'is-open' : ''}`}>
              <button
                type="button"
                className="asap-footer-col-trigger"
                aria-expanded={mobileOpenCols.company}
                onClick={() => toggleMobileCol('company')}
              >
                <span>Company and Support</span>
                <ChevronDown size={16} />
              </button>
              <h4 className="asap-footer-heading">Company and Support</h4>
              <ul className="asap-footer-links">
                <li><Link to="/about-us">About Us</Link></li>
                <li><Link to="/contact-us">Contact Us</Link></li>
                <li><Link to="/blog">Travel Blogs</Link></li>
                <li><Link to="/#reviews">Customer Reviews</Link></li>
                <li><Link to="/about-us#careers">Careers</Link></li>
                <li><Link to="/#faqs">Frequently Asked Questions</Link></li>
                <li><Link to="/customize-trip">Booking Assistance</Link></li>
                <li><Link to="/cancellation-policy">Cancellation Policy</Link></li>
              </ul>
            </div>

            {/* Column 5: Newsletter */}
            <div className="asap-footer-newsletter">
              <h4 className="asap-footer-heading">Stay Inspired. Travel More.</h4>
              <p className="asap-footer-news-desc">
                Receive travel inspiration, exclusive holiday offers and destination updates.
              </p>
              <form className="asap-footer-news-form" onSubmit={handleSubscribe} noValidate>
                <div className="asap-footer-news-input-row">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address"
                    aria-label="Email address for newsletter"
                    required
                  />
                  <button type="submit" disabled={submitting}>
                    {submitting ? 'Joining...' : 'Subscribe'}
                  </button>
                </div>

                <label className="asap-footer-consent">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                  />
                  <span>I agree to receive travel updates per the Privacy Policy.</span>
                </label>

                {feedback.text && (
                  <div
                    className={`asap-footer-feedback ${feedback.type === 'error' ? 'is-error' : 'is-success'}`}
                    role={feedback.type === 'error' ? 'alert' : 'status'}
                  >
                    {feedback.text}
                  </div>
                )}
              </form>
            </div>
          </div>

          {/* Level 3: Trust and Payment Section (Verified Operational Facts Only) */}
          <div className="asap-footer-trust-bar">
            <div className="asap-footer-trust-item">
              <Lock size={15} aria-hidden="true" />
              <span>Zero automated card capture — advisor inventory check before payment</span>
            </div>
            <div className="asap-footer-trust-item">
              <ShieldCheck size={15} aria-hidden="true" />
              <span>Accepted on verified final invoices: UPI, Cards &amp; Bank Transfer</span>
            </div>
            <div className="asap-footer-trust-item">
              <span>Concierge Desk: Mon–Sat, 9:30 AM – 7:30 PM IST · Sample Demonstration Catalog</span>
            </div>
          </div>

          {/* Level 4: Footer Bottom Bar */}
          <div className="asap-footer-bottom">
            <p className="asap-footer-copy">
              © {new Date().getFullYear()} ASAP Holidays. All rights reserved.
            </p>

            <div className="asap-footer-legal-links">
              <Link to="/privacy-policy">Privacy Policy</Link>
              <Link to="/terms-and-conditions">Terms and Conditions</Link>
              <Link to="/refund-policy">Refund Policy</Link>
              <Link to="/cookie-policy">Cookie Policy</Link>
              <Link to="/sitemap">Sitemap</Link>
            </div>

            <button
              type="button"
              className="asap-back-to-top"
              onClick={scrollToTop}
              aria-label="Back to top"
            >
              <span>Back to top</span>
              <ArrowUp size={14} />
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
