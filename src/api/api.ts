import axios, { type AxiosError } from 'axios';
import type { ApiErrorBody } from '@app-types/response';
import { IMPERSONATION_STORAGE_KEY } from '@store/slices/impersonation/impersonationStorage';

const TOKEN_KEY = 'crm_access_token';
const ACT_AS_TENANT_HEADER = 'X-Act-As-Tenant';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost:5001/api',
  timeout: 30000,
  headers: { 'Content-Type': 'application/json' },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  try {
    const raw = sessionStorage.getItem(IMPERSONATION_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as { tenantId?: number };
      if (parsed?.tenantId) {
        config.headers[ACT_AS_TENANT_HEADER] = String(parsed.tenantId);
      }
    }
  } catch {
    // ignore invalid session storage
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error: AxiosError<ApiErrorBody>) => {
    if (error.response?.status === 401 && !error.config?.url?.includes('/auth/login')) {
      localStorage.removeItem(TOKEN_KEY);
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  },
);

export { TOKEN_KEY };
