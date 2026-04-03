import { create } from 'zustand';

export interface User {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  avatarUrl?: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (data: { fullName: string; email: string; phone: string; password: string }) => Promise<void>;
  logout: () => void;
  setUser: (user: User) => void;
  setToken: (token: string) => void;
  setLoading: (loading: boolean) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  isLoading: false,
  isAuthenticated: false,

  login: async (email: string, _password: string) => {
    set({ isLoading: true });
    // Simulate API delay
    await new Promise((r) => setTimeout(r, 600));
    const user: User = {
      id: '1',
      fullName: 'Ahmed Khan',
      email,
      phone: '+92 300 1234567',
      avatarUrl: undefined,
    };
    set({ user, token: 'mock-jwt-token', isAuthenticated: true, isLoading: false });
  },

  signup: async (data) => {
    set({ isLoading: true });
    await new Promise((r) => setTimeout(r, 800));
    const user: User = {
      id: '2',
      fullName: data.fullName,
      email: data.email,
      phone: data.phone,
    };
    set({ user, token: 'mock-jwt-token', isAuthenticated: true, isLoading: false });
  },

  logout: () => {
    set({ user: null, token: null, isAuthenticated: false });
  },

  setUser: (user) => set({ user }),
  setToken: (token) => set({ token, isAuthenticated: true }),
  setLoading: (isLoading) => set({ isLoading }),
}));
