import { http } from './http';

// Utility functions for token management
export function getToken() {
  try {
    // Check localStorage first (remember me)
    const localToken = localStorage.getItem('accessToken');
    if (localToken) {
      return localToken;
    }
    // Check sessionStorage (session only)
    return sessionStorage.getItem('accessToken');
  } catch {
    return null;
  }
}

export function getRefreshToken() {
  try {
    // Check localStorage first (remember me)
    const localRefreshToken = localStorage.getItem('refreshToken');
    if (localRefreshToken) {
      return localRefreshToken;
    }
    // Check sessionStorage (session only)
    return sessionStorage.getItem('refreshToken');
  } catch {
    return null;
  }
}

export function clearAllTokens() {
  try {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('rememberMe');
    sessionStorage.removeItem('accessToken');
    sessionStorage.removeItem('refreshToken');
    sessionStorage.removeItem('rememberMe');
  } catch {}
}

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

export async function loginApi(payload, rememberMe = false) {
  // payload: { email, password }
  const data = await http.post('/auth/login', payload);
  // Expected: { accessToken, refreshToken }
  if (data && data.accessToken) {
    try {
      const storage = rememberMe ? localStorage : sessionStorage;
      storage.setItem('accessToken', data.accessToken);
      storage.setItem('refreshToken', data.refreshToken || '');
      storage.setItem('rememberMe', rememberMe.toString());
    } catch {}
  }
  return data;
}

export async function getProfile() {
  // Requires bearer
  return http.get('/auth/profile', { auth: true });
}

export async function forgotPasswordApi(email) {
  // POST /auth/forgot-password with { email }
  return http.post('/auth/forgot-password', { email });
}

export async function verifyForgotPasswordApi(token, OTP) {
  // POST /auth/forgot-password/verify/{token} with { OTP }
  return http.post(`/auth/forgot-password/verify/${encodeURIComponent(token)}`, { OTP });
}

export async function logoutApi() {
  try {
    const token = getToken();
    if (token) {
      try {
        await http.get('/auth/logout', { auth: true });
      } catch (e) {
        // Ignore 401/403 during logout; proceed to clear tokens
      }
    }
  } finally {
    clearAllTokens();
  }
}
