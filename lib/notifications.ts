import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: "info" | "success" | "warning" | "error";
  read: boolean;
  createdAt: Date;
  actionUrl?: string;
  actionLabel?: string;
}

interface NotificationState {
  notifications: Notification[];
  unreadCount: number;
  addNotification: (
    notification: Omit<Notification, "id" | "read" | "createdAt">
  ) => void;
  markAsRead: (id: string) => void;
  markAllAsRead: () => void;
  removeNotification: (id: string) => void;
  clearAll: () => void;
}

export const useNotificationStore = create<NotificationState>()(
  persist(
    (set, get) => ({
      notifications: [],
      unreadCount: 0,

      addNotification: (notification) => {
        const newNotification: Notification = {
          ...notification,
          id: Date.now().toString(),
          read: false,
          createdAt: new Date(),
        };

        set((state) => ({
          notifications: [newNotification, ...state.notifications],
          unreadCount: state.unreadCount + 1,
        }));
      },

      markAsRead: (id) => {
        set((state) => ({
          notifications: state.notifications.map((n) =>
            n.id === id ? { ...n, read: true } : n
          ),
          unreadCount: Math.max(0, state.unreadCount - 1),
        }));
      },

      markAllAsRead: () => {
        set((state) => ({
          notifications: state.notifications.map((n) => ({ ...n, read: true })),
          unreadCount: 0,
        }));
      },

      removeNotification: (id) => {
        set((state) => {
          const notification = state.notifications.find((n) => n.id === id);
          return {
            notifications: state.notifications.filter((n) => n.id !== id),
            unreadCount:
              notification && !notification.read
                ? Math.max(0, state.unreadCount - 1)
                : state.unreadCount,
          };
        });
      },

      clearAll: () => {
        set({ notifications: [], unreadCount: 0 });
      },
    }),
    {
      name: "clean-papers-notifications",
      storage: createJSONStorage(() => localStorage),
    }
  )
);

// Helper functions for common notifications
export const notifyLowStock = (productName: string, currentStock: number) => {
  const { addNotification } = useNotificationStore.getState();
  addNotification({
    title: "Low Stock Alert",
    message: `${productName} is running low (${currentStock} units remaining)`,
    type: "warning",
    actionUrl: "/admin/inventory",
    actionLabel: "View Inventory",
  });
};

export const notifyNewOrder = (orderId: string, customerName: string) => {
  const { addNotification } = useNotificationStore.getState();
  addNotification({
    title: "New Order Received",
    message: `Order #${orderId} from ${customerName}`,
    type: "info",
    actionUrl: "/admin/orders",
    actionLabel: "View Order",
  });
};

export const notifyOrderStatusChange = (orderId: string, status: string) => {
  const { addNotification } = useNotificationStore.getState();
  addNotification({
    title: "Order Status Updated",
    message: `Order #${orderId} is now ${status}`,
    type: "success",
    actionUrl: "/admin/orders",
    actionLabel: "View Order",
  });
};
