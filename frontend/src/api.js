const API_URL = 'http://localhost:4000';

async function apiFetch(endpoint, options = {}) {
  const overrides = {
    ...options,
    headers: { 'Content-Type': 'application/json', ...options.headers },
    credentials: 'include', // SECURE HTTP-ONLY COOKIE AUTH
  };
  
  const res = await fetch(`${API_URL}${endpoint}`, overrides);
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || err.message || `API Error: ${res.status}`);
  }
  return res.json();
}

export const Auth = {
  login: async (email, password) => apiFetch('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) }),
  register: async (data) => apiFetch('/auth/register', { method: 'POST', body: JSON.stringify(data) }),
  check: async () => apiFetch('/auth/me', { method: 'GET' }) // Assuming a /me route
};

export const Bookings = {
  list: async () => apiFetch('/bookings'),
};

export const Pets = {
  list: async () => apiFetch('/pets'),
};

export const Walkers = {
  list: async (filters = {}) => {
    const q = new URLSearchParams(filters).toString();
    return apiFetch(`/walkers${q ? '?'+q : ''}`);
  }
};
