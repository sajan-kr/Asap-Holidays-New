import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { ChevronDown, Heart, Menu, User, X, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTravelData } from '../context/TravelDataContext';
import { useWishlist } from '../context/WishlistContext';
import { useScrollLock } from '../hooks/useScrollLock';
import { formatInr } from '../services/api';
import './Navbar.css';

export default function Navbar() {
  const { destinations } = useTravelData();
  const { wishlistCount } = useWishlist();
  const { isAuthenticated, isAdmin, user } = useAuth();
  const navigate = useNavigate();

  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useScrollLock(mobileOpen);

  const intlDestinations = destinations.filter((d) => d.type === 'international').slice(0, 8);
  const domesticDestinations = destinations.filter((d) => d.type === 'domestic').slice(0, 6);

  const closeMenus = () => {
    setMegaOpen(false);
    setMobileOpen(false);
  };

  return (
    <header className="asap-header">
      <div className="asap-container asap-header-inner">
        <Link to="/" className="asap-logo" onClick={closeMenus}>
          ASAP <span>Holidays</span>
        </Link>

        <nav className="asap-nav" aria-label="Main navigation">
          <div
            className="asap-nav-mega-wrap"
            onMouseEnter={() => setMegaOpen(true)}
            onMouseLeave={() => setMegaOpen(false)}
          >
            <button
              type="button"
              className="asap-nav-link asap-nav-mega-trigger"
              aria-expanded={megaOpen}
              onClick={() => setMegaOpen((prev) => !prev)}
            >
              Destinations
              <ChevronDown size={15} className={megaOpen ? 'is-rotated' : ''} />
            </button>

            {megaOpen && (
              <div className="asap-mega-menu" role="region" aria-label="Destinations menu">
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
                    <div className="asap-mega-heading">Curated Styles</div>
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
                        Explore All Destinations
                      </Link>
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

          <NavLink to="/packages" className="asap-nav-link" onClick={closeMenus}>
            Packages
          </NavLink>
          <NavLink to="/honeymoon-packages" className="asap-nav-link" onClick={closeMenus}>
            Honeymoon
          </NavLink>
          <NavLink to="/family-packages" className="asap-nav-link" onClick={closeMenus}>
            Family
          </NavLink>
          <NavLink to="/blog" className="asap-nav-link" onClick={closeMenus}>
            Journal
          </NavLink>
        </nav>

        <div className="asap-header-actions">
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
            <Link to="/login" className="asap-account-link" onClick={closeMenus}>
              <User size={16} />
              <span>Sign In</span>
            </Link>
          )}

          <Link to="/customize-trip" className="asap-btn asap-btn--primary asap-btn--sm" onClick={closeMenus}>
            Plan a Trip
          </Link>

          <button
            type="button"
            className="asap-mobile-toggle"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="asap-mobile-drawer" role="dialog" aria-label="Mobile navigation">
          <div className="asap-mobile-drawer-inner">
            <Link to="/destinations" className="asap-mobile-link" onClick={closeMenus}>
              Explore Destinations
            </Link>
            <Link to="/international-holidays" className="asap-mobile-link" onClick={closeMenus}>
              International Holidays
            </Link>
            <Link to="/domestic-holidays" className="asap-mobile-link" onClick={closeMenus}>
              Domestic Holidays
            </Link>
            <Link to="/packages" className="asap-mobile-link" onClick={closeMenus}>
              All Holiday Packages
            </Link>
            <Link to="/honeymoon-packages" className="asap-mobile-link" onClick={closeMenus}>
              Honeymoon Packages
            </Link>
            <Link to="/family-packages" className="asap-mobile-link" onClick={closeMenus}>
              Family Packages
            </Link>
            <Link to="/luxury-packages" className="asap-mobile-link" onClick={closeMenus}>
              Luxury Packages
            </Link>
            <Link to="/blog" className="asap-mobile-link" onClick={closeMenus}>
              Travel Journal
            </Link>
            <Link to="/wishlist" className="asap-mobile-link" onClick={closeMenus}>
              Wishlist ({wishlistCount})
            </Link>
            <Link to="/about" className="asap-mobile-link" onClick={closeMenus}>
              About ASAP Holidays
            </Link>
            <Link to="/contact" className="asap-mobile-link" onClick={closeMenus}>
              Contact Us
            </Link>

            <div className="asap-mobile-actions">
              <Link
                to={isAuthenticated ? (isAdmin ? '/admin' : '/dashboard') : '/login'}
                className="asap-btn asap-btn--outline"
                onClick={closeMenus}
              >
                {isAuthenticated ? (isAdmin ? 'Admin Dashboard' : 'Customer Dashboard') : 'Sign In / Register'}
              </Link>
              <Link to="/customize-trip" className="asap-btn asap-btn--primary" onClick={closeMenus}>
                Customize Your Trip
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
