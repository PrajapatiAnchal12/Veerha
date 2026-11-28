import { env } from '@/config/env';

// Lightweight fetch wrapper; swap or extend with auth headers/interceptors as needed
export async function apiRequest(endpoint, options = {}) {
  const url = `${env.apiBaseUrl}${endpoint}`;
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  const response = await fetch(url, { ...options, headers });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `Request failed (${response.status})`);
  }

  return response.json();
}
