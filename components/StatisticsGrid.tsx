"use client";

import { motion } from "framer-motion";
import { TrendingUp, DollarSign, Receipt, BarChart3 } from "lucide-react";
import { formatCurrency } from "@/lib/store";

interface StatisticsGridProps {
  totalTransactions: number;
  totalSpent: number;
  totalSaved: number;
  avgRoundup: number;
}

export default function StatisticsGrid({
  totalTransactions,
  totalSpent,
  totalSaved,
  avgRoundup,
}: StatisticsGridProps) {
  const stats = [
    {
      label: "Total Transactions",
      value: totalTransactions.toString(),
      icon: <Receipt className="w-6 h-6" />,
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      label: "Total Spent",
      value: formatCurrency(totalSpent),
      icon: <DollarSign className="w-6 h-6" />,
      gradient: "from-purple-500 to-pink-500",
    },
    {
      label: "Total Saved",
      value: formatCurrency(totalSaved),
      icon: <TrendingUp className="w-6 h-6" />,
      gradient: "from-emerald-500 to-teal-500",
    },
    {
      label: "Avg Round-Up",
      value: formatCurrency(avgRoundup),
      icon: <BarChart3 className="w-6 h-6" />,
      gradient: "from-orange-500 to-red-500",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-white rounded-2xl shadow-2xl p-6 md:p-8"
    >
      <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">
        Savings Statistics
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.05, y: -5 }}
            className={`bg-gradient-to-br ${stat.gradient} rounded-xl p-6 text-white shadow-lg hover:shadow-xl transition-all`}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                {stat.icon}
              </div>
            </div>
            <motion.p
              key={stat.value}
              initial={{ scale: 1.2, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-3xl md:text-4xl font-bold mb-2"
            >
              {stat.value}
            </motion.p>
            <p className="text-white/90 text-sm font-medium uppercase tracking-wider">
              {stat.label}
            </p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
