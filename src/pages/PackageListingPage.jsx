import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X, Search } from 'lucide-react';
import PackageCard from '../components/PackageCard';
import { EmptyState, ErrorState, LoadingGrid } from '../components/StateMessage';
import { useTravelData } from '../context/TravelDataContext';
import { useDebounce } from '../hooks/useDebounce';
import { useScrollLock } from '../hooks/useScrollLock';
import { useSeo } from '../hooks/useSeo';
import { formatInr } from '../services/api';
import './PackageListingPage.css';

const PAGE_SIZE = 9;
const FILTER_STORAGE_KEY = 'asap_pkg_filters_v1';

function readStoredFilters() {
  try {
    const raw = localStorage.getItem(FILTER_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export default function PackageListingPage({ presetCategory = 'all', presetTitle = '' }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const { packages, loading, error, refreshCatalog } = useTravelData();

  const stored = useMemo(() => readStoredFilters(), []);
  const hasUrlFilters =
    searchParams.has('q') ||
    searchParams.has('category') ||
    searchParams.has('scope') ||
    searchParams.has('duration') ||
    searchParams.has('hotel') ||
    searchParams.has('maxBudget') ||
    searchParams.has('sort') ||
    searchParams.has('page');

  const initialQuery = searchParams.get('q') ?? (hasUrlFilters ? '' : stored.q || '');
  const initialScope = searchParams.get('scope') ?? (hasUrlFilters ? 'all' : stored.scope || 'all');
  const initialCategory =
    presetCategory !== 'all'
      ? presetCategory
      : searchParams.get('category') || (hasUrlFilters ? 'all' : stored.category || 'all');
  const initialDuration = searchParams.get('duration') ?? (hasUrlFilters ? 'all' : stored.duration || 'all');
  const initialHotel = searchParams.get('hotel') ?? (hasUrlFilters ? 'all' : stored.hotel || 'all');
  const initialMaxBudget = Number(searchParams.get('maxBudget')) || (hasUrlFilters ? 275000 : Number(stored.maxBudget) || 275000);
  const initialSort = searchParams.get('sort') ?? (hasUrlFilters ? 'popularity' : stored.sort || 'popularity');
  const initialPage = Math.max(1, Number(searchParams.get('page')) || 1);

  const [query, setQuery] = useState(initialQuery);
  const debouncedQuery = useDebounce(query, 180);
  const [tripScope, setTripScope] = useState(initialScope); // all | international | domestic
  const [category, setCategory] = useState(initialCategory);
  const [durationFilter, setDurationFilter] = useState(initialDuration); // all | short | medium | long
  const [hotelFilter, setHotelFilter] = useState(initialHotel);
  const [maxBudget, setMaxBudget] = useState(initialMaxBudget);
  const [sortBy, setSortBy] = useState(initialSort); // popularity | price-asc | price-desc | duration-asc
  const [currentPage, setCurrentPage] = useState(initialPage);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  useScrollLock(mobileDrawerOpen);

  useEffect(() => {
    if (presetCategory !== 'all') {
      setCategory(presetCategory);
      setCurrentPage(1);
    } else if (searchParams.has('category')) {
      setCategory(searchParams.get('category') || 'all');
    }
    if (searchParams.has('q')) {
      setQuery(searchParams.get('q') || '');
    }
  }, [presetCategory, searchParams]);

  useEffect(() => {
    try {
      localStorage.setItem(
        FILTER_STORAGE_KEY,
        JSON.stringify({
          q: query,
          scope: tripScope,
          category: presetCategory !== 'all' ? 'all' : category,
          duration: durationFilter,
          hotel: hotelFilter,
          maxBudget,
          sort: sortBy,
        })
      );
    } catch {
      // Ignore storage failures
    }

    const next = new URLSearchParams();
    if (query.trim()) next.set('q', query.trim());
    if (tripScope !== 'all') next.set('scope', tripScope);
    if (presetCategory === 'all' && category !== 'all') next.set('category', category);
    if (durationFilter !== 'all') next.set('duration', durationFilter);
    if (hotelFilter !== 'all') next.set('hotel', hotelFilter);
    if (maxBudget !== 275000) next.set('maxBudget', String(maxBudget));
    if (sortBy !== 'popularity') next.set('sort', sortBy);
    if (currentPage > 1) next.set('page', String(currentPage));

    if (next.toString() !== searchParams.toString()) {
      setSearchParams(next, { replace: true });
    }
  }, [
    query,
    tripScope,
    category,
    presetCategory,
    durationFilter,
    hotelFilter,
    maxBudget,
    sortBy,
    currentPage,
    searchParams,
    setSearchParams,
  ]);

  const pageHeading = presetTitle || (category !== 'all' ? `${category} Holiday Packages` : 'All Holiday Packages');

  useSeo({
    title: `${pageHeading} | ASAP Holidays`,
    description: `Filter ${packages.length}+ curated holiday packages by destination, budget, duration, and hotel category on ASAP Holidays.`,
  });

  const filteredPackages = useMemo(() => {
    const q = debouncedQuery.trim().toLowerCase();
    const list = packages.filter((pkg) => {
      if (tripScope !== 'all' && pkg.type !== tripScope) return false;
      if (category !== 'all' && pkg.category.toLowerCase() !== category.toLowerCase()) return false;
      if (hotelFilter !== 'all' && pkg.hotelCategory !== hotelFilter) return false;
      if (pkg.samplePriceInr > maxBudget) return false;
      if (durationFilter === 'short' && pkg.nights > 5) return false;
      if (durationFilter === 'medium' && (pkg.nights < 6 || pkg.nights > 7)) return false;
      if (durationFilter === 'long' && pkg.nights < 8) return false;
      if (q) {
        const matches =
          pkg.title.toLowerCase().includes(q) ||
          pkg.destinationName.toLowerCase().includes(q) ||
          pkg.country.toLowerCase().includes(q) ||
          pkg.category.toLowerCase().includes(q);
        if (!matches) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'price-asc') return a.samplePriceInr - b.samplePriceInr;
      if (sortBy === 'price-desc') return b.samplePriceInr - a.samplePriceInr;
      if (sortBy === 'duration-asc') return a.nights - b.nights;
      return b.popularityScore - a.popularityScore;
    });
  }, [packages, debouncedQuery, tripScope, category, hotelFilter, maxBudget, durationFilter, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredPackages.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const visiblePackages = filteredPackages.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const clearAllFilters = () => {
    setQuery('');
    setTripScope('all');
    setCategory(presetCategory !== 'all' ? presetCategory : 'all');
    setDurationFilter('all');
    setHotelFilter('all');
    setMaxBudget(275000);
    setSortBy('popularity');
    setCurrentPage(1);
    try {
      localStorage.removeItem(FILTER_STORAGE_KEY);
    } catch {
      // Ignore storage error
    }
    setSearchParams({}, { replace: true });
  };

  const filterPanelContent = (
    <div className="pkg-filter-groups">
      <div className="pkg-filter-top">
        <strong>Filters</strong>
        <button type="button" className="pkg-clear-btn" onClick={clearAllFilters}>
          Clear All
        </button>
      </div>

      <div className="pkg-filter-block">
        <label className="pkg-filter-label" htmlFor="pkg-search-input">
          Destination or Package
        </label>
        <div className="pkg-filter-search">
          <Search size={15} />
          <input
            id="pkg-search-input"
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setCurrentPage(1);
            }}
            placeholder="e.g. Maldives, Swiss, Kashmir"
          />
        </div>
      </div>

      <div className="pkg-filter-block">
        <div className="pkg-filter-label">Holiday Region</div>
        <div className="pkg-filter-options">
          {[
            { id: 'all', label: 'All Regions' },
            { id: 'international', label: 'International' },
            { id: 'domestic', label: 'Domestic India' },
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              className={`pkg-filter-btn ${tripScope === opt.id ? 'is-active' : ''}`}
              onClick={() => {
                setTripScope(opt.id);
                setCurrentPage(1);
              }}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div className="pkg-filter-block">
        <div className="pkg-filter-label">
          <span>Max Sample Budget / Person</span>
          <strong className="tabular-nums">{formatInr(maxBudget)}</strong>
        </div>
        <input
          type="range"
          min={25000}
          max={275000}
          step={5000}
          value={maxBudget}
          onChange={(e) => {
            setMaxBudget(Number(e.target.value));
            setCurrentPage(1);
          }}
          className="pkg-range-slider"
          aria-label="Maximum sample budget per person"
        />
        <div className="pkg-range-bounds tabular-nums">
          <span>₹25,000</span>
          <span>₹2,75,000</span>
        </div>
      </div>

      <div className="pkg-filter-block">
        <div className="pkg-filter-label">Duration</div>
        <div className="pkg-filter-options">
          {[
            { id: 'all', label: 'Any Duration' },
            { id: 'short', label: '3 – 5 Nights' },
            { id: 'medium', label: '6 – 7 Nights' },
            { id: 'long', label: '8+ Nights' },
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              className={`pkg-filter-btn ${durationFilter === opt.id ? 'is-active' : ''}`}
              onClick={() => {
                setDurationFilter(opt.id);
                setCurrentPage(1);
              }}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div className="pkg-filter-block">
        <div className="pkg-filter-label">Travel Category</div>
        <div className="pkg-filter-options">
          {['all', 'Honeymoon', 'Family', 'Luxury', 'Adventure', 'Cultural'].map((cat) => (
            <button
              key={cat}
              type="button"
              className={`pkg-filter-btn ${category.toLowerCase() === cat.toLowerCase() ? 'is-active' : ''}`}
              onClick={() => {
                setCategory(cat);
                setCurrentPage(1);
              }}
            >
              {cat === 'all' ? 'All Categories' : cat}
            </button>
          ))}
        </div>
      </div>

      <div className="pkg-filter-block">
        <div className="pkg-filter-label">Hotel Category</div>
        <div className="pkg-filter-options">
          {['all', '4 Star', '5 Star', 'Boutique Resort'].map((tier) => (
            <button
              key={tier}
              type="button"
              className={`pkg-filter-btn ${hotelFilter === tier ? 'is-active' : ''}`}
              onClick={() => {
                setHotelFilter(tier);
                setCurrentPage(1);
              }}
            >
              {tier === 'all' ? 'Any Stay Tier' : tier}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="pkg-listing-page">
      <section className="pkg-listing-hero">
        <div className="asap-container">
          <div className="dest-page-breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>{pageHeading}</span>
          </div>
          <h1>{pageHeading}</h1>
          <p>
            Sample starting fares per person. Compare day-wise routes, save favorites to your wishlist, or customize any trip to your dates.
          </p>
        </div>
      </section>

      <section className="asap-section">
        <div className="asap-container pkg-listing-layout">
          <aside className="pkg-sidebar-desktop" aria-label="Package filters">
            {filterPanelContent}
          </aside>

          <div className="pkg-results-col">
            <div className="pkg-results-bar">
              <div className="pkg-results-count tabular-nums">
                Showing <strong>{filteredPackages.length}</strong> curated{' '}
                {filteredPackages.length === 1 ? 'package' : 'packages'}
              </div>

              <div className="pkg-results-actions">
                <button
                  type="button"
                  className="asap-btn asap-btn--outline asap-btn--sm pkg-mobile-filter-trigger"
                  onClick={() => setMobileDrawerOpen(true)}
                >
                  <SlidersHorizontal size={15} />
                  Filters
                </button>

                <label className="pkg-sort-select-wrap">
                  <span>Sort by:</span>
                  <select
                    value={sortBy}
                    onChange={(e) => {
                      setSortBy(e.target.value);
                      setCurrentPage(1);
                    }}
                    aria-label="Sort holiday packages"
                  >
                    <option value="popularity">Popularity</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="duration-asc">Shortest Duration</option>
                  </select>
                </label>
              </div>
            </div>

            {loading ? (
              <LoadingGrid count={6} />
            ) : error ? (
              <ErrorState message={error} onRetry={refreshCatalog} />
            ) : visiblePackages.length === 0 ? (
              <EmptyState
                title="No packages match these filters"
                description="Try increasing your budget range or resetting your category and duration filters."
                actionLabel="Clear All Filters"
                onAction={clearAllFilters}
              />
            ) : (
              <>
                <div className="pkg-results-grid">
                  {visiblePackages.map((pkg) => (
                    <PackageCard key={pkg.id} pkg={pkg} />
                  ))}
                </div>

                {totalPages > 1 && (
                  <nav className="pkg-pagination" aria-label="Packages pagination">
                    <button
                      type="button"
                      disabled={safePage <= 1}
                      onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    >
                      Previous
                    </button>
                    <div className="pkg-page-numbers">
                      {Array.from({ length: totalPages }).map((_, idx) => {
                        const pageNum = idx + 1;
                        return (
                          <button
                            key={pageNum}
                            type="button"
                            className={safePage === pageNum ? 'is-active' : ''}
                            onClick={() => setCurrentPage(pageNum)}
                          >
                            {pageNum}
                          </button>
                        );
                      })}
                    </div>
                    <button
                      type="button"
                      disabled={safePage >= totalPages}
                      onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                    >
                      Next
                    </button>
                  </nav>
                )}
              </>
            )}
          </div>
        </div>
      </section>

      {mobileDrawerOpen && (
        <div
          className="pkg-drawer-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile package filters"
          onClick={() => setMobileDrawerOpen(false)}
        >
          <div className="pkg-drawer-panel" onClick={(e) => e.stopPropagation()}>
            <div className="pkg-drawer-header">
              <strong>Filter Packages</strong>
              <button
                type="button"
                aria-label="Close filters"
                onClick={() => setMobileDrawerOpen(false)}
              >
                <X size={20} />
              </button>
            </div>
            <div className="pkg-drawer-body">{filterPanelContent}</div>
            <div className="pkg-drawer-footer">
              <button
                type="button"
                className="asap-btn asap-btn--primary"
                style={{ width: '100%' }}
                onClick={() => setMobileDrawerOpen(false)}
              >
                Show {filteredPackages.length} Results
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
