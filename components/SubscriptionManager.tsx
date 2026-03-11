"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Plus, TrendingUp, Calendar, AlertCircle } from "lucide-react";
import { useState } from "react";
import type { Subscription } from "@/lib/store";
import SubscriptionCard from "./SubscriptionCard";
import AddSubscriptionModal from "./AddSubscriptionModal";
import SubscriptionStats from "./SubscriptionStats";
import NotificationBanner from "./NotificationBanner";

interface SubscriptionManagerProps {
  subscriptions: Subscription[];
  addSubscription: (sub: any) => void;
  updateSubscription: (id: string, updates: any) => void;
  deleteSubscription: (id: string) => void;
  getUpcomingRenewals: (days: number) => Subscription[];
}

export default function SubscriptionManager({
  subscriptions,
  addSubscription,
  updateSubscription,
  deleteSubscription,
  getUpcomingRenewals,
}: SubscriptionManagerProps) {
  const [showAddModal, setShowAddModal] = useState(false);
  const [filter, setFilter] = useState<"all" | "active" | "paused">("all");
  const [sortBy, setSortBy] = useState<"name" | "amount" | "date">("date");

  const upcomingRenewals = getUpcomingRenewals(7);
  const activeSubscriptions = subscriptions.filter((s) => s.status === "active");
  
  const totalMonthly = activeSubscriptions.reduce((sum, sub) => {
    if (sub.frequency === "monthly") return sum + sub.amount;
    if (sub.frequency === "yearly") return sum + sub.amount / 12;
    if (sub.frequency === "weekly") return sum + (sub.amount * 52) / 12;
    return sum;
  }, 0);

  const totalYearly = activeSubscriptions.reduce((sum, sub) => {
    if (sub.frequency === "monthly") return sum + sub.amount * 12;
    if (sub.frequency === "yearly") return sum + sub.amount;
    if (sub.frequency === "weekly") return sum + sub.amount * 52;
    return sum;
  }, 0);

  const filteredSubs = subscriptions.filter((sub) => {
    if (filter === "all") return true;
    return sub.status === filter;
  });

  const sortedSubs = [...filteredSubs].sort((a, b) => {
    if (sortBy === "name") return a.name.localeCompare(b.name);
    if (sortBy === "amount") return b.amount - a.amount;
    if (sortBy === "date") return new Date(a.renewalDate).getTime() - new Date(b.renewalDate).getTime();
    return 0;
  });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      {/* Notification Banner for Upcoming Renewals */}
      <AnimatePresence>
        {upcomingRenewals.length > 0 && (
          <NotificationBanner
            subscriptions={upcomingRenewals}
            onDismiss={() => {}}
          />
        )}
      </AnimatePresence>

      {/* Header */}
      <div className="bg-white rounded-2xl shadow-2xl p-6 md:p-8">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
          <div>
            <h2 className="text-3xl font-bold text-gray-800 flex items-center gap-3">
              <Calendar className="w-8 h-8 text-indigo-600" />
              Subscription Manager
            </h2>
            <p className="text-gray-600 mt-2">
              Track and manage all your subscriptions in one place
            </p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all"
          >
            <Plus className="w-5 h-5" />
            Add Subscription
          </motion.button>
        </div>

        {/* Statistics */}
        <SubscriptionStats
          totalMonthly={totalMonthly}
          totalYearly={totalYearly}
          activeCount={activeSubscriptions.length}
          totalCount={subscriptions.length}
          upcomingCount={upcomingRenewals.length}
        />

        {/* Filters and Sort */}
        <div className="flex flex-wrap gap-4 mt-6">
          <div className="flex gap-2">
            <button
              onClick={() => setFilter("all")}
              className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                filter === "all"
                  ? "bg-indigo-600 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              All ({subscriptions.length})
            </button>
            <button
              onClick={() => setFilter("active")}
              className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                filter === "active"
                  ? "bg-green-600 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              Active ({activeSubscriptions.length})
            </button>
            <button
              onClick={() => setFilter("paused")}
              className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                filter === "paused"
                  ? "bg-orange-600 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              Paused ({subscriptions.filter((s) => s.status === "paused").length})
            </button>
          </div>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="px-4 py-2 border-2 border-gray-200 rounded-lg font-semibold focus:border-indigo-500 focus:ring-4 focus:ring-indigo-200 outline-none transition-all"
          >
            <option value="date">Sort by Renewal Date</option>
            <option value="amount">Sort by Amount</option>
            <option value="name">Sort by Name</option>
          </select>
        </div>

        {/* Subscriptions Grid */}
        <div className="mt-6">
          {sortedSubs.length === 0 ? (
            <div className="text-center py-16">
              <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-400 text-lg">
                No subscriptions yet. Add your first subscription to get started! 🚀
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <AnimatePresence mode="popLayout">
                {sortedSubs.map((subscription) => (
                  <SubscriptionCard
                    key={subscription.id}
                    subscription={subscription}
                    onUpdate={updateSubscription}
                    onDelete={deleteSubscription}
                  />
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>

      {/* Add Subscription Modal */}
      <AddSubscriptionModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onAdd={addSubscription}
      />
    </motion.div>
  );
}
