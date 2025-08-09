'use client'

import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { toast } from '@/components/ui/use-toast' // Corrected import path for toast
import { useStore } from '@/lib/store'
import { useEffect } from 'react'

export interface User {
  id: string
  name: string
  email: string
  phone: string
  role: 'customer' | 'admin'
  isVerified: boolean
  createdAt: Date
  lastLogin?: Date
}

interface AuthState {
  user: User | null
  isLoading: boolean
  isAuthenticated: boolean
  sessionExpiry: number | null
  setUser: (user: User) => void
  logout: () => void
  updateProfile: (data: Partial<User>) => void
  isSessionValid: () => boolean
  refreshSession: () => void
}

// Demo users for testing
const DEMO_USERS = [
  {
    id: '1',
    name: 'Yihun Shekuri',
    email: 'user',
    phone: '+251937734685',
    role: 'admin' as const,
    isVerified: true,
    createdAt: new Date('2024-01-01')
  },
  {
    id: '2',
    name: 'Demo Customer',
    email: 'demo@cleanpapers.et',
    phone: '+251911123456',
    role: 'customer' as const,
    isVerified: true,
    createdAt: new Date('2024-01-15')
  }
]

const SESSION_DURATION = 24 * 60 * 60 * 1000 // 24 hours

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isLoading: false,
      isAuthenticated: false,
      sessionExpiry: null,
      
      setUser: (user: User) => {
        const sessionExpiry = Date.now() + SESSION_DURATION
        set({ 
          user: { ...user, lastLogin: new Date() }, 
          isAuthenticated: true,
          sessionExpiry
        })
        toast({
          title: "Welcome back!",
          description: `Hello ${user.name}, you're now signed in.`,
        })
      },
      
      logout: () => {
        set({ 
          user: null, 
          isAuthenticated: false,
          sessionExpiry: null 
        })
        toast({
          title: "Logged Out",
          description: "You have been successfully logged out.",
        })
      },
      
      updateProfile: (data) => {
        const { user } = get()
        if (user) {
          set({ user: { ...user, ...data } })
          toast({
            title: "Profile Updated",
            description: "Your profile has been updated successfully.",
          })
        }
      },
      
      isSessionValid: () => {
        const { sessionExpiry } = get()
        return sessionExpiry ? sessionExpiry > Date.now() : false
      },
      
      refreshSession: () => {
        const { user } = get()
        if (user) {
          const sessionExpiry = Date.now() + SESSION_DURATION
          set({ sessionExpiry })
        }
      }
    }),
    {
      name: 'clean-papers-auth',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        sessionExpiry: state.sessionExpiry,
      }),
    }
  )
)

// This hook is primarily for client-side authentication state management
// and should be used in client components that need auth context.
export function useAuth() {
  const { user, isAuthenticated, setUser, logout, isSessionValid } = useStore();

  // Effect to check session validity on mount and periodically
  useEffect(() => {
    const checkAndRefreshSession = () => {
      if (!isSessionValid()) {
        logout(); // Log out if session is invalid/expired
      }
    };

    // Initial check
    checkAndRefreshSession();

    // Set up a periodic check (e.g., every hour)
    const interval = setInterval(checkAndRefreshSession, 60 * 60 * 1000); // Every hour

    return () => clearInterval(interval); // Clean up on unmount
  }, [isSessionValid, logout]);

  // Simulate login for demo purposes
  const demoLogin = () => {
    const demoUser = {
      id: 'demo-user-123',
      name: 'Demo User',
      email: 'demo@example.com',
      role: 'customer',
    };
    // Simulate a token for persistence, though not actually used for auth
    const demoToken = 'fake-jwt-token-for-demo'; 
    setUser(demoUser); // This will also set isAuthenticated and sessionExpiry
  };

  // Simulate admin login for demo purposes
  const demoAdminLogin = () => {
    const demoUser = {
      id: 'demo-admin-456',
      name: 'Admin User',
      email: 'admin@example.com',
      role: 'admin',
    };
    const demoToken = 'fake-jwt-admin-token-for-demo';
    setUser(demoUser);
  };

  return {
    user,
    isAuthenticated,
    login: setUser, // Use setUser directly for login
    logout,
    demoLogin,
    demoAdminLogin,
  };
}
