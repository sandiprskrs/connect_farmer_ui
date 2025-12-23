const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5015/api';

export const apiFetch = async (endpoint: string, options: RequestInit = {}) => {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;

  const headers = {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options.headers,
  };

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `API error: ${response.status}`);
  }

  return response.json();
};

export const authApi = {
  login: (credentials: any) => apiFetch('/auth/login', { method: 'POST', body: JSON.stringify(credentials) }),
  register: (data: any) => apiFetch('/auth/register', { method: 'POST', body: JSON.stringify(data) }),
};

export const vegetableApi = {
  getToday: () => apiFetch('/vegetables/today'),
  search: (query?: string, category?: string) => {
    const params = new URLSearchParams();
    if (query) params.append('query', query);
    if (category) params.append('category', category);
    return apiFetch(`/vegetables/search?${params.toString()}`);
  },
  create: (data: any) => apiFetch('/vegetables', { method: 'POST', body: JSON.stringify(data) }),
  update: (id: number, data: any) => apiFetch(`/vegetables/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  delete: (id: number) => apiFetch(`/vegetables/${id}`, { method: 'DELETE' }),
  getReviews: (id: number) => apiFetch(`/vegetables/${id}/reviews`),
  addReview: (review: any) => apiFetch('/reviews', { method: 'POST', body: JSON.stringify(review) }),
};

export const orderApi = {
  place: (data: any) => apiFetch('/orders', { method: 'POST', body: JSON.stringify(data) }),
  getMyOrders: () => apiFetch('/orders/my'),
  getAllOrders: () => apiFetch('/orders/all'),
  getById: (id: number) => apiFetch(`/orders/${id}`),
  updateStatus: (id: number, status: string) => apiFetch(`/orders/${id}/status`, {
    method: 'PUT',
    body: JSON.stringify({ newStatus: status })
  }),
};

export const profileApi = {
  get: () => apiFetch('/profile'),
  update: (data: any) => apiFetch('/profile', { method: 'PUT', body: JSON.stringify(data) }),
};

export const analyticsApi = {
  getFarmerSummary: (from?: string, to?: string) => {
    const params = new URLSearchParams();
    if (from) params.append('from', from);
    if (to) params.append('to', to);
    return apiFetch(`/analytics/farmer/summary?${params.toString()}`);
  },
};
