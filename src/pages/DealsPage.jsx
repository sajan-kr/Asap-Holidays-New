import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Copy, Tag } from 'lucide-react';
import PackageCard from '../components/PackageCard';
import { EmptyState, LoadingGrid } from '../components/StateMessage';
import { useToast } from '../context/ToastContext';
import { useTravelData } from '../context/TravelDataContext';
import { useSeo } from '../hooks/useSeo';
import { formatInr } from '../services/api';
import './DealsPage.css';

export default function DealsPage() {
  const { offers, packages, loading } = useTravelData();
  const { showToast } = useToast();

  const [scopeFilter, setScopeFilter] = useState('all');
  const [copiedCode, setCopiedCode] = useState('');

  useSeo({
    title: 'Holiday Travel Deals & Sample Promo Codes | ASAP Holidays',
    description:
      'Explore seasonal sample holiday promo codes, early-bird savings, and discounted international and domestic packages at ASAP Holidays.',
  });

  const filteredOffers = useMemo(() => {
    const activeOffers = offers.filter((o) => o.active !== false);
    if (scopeFilter === 'all') return activeOffers;
    return activeOffers.filter(
      (o) => o.applicableType === scopeFilter || o.applicableType === 'all'
    );
  }, [offers, scopeFilter]);

  const dealPackages = useMemo(() => {
    const list = packages.filter((p) =>
      scopeFilter === 'all' ? true : p.type === scopeFilter
    );
    return [...list]
      .sort((a, b) => (b.discountPercent || 0) - (a.discountPercent || 0))
      .slice(0, 9);
  }, [packages, scopeFilter]);

  const handleCopyCode = async (code) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);
      showToast(`Copied sample code ${code} to clipboard.`, 'success');
      setTimeout(() => setCopiedCode(''), 2400);
    } catch {
      showToast(`Sample promo code: ${code}`, 'info');
    }
  };

  return (
    <div className="deals-page">
      <section className="pkg-listing-hero">
        <div className="asap-container">
          <div className="dest-page-breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span>Travel Deals &amp; Offers</span>
          </div>
          <h1>Seasonal Holiday Deals &amp; Promo Codes</h1>
          <p>
            Sample promotional credits applied at advisor confirmation when paired with qualifying
            itineraries.
          </p>
        </div>
      </section>

      <section className="asap-section">
        <div className="asap-container">
          <div className="deals-filter-bar">
            <div>
              <div className="asap-section-kicker">Active Sample Offers</div>
              <h2 className="asap-section-title">Holiday Promo Codes ({filteredOffers.length})</h2>
            </div>

            <div className="deals-scope-tabs" role="tablist" aria-label="Filter deals by region">
              {[
                { id: 'all', label: 'All Deals' },
                { id: 'international', label: 'International' },
                { id: 'domestic', label: 'India & Domestic' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={scopeFilter === tab.id}
                  className={`deals-scope-tab ${scopeFilter === tab.id ? 'is-active' : ''}`}
                  onClick={() => setScopeFilter(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {loading ? (
            <LoadingGrid count={3} />
          ) : filteredOffers.length === 0 ? (
            <EmptyState
              title="No offers match this filter"
              description="Switch back to All Deals to view every seasonal offer."
              actionLabel="View All Deals"
              onAction={() => setScopeFilter('all')}
            />
          ) : (
            <div className="deals-grid">
              {filteredOffers.map((offer) => {
                const isCopied = copiedCode === offer.code;
                return (
                  <article key={offer.id} className="deal-card">
                    <div className="deal-card-top">
                      <span className="deal-discount-tag">{offer.discountLabel}</span>
                      <span className="deal-scope-note">{offer.applicableType}</span>
                    </div>

                    <h3>{offer.title}</h3>
                    <p>{offer.subtitle}</p>

                    <div className="deal-meta-line">
                      <span className="tabular-nums">Min. Trip: {formatInr(offer.minBookingInr)}</span>
                      <span>Valid till {offer.validTill}</span>
                    </div>

                    <div className="deal-code-row">
                      <div className="deal-code-box">
                        <Tag size={14} />
                        <strong>{offer.code}</strong>
                      </div>
                      <button
                        type="button"
                        className="asap-btn asap-btn--outline asap-btn--sm"
                        onClick={() => handleCopyCode(offer.code)}
                      >
                        {isCopied ? <Check size={14} /> : <Copy size={14} />}
                        {isCopied ? 'Copied' : 'Copy Code'}
                      </button>
                    </div>

                    <div className="deal-terms">{offer.terms}</div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      <section className="asap-section asap-section--muted">
        <div className="asap-container">
          <div className="asap-section-header">
            <div>
              <div className="asap-section-kicker">Highlighted Savings</div>
              <h2 className="asap-section-title">Featured Deal-Eligible Packages</h2>
            </div>
            <Link to="/packages" className="asap-link-arrow">
              Explore all packages
            </Link>
          </div>

          {loading ? (
            <LoadingGrid count={3} />
          ) : (
            <div className="dest-packages-grid">
              {dealPackages.map((pkg) => (
                <PackageCard key={pkg.id} pkg={pkg} />
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
