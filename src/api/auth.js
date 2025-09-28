import { http } from './http';

export async function registerApi(payload) {
  // payload: { email, password }
  const data = await http.post('/auth/register', payload);
  // Expected: { token } for verification
  return data;
}

export async function verifyRegister(id, OTP) {
  // POST /auth/register/verify/{id} with body { OTP }
  return http.post(`/auth/register/verify/${encodeURIComponent(id)}`, { OTP });
}

export async function loginApi(payload) {
  // payload: { email, password }
  const data = await http.post('/auth/login', payload);
  // Expected: { accessToken, refreshToken }
  if (data && data.accessToken) {
    try {
      localStorage.setItem('accessToken', data.accessToken);
      localStorage.setItem('refreshToken', data.refreshToken || '');
    } catch {}
  }
  return data;
}

export async function getProfile() {
  // Requires bearer
  return http.get('/auth/profile', { auth: true });
}

export async function logoutApi() {
  try {
    const token = localStorage.getItem('accessToken');
    if (token) {
      try {
        await http.get('/auth/logout', { auth: true });
      } catch (e) {
        // Ignore 401/403 during logout; proceed to clear tokens
      }
    }
  } finally {
    try {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
    } catch {}
  }
}
