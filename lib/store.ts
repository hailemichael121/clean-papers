import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { toast } from "@/components/ui/use-toast";
import { CartItem, Product } from "@/types/product"; // Import Product type

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  role: "customer" | "admin";
  avatar?: string;
}

export interface Order {
  id: string;
  userId: string;
  items: CartItem[];
  total: number;
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled";
  createdAt: Date;
  shippingAddress: {
    name: string;
    phone: string;
    address: string;
    city: string;
    region: string;
  };
  paymentMethod: string;
  paymentStatus: "pending" | "completed" | "failed";
  transactionId?: string;
}

interface StoreState {
  // Cart state
  cart: CartItem[];

  // Auth state
  user: User | null;
  isAuthenticated: boolean;
  sessionExpiry: number | null;

  // Orders state
  orders: Order[];

  // UI state (theme is handled by next-themes, but kept for persistence if needed)
  theme: "light" | "dark";

  // Cart actions
  addToCart: (product: Product, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getCartTotal: () => number;
  getCartItemCount: () => number;

  // Auth actions
  setUser: (user: User | null) => void;
  login: (user: User, expiresIn?: number) => void;
  logout: () => void;
  isSessionValid: () => boolean;
  refreshSession: (expiresIn?: number) => void;

  // Orders actions
  addOrder: (order: Order) => void;
  updateOrderStatus: (orderId: string, status: Order["status"]) => void;
  getUserOrders: () => Order[];
}

// Reviver function to convert ISO strings back to Date objects on rehydration
const dateReviver = (_key: string, value: any) => {
  if (
    typeof value === "string" &&
    value.match(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/)
  ) {
    return new Date(value);
  }
  return value;
};

export const useStore = create<StoreState>()(
  persist(
    (set, get) => ({
      // Initial state
      cart: [],
      user: null,
      isAuthenticated: false,
      sessionExpiry: null,
      orders: [],
      theme: "light",

      // Cart actions
      addToCart: (product, quantity) => {
        const { cart } = get();
        const existingItem = cart.find((item) => item.id === product.id);

        if (existingItem) {
          set({
            cart: cart.map((item) =>
              item.id === product.id
                ? { ...item, quantity: item.quantity + quantity }
                : item
            ),
          });
          toast({
            title: "Item Updated",
            description: `${product.name} quantity increased in cart.`,
          });
        } else {
          set({ cart: [...cart, { ...product, quantity }] });
          toast({
            title: "Added to Cart",
            description: `${product.name} added to your cart.`,
          });
        }
      },

      removeFromCart: (productId) => {
        const item = get().cart.find((cartItem) => cartItem.id === productId);
        set({
          cart: get().cart.filter((cartItem) => cartItem.id !== productId),
        });
        if (item) {
          toast({
            title: "Item Removed",
            description: `${item.name} removed from cart.`,
          });
        }
      },

      updateQuantity: (productId, quantity) => {
        if (quantity <= 0) {
          get().removeFromCart(productId);
          return;
        }

        set({
          cart: get().cart.map((item) =>
            item.id === productId
              ? { ...item, quantity: Math.max(1, quantity) }
              : item
          ),
        });
      },

      clearCart: () => {
        set({ cart: [] });
        toast({
          title: "Cart Cleared",
          description: "All items removed from cart.",
        });
      },

      getCartTotal: () => {
        return get().cart.reduce(
          (total, item) => total + item.price * item.quantity,
          0
        );
      },

      getCartItemCount: () => {
        return get().cart.reduce((count, item) => count + item.quantity, 0);
      },

      // Auth actions
      setUser: (user) => {
        const sessionExpiry = user ? Date.now() + 24 * 60 * 60 * 1000 : null; // 24 hours
        set({ user, isAuthenticated: !!user, sessionExpiry });
      },

      login: (user, expiresIn = 24 * 60 * 60 * 1000) => {
        const expiry = Date.now() + expiresIn;
        set({
          user,
          isAuthenticated: true,
          sessionExpiry: expiry,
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
          cart: [], // Clear cart on logout for security
        });
        toast({
          title: "Logged Out",
          description: "You have been logged out successfully.",
        });
      },

      isSessionValid: () => {
        const { sessionExpiry, isAuthenticated } = get();
        // Explicitly check for null and return a boolean
        if (!isAuthenticated || sessionExpiry === null) {
          return false;
        }
        return Date.now() < sessionExpiry;
      },

      refreshSession: (expiresIn = 24 * 60 * 60 * 1000) => {
        const { isAuthenticated } = get();
        if (isAuthenticated) {
          set({ sessionExpiry: Date.now() + expiresIn });
        }
      },

      // Orders actions
      addOrder: (order) => {
        set((state) => ({ orders: [...state.orders, order] }));
        toast({
          title: "Order Placed",
          description: `Order ${order.id} has been placed successfully.`,
        });
      },

      updateOrderStatus: (orderId, status) => {
        set((state) => ({
          orders: state.orders.map((order) =>
            order.id === orderId ? { ...order, status } : order
          ),
        }));
        toast({
          title: "Order Updated",
          description: `Order status updated to ${status}.`,
        });
      },

      getUserOrders: () => {
        const { orders, user } = get();
        return user ? orders.filter((order) => order.userId === user.id) : [];
      },
    }),
    {
      name: "clean-papers-store",
      storage: createJSONStorage(() => localStorage, {
        reviver: dateReviver,
      }),
      partialize: (state) => ({
        cart: state.cart,
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        sessionExpiry: state.sessionExpiry,
        orders: state.orders,
        theme: state.theme,
      }),
    }
  )
);
