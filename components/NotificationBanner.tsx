"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, AlertCircle } from "lucide-react";
import { useState } from "react";
import type { Subscription } from "@/lib/store";
import { formatCurrency } from "@/lib/store";

interface NotificationBannerProps {
  subscriptions: Subscription[];
  onDismiss: () => void;
}

export default function NotificationBanner({
  subscriptions,
  onDismiss,
}: NotificationBannerProps) {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  const handleDismiss = () => {
    setDismissed(true);
    onDismiss();
  };

  const getDaysUntilRenewal = (date: string) => {
    const now = new Date();
    const renewal = new Date(date);
    const diff = renewal.getTime() - now.getTime();
    return Math.ceil(diff / (1000 * 60 * 60 * 24));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl p-6 shadow-2xl"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-4 flex-1">
          <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
            <AlertCircle className="w-6 h-6 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="text-white text-xl font-bold mb-2">
              🔔 Upcoming Subscription Renewals
            </h3>
            <p className="text-white/90 mb-3">
              You have {subscriptions.length} subscription{subscriptions.length > 1 ? "s" : ""} renewing in the next 7 days:
            </p>
            <div className="space-y-2">
              {subscriptions.map((sub) => {
                const days = getDaysUntilRenewal(sub.renewalDate);
                return (
                  <div
                    key={sub.id}
                    className="bg-white/10 backdrop-blur-sm rounded-lg p-3 flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{sub.icon}</span>
                      <div>
                        <p className="text-white font-bold">{sub.name}</p>
                        <p className="text-white/80 text-sm">
                          {formatCurrency(sub.amount)} • {days === 0 ? "Today" : days === 1 ? "Tomorrow" : `${days} days`}
                        </p>
                      </div>
                    </div>
                    <span className="text-white font-bold text-lg">
                      {formatCurrency(sub.amount)}
                    </span>
                  </div>
                );
              })}
            </div>
            <div className="mt-4 p-3 bg-white/10 backdrop-blur-sm rounded-lg">
              <p className="text-white/90 text-sm">
                💡 <strong>Tip:</strong> Review these subscriptions to ensure you still need them and avoid unexpected charges!
              </p>
            </div>
          </div>
        </div>
        <button
          onClick={handleDismiss}
          className="p-2 hover:bg-white/20 rounded-lg transition-all"
        >
          <X className="w-5 h-5 text-white" />
        </button>
      </div>
    </motion.div>
  );
}
