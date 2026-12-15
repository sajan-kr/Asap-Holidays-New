import { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import {
  ChevronDown,
  Headphones,
  Heart,
  Mail,
  Menu,
  Phone,
  Search,
  ShieldCheck,
  User,
  X,
} from 'lucide-react';
import AsapLogo from '../assets/AsapLogo';
import { useAuth } from '../context/AuthContext';
import { useTravelData } from '../context/TravelDataContext';
import { useWishlist } from '../context/WishlistContext';
import { useScrollLock } from '../hooks/useScrollLock';
import { formatInr } from '../services/api';
import DestinationSearch from './DestinationSearch';
import LoginModal from './LoginModal';
import SmartImage from './SmartImage';
import './Navbar.css';

export default function Navbar() {
  const { destinations, packages } = useTravelData();
  const { wishlistCount } = useWishlist();
  const { isAuthenticated, isAdmin, user } = useAuth();
  const navigate = useNavigate();

  const [activeMega, setActiveMega] = useState(null); // 'international' | 'domestic' | null
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileAccordions, setMobileAccordions] = useState({
    international: true,
    domestic: false,
    styles: false,
    support: false,
  });

  useScrollLock(mobileOpen || mobileSearchOpen);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const intlDestinations = destinations
    .filter((d) => d.type === 'international')
    .sort((a, b) => (b.trendingScore || 0) - (a.trendingScore || 0))
    .slice(0, 8);

  const domesticDestinations = destinations
    .filter((d) => d.type === 'domestic')
    .sort((a, b) => (b.trendingScore || 0) - (a.trendingScore || 0))
    .slice(0, 8);

  const featuredIntlPackages = packages
    .filter((p) => p.type === 'international')
    .sort((a, b) => (b.popularityScore || 0) - (a.popularityScore || 0))
    .slice(0, 2);

  const featuredDomesticPackages = packages
    .filter((p) => p.type === 'domestic')
    .sort((a, b) => (b.popularityScore || 0) - (a.popularityScore || 0))
    .slice(0, 2);

  const closeMenus = () => {
    setActiveMega(null);
    setMobileOpen(false);
    setMobileSearchOpen(false);
  };

  const toggleAccordion = (key) => {
    setMobileAccordions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <>
      {/* Level 1: Top Utility Bar */}
      <div className="asap-utility-bar">
        <div className="asap-container asap-utility-inner">
          <div className="asap-utility-left">
            <Link to="/contact-us" className="asap-utility-item">
              <Headphones size={13} aria-hidden="true" />
              <span>Customer Support</span>
            </Link>
            <a href="tel:+919820012345" className="asap-utility-item">
              <Phone size={13} aria-hidden="true" />
              <span>+91 98200 12345 (Sample Desk)</span>
            </a>
            <a href="mailto:hello@asapholidays.example.com" className="asap-utility-item">
              <Mail size={13} aria-hidden="true" />
              <span>hello@asapholidays.example.com</span>
            </a>
          </div>

          <div className="asap-utility-right">
            <Link to="/visa-services" className="asap-utility-link">
              Travel &amp; Visa Assistance
            </Link>
            <span className="asap-utility-sep" aria-hidden="true">|</span>
            {isAuthenticated ? (
              <Link to={isAdmin ? '/admin' : '/dashboard'} className="asap-utility-auth">
                {isAdmin ? <ShieldCheck size={13} /> : <User size={13} />}
                <span>{user?.name?.split(' ')[0] || 'My Account'}</span>
              </Link>
            ) : (
              <button
                type="button"
                className="asap-utility-auth-btn"
                onClick={() => setLoginModalOpen(true)}
              >
                <User size={13} aria-hidden="true" />
                <span>Login / Sign Up</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Level 2: Sticky Main Navigation Header */}
      <header className={`asap-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="asap-container asap-header-inner">
          <Link to="/" className="asap-logo-link" onClick={closeMenus} aria-label="ASAP Holidays Home">
            <AsapLogo theme="light" />
          </Link>

          <nav className="asap-nav" aria-label="Main navigation">
            {/* International Holidays Mega Menu Trigger */}
            <div
              className="asap-nav-mega-wrap"
              onMouseEnter={() => setActiveMega('international')}
              onMouseLeave={() => setActiveMega(null)}
            >
              <button
                type="button"
                className={`asap-nav-link asap-nav-mega-trigger ${activeMega === 'international' ? 'is-open' : ''}`}
                aria-expanded={activeMega === 'international'}
                onClick={() =>
                  setActiveMega((prev) => (prev === 'international' ? null : 'international'))
                }
              >
                International
                <ChevronDown size={14} className={activeMega === 'international' ? 'is-rotated' : ''} />
              </button>

              {activeMega === 'international' && (
                <div className="asap-mega-menu" role="region" aria-label="International holidays mega menu">
                  <div className="asap-mega-grid">
                    <div className="asap-mega-dest-col">
                      <div className="asap-mega-heading">Popular Countries &amp; Islands</div>
                      <div className="asap-mega-thumb-grid">
                        {intlDestinations.map((dest) => (
                          <Link
                            key={dest.id}
                            to={`/destinations/${dest.slug}`}
                            className="asap-mega-item"
                            onClick={closeMenus}
                          >
                            <span className="asap-mega-thumb">
                              <SmartImage src={dest.image} alt={dest.name} />
                            </span>
                            <span className="asap-mega-item-text">
                              <strong>{dest.name}</strong>
                              <small className="tabular-nums">From {formatInr(dest.startingPriceInr)}</small>
                            </span>
                          </Link>
                        ))}
                      </div>
                      <Link to="/international-holidays" className="asap-mega-all" onClick={closeMenus}>
                        View all international destinations →
                      </Link>
                    </div>

                    <div className="asap-mega-links-col">
                      <div className="asap-mega-heading">By Travel Style</div>
                      <ul className="asap-mega-style-list">
                        <li><Link to="/honeymoon-packages" onClick={closeMenus}>Honeymoon Escapes</Link></li>
                        <li><Link to="/family-packages" onClick={closeMenus}>Family Vacations</Link></li>
                        <li><Link to="/group-tours" onClick={closeMenus}>Guided Group Tours</Link></li>
                        <li><Link to="/luxury-holidays" onClick={closeMenus}>Luxury &amp; Private Villas</Link></li>
                        <li><Link to="/cruise-holidays" onClick={closeMenus}>Ocean Cruises</Link></li>
                        <li><Link to="/visa-services" onClick={closeMenus}>Visa-Free &amp; e-Visa Guide</Link></li>
                      </ul>
                    </div>

                    <div className="asap-mega-featured-col">
                      <div className="asap-mega-heading">Featured Holidays</div>
                      <div className="asap-mega-featured-list">
                        {featuredIntlPackages.map((pkg) => (
                          <Link
                            key={pkg.id}
                            to={`/packages/${pkg.slug}`}
                            className="asap-mega-pkg-card"
                            onClick={closeMenus}
                          >
                            <div className="asap-mega-pkg-thumb">
                              <SmartImage src={pkg.image} alt={pkg.title} />
                            </div>
                            <div className="asap-mega-pkg-info">
                              <strong>{pkg.title}</strong>
                              <span>{pkg.nights}N/{pkg.days}D · {pkg.destinationName}</span>
                              <em className="tabular-nums">{formatInr(pkg.samplePriceInr)} / adult</em>
                            </div>
                          </Link>
                        ))}
                      </div>
                      <button
                        type="button"
                        className="asap-btn asap-btn--primary asap-btn--sm"
                        style={{ width: '100%' }}
                        onClick={() => {
                          closeMenus();
                          navigate('/customize-trip');
                        }}
                      >
                        Plan Custom International Trip
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Domestic Holidays Mega Menu Trigger */}
            <div
              className="asap-nav-mega-wrap"
              onMouseEnter={() => setActiveMega('domestic')}
              onMouseLeave={() => setActiveMega(null)}
            >
              <button
                type="button"
                className={`asap-nav-link asap-nav-mega-trigger ${activeMega === 'domestic' ? 'is-open' : ''}`}
                aria-expanded={activeMega === 'domestic'}
                onClick={() =>
                  setActiveMega((prev) => (prev === 'domestic' ? null : 'domestic'))
                }
              >
                Domestic
                <ChevronDown size={14} className={activeMega === 'domestic' ? 'is-rotated' : ''} />
              </button>

              {activeMega === 'domestic' && (
                <div className="asap-mega-menu" role="region" aria-label="Domestic India holidays mega menu">
                  <div className="asap-mega-grid">
                    <div className="asap-mega-dest-col">
                      <div className="asap-mega-heading">Top India Regions</div>
                      <div className="asap-mega-thumb-grid">
                        {domesticDestinations.map((dest) => (
                          <Link
                            key={dest.id}
                            to={`/destinations/${dest.slug}`}
                            className="asap-mega-item"
                            onClick={closeMenus}
                          >
                            <span className="asap-mega-thumb">
                              <SmartImage src={dest.image} alt={dest.name} />
                            </span>
                            <span className="asap-mega-item-text">
                              <strong>{dest.name}</strong>
                              <small className="tabular-nums">From {formatInr(dest.startingPriceInr)}</small>
                            </span>
                          </Link>
                        ))}
                      </div>
                      <Link to="/domestic-holidays" className="asap-mega-all" onClick={closeMenus}>
                        Explore all India destinations →
                      </Link>
                    </div>

                    <div className="asap-mega-links-col">
                      <div className="asap-mega-heading">India Curations</div>
                      <ul className="asap-mega-style-list">
                        <li><Link to="/destinations/kashmir" onClick={closeMenus}>Kashmir &amp; Gulmarg</Link></li>
                        <li><Link to="/destinations/kerala" onClick={closeMenus}>Kerala Backwaters</Link></li>
                        <li><Link to="/destinations/andaman" onClick={closeMenus}>Andaman Coral Reefs</Link></li>
                        <li><Link to="/destinations/rajasthan" onClick={closeMenus}>Rajasthan Palace Trails</Link></li>
                        <li><Link to="/destinations/himachal-pradesh" onClick={closeMenus}>Himachal Mountain Stays</Link></li>
                        <li><Link to="/packages?scope=domestic" onClick={closeMenus}>All Domestic Packages</Link></li>
                      </ul>
                    </div>

                    <div className="asap-mega-featured-col">
                      <div className="asap-mega-heading">Featured India Holidays</div>
                      <div className="asap-mega-featured-list">
                        {featuredDomesticPackages.map((pkg) => (
                          <Link
                            key={pkg.id}
                            to={`/packages/${pkg.slug}`}
                            className="asap-mega-pkg-card"
                            onClick={closeMenus}
                          >
                            <div className="asap-mega-pkg-thumb">
                              <SmartImage src={pkg.image} alt={pkg.title} />
                            </div>
                            <div className="asap-mega-pkg-info">
                              <strong>{pkg.title}</strong>
                              <span>{pkg.nights}N/{pkg.days}D · {pkg.destinationName}</span>
                              <em className="tabular-nums">{formatInr(pkg.samplePriceInr)} / adult</em>
                            </div>
                          </Link>
                        ))}
                      </div>
                      <button
                        type="button"
                        className="asap-btn asap-btn--primary asap-btn--sm"
                        style={{ width: '100%' }}
                        onClick={() => {
                          closeMenus();
                          navigate('/customize-trip');
                        }}
                      >
                        Customize India Trip
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <NavLink to="/honeymoon-packages" className="asap-nav-link" onClick={closeMenus}>
              Honeymoon
            </NavLink>
            <NavLink to="/group-tours" className="asap-nav-link" onClick={closeMenus}>
              Group Tours
            </NavLink>
            <NavLink to="/luxury-holidays" className="asap-nav-link" onClick={closeMenus}>
              Luxury
            </NavLink>
            <NavLink to="/cruise-holidays" className="asap-nav-link" onClick={closeMenus}>
              Cruises
            </NavLink>
            <NavLink to="/deals" className="asap-nav-link" onClick={closeMenus}>
              Travel Deals
            </NavLink>
          </nav>

          <div className="asap-header-actions">
            <button
              type="button"
              className="asap-icon-link asap-mobile-search-btn"
              aria-label="Open destination search"
              onClick={() => {
                setMobileOpen(false);
                setMobileSearchOpen((prev) => !prev);
              }}
            >
              <Search size={18} />
            </button>

            <Link
              to="/wishlist"
              className="asap-icon-link"
              aria-label={`Saved wishlist (${wishlistCount} trips)`}
              onClick={closeMenus}
            >
              <Heart size={18} />
              {wishlistCount > 0 && <span className="asap-count-badge tabular-nums">{wishlistCount}</span>}
            </Link>

            <Link to="/customize-trip" className="asap-header-plan-cta" onClick={closeMenus}>
              Plan My Trip
            </Link>

            <button
              type="button"
              className="asap-mobile-toggle"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => {
                setMobileSearchOpen(false);
                setMobileOpen((prev) => !prev);
              }}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile Search Overlay */}
        {mobileSearchOpen && (
          <div className="asap-mobile-search-overlay" role="dialog" aria-label="Search destinations">
            <div className="asap-container asap-mobile-search-inner">
              <div className="asap-mobile-search-head">
                <strong>Where do you want to travel?</strong>
                <button
                  type="button"
                  className="asap-icon-link"
                  aria-label="Close search overlay"
                  onClick={() => setMobileSearchOpen(false)}
                >
                  <X size={18} />
                </button>
              </div>
              <DestinationSearch
                variant="compact"
                onNavigateComplete={() => setMobileSearchOpen(false)}
              />
            </div>
          </div>
        )}

        {/* Mobile Navigation Drawer */}
        {mobileOpen && (
          <div className="asap-mobile-drawer" role="dialog" aria-label="Mobile navigation">
            <div className="asap-mobile-drawer-inner">
              <div className="asap-mobile-support-card">
                <a href="tel:+919820012345">
                  <Phone size={14} /> +91 98200 12345
                </a>
                <a href="mailto:hello@asapholidays.example.com">
                  <Mail size={14} /> hello@asapholidays.example.com
                </a>
              </div>

              <div className="asap-mobile-accordion">
                <button
                  type="button"
                  className="asap-mobile-acc-trigger"
                  aria-expanded={mobileAccordions.international}
                  onClick={() => toggleAccordion('international')}
                >
                  <span>International Holidays</span>
                  <ChevronDown size={17} className={mobileAccordions.international ? 'is-rotated' : ''} />
                </button>
                {mobileAccordions.international && (
                  <div className="asap-mobile-acc-panel">
                    <Link to="/international-holidays" onClick={closeMenus}>All International Destinations</Link>
                    <Link to="/destinations/maldives" onClick={closeMenus}>Maldives</Link>
                    <Link to="/destinations/dubai" onClick={closeMenus}>Dubai</Link>
                    <Link to="/destinations/bali" onClick={closeMenus}>Bali</Link>
                    <Link to="/destinations/switzerland" onClick={closeMenus}>Switzerland</Link>
                    <Link to="/destinations/vietnam" onClick={closeMenus}>Vietnam</Link>
                    <Link to="/destinations/thailand" onClick={closeMenus}>Thailand</Link>
                  </div>
                )}
              </div>

              <div className="asap-mobile-accordion">
                <button
                  type="button"
                  className="asap-mobile-acc-trigger"
                  aria-expanded={mobileAccordions.domestic}
                  onClick={() => toggleAccordion('domestic')}
                >
                  <span>Domestic India Holidays</span>
                  <ChevronDown size={17} className={mobileAccordions.domestic ? 'is-rotated' : ''} />
                </button>
                {mobileAccordions.domestic && (
                  <div className="asap-mobile-acc-panel">
                    <Link to="/domestic-holidays" onClick={closeMenus}>All Domestic Holidays</Link>
                    <Link to="/destinations/kashmir" onClick={closeMenus}>Kashmir</Link>
                    <Link to="/destinations/kerala" onClick={closeMenus}>Kerala</Link>
                    <Link to="/destinations/rajasthan" onClick={closeMenus}>Rajasthan</Link>
                    <Link to="/destinations/andaman" onClick={closeMenus}>Andaman Islands</Link>
                    <Link to="/destinations/himachal-pradesh" onClick={closeMenus}>Himachal Pradesh</Link>
                  </div>
                )}
              </div>

              <div className="asap-mobile-accordion">
                <button
                  type="button"
                  className="asap-mobile-acc-trigger"
                  aria-expanded={mobileAccordions.styles}
                  onClick={() => toggleAccordion('styles')}
                >
                  <span>Holiday Styles &amp; Deals</span>
                  <ChevronDown size={17} className={mobileAccordions.styles ? 'is-rotated' : ''} />
                </button>
                {mobileAccordions.styles && (
                  <div className="asap-mobile-acc-panel">
                    <Link to="/packages" onClick={closeMenus}>All 62+ Holiday Packages</Link>
                    <Link to="/honeymoon-packages" onClick={closeMenus}>Honeymoon Packages</Link>
                    <Link to="/family-packages" onClick={closeMenus}>Family Holidays</Link>
                    <Link to="/group-tours" onClick={closeMenus}>Group Tours</Link>
                    <Link to="/luxury-holidays" onClick={closeMenus}>Luxury Holidays</Link>
                    <Link to="/cruise-holidays" onClick={closeMenus}>Cruise Holidays</Link>
                    <Link to="/deals" onClick={closeMenus}>Travel Deals</Link>
                  </div>
                )}
              </div>

              <div className="asap-mobile-accordion">
                <button
                  type="button"
                  className="asap-mobile-acc-trigger"
                  aria-expanded={mobileAccordions.support}
                  onClick={() => toggleAccordion('support')}
                >
                  <span>Assistance &amp; Account</span>
                  <ChevronDown size={17} className={mobileAccordions.support ? 'is-rotated' : ''} />
                </button>
                {mobileAccordions.support && (
                  <div className="asap-mobile-acc-panel">
                    <Link to="/visa-services" onClick={closeMenus}>Travel &amp; Visa Assistance</Link>
                    <Link to="/blog" onClick={closeMenus}>Travel Blogs</Link>
                    <Link to="/wishlist" onClick={closeMenus}>Saved Wishlist ({wishlistCount})</Link>
                    <Link to="/about-us" onClick={closeMenus}>About ASAP Holidays</Link>
                    <Link to="/contact-us" onClick={closeMenus}>Customer Support</Link>
                  </div>
                )}
              </div>

              <div className="asap-mobile-actions">
                {isAuthenticated ? (
                  <Link
                    to={isAdmin ? '/admin' : '/dashboard'}
                    className="asap-btn asap-btn--outline"
                    onClick={closeMenus}
                  >
                    {isAdmin ? 'Admin Dashboard' : 'Customer Dashboard'}
                  </Link>
                ) : (
                  <button
                    type="button"
                    className="asap-btn asap-btn--outline"
                    onClick={() => {
                      closeMenus();
                      setLoginModalOpen(true);
                    }}
                  >
                    Login / Sign Up
                  </button>
                )}
                <Link to="/customize-trip" className="asap-btn asap-btn--primary" onClick={closeMenus}>
                  Plan My Trip
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      <LoginModal open={loginModalOpen} onClose={() => setLoginModalOpen(false)} />
    </>
  );
}
