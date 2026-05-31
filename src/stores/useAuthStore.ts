import { create } from 'zustand';
import type { User } from 'firebase/auth';
import type { UserProfile, UserRole } from '@/types';
import { onAuthChange, getUserProfile, logout } from '@/services/authService';

interface AuthState {
  user: User | null;
  profile: UserProfile | null;
  loading: boolean;
  initialized: boolean;
  role: UserRole;
  init: () => void;
  setProfile: (profile: UserProfile | null) => void;
  signOut: () => Promise<void>;
  hasPermission: (requiredRole: UserRole) => boolean;
}

const ROLE_HIERARCHY: Record<UserRole, number> = {
  admin: 4,
  supervisor: 3,
  viewer: 2,
  demo: 1,
};

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  profile: null,
  loading: true,
  initialized: false,
  role: 'demo',

  init: () => {
    onAuthChange(async (user) => {
      if (user) {
        const profile = await getUserProfile(user.uid);
        set({
          user,
          profile,
          role: profile?.role || 'viewer',
          loading: false,
          initialized: true,
        });
      } else {
        set({
          user: null,
          profile: null,
          role: 'demo',
          loading: false,
          initialized: true,
        });
      }
    });
  },

  setProfile: (profile) => set({ profile, role: profile?.role || 'demo' }),

  signOut: async () => {
    await logout();
    set({ user: null, profile: null, role: 'demo' });
  },

  hasPermission: (requiredRole: UserRole) => {
    const currentLevel = ROLE_HIERARCHY[get().role] || 0;
    const requiredLevel = ROLE_HIERARCHY[requiredRole] || 0;
    return currentLevel >= requiredLevel;
  },
}));
