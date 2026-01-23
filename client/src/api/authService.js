import axios from 'axios';
import { appParams } from '@/lib/app-params';

const { appId, token } = appParams;

// Use environment variable or default to localhost:3001
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001';

// Create auth axios instance
const authAxios = axios.create({
  baseURL: `${API_BASE_URL}/api`,
  headers: {
    'Content-Type': 'application/json',
    'X-App-Id': appId
  }
});

// Add token to requests if available
if (token) {
  authAxios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
}

// Response interceptor
authAxios.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response) {
      const customError = new Error(error.response.data?.message || error.message);
      customError.status = error.response.status;
      customError.data = error.response.data;
      throw customError;
    }
    throw new Error(error.message || 'Network error');
  }
);

export const authService = {
  /**
   * Get current user information
   */
  async me() {
    return await authAxios.get('/auth/me');
  },

  /**
   * Logout user
   * @param {string} redirectUrl - URL to redirect after logout
   */
  logout(redirectUrl = null) {
    // Remove token from storage
    localStorage.removeItem('base44_token');
    
    // If redirect URL provided, redirect to login
    if (redirectUrl) {
      window.location.href = `/auth/login?redirect=${encodeURIComponent(redirectUrl)}`;
    }
  },

  /**
   * Redirect to login page
   * @param {string} redirectUrl - URL to redirect after login
   */
  redirectToLogin(redirectUrl = null) {
    const redirect = redirectUrl || window.location.href;
    window.location.href = `/auth/login?redirect=${encodeURIComponent(redirect)}`;
  },

  /**
   * Check if user is authenticated
   */
  async isAuthenticated() {
    try {
      await this.me();
      return true;
    } catch (error) {
      return false;
    }
  }
};

export default authService;
