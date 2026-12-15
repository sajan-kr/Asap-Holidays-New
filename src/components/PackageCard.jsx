import { Link } from 'react-router-dom';
import {
  Building2,
  Car,
  Compass,
  Heart,
  Star,
  Utensils,
} from 'lucide-react';
import { useWishlist } from '../context/WishlistContext';
import { formatInr } from '../services/api';
import SmartImage from './SmartImage';
import './PackageCard.css';

export default function PackageCard({ pkg, variant = 'standard' }) {
  const { isWishlisted, toggleWishlist } = useWishlist();
  const saved = isWishlisted(pkg.id);
  const hasDiscount = pkg.originalPriceInr > pkg.samplePriceInr && pkg.discountPercent > 0;

  return (
    <article className={`package-card package-card--${variant}`}>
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
          <Heart size={15} fill={saved ? 'currentColor' : 'none'} />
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

        <div className="package-card-features" aria-label="Included travel essentials">
          <span className="package-card-feature">
            <Building2 size={12} aria-hidden="true" />
            <span>{pkg.hotelCategory}</span>
          </span>
          <span className="package-card-feature">
            <Utensils size={12} aria-hidden="true" />
            <span>{pkg.mealsIncluded ? 'Meals' : 'Breakfast'}</span>
          </span>
          <span className="package-card-feature">
            <Car size={12} aria-hidden="true" />
            <span>Transfers</span>
          </span>
          <span className="package-card-feature">
            <Compass size={12} aria-hidden="true" />
            <span>{pkg.sightseeingIncluded ? 'Tours' : 'Leisure'}</span>
          </span>
        </div>

        <div className="package-card-rating-row">
          <span className="package-card-rating">
            <Star size={12} fill="currentColor" aria-hidden="true" />
            <span className="tabular-nums">{pkg.rating}</span>
            <small>({pkg.reviewCount} sample reviews)</small>
          </span>
          {hasDiscount && (
            <span className="package-card-discount tabular-nums">Save {pkg.discountPercent}%</span>
          )}
        </div>

        <div className="package-card-footer">
          <div className="package-card-pricing">
            <div className="package-card-price-row">
              <strong className="package-card-price tabular-nums">
                {formatInr(pkg.samplePriceInr)}
              </strong>
              <span className="package-card-per">/ person</span>
              {hasDiscount && (
                <span className="package-card-strike tabular-nums">
                  {formatInr(pkg.originalPriceInr)}
                </span>
              )}
            </div>
            <span className="package-card-price-note">Sample starting fare</span>
          </div>

          <div className="package-card-actions">
            <Link to={`/packages/${pkg.slug}`} className="package-card-cta">
              View Package
            </Link>
            <Link
              to={`/customize-trip?destination=${encodeURIComponent(pkg.destinationName)}&nights=${pkg.nights}&hotel=${encodeURIComponent(pkg.hotelCategory)}`}
              className="package-card-customize"
              aria-label={`Customize ${pkg.title}`}
            >
              Customize
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
