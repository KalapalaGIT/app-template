// =============================================================================
// Auth Service
// =============================================================================
// Handles signup and login calls to the backend.
//
// USAGE:
//   import { authService, SessionResponse } from './authService';
//   const session = await authService.login(email, password);
//
// The backend should return a SessionResponse with user info and tokens.
// Store the session in your AppContext after a successful login.
// =============================================================================

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000';
const AUTH_URL = `${API_URL.replace(/\/$/, '')}/api/auth`;

export interface UserResponse {
  id: string;
  email: string;
  full_name?: string;
  avatar_url?: string;
}

export interface SessionResponse {
  access_token: string;
  refresh_token: string;
  expires_in: number;
  user: UserResponse;
}

export const authService = {
  async signup(email: string, password: string, fullName: string): Promise<SessionResponse> {
    const res = await fetch(`${AUTH_URL}/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password, fullName }),
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.detail || 'Signup failed');
    }
    return res.json();
  },

  async login(email: string, password: string): Promise<SessionResponse> {
    const res = await fetch(`${AUTH_URL}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.detail || 'Login failed');
    }
    return res.json();
  },
};
