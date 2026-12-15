import { Link } from 'react-router-dom';
import {
  ArrowUpRight,
  Building2,
  Car,
  Compass,
  Heart,
  Sparkles,
  Star,
  Utensils,
} from 'lucide-react';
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

        <div className="package-card-features" aria-label="Package highlights">
          <span className="package-card-feature">
            <Building2 size={13} aria-hidden="true" />
            <span>{pkg.hotelCategory}</span>
          </span>
          <span className="package-card-feature">
            <Utensils size={13} aria-hidden="true" />
            <span>{pkg.mealsIncluded ? 'Meals' : 'Breakfast'}</span>
          </span>
          <span className="package-card-feature">
            <Car size={13} aria-hidden="true" />
            <span>Transfers</span>
          </span>
          <span className="package-card-feature">
            <Compass size={13} aria-hidden="true" />
            <span>{pkg.sightseeingIncluded ? 'Sightseeing' : 'Leisure'}</span>
          </span>
        </div>

        <div className="package-card-subline">
          <span className="package-card-rating">
            <Star size={13} fill="currentColor" aria-hidden="true" />
            <span className="tabular-nums">{pkg.rating}</span>
            <small>({pkg.reviewCount} sample reviews)</small>
          </span>
          {pkg.discountPercent > 0 && (
            <span className="package-card-discount tabular-nums">Save {pkg.discountPercent}%</span>
          )}
        </div>

        <div className="package-card-footer">
          <div className="package-card-pricing">
            <div className="package-card-price-label">
              Sample from
              {pkg.originalPriceInr > pkg.samplePriceInr && (
                <span className="package-card-strike tabular-nums">
                  {formatInr(pkg.originalPriceInr)}
                </span>
              )}
            </div>
            <div className="package-card-price tabular-nums">
              {formatInr(pkg.samplePriceInr)}
              <span> / person</span>
            </div>
          </div>

          <div className="package-card-actions">
            <Link
              to={`/customize-trip?destination=${encodeURIComponent(pkg.destinationName)}&nights=${pkg.nights}&hotel=${encodeURIComponent(pkg.hotelCategory)}`}
              className="package-card-customize"
              aria-label={`Customize ${pkg.title}`}
            >
              <Sparkles size={13} aria-hidden="true" />
              Customize
            </Link>
            <Link to={`/packages/${pkg.slug}`} className="package-card-cta">
              View Package
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
