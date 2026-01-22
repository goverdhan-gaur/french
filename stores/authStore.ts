import { create } from 'zustand';
import { User } from '@/types';

interface AuthState {
  user: User | null;
  firebaseUser: any | null;
  isLoading: boolean;
  error: string | null;
  
  // Actions
  setAuth: (user: User | null, firebaseUser: any | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  reset: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  firebaseUser: null,
  isLoading: true, // Start loading by default to check auth status
  error: null,

  setAuth: (user, firebaseUser) => set({ user, firebaseUser, isLoading: false, error: null }),
  setLoading: (isLoading) => set({ isLoading }),
  setError: (error) => set({ error, isLoading: false }),
  reset: () => set({ user: null, firebaseUser: null, isLoading: false, error: null }),
}));
