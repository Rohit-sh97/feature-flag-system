const API_BASE_URL = (import.meta.env.VITE_API_URL || 'http://localhost:3000/api').replace(/\/$/, '');

function getAuthToken() {
  return localStorage.getItem('ff_token');
}

async function request(path, method = 'GET', data) {
  const url = `${API_BASE_URL}${path}`;
  const headers = {
    'Content-Type': 'application/json',
    Accept: 'application/json'
  };

  const token = getAuthToken();
  if (token) headers.Authorization = `Bearer ${token}`;

  const options = {
    method,
    headers
  };

  if (data !== undefined) options.body = JSON.stringify(data);

  try {
    const res = await fetch(url, options);
    const contentType = res.headers.get('content-type') || '';
    const rawText = await res.text();

    let payload = {};
    if (contentType.includes('application/json') && rawText) {
      try {
        payload = JSON.parse(rawText);
      } catch (error) {
        payload = { message: rawText };
      }
    } else if (rawText) {
      payload = { message: rawText };
    }

    if (!res.ok) {
      return {
        success: false,
        status: res.status,
        message: payload.message || 'Request failed',
        ...payload
      };
    }

    return {
      success: true,
      status: res.status,
      ...payload
    };
  } catch (error) {
    console.error(`API request failed for ${method} ${path}:`, error);
    return {
      success: false,
      status: 0,
      message: error.message || 'Network error. Check that the backend is running.'
    };
  }
}

export const loginUser = (data) => request('/auth/login', 'POST', data);
export const signupUser = (data) => request('/auth/signup', 'POST', data);
export const loginSuperAdmin = (data) => request('/auth/login', 'POST', { ...data, role: 'super_admin' });
export const signupSuperAdmin = (data) => request('/auth/signup', 'POST', { ...data, role: 'super_admin' });
export const loginOrgAdmin = (data) => request('/auth/login', 'POST', { ...data, role: 'org_admin' });
export const signupOrgAdmin = (data) => request('/auth/signup', 'POST', { ...data, role: 'org_admin' });
export const fetchOrganizations = () => request('/organizations', 'GET');
export const fetchFeatureFlags = () => request('/feature-flags', 'GET');
export const createOrganization = (data) => request('/organizations', 'POST', data);
export const createFeatureFlag = (data) => request('/feature-flags', 'POST', data);
