// API client for communicating with the Autofix backend
const API_BASE_URL = 'http://localhost:3000';

export async function apiFetch<T>(endpoint: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE_URL}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
    ...options,
  });

  if (!res.ok) {
    const error = await res.json().catch(() => ({ message: 'Request failed' }));
    throw new Error(error.message || `API error: ${res.status}`);
  }

  return res.json();
}

// Provider types
export interface Provider {
  id: string;
  name: string;
  email: string;
  role: string;
  providerType: string | null;
  phone: string | null;
  city: string | null;
  district: string | null;
  rating?: number;
  reviewCount?: number;
  imageUrl?: string;
  verified?: boolean;
  premium?: boolean;
  new?: boolean;
  images?: string[];
  startingPrice?: number;
  latitude?: number;
  longitude?: number;
}

// Provider API functions
export async function getProviders(filters?: { type?: string; city?: string; search?: string }): Promise<Provider[]> {
  const params = new URLSearchParams();
  if (filters?.type) params.set('type', filters.type);
  if (filters?.city) params.set('city', filters.city);
  if (filters?.search) params.set('search', filters.search);
  const query = params.toString();
  return apiFetch<Provider[]>(`/providers${query ? `?${query}` : ''}`);
}

export async function getProviderById(id: string): Promise<Provider> {
  return apiFetch<Provider>(`/providers/${id}`);
}

export async function updateProviderProfile(data: Partial<Provider>): Promise<Provider> {
  return apiFetch<Provider>('/providers/profile', {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}
