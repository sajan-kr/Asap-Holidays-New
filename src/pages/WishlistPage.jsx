import { Link } from 'react-router-dom';
import { Trash2 } from 'lucide-react';
import PackageCard from '../components/PackageCard';
import { EmptyState } from '../components/StateMessage';
import { useTravelData } from '../context/TravelDataContext';
import { useWishlist } from '../context/WishlistContext';
import { useSeo } from '../hooks/useSeo';
import './WishlistPage.css';

export default function WishlistPage() {
  const { packages } = useTravelData();
  const { wishlistIds, clearWishlist } = useWishlist();

  useSeo({
    title: 'Saved Holiday Wishlist | ASAP Holidays',
    description: 'Compare your saved ASAP Holidays itineraries and request live verification when ready.',
  });

  const savedPackages = packages.filter((p) => wishlistIds.includes(p.id));

  return (
    <div className="wishlist-page">
      <section className="pkg-listing-hero">
        <div className="asap-container wishlist-hero-row">
          <div>
            <div className="dest-page-breadcrumb">
              <Link to="/">Home</Link>
              <span>/</span>
              <span>Wishlist</span>
            </div>
            <h1>Saved Holiday Wishlist</h1>
            <p>
              Keep track of your favorite trips while you compare durations, hotel tiers, and sample fares.
            </p>
          </div>
          {savedPackages.length > 0 && (
            <button
              type="button"
              className="asap-btn asap-btn--outline asap-btn--sm"
              onClick={clearWishlist}
            >
              <Trash2 size={14} />
              Clear Wishlist
            </button>
          )}
        </div>
      </section>

      <section className="asap-section">
        <div className="asap-container">
          {savedPackages.length === 0 ? (
            <EmptyState
              title="Your wishlist is empty"
              description="Tap the heart icon on any holiday package to save it here for easy comparison."
              actionLabel="Browse Holiday Packages"
              onAction={() => {
                window.location.hash = '';
              }}
            />
          ) : (
            <div className="dest-packages-grid">
              {savedPackages.map((pkg) => (
                <PackageCard key={pkg.id} pkg={pkg} />
              ))}
            </div>
          )}
          {savedPackages.length === 0 && (
            <div style={{ textAlign: 'center', marginTop: '18px' }}>
              <Link to="/packages" className="asap-btn asap-btn--primary">
                Explore All Packages
              </Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
