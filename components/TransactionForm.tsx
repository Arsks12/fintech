"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CreditCard, AlertCircle, CheckCircle2 } from "lucide-react";
import { calculateRoundup, formatCurrency } from "@/lib/store";

interface TransactionFormProps {
  mainBalance: number;
  addTransaction: (transaction: any) => void;
}

export default function TransactionForm({ mainBalance, addTransaction }: TransactionFormProps) {
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [roundTo, setRoundTo] = useState(10);
  const [showPreview, setShowPreview] = useState(false);
  const [notification, setNotification] = useState<{ message: string; type: "success" | "error" } | null>(null);

  const numAmount = parseFloat(amount) || 0;
  const spareChange = calculateRoundup(numAmount, roundTo);
  const roundedAmount = numAmount + spareChange;

  const handleAmountChange = (value: string) => {
    setAmount(value);
    setShowPreview(parseFloat(value) > 0);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (numAmount <= 0) {
      showNotification("Please enter a valid amount", "error");
      return;
    }

    if (numAmount + spareChange > mainBalance) {
      showNotification("Insufficient funds in main account", "error");
      return;
    }

    addTransaction({
      amount: numAmount,
      spareChange,
      roundedAmount,
      description: description || "General Purchase",
      roundTo,
    });

    showNotification(`Transaction complete! ${formatCurrency(spareChange)} saved 🎉`, "success");
    setAmount("");
    setDescription("");
    setShowPreview(false);
  };

  const showNotification = (message: string, type: "success" | "error") => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-white rounded-2xl shadow-2xl p-6 md:p-8"
      >
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6 flex items-center gap-3">
          <CreditCard className="w-7 h-7 text-indigo-600" />
          Make a Transaction
        </h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Amount Input */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Amount to Spend
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-xl font-semibold">
                ₹
              </span>
              <input
                type="number"
                value={amount}
                onChange={(e) => handleAmountChange(e.target.value)}
                step="0.01"
                min="0.01"
                placeholder="0.00"
                className="w-full pl-10 pr-4 py-4 text-xl font-semibold border-2 border-gray-200 rounded-xl focus:border-indigo-500 focus:ring-4 focus:ring-indigo-200 transition-all outline-none"
              />
            </div>
          </div>

          {/* Description Input */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Description (Optional)
            </label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g., Coffee, Groceries, Gas"
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-indigo-500 focus:ring-4 focus:ring-indigo-200 transition-all outline-none"
            />
          </div>

          {/* Round-up Options */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Round-Up Option
            </label>
            <div className="grid grid-cols-2 gap-4">
              {[10, 100].map((value) => (
                <motion.label
                  key={value}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`relative flex items-center justify-center p-4 rounded-xl border-2 cursor-pointer transition-all ${
                    roundTo === value
                      ? "border-indigo-600 bg-indigo-50"
                      : "border-gray-200 hover:border-indigo-300"
                  }`}
                >
                  <input
                    type="radio"
                    name="roundup"
                    value={value}
                    checked={roundTo === value}
                    onChange={() => setRoundTo(value)}
                    className="sr-only"
                  />
                  <span className="text-lg font-semibold text-gray-800">
                    Nearest ₹{value}
                  </span>
                  {roundTo === value && (
                    <motion.div
                      layoutId="selected"
                      className="absolute top-2 right-2"
                    >
                      <CheckCircle2 className="w-5 h-5 text-indigo-600" />
                    </motion.div>
                  )}
                </motion.label>
              ))}
            </div>
          </div>

          {/* Preview */}
          <AnimatePresence>
            {showPreview && numAmount > 0 && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl p-5 border-l-4 border-emerald-500"
              >
                <h4 className="font-semibold text-gray-800 mb-3 text-lg">
                  Transaction Preview
                </h4>
                <div className="space-y-2">
                  <div className="flex justify-between text-gray-700">
                    <span>Spent Amount:</span>
                    <span className="font-bold">{formatCurrency(numAmount)}</span>
                  </div>
                  <div className="flex justify-between text-gray-700">
                    <span>Rounded To:</span>
                    <span className="font-bold">{formatCurrency(roundedAmount)}</span>
                  </div>
                  <div className="flex justify-between text-emerald-600 text-lg font-bold pt-2 border-t border-emerald-200">
                    <span>Spare Change Saved:</span>
                    <span>{formatCurrency(spareChange)}</span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Submit Button */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold text-lg py-4 rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2"
          >
            <CreditCard className="w-5 h-5" />
            Complete Transaction
          </motion.button>
        </form>
      </motion.div>

      {/* Notification Toast */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: -50, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: -50, x: "-50%" }}
            className={`fixed top-8 left-1/2 z-50 px-6 py-4 rounded-xl shadow-2xl flex items-center gap-3 ${
              notification.type === "success"
                ? "bg-emerald-500 text-white"
                : "bg-red-500 text-white"
            }`}
          >
            {notification.type === "success" ? (
              <CheckCircle2 className="w-6 h-6" />
            ) : (
              <AlertCircle className="w-6 h-6" />
            )}
            <span className="font-semibold">{notification.message}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
