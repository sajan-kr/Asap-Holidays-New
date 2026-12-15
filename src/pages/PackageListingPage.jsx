import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import PackageCard from '../components/PackageCard';
import { EmptyState, ErrorState, LoadingGrid } from '../components/StateMessage';
import { useTravelData } from '../context/TravelDataContext';
import { useDebounce } from '../hooks/useDebounce';
import { useScrollLock } from '../hooks/useScrollLock';
import { useSeo } from '../hooks/useSeo';
import { formatInr } from '../services/api';
import './PackageListingPage.css';

const PAGE_SIZE = 12;
const FILTER_STORAGE_KEY = 'asap_pkg_filters_v2';

function readStoredFilters() {
  try {
    const raw = localStorage.getItem(FILTER_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export default function PackageListingPage({
  presetCategory = 'all',
  presetTitle = '',
  isSearchPage = false,
}) {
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
    searchParams.has('minRating') ||
    searchParams.has('flights') ||
    searchParams.has('meals') ||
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
  const initialMaxBudget =
    Number(searchParams.get('maxBudget')) || (hasUrlFilters ? 275000 : Number(stored.maxBudget) || 275000);
  const initialMinRating =
    Number(searchParams.get('minRating')) || (hasUrlFilters ? 0 : Number(stored.minRating) || 0);
  const initialFlightsOnly = searchParams.get('flights') === 'true' || (!hasUrlFilters && Boolean(stored.flightsOnly));
  const initialMealsOnly = searchParams.get('meals') === 'true' || (!hasUrlFilters && Boolean(stored.mealsOnly));
  const initialSightseeingOnly =
    searchParams.get('sightseeing') === 'true' || (!hasUrlFilters && Boolean(stored.sightseeingOnly));
  const initialSort = searchParams.get('sort') ?? (hasUrlFilters ? 'popularity' : stored.sort || 'popularity');
  const initialPage = Math.max(1, Number(searchParams.get('page')) || 1);

  const [query, setQuery] = useState(initialQuery);
  const debouncedQuery = useDebounce(query, 180);
  const [tripScope, setTripScope] = useState(initialScope);
  const [category, setCategory] = useState(initialCategory);
  const [durationFilter, setDurationFilter] = useState(initialDuration);
  const [hotelFilter, setHotelFilter] = useState(initialHotel);
  const [maxBudget, setMaxBudget] = useState(initialMaxBudget);
  const [minRating, setMinRating] = useState(initialMinRating);
  const [flightsOnly, setFlightsOnly] = useState(initialFlightsOnly);
  const [mealsOnly, setMealsOnly] = useState(initialMealsOnly);
  const [sightseeingOnly, setSightseeingOnly] = useState(initialSightseeingOnly);
  const [sortBy, setSortBy] = useState(initialSort);
  const [currentPage, setCurrentPage] = useState(initialPage);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  const searchFrom = searchParams.get('from') || '';
  const searchDate = searchParams.get('date') || '';
  const searchAdults = searchParams.get('adults') || '';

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
          minRating,
          flightsOnly,
          mealsOnly,
          sightseeingOnly,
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
    if (minRating > 0) next.set('minRating', String(minRating));
    if (flightsOnly) next.set('flights', 'true');
    if (mealsOnly) next.set('meals', 'true');
    if (sightseeingOnly) next.set('sightseeing', 'true');
    if (sortBy !== 'popularity') next.set('sort', sortBy);
    if (currentPage > 1) next.set('page', String(currentPage));
    if (searchFrom) next.set('from', searchFrom);
    if (searchDate) next.set('date', searchDate);
    if (searchAdults) next.set('adults', searchAdults);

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
    minRating,
    flightsOnly,
    mealsOnly,
    sightseeingOnly,
    sortBy,
    currentPage,
    searchFrom,
    searchDate,
    searchAdults,
    searchParams,
    setSearchParams,
  ]);

  const pageHeading = isSearchPage
    ? 'Holiday Search Results'
    : presetTitle || (category !== 'all' ? `${category} Holiday Packages` : 'All Holiday Packages');

  useSeo({
    title: `${pageHeading} | ASAP Holidays`,
    description: `Filter ${packages.length}+ curated holiday packages by destination, budget, duration, ratings, and inclusions on ASAP Holidays.`,
  });

  const filteredPackages = useMemo(() => {
    const q = debouncedQuery.trim().toLowerCase();
    const list = packages.filter((pkg) => {
      if (tripScope !== 'all' && pkg.type !== tripScope) return false;
      if (category !== 'all' && pkg.category.toLowerCase() !== category.toLowerCase()) return false;
      if (hotelFilter !== 'all' && pkg.hotelCategory !== hotelFilter) return false;
      if (pkg.samplePriceInr > maxBudget) return false;
      if (minRating > 0 && (pkg.rating || 0) < minRating) return false;
      if (flightsOnly && !pkg.flightsIncluded) return false;
      if (mealsOnly && !pkg.mealsIncluded) return false;
      if (sightseeingOnly && !pkg.sightseeingIncluded) return false;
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
      if (sortBy === 'rating-desc') return (b.rating || 0) - (a.rating || 0);
      if (sortBy === 'duration-asc') return a.nights - b.nights;
      return b.popularityScore - a.popularityScore;
    });
  }, [
    packages,
    debouncedQuery,
    tripScope,
    category,
    hotelFilter,
    maxBudget,
    minRating,
    flightsOnly,
    mealsOnly,
    sightseeingOnly,
    durationFilter,
    sortBy,
  ]);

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
    setMinRating(0);
    setFlightsOnly(false);
    setMealsOnly(false);
    setSightseeingOnly(false);
    setSortBy('popularity');
    setCurrentPage(1);
    try {
      localStorage.removeItem(FILTER_STORAGE_KEY);
    } catch {
      // Ignore storage error
    }
    setSearchParams({}, { replace: true });
  };

  const activeFilters = useMemo(() => {
    const chips = [];
    if (query.trim()) {
      chips.push({
        id: 'query',
        label: `Search: "${query.trim()}"`,
        onRemove: () => {
          setQuery('');
          setCurrentPage(1);
        },
      });
    }
    if (tripScope !== 'all') {
      chips.push({
        id: 'scope',
        label: tripScope === 'international' ? 'International' : 'Domestic India',
        onRemove: () => {
          setTripScope('all');
          setCurrentPage(1);
        },
      });
    }
    if (presetCategory === 'all' && category !== 'all') {
      chips.push({
        id: 'category',
        label: `Style: ${category}`,
        onRemove: () => {
          setCategory('all');
          setCurrentPage(1);
        },
      });
    }
    if (durationFilter !== 'all') {
      const durationLabel =
        durationFilter === 'short'
          ? '3 – 5 Nights'
          : durationFilter === 'medium'
          ? '6 – 7 Nights'
          : '8+ Nights';
      chips.push({
        id: 'duration',
        label: `Duration: ${durationLabel}`,
        onRemove: () => {
          setDurationFilter('all');
          setCurrentPage(1);
        },
      });
    }
    if (hotelFilter !== 'all') {
      chips.push({
        id: 'hotel',
        label: `Stay: ${hotelFilter}`,
        onRemove: () => {
          setHotelFilter('all');
          setCurrentPage(1);
        },
      });
    }
    if (maxBudget < 275000) {
      chips.push({
        id: 'budget',
        label: `Under ${formatInr(maxBudget)}`,
        onRemove: () => {
          setMaxBudget(275000);
          setCurrentPage(1);
        },
      });
    }
    if (minRating > 0) {
      chips.push({
        id: 'rating',
        label: `${minRating}+ Stars`,
        onRemove: () => {
          setMinRating(0);
          setCurrentPage(1);
        },
      });
    }
    if (flightsOnly) {
      chips.push({
        id: 'flights',
        label: 'Flights Included',
        onRemove: () => {
          setFlightsOnly(false);
          setCurrentPage(1);
        },
      });
    }
    if (mealsOnly) {
      chips.push({
        id: 'meals',
        label: 'Meals Included',
        onRemove: () => {
          setMealsOnly(false);
          setCurrentPage(1);
        },
      });
    }
    if (sightseeingOnly) {
      chips.push({
        id: 'sightseeing',
        label: 'Sightseeing Included',
        onRemove: () => {
          setSightseeingOnly(false);
          setCurrentPage(1);
        },
      });
    }
    return chips;
  }, [
    query,
    tripScope,
    presetCategory,
    category,
    durationFilter,
    hotelFilter,
    maxBudget,
    minRating,
    flightsOnly,
    mealsOnly,
    sightseeingOnly,
  ]);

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
          {['all', 'Honeymoon', 'Family', 'Luxury', 'Group Tours', 'Cruise', 'Adventure', 'Cultural'].map((cat) => (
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
          {['all', '3 Star', '4 Star', '5 Star', 'Boutique Resort'].map((tier) => (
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

      <div className="pkg-filter-block">
        <div className="pkg-filter-label">Customer Rating</div>
        <div className="pkg-filter-options">
          {[
            { val: 0, label: 'All Ratings' },
            { val: 4.8, label: '4.8+ Stars' },
            { val: 4.9, label: '4.9+ Top Rated' },
          ].map((opt) => (
            <button
              key={opt.val}
              type="button"
              className={`pkg-filter-btn ${minRating === opt.val ? 'is-active' : ''}`}
              onClick={() => {
                setMinRating(opt.val);
                setCurrentPage(1);
              }}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div className="pkg-filter-block">
        <div className="pkg-filter-label">Inclusions</div>
        <div className="pkg-filter-checks">
          <label className="pkg-check-row">
            <input
              type="checkbox"
              checked={flightsOnly}
              onChange={(e) => {
                setFlightsOnly(e.target.checked);
                setCurrentPage(1);
              }}
            />
            <span>Flights Included in Sample</span>
          </label>
          <label className="pkg-check-row">
            <input
              type="checkbox"
              checked={mealsOnly}
              onChange={(e) => {
                setMealsOnly(e.target.checked);
                setCurrentPage(1);
              }}
            />
            <span>Meals Included</span>
          </label>
          <label className="pkg-check-row">
            <input
              type="checkbox"
              checked={sightseeingOnly}
              onChange={(e) => {
                setSightseeingOnly(e.target.checked);
                setCurrentPage(1);
              }}
            />
            <span>Sightseeing Included</span>
          </label>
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
          {(searchFrom || searchDate || searchAdults) && (
            <div className="pkg-search-summary">
              {searchFrom && <span>Departing: {searchFrom}</span>}
              {searchDate && <span>Date: {searchDate}</span>}
              {searchAdults && <span>{searchAdults} Adult(s)</span>}
            </div>
          )}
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
                    <option value="popularity">Recommended</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="rating-desc">Top Rated</option>
                    <option value="duration-asc">Duration: Shortest</option>
                  </select>
                </label>
              </div>
            </div>

            {activeFilters.length > 0 && (
              <div className="pkg-active-chips-bar" aria-label="Active package filters">
                {activeFilters.map((chip) => (
                  <button
                    key={chip.id}
                    type="button"
                    className="pkg-active-chip"
                    onClick={chip.onRemove}
                    aria-label={`Remove ${chip.label} filter`}
                  >
                    <span>{chip.label}</span>
                    <X size={13} aria-hidden="true" />
                  </button>
                ))}
                <button
                  type="button"
                  className="pkg-clear-all-chip"
                  onClick={clearAllFilters}
                >
                  Clear All Filters
                </button>
              </div>
            )}

            {loading ? (
              <LoadingGrid count={9} />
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
