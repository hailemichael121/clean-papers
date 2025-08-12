"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { toast } from "@/components/ui/use-toast";
import { useEffect } from "react";

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: "customer" | "admin";
  isVerified: boolean;
  createdAt: Date;
  lastLogin?: Date;
}

interface AuthState {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  sessionExpiry: number | null;
  setUser: (user: User) => void;
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;
  isSessionValid: () => boolean;
  refreshSession: () => void;
  login: (email: string, password: string) => Promise<boolean>;
  register: (data: {
    name: string;
    email: string;
    phone: string;
    password: string;
  }) => Promise<boolean>;
  adminLogin: (email: string, password: string) => Promise<boolean>;
}

const SESSION_DURATION = 24 * 60 * 60 * 1000; // 24 hours

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      isLoading: false,
      isAuthenticated: false,
      sessionExpiry: null,

      setUser: (user: User) => {
        const sessionExpiry = Date.now() + SESSION_DURATION;
        set({
          user: { ...user, lastLogin: new Date() },
          isAuthenticated: true,
          sessionExpiry,
        });
        toast({
          title: "Welcome back!",
          description: `Hello ${user.name}, you're now signed in.`,
        });
      },

      logout: () => {
        set({
          user: null,
          isAuthenticated: false,
          sessionExpiry: null,
          isLoading: false,
        });
        toast({
          title: "Logged Out",
          description: "You have been successfully logged out.",
        });
      },

      updateProfile: (data) => {
        const { user } = get();
        if (user) {
          set({ user: { ...user, ...data } });
          toast({
            title: "Profile Updated",
            description: "Your profile has been updated successfully.",
          });
        }
      },

      isSessionValid: () => {
        const { sessionExpiry } = get();
        return sessionExpiry ? sessionExpiry > Date.now() : false;
      },

      refreshSession: () => {
        const { user } = get();
        if (user) {
          const sessionExpiry = Date.now() + SESSION_DURATION;
          set({ sessionExpiry });
        }
      },

      login: async (email: string, password: string) => {
        set({ isLoading: true });
        try {
          // Demo login logic
          if (email === "user" && password === "password") {
            const demoUser = {
              id: "1",
              name: "Demo User",
              email: "user@demo.com",
              phone: "+251911223344",
              role: "customer" as const,
              isVerified: true,
              createdAt: new Date(),
              lastLogin: new Date(),
            };
            get().setUser(demoUser);
            return true;
          }
          // Add your actual login logic here
          return false;
        } finally {
          set({ isLoading: false });
        }
      },

      adminLogin: async (email: string, password: string) => {
        set({ isLoading: true });
        try {
          // Hidden admin credentials
          if (email === "admin@cleanpapers.et" && password === "admin123!") {
            const adminUser = {
              id: "admin-001",
              name: "System Admin",
              email: "admin@cleanpapers.et",
              phone: "+251900000000",
              role: "admin" as const,
              isVerified: true,
              createdAt: new Date(),
              lastLogin: new Date(),
            };
            get().setUser(adminUser);
            return true;
          }
          return false;
        } finally {
          set({ isLoading: false });
        }
      },

      register: async (data) => {
        set({ isLoading: true });
        try {
          // Demo registration logic
          const newUser = {
            id: `user-${Date.now()}`,
            name: data.name,
            email: data.email,
            phone: data.phone,
            role: "customer" as const,
            isVerified: false,
            createdAt: new Date(),
          };
          get().setUser(newUser);
          return true;
        } finally {
          set({ isLoading: false });
        }
      },
    }),
    {
      name: "clean-papers-auth",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        sessionExpiry: state.sessionExpiry,
      }),
    }
  )
);

export function useAuth() {
  const {
    user,
    isAuthenticated,
    isLoading,
    login,
    logout,
    register,
    setUser,
    isSessionValid,
    adminLogin,
  } = useAuthStore();

  // Effect to check session validity on mount and periodically
  useEffect(() => {
    const checkAndRefreshSession = () => {
      if (!isSessionValid()) {
        logout();
      }
    };

    checkAndRefreshSession();
    const interval = setInterval(checkAndRefreshSession, 60 * 60 * 1000);
    return () => clearInterval(interval);
  }, [isSessionValid, logout]);

  const demoLogin = () => {
    const demoUser = {
      id: "demo-user-123",
      name: "Demo User",
      email: "demo@example.com",
      phone: "+251911223344",
      role: "customer" as const,
      isVerified: true,
      createdAt: new Date(),
      lastLogin: new Date(),
    };
    setUser(demoUser);
  };

  const demoAdminLogin = () => {
    const demoUser = {
      id: "demo-admin-456",
      name: "Admin User",
      email: "admin@example.com",
      phone: "+251911223344",
      role: "admin" as const,
      isVerified: true,
      createdAt: new Date(),
      lastLogin: new Date(),
    };
    setUser(demoUser);
  };

  return {
    user,
    isAuthenticated,
    isLoading,
    login,
    logout,
    register,
    adminLogin,
    demoLogin,
    demoAdminLogin,
  };
}
