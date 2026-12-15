import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogOut, ShieldCheck } from 'lucide-react';
import PackageCard from '../components/PackageCard';
import { EmptyState, ErrorState, LoadingGrid } from '../components/StateMessage';
import { useAuth } from '../context/AuthContext';
import { useSeo } from '../hooks/useSeo';
import { api, formatInr } from '../services/api';
import './CustomerDashboardPage.css';

export default function CustomerDashboardPage() {
  const navigate = useNavigate();
  const { isAuthenticated, isAdmin, user, token, logout } = useAuth();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useSeo({
    title: 'Customer Dashboard | ASAP Holidays',
    description: 'View your ASAP Holidays booking requests, custom trip enquiries, and saved wishlist.',
  });

  useEffect(() => {
    if (!isAuthenticated || !token) {
      setLoading(false);
      return;
    }
    let active = true;
    async function load() {
      setLoading(true);
      setError('');
      try {
        const res = await api.getCustomerDashboard(token);
        if (active) setData(res);
      } catch (err) {
        if (active) setError(err.message || 'Unable to load dashboard.');
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, [isAuthenticated, token]);

  if (!isAuthenticated) {
    return (
      <div className="asap-section">
        <div className="asap-container">
          <EmptyState
            title="Sign in to view your Customer Dashboard"
            description="Access your booking verification requests, custom itinerary quotes, and synced wishlist."
            actionLabel="Sign In / Register"
            onAction={() => navigate('/login', { state: { from: '/dashboard' } })}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="cust-dash-page">
      <section className="pkg-listing-hero">
        <div className="asap-container cust-dash-header">
          <div>
            <div className="asap-section-kicker">Traveller Account</div>
            <h1>Welcome, {user?.name}</h1>
            <p>{user?.email}</p>
          </div>
          <div className="cust-dash-actions">
            {isAdmin && (
              <Link to="/admin" className="asap-btn asap-btn--secondary asap-btn--sm">
                <ShieldCheck size={15} />
                Open Admin Portal
              </Link>
            )}
            <Link to="/customize-trip" className="asap-btn asap-btn--primary asap-btn--sm">
              Plan New Trip
            </Link>
            <button
              type="button"
              className="asap-btn asap-btn--outline asap-btn--sm"
              onClick={async () => {
                await logout();
                navigate('/');
              }}
            >
              <LogOut size={15} />
              Sign Out
            </button>
          </div>
        </div>
      </section>

      <section className="asap-section">
        <div className="asap-container cust-dash-sections">
          {loading ? (
            <LoadingGrid count={3} />
          ) : error ? (
            <ErrorState message={error} />
          ) : (
            <>
              <div className="cust-panel">
                <div className="cust-panel-head">
                  <h2>Your Booking Requests ({data?.bookings?.length || 0})</h2>
                  <Link to="/packages" className="asap-link-arrow">
                    Browse packages
                  </Link>
                </div>
                {!data?.bookings?.length ? (
                  <p className="cust-empty-copy">
                    You have no booking requests yet. Select any package to request a live inventory check.
                  </p>
                ) : (
                  <div className="cust-table-wrap">
                    <table className="cust-table">
                      <thead>
                        <tr>
                          <th>Reference</th>
                          <th>Package</th>
                          <th>Departure</th>
                          <th>Sample Estimate</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {data.bookings.map((bk) => (
                          <tr key={bk.id}>
                            <td className="tabular-nums"><strong>{bk.referenceCode}</strong></td>
                            <td>{bk.packageTitle}</td>
                            <td>{bk.departureCity} · {bk.travelDate}</td>
                            <td className="tabular-nums">{formatInr(bk.estimatedTotalInr)}</td>
                            <td>{bk.status}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              <div className="cust-panel">
                <div className="cust-panel-head">
                  <h2>Custom Trip &amp; Callback Enquiries ({data?.enquiries?.length || 0})</h2>
                </div>
                {!data?.enquiries?.length ? (
                  <p className="cust-empty-copy">
                    No custom trip enquiries submitted under this email yet.
                  </p>
                ) : (
                  <div className="cust-table-wrap">
                    <table className="cust-table">
                      <thead>
                        <tr>
                          <th>Destination</th>
                          <th>Source</th>
                          <th>Travel Date</th>
                          <th>Duration</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {data.enquiries.map((enq) => (
                          <tr key={enq.id}>
                            <td><strong>{enq.destination}</strong></td>
                            <td>{enq.source}</td>
                            <td>{enq.travelDate}</td>
                            <td className="tabular-nums">{enq.durationNights} Nights</td>
                            <td>{enq.status}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              <div className="cust-panel">
                <div className="cust-panel-head">
                  <h2>Synced Wishlist ({data?.wishlistPackages?.length || 0})</h2>
                  <Link to="/wishlist" className="asap-link-arrow">
                    Open Wishlist
                  </Link>
                </div>
                {!data?.wishlistPackages?.length ? (
                  <p className="cust-empty-copy">No saved packages in your wishlist yet.</p>
                ) : (
                  <div className="dest-packages-grid">
                    {data.wishlistPackages.map((pkg) => (
                      <PackageCard key={pkg.id} pkg={pkg} />
                    ))}
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
}
