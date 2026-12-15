import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { ChevronDown, Heart, Menu, Search, ShieldCheck, User, X } from 'lucide-react';
import AsapLogo from '../assets/AsapLogo';
import { useAuth } from '../context/AuthContext';
import { useTravelData } from '../context/TravelDataContext';
import { useWishlist } from '../context/WishlistContext';
import { useScrollLock } from '../hooks/useScrollLock';
import { formatInr } from '../services/api';
import DestinationSearch from './DestinationSearch';
import LoginModal from './LoginModal';
import './Navbar.css';

export default function Navbar() {
  const { destinations } = useTravelData();
  const { wishlistCount } = useWishlist();
  const { isAuthenticated, isAdmin, user } = useAuth();
  const navigate = useNavigate();

  const [megaOpen, setMegaOpen] = useState(false);
  const [packagesOpen, setPackagesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [mobileAccordions, setMobileAccordions] = useState({
    destinations: true,
    packages: false,
    support: false,
  });

  useScrollLock(mobileOpen || mobileSearchOpen);

  const intlDestinations = destinations.filter((d) => d.type === 'international').slice(0, 8);
  const domesticDestinations = destinations.filter((d) => d.type === 'domestic').slice(0, 6);

  const closeMenus = () => {
    setMegaOpen(false);
    setPackagesOpen(false);
    setMobileOpen(false);
    setMobileSearchOpen(false);
  };

  const toggleAccordion = (key) => {
    setMobileAccordions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <>
      <header className="asap-header">
        <div className="asap-container asap-header-inner">
          <div className="asap-header-left">
            <Link to="/" className="asap-logo-link" onClick={closeMenus} aria-label="ASAP Holidays Home">
              <AsapLogo theme="light" />
            </Link>

            <nav className="asap-nav" aria-label="Main navigation">
              <div
                className="asap-nav-mega-wrap"
                onMouseEnter={() => {
                  setMegaOpen(true);
                  setPackagesOpen(false);
                }}
                onMouseLeave={() => setMegaOpen(false)}
              >
                <button
                  type="button"
                  className={`asap-nav-link asap-nav-mega-trigger ${megaOpen ? 'is-open' : ''}`}
                  aria-expanded={megaOpen}
                  onClick={() => {
                    setMegaOpen((prev) => !prev);
                    setPackagesOpen(false);
                  }}
                >
                  Explore Destinations
                  <ChevronDown size={15} className={megaOpen ? 'is-rotated' : ''} />
                </button>

                {megaOpen && (
                  <div className="asap-mega-menu" role="region" aria-label="Explore destinations menu">
                    <div className="asap-mega-grid">
                      <div>
                        <div className="asap-mega-heading">International Holidays</div>
                        <ul className="asap-mega-list">
                          {intlDestinations.map((dest) => (
                            <li key={dest.id}>
                              <Link
                                to={`/destinations/${dest.slug}`}
                                className="asap-mega-item"
                                onClick={closeMenus}
                              >
                                <span>{dest.name}</span>
                                <small className="tabular-nums">
                                  From {formatInr(dest.startingPriceInr)}
                                </small>
                              </Link>
                            </li>
                          ))}
                        </ul>
                        <Link to="/international-holidays" className="asap-mega-all" onClick={closeMenus}>
                          All International Destinations →
                        </Link>
                      </div>

                      <div>
                        <div className="asap-mega-heading">Domestic India Escapes</div>
                        <ul className="asap-mega-list">
                          {domesticDestinations.map((dest) => (
                            <li key={dest.id}>
                              <Link
                                to={`/destinations/${dest.slug}`}
                                className="asap-mega-item"
                                onClick={closeMenus}
                              >
                                <span>{dest.name}</span>
                                <small className="tabular-nums">
                                  From {formatInr(dest.startingPriceInr)}
                                </small>
                              </Link>
                            </li>
                          ))}
                        </ul>
                        <Link to="/domestic-holidays" className="asap-mega-all" onClick={closeMenus}>
                          All Domestic Holidays →
                        </Link>
                      </div>

                      <div className="asap-mega-promo">
                        <div>
                          <div className="asap-mega-heading">Plan by Theme</div>
                          <div className="asap-mega-style-links">
                            <Link to="/honeymoon-packages" onClick={closeMenus}>
                              Honeymoon Packages
                            </Link>
                            <Link to="/family-packages" onClick={closeMenus}>
                              Family Packages
                            </Link>
                            <Link to="/luxury-packages" onClick={closeMenus}>
                              Luxury Escapes
                            </Link>
                            <Link to="/destinations" onClick={closeMenus}>
                              Explore All {destinations.length || 42} Destinations
                            </Link>
                          </div>
                        </div>
                        <button
                          type="button"
                          className="asap-btn asap-btn--primary asap-btn--sm"
                          onClick={() => {
                            closeMenus();
                            navigate('/customize-trip');
                          }}
                        >
                          Build Custom Itinerary
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div
                className="asap-nav-mega-wrap"
                onMouseEnter={() => {
                  setPackagesOpen(true);
                  setMegaOpen(false);
                }}
                onMouseLeave={() => setPackagesOpen(false)}
              >
                <button
                  type="button"
                  className={`asap-nav-link asap-nav-mega-trigger ${packagesOpen ? 'is-open' : ''}`}
                  aria-expanded={packagesOpen}
                  onClick={() => {
                    setPackagesOpen((prev) => !prev);
                    setMegaOpen(false);
                  }}
                >
                  Holiday Tour Packages
                  <ChevronDown size={15} className={packagesOpen ? 'is-rotated' : ''} />
                </button>

                {packagesOpen && (
                  <div className="asap-dropdown-menu" role="region" aria-label="Holiday tour packages menu">
                    <Link to="/packages" className="asap-dropdown-item" onClick={closeMenus}>
                      <strong>All Holiday Packages</strong>
                      <small>56+ customizable itineraries with filters</small>
                    </Link>
                    <Link to="/honeymoon-packages" className="asap-dropdown-item" onClick={closeMenus}>
                      <strong>Honeymoon Packages</strong>
                      <small>Overwater villas &amp; romantic island escapes</small>
                    </Link>
                    <Link to="/family-packages" className="asap-dropdown-item" onClick={closeMenus}>
                      <strong>Family Packages</strong>
                      <small>Kid-friendly pacing &amp; seamless transfers</small>
                    </Link>
                    <Link to="/luxury-packages" className="asap-dropdown-item" onClick={closeMenus}>
                      <strong>Luxury Holidays</strong>
                      <small>5-star resorts, chalets &amp; private drivers</small>
                    </Link>
                    <Link to="/packages?category=Adventure" className="asap-dropdown-item" onClick={closeMenus}>
                      <strong>Adventure &amp; Nature</strong>
                      <small>Reefs, mountain trails &amp; alpine rail</small>
                    </Link>
                  </div>
                )}
              </div>

              <NavLink to="/customize-trip" className="asap-nav-link" onClick={closeMenus}>
                Customize Trip
              </NavLink>
              <NavLink to="/blog" className="asap-nav-link" onClick={closeMenus}>
                Travel Guides
              </NavLink>
            </nav>
          </div>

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

            {isAuthenticated ? (
              <Link
                to={isAdmin ? '/admin' : '/dashboard'}
                className="asap-account-link"
                onClick={closeMenus}
              >
                {isAdmin ? <ShieldCheck size={16} /> : <User size={16} />}
                <span>{user?.name?.split(' ')[0] || 'Account'}</span>
              </Link>
            ) : (
              <button
                type="button"
                className="asap-login-btn"
                onClick={() => {
                  closeMenus();
                  setLoginModalOpen(true);
                }}
              >
                <User size={15} />
                <span>Login</span>
              </button>
            )}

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

        {mobileOpen && (
          <div className="asap-mobile-drawer" role="dialog" aria-label="Mobile navigation">
            <div className="asap-mobile-drawer-inner">
              <div className="asap-mobile-accordion">
                <button
                  type="button"
                  className="asap-mobile-acc-trigger"
                  aria-expanded={mobileAccordions.destinations}
                  onClick={() => toggleAccordion('destinations')}
                >
                  <span>Explore Destinations</span>
                  <ChevronDown size={17} className={mobileAccordions.destinations ? 'is-rotated' : ''} />
                </button>
                {mobileAccordions.destinations && (
                  <div className="asap-mobile-acc-panel">
                    <Link to="/destinations" onClick={closeMenus}>All Destinations</Link>
                    <Link to="/international-holidays" onClick={closeMenus}>International Holidays</Link>
                    <Link to="/domestic-holidays" onClick={closeMenus}>Domestic India Holidays</Link>
                    <Link to="/destinations/maldives" onClick={closeMenus}>Maldives</Link>
                    <Link to="/destinations/bali" onClick={closeMenus}>Bali</Link>
                    <Link to="/destinations/switzerland" onClick={closeMenus}>Switzerland</Link>
                  </div>
                )}
              </div>

              <div className="asap-mobile-accordion">
                <button
                  type="button"
                  className="asap-mobile-acc-trigger"
                  aria-expanded={mobileAccordions.packages}
                  onClick={() => toggleAccordion('packages')}
                >
                  <span>Holiday Tour Packages</span>
                  <ChevronDown size={17} className={mobileAccordions.packages ? 'is-rotated' : ''} />
                </button>
                {mobileAccordions.packages && (
                  <div className="asap-mobile-acc-panel">
                    <Link to="/packages" onClick={closeMenus}>All Holiday Packages</Link>
                    <Link to="/honeymoon-packages" onClick={closeMenus}>Honeymoon Packages</Link>
                    <Link to="/family-packages" onClick={closeMenus}>Family Packages</Link>
                    <Link to="/luxury-packages" onClick={closeMenus}>Luxury Packages</Link>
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
                  <span>Company &amp; Support</span>
                  <ChevronDown size={17} className={mobileAccordions.support ? 'is-rotated' : ''} />
                </button>
                {mobileAccordions.support && (
                  <div className="asap-mobile-acc-panel">
                    <Link to="/blog" onClick={closeMenus}>Travel Guides</Link>
                    <Link to="/wishlist" onClick={closeMenus}>Saved Wishlist ({wishlistCount})</Link>
                    <Link to="/about" onClick={closeMenus}>About ASAP Holidays</Link>
                    <Link to="/contact" onClick={closeMenus}>Contact Us</Link>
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
                  Customize Your Trip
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
