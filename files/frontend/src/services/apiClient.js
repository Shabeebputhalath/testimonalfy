const rawBaseUrl = (
  import.meta.env.VITE_API_BASE_URL ||
  import.meta.env.VITE_API_URL ||
  ''
)
  .trim()
  .replace(/\/$/, '');

const API_BASE_URL = rawBaseUrl
  ? rawBaseUrl.endsWith('/api')
    ? rawBaseUrl
    : `${rawBaseUrl}/api`
  : '/api';

const TOKEN_STORAGE_KEY = 'testimonalfy_token';

let authToken =
  typeof window !== 'undefined'
    ? window.localStorage.getItem(TOKEN_STORAGE_KEY)
    : null;

let unauthorizedListener = null;

export function setAuthToken(token) {
  authToken = token || null;
  if (typeof window !== 'undefined') {
    if (authToken) {
      window.localStorage.setItem(TOKEN_STORAGE_KEY, authToken);
    } else {
      window.localStorage.removeItem(TOKEN_STORAGE_KEY);
    }
  }
}

export function getStoredToken() {
  if (authToken) return authToken;
  if (typeof window !== 'undefined') {
    return window.localStorage.getItem(TOKEN_STORAGE_KEY);
  }
  return null;
}

export function setUnauthorizedListener(listener) {
  unauthorizedListener = typeof listener === 'function' ? listener : null;
}

export function buildQueryString(params = {}) {
  const search = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && String(value).trim() !== '') {
      search.set(key, String(value).trim());
    }
  });
  const qs = search.toString();
  return qs ? `?${qs}` : '';
}

export async function apiRequest(endpoint, options = {}) {
  const { headers = {}, body, skipAuthHandler = false, ...rest } = options;
  const activeToken = getStoredToken();

  const config = {
    ...rest,
    headers: {
      'Content-Type': 'application/json',
      ...(activeToken ? { Authorization: `Bearer ${activeToken}` } : {}),
      ...headers,
    },
  };

  if (body !== undefined) {
    config.body = typeof body === 'string' ? body : JSON.stringify(body);
  }

  let response;
  try {
    response = await fetch(`${API_BASE_URL}${endpoint}`, config);
  } catch {
    const networkErr = new Error(
      'Unable to reach Testimonalfy API. Please ensure the backend server is running.'
    );
    networkErr.status = 0;
    throw networkErr;
  }

  const contentType = response.headers.get('content-type') || '';
  const data = contentType.includes('application/json')
    ? await response.json()
    : null;

  if (!response.ok) {
    if (
      response.status === 401 &&
      !skipAuthHandler &&
      !endpoint.startsWith('/auth/login') &&
      !endpoint.startsWith('/auth/register')
    ) {
      unauthorizedListener?.();
    }

    const error = new Error(data?.message || `Request failed (${response.status})`);
    error.status = response.status;
    error.details = data?.details || null;
    throw error;
  }

  return data;
}
