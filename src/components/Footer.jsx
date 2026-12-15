import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import AsapLogo from '../assets/AsapLogo';
import './Footer.css';

const INDUSTRY_PARTNERS = [
  'Emirates',
  'Singapore Airlines',
  'Qatar Airways',
  'Air India',
  'Marriott Bonvoy',
  'Taj Hotels',
  'Club Med',
  'SOTC Partner Network',
];

export default function Footer() {
  return (
    <footer className="asap-footer">
      <div className="asap-container">
        <div className="asap-footer-partners">
          <div className="asap-footer-partners-label">Partnered with the best in the industry</div>
          <div className="asap-footer-partners-list">
            {INDUSTRY_PARTNERS.map((partner) => (
              <span key={partner} className="asap-footer-partner-name">
                {partner}
              </span>
            ))}
          </div>
        </div>

        <div className="asap-footer-about">
          <Link to="/" className="asap-footer-logo" aria-label="ASAP Holidays Home">
            <AsapLogo theme="dark" />
          </Link>
          <p className="asap-footer-desc">
            ASAP Holidays builds tailor-made international and domestic vacations around real
            flight timings, vetted stays, and transparent per-person estimates—verified by human
            specialists before you pay.
          </p>
        </div>

        <div className="asap-footer-cols-upper">
          <div>
            <h4 className="asap-footer-heading">ASAP Holidays</h4>
            <ul className="asap-footer-links">
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/blog">Travel Guides &amp; Blog</Link></li>
              <li><Link to="/customize-trip">Customize Your Trip</Link></li>
              <li><Link to="/packages">Holiday Tour Packages (56+)</Link></li>
              <li><Link to="/destinations">Explore Destinations (42)</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="asap-footer-heading">Policy</h4>
            <ul className="asap-footer-links">
              <li><Link to="/privacy-policy">Privacy Policy</Link></li>
              <li><Link to="/terms-and-conditions">Terms &amp; Conditions</Link></li>
              <li><Link to="/about">Verification &amp; Quote Policy</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="asap-footer-heading">Talk to us</h4>
            <ul className="asap-footer-contact-list">
              <li>
                <Phone size={14} />
                <span>+91 98200 12345 (Sample Desk)</span>
              </li>
              <li>
                <Mail size={14} />
                <span>hello@asapholidays.example.com</span>
              </li>
              <li>
                <MapPin size={14} />
                <span>Bengaluru · Mumbai · New Delhi</span>
              </li>
              <li>
                <Link to="/contact" className="asap-footer-inline-link">Send an Enquiry →</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="asap-footer-heading">Account &amp; Tools</h4>
            <ul className="asap-footer-links">
              <li><Link to="/wishlist">Saved Wishlist</Link></li>
              <li><Link to="/dashboard">Customer Dashboard</Link></li>
              <li><Link to="/login">Sign In / Register</Link></li>
              <li><Link to="/admin">Advisor Admin Portal</Link></li>
            </ul>
          </div>
        </div>

        <div className="asap-footer-cols-lower">
          <div>
            <h4 className="asap-footer-heading">International Holiday Destinations</h4>
            <ul className="asap-footer-links">
              <li><Link to="/destinations/maldives">Maldives Packages</Link></li>
              <li><Link to="/destinations/bali">Bali Holidays</Link></li>
              <li><Link to="/destinations/switzerland">Switzerland Tours</Link></li>
              <li><Link to="/destinations/greece">Greece &amp; Santorini</Link></li>
              <li><Link to="/destinations/dubai">Dubai Escapes</Link></li>
              <li><Link to="/destinations/thailand">Thailand Holidays</Link></li>
              <li><Link to="/destinations/vietnam">Vietnam Packages</Link></li>
              <li><Link to="/destinations/japan">Japan Cherry Blossom</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="asap-footer-heading">Themed Destinations</h4>
            <ul className="asap-footer-links">
              <li><Link to="/honeymoon-packages">Honeymoon Packages</Link></li>
              <li><Link to="/family-packages">Family Packages</Link></li>
              <li><Link to="/luxury-packages">Luxury Packages</Link></li>
              <li><Link to="/packages?category=Adventure">Adventure Packages</Link></li>
              <li><Link to="/packages?category=Cultural">Cultural Heritage Tours</Link></li>
              <li><Link to="/international-holidays">All International Holidays</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="asap-footer-heading">Domestic &amp; Regional Escapes</h4>
            <ul className="asap-footer-links">
              <li><Link to="/destinations/kashmir">Kashmir Holidays</Link></li>
              <li><Link to="/destinations/kerala">Kerala Backwaters</Link></li>
              <li><Link to="/destinations/andaman">Andaman Islands</Link></li>
              <li><Link to="/destinations/rajasthan">Rajasthan Palaces</Link></li>
              <li><Link to="/destinations/himachal-pradesh">Himachal Pradesh</Link></li>
              <li><Link to="/domestic-holidays">All Domestic Holidays</Link></li>
            </ul>
          </div>
        </div>

        <div className="asap-footer-bottom">
          <p className="asap-footer-disclaimer">
            Notice: Displayed prices, booking counts, and traveller reviews are sample catalog
            demonstration records. Live airline, hotel, and payment processing occur only after advisor
            verification.
          </p>
          <p className="asap-footer-copy">
            © {new Date().getFullYear()} ASAP Holidays. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
