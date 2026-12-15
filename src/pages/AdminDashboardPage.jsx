import { useCallback, useEffect, useState } from 'react';
import {
  Download,
  Edit3,
  Plus,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { ErrorState, LoadingGrid } from '../components/StateMessage';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { useTravelData } from '../context/TravelDataContext';
import { useSeo } from '../hooks/useSeo';
import { api, formatInr } from '../services/api';
import './AdminDashboardPage.css';

const ADMIN_TABS = [
  { id: 'overview', label: 'Overview & Analytics' },
  { id: 'destinations', label: 'Destinations' },
  { id: 'packages', label: 'Packages, Pricing & Itineraries' },
  { id: 'enquiries', label: 'Enquiries & CSV' },
  { id: 'bookings', label: 'Booking Requests' },
  { id: 'offers', label: 'Offers & Deals' },
  { id: 'blogs', label: 'Blogs' },
  { id: 'users', label: 'Users' },
];

export default function AdminDashboardPage() {
  const { isAuthenticated, isAdmin, token, user, login, claimAdmin, logout } = useAuth();
  const { refreshCatalog } = useTravelData();
  const { showToast } = useToast();

  useSeo({
    title: 'Admin Dashboard | ASAP Holidays',
    description: 'Manage destinations, holiday packages, pricing, itineraries, enquiries, booking requests, and offers.',
  });

  const [adminStatus, setAdminStatus] = useState({ adminClaimed: true, envPasscodeConfigured: false });
  const [authForm, setAuthForm] = useState({ name: '', email: '', password: '', adminPasscode: '' });
  const [authError, setAuthError] = useState('');
  const [authBusy, setAuthBusy] = useState(false);

  const [tab, setTab] = useState('overview');
  const [overview, setOverview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Destination form state
  const [destFormOpen, setDestFormOpen] = useState(false);
  const [editingDestId, setEditingDestId] = useState(null);
  const [destForm, setDestForm] = useState({
    name: '',
    country: '',
    region: '',
    type: 'international',
    tagline: '',
    bestTime: 'Oct – Apr',
    idealDuration: '5 – 7 Nights',
    startingPriceInr: 55000,
    featured: false,
  });

  // Package form + itinerary editor state
  const [pkgFormOpen, setPkgFormOpen] = useState(false);
  const [editingPkgId, setEditingPkgId] = useState(null);
  const [pkgForm, setPkgForm] = useState({
    title: '',
    destinationSlug: 'maldives',
    category: 'Honeymoon',
    nights: 5,
    hotelCategory: '4 Star',
    samplePriceInr: 65000,
    shortSummary: '',
    badgeText: 'Curated Package',
    featured: false,
    itinerary: [],
  });

  // Offer form state
  const [offerForm, setOfferForm] = useState({
    code: '',
    title: '',
    subtitle: '',
    discountLabel: 'Flat ₹5,000 Off',
    discountAmountInr: 5000,
    minBookingInr: 40000,
  });

  // Blog form state
  const [blogForm, setBlogForm] = useState({
    title: '',
    category: 'Travel Guide',
    destinationSlug: 'maldives',
    excerpt: '',
  });

  useEffect(() => {
    api
      .getAdminStatus()
      .then((res) => setAdminStatus(res))
      .catch(() => {});
  }, []);

  const loadAdminOverview = useCallback(async () => {
    if (!token || !isAdmin) return;
    setLoading(true);
    setError('');
    try {
      const res = await api.getAdminOverview(token);
      setOverview(res);
    } catch (err) {
      setError(err.message || 'Could not load admin workspace.');
    } finally {
      setLoading(false);
    }
  }, [token, isAdmin]);

  useEffect(() => {
    if (isAdmin && token) {
      loadAdminOverview();
    }
  }, [isAdmin, token, loadAdminOverview]);

  const handleAdminAuthSubmit = async (e) => {
    e.preventDefault();
    setAuthError('');
    setAuthBusy(true);
    try {
      if (!adminStatus.adminClaimed && !adminStatus.envPasscodeConfigured) {
        await claimAdmin({
          name: authForm.name.trim(),
          email: authForm.email.trim(),
          password: authForm.password,
        });
        showToast('Administrator access claimed!', 'success');
      } else {
        await login({
          email: authForm.email.trim(),
          password: authForm.password,
          adminPasscode: authForm.adminPasscode.trim(),
        });
        showToast('Signed in to Admin Portal.', 'success');
      }
    } catch (err) {
      setAuthError(err.message || 'Authentication failed.');
    } finally {
      setAuthBusy(false);
    }
  };

  if (!isAuthenticated || !isAdmin) {
    const isClaimMode = !adminStatus.adminClaimed && !adminStatus.envPasscodeConfigured;
    return (
      <div className="asap-section">
        <div className="asap-container">
          <div className="admin-auth-gate">
            <ShieldCheck size={30} className="admin-auth-icon" />
            <h1>{isClaimMode ? 'Claim Initial Admin Access' : 'Administrator Sign In'}</h1>
            <p>
              {isClaimMode
                ? 'No administrator has been configured yet. Create your initial Admin account below—this one-time setup locks automatically after claiming.'
                : isAuthenticated
                ? `Signed in as ${user?.email} (${user?.role}). Sign in with an administrator account to continue.`
                : 'Sign in with administrator credentials to manage destinations, packages, itineraries, pricing, and enquiries.'}
            </p>

            {authError && (
              <div className="enquiry-form-error" role="alert">
                {authError}
              </div>
            )}

            <form className="admin-auth-form" onSubmit={handleAdminAuthSubmit}>
              {isClaimMode && (
                <label className="enquiry-field">
                  <span>Admin Name *</span>
                  <input
                    type="text"
                    value={authForm.name}
                    onChange={(e) => setAuthForm((p) => ({ ...p, name: e.target.value }))}
                    required
                  />
                </label>
              )}

              <label className="enquiry-field">
                <span>Admin Email *</span>
                <input
                  type="email"
                  value={authForm.email}
                  onChange={(e) => setAuthForm((p) => ({ ...p, email: e.target.value }))}
                  required
                />
              </label>

              {!adminStatus.envPasscodeConfigured && (
                <label className="enquiry-field">
                  <span>Password {isClaimMode ? '(min 8 chars) *' : '*'}</span>
                  <input
                    type="password"
                    value={authForm.password}
                    onChange={(e) => setAuthForm((p) => ({ ...p, password: e.target.value }))}
                    required
                  />
                </label>
              )}

              {adminStatus.envPasscodeConfigured && (
                <label className="enquiry-field">
                  <span>Configured Admin Passcode *</span>
                  <input
                    type="password"
                    value={authForm.adminPasscode}
                    onChange={(e) => setAuthForm((p) => ({ ...p, adminPasscode: e.target.value }))}
                    required
                  />
                </label>
              )}

              <button type="submit" className="asap-btn asap-btn--primary" disabled={authBusy}>
                {authBusy ? 'Verifying...' : isClaimMode ? 'Claim Admin Access' : 'Sign In to Admin'}
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  // Handlers for CRUD operations
  const handleSaveDestination = async (e) => {
    e.preventDefault();
    try {
      if (editingDestId) {
        await api.updateDestination(editingDestId, destForm, token);
        showToast('Destination updated.', 'success');
      } else {
        await api.createDestination(destForm, token);
        showToast('Destination added.', 'success');
      }
      setDestFormOpen(false);
      setEditingDestId(null);
      await Promise.all([loadAdminOverview(), refreshCatalog()]);
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleDeleteDestination = async (id) => {
    try {
      await api.deleteDestination(id, token);
      showToast('Destination removed.', 'info');
      await Promise.all([loadAdminOverview(), refreshCatalog()]);
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const openEditPackage = (pkg) => {
    setEditingPkgId(pkg.id);
    setPkgForm({
      title: pkg.title,
      destinationSlug: pkg.destinationSlug,
      category: pkg.category,
      nights: pkg.nights,
      hotelCategory: pkg.hotelCategory,
      samplePriceInr: pkg.samplePriceInr,
      shortSummary: pkg.shortSummary,
      badgeText: pkg.badgeText,
      featured: pkg.featured,
      itinerary: pkg.itinerary || [],
    });
    setPkgFormOpen(true);
  };

  const handleSavePackage = async (e) => {
    e.preventDefault();
    try {
      if (editingPkgId) {
        await api.updatePackage(editingPkgId, pkgForm, token);
        showToast('Package, pricing & itinerary updated.', 'success');
      } else {
        await api.createPackage(pkgForm, token);
        showToast('New holiday package added.', 'success');
      }
      setPkgFormOpen(false);
      setEditingPkgId(null);
      await Promise.all([loadAdminOverview(), refreshCatalog()]);
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleDeletePackage = async (id) => {
    try {
      await api.deletePackage(id, token);
      showToast('Package deleted.', 'info');
      await Promise.all([loadAdminOverview(), refreshCatalog()]);
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleExportCsv = async () => {
    try {
      const csvText = await api.downloadEnquiriesCsv(token);
      const blob = new Blob([csvText], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'asap-holidays-enquiries.csv';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast('Enquiries CSV downloaded.', 'success');
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleCreateOffer = async (e) => {
    e.preventDefault();
    try {
      await api.createOffer(offerForm, token);
      setOfferForm({
        code: '',
        title: '',
        subtitle: '',
        discountLabel: 'Flat ₹5,000 Off',
        discountAmountInr: 5000,
        minBookingInr: 40000,
      });
      showToast('Offer published.', 'success');
      await Promise.all([loadAdminOverview(), refreshCatalog()]);
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  const handleCreateBlog = async (e) => {
    e.preventDefault();
    try {
      await api.createBlog(blogForm, token);
      setBlogForm({ title: '', category: 'Travel Guide', destinationSlug: 'maldives', excerpt: '' });
      showToast('Blog article published.', 'success');
      await Promise.all([loadAdminOverview(), refreshCatalog()]);
    } catch (err) {
      showToast(err.message, 'error');
    }
  };

  return (
    <div className="admin-page">
      <section className="pkg-listing-hero">
        <div className="asap-container admin-hero-row">
          <div>
            <div className="asap-section-kicker">Protected Workspace</div>
            <h1>ASAP Holidays Admin Dashboard</h1>
            <p>Signed in as {user?.name} ({user?.email})</p>
          </div>
          <button type="button" className="asap-btn asap-btn--outline asap-btn--sm" onClick={logout}>
            Sign Out
          </button>
        </div>
      </section>

      <section className="asap-section">
        <div className="asap-container">
          <div className="admin-tabs" role="tablist">
            {ADMIN_TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={tab === t.id}
                className={`home-chip ${tab === t.id ? 'is-active' : ''}`}
                onClick={() => setTab(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>

          {loading && !overview ? (
            <LoadingGrid count={3} />
          ) : error ? (
            <ErrorState message={error} onRetry={loadAdminOverview} />
          ) : overview ? (
            <div className="admin-panel">
              {/* OVERVIEW & ANALYTICS */}
              {tab === 'overview' && (
                <div className="admin-overview">
                  <div className="admin-kpi-grid">
                    <div className="admin-kpi">
                      <span>Destinations</span>
                      <strong className="tabular-nums">{overview.counts.destinations}</strong>
                    </div>
                    <div className="admin-kpi">
                      <span>Holiday Packages</span>
                      <strong className="tabular-nums">{overview.counts.packages}</strong>
                    </div>
                    <div className="admin-kpi">
                      <span>Customer Enquiries</span>
                      <strong className="tabular-nums">{overview.counts.enquiries}</strong>
                    </div>
                    <div className="admin-kpi">
                      <span>Booking Requests</span>
                      <strong className="tabular-nums">{overview.counts.bookings}</strong>
                    </div>
                    <div className="admin-kpi">
                      <span>Sample Quote Pipeline</span>
                      <strong className="tabular-nums">{formatInr(overview.totalEstimatedPipeline)}</strong>
                    </div>
                    <div className="admin-kpi">
                      <span>Active Offers &amp; Blogs</span>
                      <strong className="tabular-nums">{overview.counts.offers} / {overview.counts.blogs}</strong>
                    </div>
                  </div>

                  <div className="admin-integrations-box">
                    <h3>Backend Database &amp; API Integration Status</h3>
                    <div className="admin-int-grid">
                      <div>
                        <strong>Database Mode</strong>
                        <span>{overview.integrations.database.mode}</span>
                      </div>
                      <div>
                        <strong>Payment Gateway</strong>
                        <span>{overview.integrations.payment.mode} ({overview.integrations.payment.provider})</span>
                      </div>
                      <div>
                        <strong>Hotel Inventory API</strong>
                        <span>{overview.integrations.hotelInventory.mode}</span>
                      </div>
                      <div>
                        <strong>Flight NDC API</strong>
                        <span>{overview.integrations.flightNdc.mode}</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* DESTINATIONS */}
              {tab === 'destinations' && (
                <div>
                  <div className="admin-section-bar">
                    <h2>Destinations ({overview.destinations.length})</h2>
                    <button
                      type="button"
                      className="asap-btn asap-btn--primary asap-btn--sm"
                      onClick={() => {
                        setEditingDestId(null);
                        setDestForm({
                          name: '',
                          country: '',
                          region: '',
                          type: 'international',
                          tagline: '',
                          bestTime: 'Oct – Apr',
                          idealDuration: '5 – 7 Nights',
                          startingPriceInr: 55000,
                          featured: false,
                        });
                        setDestFormOpen(true);
                      }}
                    >
                      <Plus size={15} />
                      Add Destination
                    </button>
                  </div>

                  {destFormOpen && (
                    <form className="admin-inline-form" onSubmit={handleSaveDestination}>
                      <h3>{editingDestId ? 'Edit Destination' : 'New Destination'}</h3>
                      <div className="enquiry-form-grid">
                        <label className="enquiry-field">
                          <span>Name *</span>
                          <input
                            type="text"
                            value={destForm.name}
                            onChange={(e) => setDestForm((p) => ({ ...p, name: e.target.value }))}
                            required
                          />
                        </label>
                        <label className="enquiry-field">
                          <span>Country *</span>
                          <input
                            type="text"
                            value={destForm.country}
                            onChange={(e) => setDestForm((p) => ({ ...p, country: e.target.value }))}
                            required
                          />
                        </label>
                        <label className="enquiry-field">
                          <span>Region</span>
                          <input
                            type="text"
                            value={destForm.region}
                            onChange={(e) => setDestForm((p) => ({ ...p, region: e.target.value }))}
                          />
                        </label>
                        <label className="enquiry-field">
                          <span>Type</span>
                          <select
                            value={destForm.type}
                            onChange={(e) => setDestForm((p) => ({ ...p, type: e.target.value }))}
                          >
                            <option value="international">International</option>
                            <option value="domestic">Domestic</option>
                          </select>
                        </label>
                        <label className="enquiry-field">
                          <span>Sample Starting Price (INR)</span>
                          <input
                            type="number"
                            value={destForm.startingPriceInr}
                            onChange={(e) =>
                              setDestForm((p) => ({ ...p, startingPriceInr: Number(e.target.value) }))
                            }
                          />
                        </label>
                        <label className="enquiry-field">
                          <span>Tagline</span>
                          <input
                            type="text"
                            value={destForm.tagline}
                            onChange={(e) => setDestForm((p) => ({ ...p, tagline: e.target.value }))}
                          />
                        </label>
                      </div>
                      <div className="admin-form-actions">
                        <button type="submit" className="asap-btn asap-btn--primary asap-btn--sm">
                          Save Destination
                        </button>
                        <button
                          type="button"
                          className="asap-btn asap-btn--outline asap-btn--sm"
                          onClick={() => setDestFormOpen(false)}
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  )}

                  <div className="cust-table-wrap">
                    <table className="cust-table">
                      <thead>
                        <tr>
                          <th>Destination</th>
                          <th>Country</th>
                          <th>Type</th>
                          <th>Sample Price</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {overview.destinations.map((d) => (
                          <tr key={d.id}>
                            <td><strong>{d.name}</strong></td>
                            <td>{d.country}</td>
                            <td>{d.type}</td>
                            <td className="tabular-nums">{formatInr(d.startingPriceInr)}</td>
                            <td className="admin-row-actions">
                              <button
                                type="button"
                                onClick={() => {
                                  setEditingDestId(d.id);
                                  setDestForm({
                                    name: d.name,
                                    country: d.country,
                                    region: d.region,
                                    type: d.type,
                                    tagline: d.tagline,
                                    bestTime: d.bestTime,
                                    idealDuration: d.idealDuration,
                                    startingPriceInr: d.startingPriceInr,
                                    featured: d.featured,
                                  });
                                  setDestFormOpen(true);
                                }}
                              >
                                <Edit3 size={14} /> Edit
                              </button>
                              <button
                                type="button"
                                className="is-danger"
                                onClick={() => handleDeleteDestination(d.id)}
                              >
                                <Trash2 size={14} /> Delete
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* PACKAGES, PRICING & ITINERARY MANAGEMENT */}
              {tab === 'packages' && (
                <div>
                  <div className="admin-section-bar">
                    <h2>Holiday Packages ({overview.packages.length})</h2>
                    <button
                      type="button"
                      className="asap-btn asap-btn--primary asap-btn--sm"
                      onClick={() => {
                        setEditingPkgId(null);
                        setPkgForm({
                          title: '',
                          destinationSlug: overview.destinations[0]?.slug || 'maldives',
                          category: 'Honeymoon',
                          nights: 5,
                          hotelCategory: '4 Star',
                          samplePriceInr: 65000,
                          shortSummary: '',
                          badgeText: 'Curated Package',
                          featured: false,
                          itinerary: [],
                        });
                        setPkgFormOpen(true);
                      }}
                    >
                      <Plus size={15} />
                      Add Package
                    </button>
                  </div>

                  {pkgFormOpen && (
                    <form className="admin-inline-form" onSubmit={handleSavePackage}>
                      <h3>{editingPkgId ? 'Edit Package, Pricing & Itinerary' : 'New Package'}</h3>
                      <div className="enquiry-form-grid">
                        <label className="enquiry-field">
                          <span>Package Title *</span>
                          <input
                            type="text"
                            value={pkgForm.title}
                            onChange={(e) => setPkgForm((p) => ({ ...p, title: e.target.value }))}
                            required
                          />
                        </label>
                        {!editingPkgId && (
                          <label className="enquiry-field">
                            <span>Destination *</span>
                            <select
                              value={pkgForm.destinationSlug}
                              onChange={(e) =>
                                setPkgForm((p) => ({ ...p, destinationSlug: e.target.value }))
                              }
                            >
                              {overview.destinations.map((d) => (
                                <option key={d.id} value={d.slug}>
                                  {d.name}
                                </option>
                              ))}
                            </select>
                          </label>
                        )}
                        <label className="enquiry-field">
                          <span>Category</span>
                          <select
                            value={pkgForm.category}
                            onChange={(e) => setPkgForm((p) => ({ ...p, category: e.target.value }))}
                          >
                            <option value="Honeymoon">Honeymoon</option>
                            <option value="Family">Family</option>
                            <option value="Luxury">Luxury</option>
                            <option value="Adventure">Adventure</option>
                            <option value="Cultural">Cultural</option>
                          </select>
                        </label>
                        <label className="enquiry-field">
                          <span>Nights</span>
                          <input
                            type="number"
                            min={1}
                            max={30}
                            value={pkgForm.nights}
                            onChange={(e) =>
                              setPkgForm((p) => ({ ...p, nights: Number(e.target.value) }))
                            }
                          />
                        </label>
                        <label className="enquiry-field">
                          <span>Hotel Tier</span>
                          <select
                            value={pkgForm.hotelCategory}
                            onChange={(e) =>
                              setPkgForm((p) => ({ ...p, hotelCategory: e.target.value }))
                            }
                          >
                            <option value="3 Star">3 Star</option>
                            <option value="4 Star">4 Star</option>
                            <option value="Boutique Resort">Boutique Resort</option>
                            <option value="5 Star">5 Star</option>
                          </select>
                        </label>
                        <label className="enquiry-field">
                          <span>Sample Price / Person (INR)</span>
                          <input
                            type="number"
                            min={5000}
                            value={pkgForm.samplePriceInr}
                            onChange={(e) =>
                              setPkgForm((p) => ({ ...p, samplePriceInr: Number(e.target.value) }))
                            }
                          />
                        </label>
                      </div>

                      <label className="enquiry-field" style={{ marginTop: '12px' }}>
                        <span>Short Summary</span>
                        <textarea
                          rows={2}
                          value={pkgForm.shortSummary}
                          onChange={(e) =>
                            setPkgForm((p) => ({ ...p, shortSummary: e.target.value }))
                          }
                        />
                      </label>

                      {editingPkgId && pkgForm.itinerary?.length > 0 && (
                        <div className="admin-itinerary-editor">
                          <strong>Day-Wise Itinerary Editor</strong>
                          {pkgForm.itinerary.map((day, idx) => (
                            <div key={day.day} className="admin-itinerary-row">
                              <span>Day {day.day}</span>
                              <input
                                type="text"
                                value={day.title}
                                onChange={(e) => {
                                  const next = [...pkgForm.itinerary];
                                  next[idx] = { ...next[idx], title: e.target.value };
                                  setPkgForm((p) => ({ ...p, itinerary: next }));
                                }}
                              />
                              <input
                                type="text"
                                value={day.summary}
                                onChange={(e) => {
                                  const next = [...pkgForm.itinerary];
                                  next[idx] = { ...next[idx], summary: e.target.value };
                                  setPkgForm((p) => ({ ...p, itinerary: next }));
                                }}
                              />
                            </div>
                          ))}
                        </div>
                      )}

                      <div className="admin-form-actions">
                        <button type="submit" className="asap-btn asap-btn--primary asap-btn--sm">
                          Save Package
                        </button>
                        <button
                          type="button"
                          className="asap-btn asap-btn--outline asap-btn--sm"
                          onClick={() => setPkgFormOpen(false)}
                        >
                          Cancel
                        </button>
                      </div>
                    </form>
                  )}

                  <div className="cust-table-wrap">
                    <table className="cust-table">
                      <thead>
                        <tr>
                          <th>Title</th>
                          <th>Destination</th>
                          <th>Category</th>
                          <th>Duration</th>
                          <th>Sample Price</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {overview.packages.map((pkg) => (
                          <tr key={pkg.id}>
                            <td><strong>{pkg.title}</strong></td>
                            <td>{pkg.destinationName}</td>
                            <td>{pkg.category}</td>
                            <td className="tabular-nums">{pkg.nights}N/{pkg.days}D</td>
                            <td className="tabular-nums">{formatInr(pkg.samplePriceInr)}</td>
                            <td className="admin-row-actions">
                              <button type="button" onClick={() => openEditPackage(pkg)}>
                                <Edit3 size={14} /> Edit / Itinerary
                              </button>
                              <button
                                type="button"
                                className="is-danger"
                                onClick={() => handleDeletePackage(pkg.id)}
                              >
                                <Trash2 size={14} /> Delete
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* ENQUIRIES & CSV EXPORT */}
              {tab === 'enquiries' && (
                <div>
                  <div className="admin-section-bar">
                    <h2>Customer &amp; Custom Trip Enquiries ({overview.enquiries.length})</h2>
                    <button
                      type="button"
                      className="asap-btn asap-btn--primary asap-btn--sm"
                      onClick={handleExportCsv}
                    >
                      <Download size={15} />
                      Export CSV
                    </button>
                  </div>
                  <div className="cust-table-wrap">
                    <table className="cust-table">
                      <thead>
                        <tr>
                          <th>Traveller</th>
                          <th>Contact</th>
                          <th>Destination</th>
                          <th>Source</th>
                          <th>Quote Estimate</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {overview.enquiries.map((enq) => (
                          <tr key={enq.id}>
                            <td><strong>{enq.name}</strong></td>
                            <td>{enq.email}<br /><small>{enq.phone}</small></td>
                            <td>{enq.destination} ({enq.durationNights}N)</td>
                            <td>{enq.source}</td>
                            <td className="tabular-nums">{formatInr(enq.estimatedQuoteInr || enq.budgetInr)}</td>
                            <td>
                              <select
                                value={enq.status}
                                onChange={async (e) => {
                                  await api.updateEnquiryStatus(enq.id, e.target.value, token);
                                  showToast('Enquiry status updated.', 'success');
                                  loadAdminOverview();
                                }}
                              >
                                <option value="New">New</option>
                                <option value="In Review">In Review</option>
                                <option value="Proposal Sent">Proposal Sent</option>
                                <option value="Closed">Closed</option>
                              </select>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* BOOKING REQUESTS */}
              {tab === 'bookings' && (
                <div>
                  <div className="admin-section-bar">
                    <h2>Booking Requests ({overview.bookings.length})</h2>
                  </div>
                  <div className="cust-table-wrap">
                    <table className="cust-table">
                      <thead>
                        <tr>
                          <th>Reference</th>
                          <th>Traveller</th>
                          <th>Package</th>
                          <th>Travel Date</th>
                          <th>Sample Total</th>
                          <th>Verification Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {overview.bookings.map((bk) => (
                          <tr key={bk.id}>
                            <td className="tabular-nums"><strong>{bk.referenceCode}</strong></td>
                            <td>{bk.travellerName}<br /><small>{bk.travellerEmail}</small></td>
                            <td>{bk.packageTitle}</td>
                            <td>{bk.travelDate}</td>
                            <td className="tabular-nums">{formatInr(bk.estimatedTotalInr)}</td>
                            <td>
                              <select
                                value={bk.status}
                                onChange={async (e) => {
                                  await api.updateBookingStatus(bk.id, e.target.value, token);
                                  showToast('Booking request status updated.', 'success');
                                  loadAdminOverview();
                                }}
                              >
                                <option value="Pending Advisor Verification">Pending Advisor Verification</option>
                                <option value="Inventory Checked">Inventory Checked</option>
                                <option value="Quote Updated">Quote Updated</option>
                                <option value="Cancelled">Cancelled</option>
                              </select>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* OFFERS */}
              {tab === 'offers' && (
                <div>
                  <div className="admin-section-bar">
                    <h2>Offers &amp; Promo Codes ({overview.offers.length})</h2>
                  </div>
                  <form className="admin-inline-form" onSubmit={handleCreateOffer}>
                    <h3>Create New Offer</h3>
                    <div className="enquiry-form-grid">
                      <label className="enquiry-field">
                        <span>Promo Code *</span>
                        <input
                          type="text"
                          value={offerForm.code}
                          onChange={(e) => setOfferForm((p) => ({ ...p, code: e.target.value }))}
                          placeholder="SUMMER2027"
                          required
                        />
                      </label>
                      <label className="enquiry-field">
                        <span>Offer Title *</span>
                        <input
                          type="text"
                          value={offerForm.title}
                          onChange={(e) => setOfferForm((p) => ({ ...p, title: e.target.value }))}
                          required
                        />
                      </label>
                      <label className="enquiry-field">
                        <span>Discount Amount (INR)</span>
                        <input
                          type="number"
                          value={offerForm.discountAmountInr}
                          onChange={(e) =>
                            setOfferForm((p) => ({ ...p, discountAmountInr: Number(e.target.value) }))
                          }
                        />
                      </label>
                      <label className="enquiry-field">
                        <span>Label</span>
                        <input
                          type="text"
                          value={offerForm.discountLabel}
                          onChange={(e) =>
                            setOfferForm((p) => ({ ...p, discountLabel: e.target.value }))
                          }
                        />
                      </label>
                    </div>
                    <div className="admin-form-actions">
                      <button type="submit" className="asap-btn asap-btn--primary asap-btn--sm">
                        Publish Offer
                      </button>
                    </div>
                  </form>

                  <div className="cust-table-wrap">
                    <table className="cust-table">
                      <thead>
                        <tr>
                          <th>Code</th>
                          <th>Title</th>
                          <th>Discount</th>
                          <th>Active</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {overview.offers.map((offer) => (
                          <tr key={offer.id}>
                            <td><strong>{offer.code}</strong></td>
                            <td>{offer.title}</td>
                            <td className="tabular-nums">{formatInr(offer.discountAmountInr)}</td>
                            <td>{offer.active ? 'Active' : 'Paused'}</td>
                            <td className="admin-row-actions">
                              <button
                                type="button"
                                onClick={async () => {
                                  await api.updateOffer(offer.id, { active: !offer.active }, token);
                                  loadAdminOverview();
                                  refreshCatalog();
                                }}
                              >
                                {offer.active ? 'Pause' : 'Activate'}
                              </button>
                              <button
                                type="button"
                                className="is-danger"
                                onClick={async () => {
                                  await api.deleteOffer(offer.id, token);
                                  loadAdminOverview();
                                  refreshCatalog();
                                }}
                              >
                                Delete
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* BLOGS */}
              {tab === 'blogs' && (
                <div>
                  <div className="admin-section-bar">
                    <h2>Travel Blogs ({overview.blogs.length})</h2>
                  </div>
                  <form className="admin-inline-form" onSubmit={handleCreateBlog}>
                    <h3>Publish New Travel Guide</h3>
                    <div className="enquiry-form-grid">
                      <label className="enquiry-field">
                        <span>Title *</span>
                        <input
                          type="text"
                          value={blogForm.title}
                          onChange={(e) => setBlogForm((p) => ({ ...p, title: e.target.value }))}
                          required
                        />
                      </label>
                      <label className="enquiry-field">
                        <span>Category</span>
                        <input
                          type="text"
                          value={blogForm.category}
                          onChange={(e) => setBlogForm((p) => ({ ...p, category: e.target.value }))}
                        />
                      </label>
                    </div>
                    <label className="enquiry-field" style={{ marginTop: '10px' }}>
                      <span>Excerpt *</span>
                      <textarea
                        rows={2}
                        value={blogForm.excerpt}
                        onChange={(e) => setBlogForm((p) => ({ ...p, excerpt: e.target.value }))}
                        required
                      />
                    </label>
                    <div className="admin-form-actions">
                      <button type="submit" className="asap-btn asap-btn--primary asap-btn--sm">
                        Publish Article
                      </button>
                    </div>
                  </form>

                  <div className="cust-table-wrap">
                    <table className="cust-table">
                      <thead>
                        <tr>
                          <th>Title</th>
                          <th>Category</th>
                          <th>Author</th>
                          <th>Published</th>
                          <th>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {overview.blogs.map((b) => (
                          <tr key={b.id}>
                            <td><strong>{b.title}</strong></td>
                            <td>{b.category}</td>
                            <td>{b.author}</td>
                            <td>{b.publishedDate}</td>
                            <td className="admin-row-actions">
                              <button
                                type="button"
                                className="is-danger"
                                onClick={async () => {
                                  await api.deleteBlog(b.id, token);
                                  loadAdminOverview();
                                  refreshCatalog();
                                }}
                              >
                                Delete
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* USERS */}
              {tab === 'users' && (
                <div>
                  <div className="admin-section-bar">
                    <h2>Registered Users ({overview.users.length})</h2>
                  </div>
                  <div className="cust-table-wrap">
                    <table className="cust-table">
                      <thead>
                        <tr>
                          <th>Name</th>
                          <th>Email</th>
                          <th>Role</th>
                          <th>Created</th>
                        </tr>
                      </thead>
                      <tbody>
                        {overview.users.map((u) => (
                          <tr key={u.id}>
                            <td><strong>{u.name}</strong></td>
                            <td>{u.email}</td>
                            <td>
                              <select
                                value={u.role}
                                onChange={async (e) => {
                                  await api.updateUserRole(u.id, e.target.value, token);
                                  showToast('User role updated.', 'success');
                                  loadAdminOverview();
                                }}
                              >
                                <option value="customer">customer</option>
                                <option value="admin">admin</option>
                              </select>
                            </td>
                            <td>{new Date(u.createdAt).toLocaleDateString()}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          ) : null}
        </div>
      </section>
    </div>
  );
}
