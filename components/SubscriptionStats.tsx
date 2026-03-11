"use client";

import { motion } from "framer-motion";
import { formatCurrency } from "@/lib/store";
import { TrendingUp, Calendar, DollarSign, Bell } from "lucide-react";

interface SubscriptionStatsProps {
  totalMonthly: number;
  totalYearly: number;
  activeCount: number;
  totalCount: number;
  upcomingCount: number;
}

export default function SubscriptionStats({
  totalMonthly,
  totalYearly,
  activeCount,
  totalCount,
  upcomingCount,
}: SubscriptionStatsProps) {
  const stats = [
    {
      label: "Monthly Cost",
      value: formatCurrency(totalMonthly),
      icon: <DollarSign className="w-5 h-5" />,
      color: "from-blue-500 to-cyan-500",
    },
    {
      label: "Yearly Cost",
      value: formatCurrency(totalYearly),
      icon: <TrendingUp className="w-5 h-5" />,
      color: "from-purple-500 to-pink-500",
    },
    {
      label: "Active Subscriptions",
      value: `${activeCount}/${totalCount}`,
      icon: <Calendar className="w-5 h-5" />,
      color: "from-emerald-500 to-teal-500",
    },
    {
      label: "Upcoming Renewals",
      value: upcomingCount.toString(),
      icon: <Bell className="w-5 h-5" />,
      color: "from-orange-500 to-red-500",
    },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className={`bg-gradient-to-br ${stat.color} rounded-xl p-4 text-white`}
        >
          <div className="flex items-center justify-between mb-2">
            <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
              {stat.icon}
            </div>
          </div>
          <p className="text-2xl font-bold mb-1">{stat.value}</p>
          <p className="text-white/90 text-xs font-medium uppercase tracking-wider">
            {stat.label}
          </p>
        </motion.div>
      ))}
    </div>
  );
}
