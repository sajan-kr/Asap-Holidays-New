import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import DestinationCard from '../components/DestinationCard';
import { EmptyState, ErrorState, LoadingGrid } from '../components/StateMessage';
import { useTravelData } from '../context/TravelDataContext';
import { useSeo } from '../hooks/useSeo';
import './DestinationsPage.css';

export default function DestinationsPage({ scope = 'all' }) {
  const { destinations, loading, error, refreshCatalog } = useTravelData();
  const [search, setSearch] = useState('');
  const [regionFilter, setRegionFilter] = useState('all');

  const pageMeta = {
    all: {
      title: 'Explore Destinations | ASAP Holidays',
      description: `Browse ${destinations.length || 42} international and domestic holiday destinations curated by ASAP Holidays.`,
      heading: 'Explore Holiday Destinations',
      subtitle: 'Discover visa-ready islands, European rail circuits, and domestic escapes across India.',
    },
    international: {
      title: 'International Holidays | ASAP Holidays',
      description: 'Explore tailor-made international holiday destinations including Maldives, Bali, Switzerland, Greece, and Dubai.',
      heading: 'International Holiday Destinations',
      subtitle: 'Curated multi-country and island escapes with transparent sample starting fares and visa assistance.',
    },
    domestic: {
      title: 'Domestic Holidays in India | ASAP Holidays',
      description: 'Explore Kashmir, Kerala, Himachal Pradesh, Rajasthan, and Andaman holiday destinations with ASAP Holidays.',
      heading: 'Domestic India Holidays',
      subtitle: 'Himalayan valleys, serene backwaters, coral islands, and heritage desert forts.',
    },
  }[scope];

  useSeo({ title: pageMeta.title, description: pageMeta.description });

  const scopedDestinations = useMemo(() => {
    if (scope === 'international') return destinations.filter((d) => d.type === 'international');
    if (scope === 'domestic') return destinations.filter((d) => d.type === 'domestic');
    return destinations;
  }, [destinations, scope]);

  const regions = useMemo(() => {
    const set = new Set(scopedDestinations.map((d) => d.region));
    return ['all', ...Array.from(set)];
  }, [scopedDestinations]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return scopedDestinations.filter((d) => {
      const matchesRegion = regionFilter === 'all' || d.region === regionFilter;
      const matchesQuery =
        !q ||
        d.name.toLowerCase().includes(q) ||
        d.country.toLowerCase().includes(q) ||
        d.tagline.toLowerCase().includes(q);
      return matchesRegion && matchesQuery;
    });
  }, [scopedDestinations, regionFilter, search]);

  return (
    <div className="destinations-page">
      <section className="dest-page-hero">
        <div className="asap-container">
          <div className="dest-page-breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>{pageMeta.heading}</span>
          </div>
          <h1>{pageMeta.heading}</h1>
          <p>{pageMeta.subtitle}</p>

          <div className="dest-page-scope-links">
            <Link to="/destinations" className={scope === 'all' ? 'is-active' : ''}>
              All Destinations
            </Link>
            <Link to="/international-holidays" className={scope === 'international' ? 'is-active' : ''}>
              International
            </Link>
            <Link to="/domestic-holidays" className={scope === 'domestic' ? 'is-active' : ''}>
              Domestic India
            </Link>
          </div>
        </div>
      </section>

      <section className="asap-section">
        <div className="asap-container">
          <div className="dest-page-toolbar">
            <div className="dest-page-search">
              <Search size={16} />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Filter destinations by name or country..."
                aria-label="Filter destinations"
              />
            </div>

            <div className="dest-page-regions">
              {regions.map((region) => (
                <button
                  key={region}
                  type="button"
                  className={`home-chip ${regionFilter === region ? 'is-active' : ''}`}
                  onClick={() => setRegionFilter(region)}
                >
                  {region === 'all' ? 'All Regions' : region}
                </button>
              ))}
            </div>
          </div>

          {loading ? (
            <LoadingGrid count={6} />
          ) : error ? (
            <ErrorState message={error} onRetry={refreshCatalog} />
          ) : filtered.length === 0 ? (
            <EmptyState
              title="No matching destinations found"
              description="Try clearing your search term or switching regions."
              actionLabel="Reset Filters"
              onAction={() => {
                setSearch('');
                setRegionFilter('all');
              }}
            />
          ) : (
            <div className="dest-page-grid">
              {filtered.map((dest) => (
                <DestinationCard key={dest.id} destination={dest} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
