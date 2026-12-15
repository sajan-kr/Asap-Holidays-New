export function formatInr(amount) {
  const num = Number(amount) || 0;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(num);
}

async function request(path, options = {}) {
  const { token, headers = {}, body, ...rest } = options;
  const finalHeaders = {
    'Content-Type': 'application/json',
    ...headers,
  };
  if (token) {
    finalHeaders.Authorization = `Bearer ${token}`;
  }
  const response = await fetch(path, {
    ...rest,
    headers: finalHeaders,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });

  const contentType = response.headers.get('content-type') || '';
  const data = contentType.includes('application/json')
    ? await response.json()
    : await response.text();

  if (!response.ok) {
    const message =
      (data && typeof data === 'object' && data.error) ||
      `Request failed (${response.status})`;
    throw new Error(message);
  }

  return data;
}

export const api = {
  getBootstrap: () => request('/api/bootstrap'),
  getDestinationBySlug: (slug) => request(`/api/destinations/${encodeURIComponent(slug)}`),
  getPackageBySlug: (slug) => request(`/api/packages/${encodeURIComponent(slug)}`),
  getBlogBySlug: (slug) => request(`/api/blogs/${encodeURIComponent(slug)}`),

  getAdminStatus: () => request('/api/auth/admin-status'),
  claimAdmin: (payload) => request('/api/auth/claim-admin', { method: 'POST', body: payload }),
  register: (payload) => request('/api/auth/register', { method: 'POST', body: payload }),
  login: (payload) => request('/api/auth/login', { method: 'POST', body: payload }),
  logout: (token) => request('/api/auth/logout', { method: 'POST', token }),
  getMe: (token) => request('/api/auth/me', { token }),

  submitEnquiry: (payload, token) =>
    request('/api/enquiries', { method: 'POST', body: payload, token }),
  submitBookingRequest: (payload, token) =>
    request('/api/bookings', { method: 'POST', body: payload, token }),

  getCustomerDashboard: (token) => request('/api/customer/dashboard', { token }),
  syncWishlist: (wishlist, token) =>
    request('/api/customer/wishlist', { method: 'PUT', body: { wishlist }, token }),

  // Admin
  getAdminOverview: (token) => request('/api/admin/overview', { token }),
  createDestination: (payload, token) =>
    request('/api/admin/destinations', { method: 'POST', body: payload, token }),
  updateDestination: (id, payload, token) =>
    request(`/api/admin/destinations/${encodeURIComponent(id)}`, {
      method: 'PUT',
      body: payload,
      token,
    }),
  deleteDestination: (id, token) =>
    request(`/api/admin/destinations/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      token,
    }),

  createPackage: (payload, token) =>
    request('/api/admin/packages', { method: 'POST', body: payload, token }),
  updatePackage: (id, payload, token) =>
    request(`/api/admin/packages/${encodeURIComponent(id)}`, {
      method: 'PUT',
      body: payload,
      token,
    }),
  deletePackage: (id, token) =>
    request(`/api/admin/packages/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      token,
    }),

  updateEnquiryStatus: (id, status, token) =>
    request(`/api/admin/enquiries/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      body: { status },
      token,
    }),

  updateBookingStatus: (id, status, token) =>
    request(`/api/admin/bookings/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      body: { status },
      token,
    }),

  createOffer: (payload, token) =>
    request('/api/admin/offers', { method: 'POST', body: payload, token }),
  updateOffer: (id, payload, token) =>
    request(`/api/admin/offers/${encodeURIComponent(id)}`, {
      method: 'PUT',
      body: payload,
      token,
    }),
  deleteOffer: (id, token) =>
    request(`/api/admin/offers/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      token,
    }),

  createBlog: (payload, token) =>
    request('/api/admin/blogs', { method: 'POST', body: payload, token }),
  deleteBlog: (id, token) =>
    request(`/api/admin/blogs/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      token,
    }),

  updateUserRole: (id, role, token) =>
    request(`/api/admin/users/${encodeURIComponent(id)}`, {
      method: 'PATCH',
      body: { role },
      token,
    }),

  downloadEnquiriesCsv: async (token) => {
    const res = await fetch('/api/admin/enquiries/export/csv', {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) throw new Error('Unable to export enquiries CSV.');
    return res.text();
  },
};
