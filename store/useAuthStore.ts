import { create } from 'zustand';
import { User, UserRole } from '@/types';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (data: SignupData) => Promise<boolean>;
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;
}

interface SignupData {
  name: string;
  email: string;
  password: string;
  phone: string;
  role: UserRole;
}

const mockUser: User = {
  id: '1',
  email: 'sarah@brewmaster.com',
  name: 'Sarah Mitchell',
  phone: '+1 555-0123',
  role: 'owner',
  shopId: 'shop-1',
  avatar: 'https://randomuser.me/api/portraits/women/44.jpg',
  createdAt: new Date('2023-01-15'),
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,

  login: async (email: string, password: string) => {
    set({ isLoading: true });
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    if (email && password) {
      set({ user: mockUser, isAuthenticated: true, isLoading: false });
      return true;
    }
    
    set({ isLoading: false });
    return false;
  },

  signup: async (data: SignupData) => {
    set({ isLoading: true });
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    const newUser: User = {
      id: Date.now().toString(),
      email: data.email,
      name: data.name,
      phone: data.phone,
      role: data.role,
      shopId: 'shop-1',
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(data.name)}&background=b45309&color=fff&size=200`,
      createdAt: new Date(),
    };
    
    set({ user: newUser, isAuthenticated: true, isLoading: false });
    return true;
  },

  logout: () => {
    set({ user: null, isAuthenticated: false });
  },

  updateProfile: (data: Partial<User>) => {
    set((state) => ({
      user: state.user ? { ...state.user, ...data } : null,
    }));
  },
}));