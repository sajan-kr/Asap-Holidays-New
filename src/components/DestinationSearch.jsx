import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  Clock,
  Compass,
  MapPin,
  Minus,
  Plus,
  Search,
  Users,
  Wallet,
  X,
} from 'lucide-react';
import { useTravelData } from '../context/TravelDataContext';
import { DEPARTURE_CITIES } from '../data/staticContent';
import { formatInr } from '../services/api';
import './DestinationSearch.css';

const HISTORY_KEY = 'asap_search_history_v1';

function readHistory() {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.slice(0, 5) : [];
  } catch {
    return [];
  }
}

export default function DestinationSearch({
  placeholder = 'Where do you want to go?',
  initialValue = '',
  variant = 'hero', // 'hero' | 'compact' | 'advanced'
  onNavigateComplete,
}) {
  const navigate = useNavigate();
  const { destinations, packages } = useTravelData();
  const [query, setQuery] = useState(initialValue);
  const [open, setOpen] = useState(false);
  const [travellerOpen, setTravellerOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [history, setHistory] = useState(() => readHistory());
  const wrapperRef = useRef(null);
  const inputRef = useRef(null);

  const [departureCity, setDepartureCity] = useState('Mumbai');
  const [travelDate, setTravelDate] = useState('');
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [maxBudget, setMaxBudget] = useState('275000');

  useEffect(() => {
    setQuery(initialValue);
  }, [initialValue]);

  const persistHistory = (term) => {
    const cleaned = term.trim();
    if (!cleaned) return;
    const next = [cleaned, ...history.filter((item) => item.toLowerCase() !== cleaned.toLowerCase())].slice(0, 5);
    setHistory(next);
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota issues
    }
  };

  const clearHistory = () => {
    setHistory([]);
    try {
      localStorage.removeItem(HISTORY_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const suggestions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return {
        destinations: destinations.filter((d) => d.featured).slice(0, 5),
        packages: [],
      };
    }
    const matchedDest = destinations
      .filter(
        (d) =>
          d.name.toLowerCase().includes(q) ||
          d.country.toLowerCase().includes(q) ||
          d.region.toLowerCase().includes(q)
      )
      .slice(0, 5);

    const matchedPkgs = packages
      .filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.destinationName.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      )
      .slice(0, 4);

    return { destinations: matchedDest, packages: matchedPkgs };
  }, [query, destinations, packages]);

  const flatNavigable = useMemo(() => {
    const items = [];
    if (!query.trim() && history.length > 0) {
      history.forEach((term) => {
        items.push({ kind: 'history', label: term, term });
      });
    }
    suggestions.destinations.forEach((dest) => {
      items.push({ kind: 'destination', label: dest.name, to: `/destinations/${dest.slug}`, dest });
    });
    suggestions.packages.forEach((pkg) => {
      items.push({ kind: 'package', label: pkg.title, to: `/packages/${pkg.slug}`, pkg });
    });
    return items;
  }, [query, history, suggestions]);

  const navigateToItem = (item) => {
    setOpen(false);
    setActiveIndex(-1);
    if (variant === 'advanced') {
      if (item.kind === 'package') {
        persistHistory(item.label);
        navigate(item.to);
        if (onNavigateComplete) onNavigateComplete();
        return;
      }
      setQuery(item.label);
      return;
    }

    if (item.kind === 'history') {
      setQuery(item.term);
      persistHistory(item.term);
      const exactDest = destinations.find(
        (d) => d.name.toLowerCase() === item.term.toLowerCase() || d.slug === item.term.toLowerCase()
      );
      navigate(exactDest ? `/destinations/${exactDest.slug}` : `/search?q=${encodeURIComponent(item.term)}`);
    } else {
      persistHistory(item.label);
      navigate(item.to);
    }
    if (onNavigateComplete) onNavigateComplete();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (activeIndex >= 0 && flatNavigable[activeIndex]) {
      navigateToItem(flatNavigable[activeIndex]);
      return;
    }
    setOpen(false);
    setTravellerOpen(false);
    setActiveIndex(-1);
    const trimmed = query.trim();

    if (variant === 'advanced') {
      if (trimmed) persistHistory(trimmed);
      const params = new URLSearchParams();
      if (trimmed) params.set('q', trimmed);
      if (maxBudget !== '275000') params.set('maxBudget', maxBudget);
      if (departureCity) params.set('from', departureCity);
      if (travelDate) params.set('date', travelDate);
      params.set('adults', String(adults));
      if (children > 0) params.set('children', String(children));
      navigate(`/search?${params.toString()}`);
      if (onNavigateComplete) onNavigateComplete();
      return;
    }

    if (!trimmed) {
      navigate('/packages');
      if (onNavigateComplete) onNavigateComplete();
      return;
    }
    persistHistory(trimmed);
    const exactDest = destinations.find(
      (d) => d.name.toLowerCase() === trimmed.toLowerCase() || d.slug === trimmed.toLowerCase()
    );
    navigate(exactDest ? `/destinations/${exactDest.slug}` : `/search?q=${encodeURIComponent(trimmed)}`);
    if (onNavigateComplete) onNavigateComplete();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      setOpen(false);
      setTravellerOpen(false);
      setActiveIndex(-1);
      return;
    }
    if (!open && (e.key === 'ArrowDown' || e.key === 'ArrowUp')) {
      setOpen(true);
      return;
    }
    if (!flatNavigable.length) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % flatNavigable.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (prev <= 0 ? flatNavigable.length - 1 : prev - 1));
    }
  };

  const showNoResults =
    Boolean(query.trim()) &&
    suggestions.destinations.length === 0 &&
    suggestions.packages.length === 0;

  let cursorIndex = -1;

  const renderDropdown = () =>
    open && (
      <div className="dest-search-dropdown" role="listbox" aria-label="Search suggestions">
        {!query.trim() && history.length > 0 && (
          <div className="dest-search-group">
            <div className="dest-search-group-header">
              <span className="dest-search-group-label">Recent Searches</span>
              <button
                type="button"
                className="dest-search-clear-history"
                onClick={clearHistory}
              >
                Clear
              </button>
            </div>
            {history.map((term) => {
              cursorIndex += 1;
              const idx = cursorIndex;
              return (
                <button
                  key={term}
                  type="button"
                  role="option"
                  aria-selected={activeIndex === idx}
                  className={`dest-search-option ${activeIndex === idx ? 'is-highlighted' : ''}`}
                  onClick={() => navigateToItem({ kind: 'history', label: term, term })}
                >
                  <span className="dest-search-option-left">
                    <Clock size={15} />
                    <span>
                      <strong>{term}</strong>
                      <small>Search again</small>
                    </span>
                  </span>
                  <ArrowRight size={14} />
                </button>
              );
            })}
          </div>
        )}

        {suggestions.destinations.length > 0 && (
          <div className="dest-search-group">
            <div className="dest-search-group-label">
              {query.trim() ? 'Matching Destinations' : 'Trending Destinations'}
            </div>
            {suggestions.destinations.map((dest) => {
              cursorIndex += 1;
              const idx = cursorIndex;
              return (
                <button
                  key={dest.id}
                  type="button"
                  role="option"
                  aria-selected={activeIndex === idx}
                  className={`dest-search-option ${activeIndex === idx ? 'is-highlighted' : ''}`}
                  onClick={() =>
                    navigateToItem({
                      kind: 'destination',
                      label: dest.name,
                      to: `/destinations/${dest.slug}`,
                      dest,
                    })
                  }
                >
                  <span className="dest-search-option-left">
                    <MapPin size={15} />
                    <span>
                      <strong>{dest.name}</strong>
                      <small>
                        {dest.country} · {dest.idealDuration}
                      </small>
                    </span>
                  </span>
                  <span className="dest-search-option-price tabular-nums">
                    From {formatInr(dest.startingPriceInr)}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {suggestions.packages.length > 0 && (
          <div className="dest-search-group">
            <div className="dest-search-group-label">Curated Packages</div>
            {suggestions.packages.map((pkg) => {
              cursorIndex += 1;
              const idx = cursorIndex;
              return (
                <button
                  key={pkg.id}
                  type="button"
                  role="option"
                  aria-selected={activeIndex === idx}
                  className={`dest-search-option ${activeIndex === idx ? 'is-highlighted' : ''}`}
                  onClick={() =>
                    navigateToItem({
                      kind: 'package',
                      label: pkg.title,
                      to: `/packages/${pkg.slug}`,
                      pkg,
                    })
                  }
                >
                  <span className="dest-search-option-left">
                    <Compass size={15} />
                    <span>
                      <strong>{pkg.title}</strong>
                      <small>
                        {pkg.nights}N/{pkg.days}D · {pkg.category}
                      </small>
                    </span>
                  </span>
                  <ArrowRight size={14} />
                </button>
              );
            })}
          </div>
        )}

        {showNoResults && (
          <div className="dest-search-empty">
            <p>
              No destination or package matched <strong>“{query.trim()}”</strong>.
            </p>
            <div className="dest-search-empty-actions">
              <button
                type="button"
                className="asap-btn asap-btn--primary asap-btn--sm"
                onClick={() => {
                  setOpen(false);
                  navigate('/customize-trip');
                  if (onNavigateComplete) onNavigateComplete();
                }}
              >
                Plan Custom Trip
              </button>
              <button
                type="button"
                className="asap-btn asap-btn--outline asap-btn--sm"
                onClick={() => {
                  setOpen(false);
                  navigate('/packages');
                  if (onNavigateComplete) onNavigateComplete();
                }}
              >
                View All Packages
              </button>
            </div>
          </div>
        )}
      </div>
    );

  if (variant === 'advanced') {
    const travellerLabel = `${adults} ${adults === 1 ? 'Adult' : 'Adults'}${children > 0 ? `, ${children} ${children === 1 ? 'Child' : 'Children'}` : ''}`;

    return (
      <div
        className="dest-search dest-search--advanced"
        ref={wrapperRef}
        onBlur={(e) => {
          if (!wrapperRef.current?.contains(e.relatedTarget)) {
            setOpen(false);
            setTravellerOpen(false);
            setActiveIndex(-1);
          }
        }}
      >
        <form className="adv-search-panel" onSubmit={handleSubmit} role="search">
          <div className="adv-search-grid">
            <div className="adv-field adv-field--destination">
              <label htmlFor="adv-search-dest">Where do you want to go?</label>
              <div className="adv-input-wrap">
                <Search size={16} aria-hidden="true" />
                <input
                  ref={inputRef}
                  id="adv-search-dest"
                  type="text"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setActiveIndex(-1);
                    setOpen(true);
                  }}
                  onFocus={() => {
                    setTravellerOpen(false);
                    setOpen(true);
                  }}
                  onKeyDown={handleKeyDown}
                  placeholder="Maldives, Bali, Switzerland..."
                  autoComplete="off"
                />
                {query && (
                  <button
                    type="button"
                    className="dest-search-clear"
                    aria-label="Clear destination"
                    onClick={() => {
                      setQuery('');
                      inputRef.current?.focus();
                    }}
                  >
                    <X size={14} />
                  </button>
                )}
              </div>
              {renderDropdown()}
            </div>

            <div className="adv-field">
              <label htmlFor="adv-search-from">Departure city</label>
              <div className="adv-input-wrap">
                <MapPin size={15} aria-hidden="true" />
                <select
                  id="adv-search-from"
                  value={departureCity}
                  onChange={(e) => setDepartureCity(e.target.value)}
                >
                  {DEPARTURE_CITIES.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="adv-field">
              <label htmlFor="adv-search-date">Travel dates</label>
              <div className="adv-input-wrap">
                <Calendar size={15} aria-hidden="true" />
                <input
                  id="adv-search-date"
                  type="date"
                  value={travelDate}
                  onChange={(e) => setTravelDate(e.target.value)}
                />
              </div>
            </div>

            <div className="adv-field adv-field--travellers">
              <label htmlFor="adv-travellers-btn">Travellers</label>
              <button
                id="adv-travellers-btn"
                type="button"
                className="adv-input-wrap adv-travellers-trigger"
                aria-expanded={travellerOpen}
                onClick={() => {
                  setOpen(false);
                  setTravellerOpen((v) => !v);
                }}
              >
                <Users size={15} aria-hidden="true" />
                <span>{travellerLabel}</span>
              </button>

              {travellerOpen && (
                <div className="adv-travellers-popover" role="dialog" aria-label="Select travellers">
                  <div className="adv-traveller-row">
                    <div>
                      <strong>Adults</strong>
                      <small>12+ years</small>
                    </div>
                    <div className="adv-stepper">
                      <button
                        type="button"
                        aria-label="Decrease adults"
                        onClick={() => setAdults((n) => Math.max(1, n - 1))}
                      >
                        <Minus size={13} />
                      </button>
                      <span className="tabular-nums">{adults}</span>
                      <button
                        type="button"
                        aria-label="Increase adults"
                        onClick={() => setAdults((n) => Math.min(12, n + 1))}
                      >
                        <Plus size={13} />
                      </button>
                    </div>
                  </div>
                  <div className="adv-traveller-row">
                    <div>
                      <strong>Children</strong>
                      <small>2 – 11 years</small>
                    </div>
                    <div className="adv-stepper">
                      <button
                        type="button"
                        aria-label="Decrease children"
                        onClick={() => setChildren((n) => Math.max(0, n - 1))}
                      >
                        <Minus size={13} />
                      </button>
                      <span className="tabular-nums">{children}</span>
                      <button
                        type="button"
                        aria-label="Increase children"
                        onClick={() => setChildren((n) => Math.min(8, n + 1))}
                      >
                        <Plus size={13} />
                      </button>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="asap-btn asap-btn--primary asap-btn--sm"
                    style={{ width: '100%' }}
                    onClick={() => setTravellerOpen(false)}
                  >
                    Apply
                  </button>
                </div>
              )}
            </div>

            <div className="adv-field">
              <label htmlFor="adv-budget">Budget</label>
              <div className="adv-input-wrap">
                <Wallet size={15} aria-hidden="true" />
                <select
                  id="adv-budget"
                  value={maxBudget}
                  onChange={(e) => setMaxBudget(e.target.value)}
                >
                  <option value="275000">Any Budget</option>
                  <option value="45000">Under ₹45,000</option>
                  <option value="85000">Up to ₹85,000</option>
                  <option value="140000">Up to ₹1,40,000</option>
                  <option value="220000">Up to ₹2,20,000</option>
                </select>
              </div>
            </div>

            <button type="submit" className="adv-search-submit">
              <Search size={16} />
              Search Holidays
            </button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div
      className={`dest-search dest-search--${variant}`}
      ref={wrapperRef}
      onBlur={(e) => {
        if (!wrapperRef.current?.contains(e.relatedTarget)) {
          setOpen(false);
          setActiveIndex(-1);
        }
      }}
    >
      <form className="dest-search-form" onSubmit={handleSubmit} role="search">
        <Search size={18} className="dest-search-icon" aria-hidden="true" />
        <input
          ref={inputRef}
          type="text"
          className="dest-search-input"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActiveIndex(-1);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          aria-label="Search travel destinations or holiday packages"
          aria-expanded={open}
          aria-autocomplete="list"
          autoComplete="off"
        />
        {query && (
          <button
            type="button"
            className="dest-search-clear"
            aria-label="Clear search query"
            onClick={() => {
              setQuery('');
              setActiveIndex(-1);
              setOpen(true);
              inputRef.current?.focus();
            }}
          >
            <X size={16} />
          </button>
        )}
        <button type="submit" className="dest-search-submit">
          Explore
        </button>
      </form>

      {renderDropdown()}
    </div>
  );
}
