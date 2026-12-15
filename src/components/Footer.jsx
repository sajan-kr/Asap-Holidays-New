import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="asap-footer">
      <div className="asap-container">
        <div className="asap-footer-grid">
          <div className="asap-footer-brand-col">
            <Link to="/" className="asap-footer-logo">
              ASAP <span>Holidays</span>
            </Link>
            <p className="asap-footer-desc">
              Tailor-made international and domestic holidays crafted around realistic pacing,
              handpicked stays, and transparent quote verification before payment.
            </p>
            <div className="asap-footer-contacts">
              <div>
                <Phone size={15} />
                <span>+91 98200 12345 (Sample Concierge Desk)</span>
              </div>
              <div>
                <Mail size={15} />
                <span>hello@asapholidays.example.com</span>
              </div>
              <div>
                <MapPin size={15} />
                <span>Bengaluru · Mumbai · New Delhi</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="asap-footer-heading">Top Destinations</h4>
            <ul className="asap-footer-links">
              <li><Link to="/destinations/maldives">Maldives Packages</Link></li>
              <li><Link to="/destinations/bali">Bali Holidays</Link></li>
              <li><Link to="/destinations/switzerland">Switzerland Tours</Link></li>
              <li><Link to="/destinations/greece">Greece &amp; Santorini</Link></li>
              <li><Link to="/destinations/dubai">Dubai Escapes</Link></li>
              <li><Link to="/destinations/kashmir">Kashmir Holidays</Link></li>
              <li><Link to="/destinations/kerala">Kerala Backwaters</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="asap-footer-heading">Holiday Styles</h4>
            <ul className="asap-footer-links">
              <li><Link to="/international-holidays">International Holidays</Link></li>
              <li><Link to="/domestic-holidays">Domestic Holidays</Link></li>
              <li><Link to="/honeymoon-packages">Honeymoon Packages</Link></li>
              <li><Link to="/family-packages">Family Packages</Link></li>
              <li><Link to="/luxury-packages">Luxury Packages</Link></li>
              <li><Link to="/customize-trip">Customize Your Trip</Link></li>
              <li><Link to="/packages">Browse All 32+ Packages</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="asap-footer-heading">Company &amp; Support</h4>
            <ul className="asap-footer-links">
              <li><Link to="/about">About ASAP Holidays</Link></li>
              <li><Link to="/blog">Travel Journal &amp; Guides</Link></li>
              <li><Link to="/contact">Contact &amp; Enquiries</Link></li>
              <li><Link to="/wishlist">Saved Wishlist</Link></li>
              <li><Link to="/dashboard">Customer Dashboard</Link></li>
              <li><Link to="/admin">Admin Portal</Link></li>
              <li><Link to="/privacy-policy">Privacy Policy</Link></li>
              <li><Link to="/terms-and-conditions">Terms &amp; Conditions</Link></li>
            </ul>
          </div>
        </div>

        <div className="asap-footer-bottom">
          <p className="asap-footer-disclaimer">
            Notice: Displayed fares, reviews, and availability snapshots are sample catalog estimates. Live hotel, flight, and payment confirmation occurs only after advisor verification.
          </p>
          <p className="asap-footer-copy">
            © {new Date().getFullYear()} ASAP Holidays. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
