import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface AuthState {
  user: { fullName: string; phone: string } | null;
  setUser: (user: { fullName: string; phone: string } | null) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      setUser: (user) => set({ user }),
    }),
    {
      name: 'auth-storage',
    }
  )
);
