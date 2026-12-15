import { useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, MapPin, Search, Compass } from 'lucide-react';
import { useTravelData } from '../context/TravelDataContext';
import { formatInr } from '../services/api';
import './DestinationSearch.css';

export default function DestinationSearch({
  placeholder = 'Search destinations like Maldives, Bali, Switzerland, Kashmir...',
  initialValue = '',
  variant = 'hero',
}) {
  const navigate = useNavigate();
  const { destinations, packages } = useTravelData();
  const [query, setQuery] = useState(initialValue);
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef(null);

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

  const handleSubmit = (e) => {
    e.preventDefault();
    setOpen(false);
    const trimmed = query.trim();
    if (!trimmed) {
      navigate('/packages');
      return;
    }
    const exactDest = destinations.find(
      (d) => d.name.toLowerCase() === trimmed.toLowerCase() || d.slug === trimmed.toLowerCase()
    );
    if (exactDest) {
      navigate(`/destinations/${exactDest.slug}`);
      return;
    }
    navigate(`/packages?q=${encodeURIComponent(trimmed)}`);
  };

  return (
    <div
      className={`dest-search dest-search--${variant}`}
      ref={wrapperRef}
      onBlur={(e) => {
        if (!wrapperRef.current?.contains(e.relatedTarget)) {
          setOpen(false);
        }
      }}
    >
      <form className="dest-search-form" onSubmit={handleSubmit} role="search">
        <Search size={18} className="dest-search-icon" aria-hidden="true" />
        <input
          type="search"
          className="dest-search-input"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          placeholder={placeholder}
          aria-label="Search travel destinations or holiday packages"
          autoComplete="off"
        />
        <button type="submit" className="dest-search-submit">
          Explore
        </button>
      </form>

      {open && (suggestions.destinations.length > 0 || suggestions.packages.length > 0) && (
        <div className="dest-search-dropdown" role="listbox" aria-label="Search suggestions">
          {suggestions.destinations.length > 0 && (
            <div className="dest-search-group">
              <div className="dest-search-group-label">
                {query.trim() ? 'Matching Destinations' : 'Popular Destinations'}
              </div>
              {suggestions.destinations.map((dest) => (
                <button
                  key={dest.id}
                  type="button"
                  className="dest-search-option"
                  onClick={() => {
                    setOpen(false);
                    navigate(`/destinations/${dest.slug}`);
                  }}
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
              ))}
            </div>
          )}

          {suggestions.packages.length > 0 && (
            <div className="dest-search-group">
              <div className="dest-search-group-label">Curated Packages</div>
              {suggestions.packages.map((pkg) => (
                <button
                  key={pkg.id}
                  type="button"
                  className="dest-search-option"
                  onClick={() => {
                    setOpen(false);
                    navigate(`/packages/${pkg.slug}`);
                  }}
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
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
