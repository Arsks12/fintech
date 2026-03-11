"use client";

import { motion } from "framer-motion";
import {
  MoreVertical,
  Play,
  Pause,
  Trash2,
  Calendar,
  CreditCard,
  Edit,
} from "lucide-react";
import { useState } from "react";
import type { Subscription } from "@/lib/store";
import { formatCurrency } from "@/lib/store";

interface SubscriptionCardProps {
  subscription: Subscription;
  onUpdate: (id: string, updates: Partial<Subscription>) => void;
  onDelete: (id: string) => void;
}

export default function SubscriptionCard({
  subscription,
  onUpdate,
  onDelete,
}: SubscriptionCardProps) {
  const [showMenu, setShowMenu] = useState(false);

  const getDaysUntilRenewal = () => {
    const now = new Date();
    const renewal = new Date(subscription.renewalDate);
    const diff = renewal.getTime() - now.getTime();
    const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
    return days;
  };

  const daysUntil = getDaysUntilRenewal();
  const isUpcoming = daysUntil <= 7 && daysUntil >= 0;

  const handleToggleStatus = () => {
    const newStatus = subscription.status === "active" ? "paused" : "active";
    onUpdate(subscription.id, { status: newStatus });
  };

  const handleDelete = () => {
    if (confirm(`Delete ${subscription.name} subscription?`)) {
      onDelete(subscription.id);
    }
  };

  const getFrequencyLabel = () => {
    if (subscription.frequency === "monthly") return "per month";
    if (subscription.frequency === "yearly") return "per year";
    return "per week";
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ y: -5 }}
      className={`relative bg-gradient-to-br ${subscription.color} rounded-xl p-5 text-white shadow-lg hover:shadow-xl transition-all`}
    >
      {/* Status Badge */}
      <div className="absolute top-3 left-3">
        <span
          className={`px-2 py-1 text-xs font-bold rounded-full ${
            subscription.status === "active"
              ? "bg-green-500/80"
              : subscription.status === "paused"
              ? "bg-orange-500/80"
              : "bg-red-500/80"
          } backdrop-blur-sm`}
        >
          {subscription.status.toUpperCase()}
        </span>
      </div>

      {/* Actions Menu */}
      <div className="absolute top-3 right-3">
        <button
          onClick={() => setShowMenu(!showMenu)}
          className="p-2 hover:bg-white/20 rounded-lg transition-all"
        >
          <MoreVertical className="w-5 h-5" />
        </button>

        {showMenu && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute right-0 mt-2 bg-white text-gray-800 rounded-xl shadow-2xl overflow-hidden z-10 min-w-[150px]"
          >
            <button
              onClick={handleToggleStatus}
              className="w-full px-4 py-3 hover:bg-gray-100 transition-colors flex items-center gap-2 text-sm font-semibold"
            >
              {subscription.status === "active" ? (
                <>
                  <Pause className="w-4 h-4" />
                  Pause
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" />
                  Resume
                </>
              )}
            </button>
            <button
              onClick={handleDelete}
              className="w-full px-4 py-3 hover:bg-red-50 text-red-600 transition-colors flex items-center gap-2 text-sm font-semibold"
            >
              <Trash2 className="w-4 h-4" />
              Delete
            </button>
          </motion.div>
        )}
      </div>

      {/* Icon/Emoji */}
      <div className="mt-8 mb-4">
        <span className="text-5xl">{subscription.icon}</span>
      </div>

      {/* Name and Amount */}
      <h3 className="text-2xl font-bold mb-1">{subscription.name}</h3>
      <p className="text-3xl font-black mb-1">
        {formatCurrency(subscription.amount)}
      </p>
      <p className="text-white/80 text-sm mb-4">{getFrequencyLabel()}</p>

      {/* Category */}
      <div className="mb-3">
        <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs font-semibold">
          {subscription.category}
        </span>
      </div>

      {/* Renewal Info */}
      <div className="flex items-center gap-2 text-sm mt-4 pt-4 border-t border-white/20">
        <Calendar className="w-4 h-4" />
        <span className="font-semibold">
          {isUpcoming && subscription.status === "active" ? (
            <span className="text-yellow-300">Renews in {daysUntil} days</span>
          ) : (
            `Next: ${new Date(subscription.renewalDate).toLocaleDateString()}`
          )}
        </span>
      </div>

      {subscription.paymentMethod && (
        <div className="flex items-center gap-2 text-sm mt-2">
          <CreditCard className="w-4 h-4" />
          <span className="text-white/80">{subscription.paymentMethod}</span>
        </div>
      )}
    </motion.div>
  );
}
