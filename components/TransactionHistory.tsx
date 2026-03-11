"use client";

import { motion, AnimatePresence } from "framer-motion";
import { History, Trash2, ShoppingBag } from "lucide-react";
import { formatCurrency, formatDateTime } from "@/lib/store";
import type { Transaction } from "@/lib/store";

interface TransactionHistoryProps {
  transactions: Transaction[];
  clearHistory: () => void;
}

export default function TransactionHistory({ transactions, clearHistory }: TransactionHistoryProps) {

  const handleClearHistory = () => {
    if (transactions.length === 0) return;

    if (confirm("Are you sure you want to clear all transaction history?")) {
      clearHistory();
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-white rounded-2xl shadow-2xl p-6 md:p-8"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 flex items-center gap-3">
          <History className="w-7 h-7 text-indigo-600" />
          Transaction History
        </h2>
        {transactions.length > 0 && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleClearHistory}
            className="flex items-center gap-2 px-4 py-2 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-lg transition-colors"
          >
            <Trash2 className="w-4 h-4" />
            <span className="hidden sm:inline">Clear History</span>
          </motion.button>
        )}
      </div>

      {/* Transaction List */}
      <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2">
        <AnimatePresence mode="popLayout">
          {transactions.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-16"
            >
              <ShoppingBag className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-400 text-lg">
                No transactions yet. Start spending to see your savings grow! 🚀
              </p>
            </motion.div>
          ) : (
            [...transactions]
              .reverse()
              .map((transaction, index) => (
                <motion.div
                  key={transaction.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ scale: 1.01, x: 5 }}
                  className="bg-gradient-to-r from-gray-50 to-white rounded-xl p-4 md:p-5 border border-gray-200 hover:border-indigo-300 transition-all cursor-pointer"
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                    <div className="flex-1">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center flex-shrink-0">
                          <ShoppingBag className="w-5 h-5 text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-bold text-gray-800 text-lg truncate">
                            {transaction.description}
                          </h4>
                          <p className="text-sm text-gray-500 flex flex-wrap items-center gap-2 mt-1">
                            <span>{formatDateTime(transaction.date)}</span>
                            <span className="hidden sm:inline">•</span>
                            <span className="bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded text-xs font-semibold">
                              Rounded to {formatCurrency(transaction.roundedAmount)}
                            </span>
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center justify-between md:flex-col md:items-end gap-2 md:gap-1 ml-13 md:ml-0">
                      <div className="text-right">
                        <p className="text-xl font-bold text-gray-800">
                          {formatCurrency(transaction.amount)}
                        </p>
                        <p className="text-sm text-gray-500">Spent</p>
                      </div>
                      <div className="text-right bg-emerald-50 px-3 py-1 rounded-lg">
                        <p className="text-lg font-bold text-emerald-600">
                          +{formatCurrency(transaction.spareChange)}
                        </p>
                        <p className="text-xs text-emerald-600 font-semibold">Saved</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
