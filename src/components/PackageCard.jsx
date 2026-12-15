import { Link } from 'react-router-dom';
import { Heart, Star, ArrowUpRight } from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { formatInr } from '../services/api';
import SmartImage from './SmartImage';
import './PackageCard.css';

export default function PackageCard({ pkg }) {
  const { isWishlisted, toggleWishlist } = useWishlist();
  const saved = isWishlisted(pkg.id);

  return (
    <article className="package-card">
      <div className="package-card-media">
        <Link to={`/packages/${pkg.slug}`} className="package-card-img-link">
          <SmartImage src={pkg.image} alt={`${pkg.title} in ${pkg.destinationName}`} />
        </Link>
        <button
          type="button"
          className={`package-card-wishlist ${saved ? 'is-saved' : ''}`}
          onClick={() => toggleWishlist(pkg.id, pkg.title)}
          aria-label={saved ? `Remove ${pkg.title} from wishlist` : `Save ${pkg.title} to wishlist`}
        >
          <Heart size={16} fill={saved ? 'currentColor' : 'none'} />
        </button>
      </div>

      <div className="package-card-body">
        <div className="package-card-meta">
          <span>{pkg.destinationName}</span>
          <span aria-hidden="true">·</span>
          <span>
            {pkg.nights}N / {pkg.days}D
          </span>
          <span aria-hidden="true">·</span>
          <span>{pkg.category}</span>
        </div>

        <h3 className="package-card-title">
          <Link to={`/packages/${pkg.slug}`}>{pkg.title}</Link>
        </h3>

        <p className="package-card-summary">{pkg.shortSummary}</p>

        <div className="package-card-subline">
          <span>{pkg.hotelCategory} Stay</span>
          <span aria-hidden="true">·</span>
          <span className="package-card-rating">
            <Star size={13} fill="currentColor" aria-hidden="true" />
            {pkg.rating} ({pkg.reviewCount} sample reviews)
          </span>
        </div>

        <div className="package-card-footer">
          <div>
            <div className="package-card-price-label">Sample starting fare</div>
            <div className="package-card-price tabular-nums">
              {formatInr(pkg.samplePriceInr)}
              <span> / person</span>
            </div>
          </div>

          <Link to={`/packages/${pkg.slug}`} className="package-card-cta">
            View Trip
            <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
    </article>
  );
}
