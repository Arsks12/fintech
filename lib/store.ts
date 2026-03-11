import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface Transaction {
  id: string;
  amount: number;
  spareChange: number;
  roundedAmount: number;
  description: string;
  date: string;
  roundTo: number;
}

export interface Subscription {
  id: string;
  name: string;
  amount: number;
  category: string;
  renewalDate: string;
  frequency: "monthly" | "yearly" | "weekly";
  icon: string;
  color: string;
  status: "active" | "paused" | "cancelled";
  paymentMethod?: string;
  notes?: string;
  createdAt: string;
}

interface SavingsState {
  mainBalance: number;
  piggyBalance: number;
  transactions: Transaction[];
  subscriptions: Subscription[];
  
  addTransaction: (transaction: Omit<Transaction, "id" | "date">) => void;
  clearHistory: () => void;
  resetBalances: () => void;
  withdrawFromPiggy: (amount: number) => boolean;
  
  addSubscription: (subscription: Omit<Subscription, "id" | "createdAt">) => void;
  updateSubscription: (id: string, updates: Partial<Subscription>) => void;
  deleteSubscription: (id: string) => void;
  getUpcomingRenewals: (days: number) => Subscription[];
}

// Create user-specific store
export const createUserStore = (userId: string) => {
  return create<SavingsState>()(
    persist(
      (set, get) => ({
        mainBalance: 100000.0,
        piggyBalance: 0.0,
        transactions: [],
        subscriptions: [],

        addTransaction: (transaction) => {
          const newTransaction: Transaction = {
            ...transaction,
            id: Date.now().toString(),
            date: new Date().toISOString(),
          };

          set((state) => ({
            mainBalance: state.mainBalance - transaction.amount - transaction.spareChange,
            piggyBalance: state.piggyBalance + transaction.spareChange,
            transactions: [...state.transactions, newTransaction],
          }));
        },

        clearHistory: () => {
          set({ transactions: [] });
        },

        resetBalances: () => {
          set({
            mainBalance: 100000.0,
            piggyBalance: 0.0,
            transactions: [],
          });
        },

        withdrawFromPiggy: (amount) => {
          const state = get();
          if (amount <= 0) {
            return false;
          }
          if (amount > state.piggyBalance) {
            return false;
          }
          set({
            mainBalance: state.mainBalance + amount,
            piggyBalance: state.piggyBalance - amount,
          });
          return true;
        },

        addSubscription: (subscription) => {
          const newSubscription: Subscription = {
            ...subscription,
            id: `sub_${Date.now()}`,
            createdAt: new Date().toISOString(),
          };
          set((state) => ({
            subscriptions: [...state.subscriptions, newSubscription],
          }));
        },

        updateSubscription: (id, updates) => {
          set((state) => ({
            subscriptions: state.subscriptions.map((sub) =>
              sub.id === id ? { ...sub, ...updates } : sub
            ),
          }));
        },

        deleteSubscription: (id) => {
          set((state) => ({
            subscriptions: state.subscriptions.filter((sub) => sub.id !== id),
          }));
        },

        getUpcomingRenewals: (days) => {
          const state = get();
          const now = new Date();
          const futureDate = new Date();
          futureDate.setDate(futureDate.getDate() + days);

          return state.subscriptions.filter((sub) => {
            if (sub.status !== "active") return false;
            const renewalDate = new Date(sub.renewalDate);
            return renewalDate >= now && renewalDate <= futureDate;
          });
        },
      }),
      {
        name: `roundup-savings-storage-${userId}`,
      }
    )
  );
};

// Default store for backward compatibility
export const useSavingsStore = createUserStore("default");

export const calculateRoundup = (amount: number, roundTo: number): number => {
  if (amount <= 0) return 0;
  const remainder = amount % roundTo;
  if (remainder === 0) return 0;
  return roundTo - remainder;
};

export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
    minimumFractionDigits: 2,
  }).format(amount);
};

export const formatDateTime = (dateString: string): string => {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
};
