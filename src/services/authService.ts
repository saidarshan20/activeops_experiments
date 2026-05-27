/* =============================================================
   ACTIVEOPS — Auth Service
   Stubbed for now; swap VITE_API_BASE_URL in .env when ready
   ============================================================= */

import axios from 'axios';
import type { AuthResponse } from '../types';

const API_BASE = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
});

// Attach auth token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('accessToken');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// ─── Stub helpers (remove when real API is ready) ──────────────────────────
const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

const STUB_USERS: Record<string, AuthResponse> = {
  '123456': {
    accessToken: 'stub-token-admin',
    user: { id: 'u1', name: 'Aisha Siddiqui', email: 'aisha@nttdata.com', portalId: '123456', role: 'admin', department: 'Operations', designation: 'Ops Manager' },
  },
  '234567': {
    accessToken: 'stub-token-employee',
    user: { id: 'u2', name: 'Rohan Mehta', email: 'rohan@nttdata.com', portalId: '234567', role: 'employee', department: 'Engineering', designation: 'Software Engineer' },
  },
  '345678': {
    accessToken: 'stub-token-leader',
    user: { id: 'u3', name: 'Priya Sharma', email: 'priya@nttdata.com', portalId: '345678', role: 'leader', department: 'Delivery', designation: 'Delivery Head' },
  },
  '456789': {
    accessToken: 'stub-token-super',
    user: { id: 'u4', name: 'Dev Kumar', email: 'dev@nttdata.com', portalId: '456789', role: 'super_admin', department: 'IT', designation: 'Super Administrator' },
  },
};
// ───────────────────────────────────────────────────────────────────────────

export const authService = {
  async login(portalId: string, password: string): Promise<AuthResponse> {
    // ── STUB ──────────────────────────────────────────────────────────────
    await sleep(900);
    const match = STUB_USERS[portalId];
    if (!match || password.length < 4) {
      throw new Error('Invalid Portal ID or password. Please try again.');
    }
    return match;

    // ── REAL API (uncomment when backend ready) ───────────────────────────
    // const { data } = await api.post<AuthResponse>('/auth/login', { portalId, password });
    // return data;
  },

  async forgotPassword(email: string): Promise<{ message: string }> {
    // ── STUB ──────────────────────────────────────────────────────────────
    await sleep(800);
    if (!email.endsWith('@nttdata.com')) {
      throw new Error('Email must be an @nttdata.com address.');
    }
    return { message: 'Password reset link sent. Check your inbox.' };

    // ── REAL API ──────────────────────────────────────────────────────────
    // const { data } = await api.post('/auth/forgot-password', { email });
    // return data;
  },

  async resetPassword(token: string, newPassword: string): Promise<{ message: string }> {
    // ── STUB ──────────────────────────────────────────────────────────────
    await sleep(800);
    if (!token) throw new Error('Invalid or expired reset link.');
    return { message: 'Password reset successfully. You can now log in.' };

    // ── REAL API ──────────────────────────────────────────────────────────
    // const { data } = await api.post('/auth/reset-password', { token, newPassword });
    // return data;
  },

  async changePassword(currentPassword: string, newPassword: string): Promise<{ message: string }> {
    // ── STUB ──────────────────────────────────────────────────────────────
    await sleep(700);
    if (currentPassword === newPassword) {
      throw new Error('New password must differ from the current password.');
    }
    return { message: 'Password changed successfully.' };

    // ── REAL API ──────────────────────────────────────────────────────────
    // const { data } = await api.post('/auth/change-password', { currentPassword, newPassword });
    // return data;
  },
};
