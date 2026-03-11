"use client";

import { motion } from "framer-motion";
import { formatCurrency } from "@/lib/store";
import { ReactNode } from "react";
import { ArrowDownToLine } from "lucide-react";

interface BalanceCardProps {
  title: string;
  balance: number;
  icon: ReactNode;
  gradient: string;
  onWithdraw?: () => void;
}

export default function BalanceCard({ title, balance, icon, gradient, onWithdraw }: BalanceCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -5 }}
      whileTap={{ scale: 0.98 }}
      className="bg-white rounded-2xl shadow-2xl overflow-hidden"
    >
      <div className={`bg-gradient-to-br ${gradient} p-6 md:p-8`}>
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-white/90 font-semibold text-sm md:text-base uppercase tracking-wider">
            {title}
          </h3>
          <div className="text-white/90">{icon}</div>
        </div>
        <motion.p
          key={balance}
          initial={{ scale: 1.2, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-3xl md:text-5xl font-bold text-white"
        >
          {formatCurrency(balance)}
        </motion.p>
      </div>
      <div className="p-4 bg-gradient-to-r from-gray-50 to-gray-100">
        <div className="flex items-center justify-between text-sm text-gray-600">
          <span>Available Balance</span>
          <span className="font-semibold">{balance >= 0 ? "✓" : "!"}</span>
        </div>
      </div>
      {onWithdraw && balance > 0 && (
        <div className="p-4 pt-0 bg-gradient-to-r from-gray-50 to-gray-100">
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={(e) => {
              e.stopPropagation();
              onWithdraw();
            }}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-semibold rounded-lg transition-all shadow-md"
          >
            <ArrowDownToLine className="w-4 h-4" />
            Withdraw to Main
          </motion.button>
        </div>
      )}
    </motion.div>
  );
}
