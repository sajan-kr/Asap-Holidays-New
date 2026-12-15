import { Link } from 'react-router-dom';
import { useTravelData } from '../context/TravelDataContext';
import { useSeo } from '../hooks/useSeo';
import './SitemapPage.css';

export default function SitemapPage() {
  const { destinations, packages, blogs } = useTravelData();

  useSeo({
    title: 'Sitemap | ASAP Holidays',
    description: 'Browse every destination, holiday package, travel style, and planning resource on ASAP Holidays.',
  });

  const intlDestinations = destinations.filter((d) => d.type === 'international');
  const domesticDestinations = destinations.filter((d) => d.type === 'domestic');

  return (
    <div className="sitemap-page">
      <section className="pkg-listing-hero">
        <div className="asap-container">
          <div className="dest-page-breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>Sitemap</span>
          </div>
          <h1>ASAP Holidays Sitemap</h1>
          <p>
            Direct directory of holiday styles, global &amp; India destinations, curated packages,
            and traveller support pages.
          </p>
        </div>
      </section>

      <section className="asap-section">
        <div className="asap-container sitemap-grid">
          <div className="sitemap-card">
            <h2>Core Pages &amp; Tools</h2>
            <ul>
              <li><Link to="/">Homepage</Link></li>
              <li><Link to="/customize-trip">Plan My Trip (9-Step Customizer)</Link></li>
              <li><Link to="/packages">All Holiday Packages ({packages.length})</Link></li>
              <li><Link to="/search">Holiday Search Engine</Link></li>
              <li><Link to="/deals">Exclusive Travel Deals</Link></li>
              <li><Link to="/visa-services">Visa Services &amp; Entry Guide</Link></li>
              <li><Link to="/wishlist">Saved Wishlist</Link></li>
              <li><Link to="/about-us">About ASAP Holidays</Link></li>
              <li><Link to="/contact-us">Contact &amp; Consultation</Link></li>
              <li><Link to="/blog">Travel Blogs ({blogs.length})</Link></li>
            </ul>
          </div>

          <div className="sitemap-card">
            <h2>Holiday Styles</h2>
            <ul>
              <li><Link to="/honeymoon-packages">Honeymoon Packages</Link></li>
              <li><Link to="/family-packages">Family Holidays</Link></li>
              <li><Link to="/group-tours">Guided Group Tours</Link></li>
              <li><Link to="/luxury-holidays">Luxury Holidays</Link></li>
              <li><Link to="/cruise-holidays">Ocean &amp; Coastal Cruises</Link></li>
              <li><Link to="/packages?category=Adventure">Adventure Tours</Link></li>
              <li><Link to="/packages?category=Cultural">Cultural Heritage Tours</Link></li>
              <li><Link to="/privacy-policy">Privacy Policy</Link></li>
              <li><Link to="/terms-and-conditions">Terms &amp; Conditions</Link></li>
              <li><Link to="/cancellation-policy">Cancellation &amp; Refund Policy</Link></li>
            </ul>
          </div>

          <div className="sitemap-card">
            <h2>International Destinations ({intlDestinations.length})</h2>
            <ul className="sitemap-cols">
              {intlDestinations.map((d) => (
                <li key={d.id}>
                  <Link to={`/destinations/${d.slug}`}>{d.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="sitemap-card">
            <h2>Domestic India Escapes ({domesticDestinations.length})</h2>
            <ul className="sitemap-cols">
              {domesticDestinations.map((d) => (
                <li key={d.id}>
                  <Link to={`/destinations/${d.slug}`}>{d.name}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
