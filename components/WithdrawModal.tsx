"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowRight, PiggyBank, Wallet, CheckCircle } from "lucide-react";
import { useState } from "react";
import { formatCurrency } from "@/lib/store";

interface WithdrawModalProps {
  isOpen: boolean;
  onClose: () => void;
  onWithdraw: (amount: number) => boolean;
  piggyBalance: number;
}

export default function WithdrawModal({
  isOpen,
  onClose,
  onWithdraw,
  piggyBalance,
}: WithdrawModalProps) {
  const [amount, setAmount] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const withdrawAmount = parseFloat(amount);

    if (isNaN(withdrawAmount) || withdrawAmount <= 0) {
      setError("Please enter a valid amount");
      return;
    }

    if (withdrawAmount > piggyBalance) {
      setError(`Insufficient balance. You only have ${formatCurrency(piggyBalance)} in your piggy bank.`);
      return;
    }

    const result = onWithdraw(withdrawAmount);

    if (result) {
      setSuccess(true);
      setTimeout(() => {
        setAmount("");
        setError("");
        setSuccess(false);
        onClose();
      }, 1500);
    } else {
      setError("Withdrawal failed. Please try again.");
    }
  };

  const handleQuickAmount = (percentage: number) => {
    const quickAmount = (piggyBalance * percentage) / 100;
    setAmount(quickAmount.toFixed(2));
    setError("");
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        />

        {/* Modal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative bg-white rounded-2xl shadow-2xl max-w-md w-full"
        >
          {success ? (
            /* Success State */
            <div className="p-8 text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", duration: 0.5 }}
              >
                <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-4" />
              </motion.div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">
                Withdrawal Successful!
              </h3>
              <p className="text-gray-600">
                {formatCurrency(parseFloat(amount))} transferred to your main account
              </p>
            </div>
          ) : (
            <>
              {/* Header */}
              <div className="border-b border-gray-200 p-6 flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">
                    Withdraw from Piggy Bank
                  </h2>
                  <p className="text-sm text-gray-500 mt-1">
                    Available: {formatCurrency(piggyBalance)}
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-all"
                >
                  <X className="w-6 h-6 text-gray-600" />
                </button>
              </div>

              {/* Visual Flow */}
              <div className="px-6 pt-6">
                <div className="flex items-center justify-center gap-4 mb-6">
                  <div className="flex flex-col items-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-full flex items-center justify-center mb-2">
                      <PiggyBank className="w-8 h-8 text-white" />
                    </div>
                    <span className="text-xs font-semibold text-gray-600">Piggy Bank</span>
                  </div>
                  <ArrowRight className="w-8 h-8 text-gray-400 mb-6" />
                  <div className="flex flex-col items-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mb-2">
                      <Wallet className="w-8 h-8 text-white" />
                    </div>
                    <span className="text-xs font-semibold text-gray-600">Main Account</span>
                  </div>
                </div>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="px-6 pb-6 space-y-4">
                {/* Amount Input */}
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    Withdrawal Amount (₹)
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={amount}
                    onChange={(e) => {
                      setAmount(e.target.value);
                      setError("");
                    }}
                    placeholder="Enter amount"
                    className="w-full px-4 py-3 text-lg border-2 border-gray-200 rounded-xl focus:border-emerald-500 focus:ring-4 focus:ring-emerald-200 transition-all outline-none"
                    autoFocus
                  />
                </div>

                {/* Quick Amount Buttons */}
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-2">
                    Quick Select
                  </label>
                  <div className="grid grid-cols-4 gap-2">
                    <button
                      type="button"
                      onClick={() => handleQuickAmount(25)}
                      className="px-3 py-2 bg-emerald-100 hover:bg-emerald-200 text-emerald-700 font-semibold rounded-lg transition-all"
                    >
                      25%
                    </button>
                    <button
                      type="button"
                      onClick={() => handleQuickAmount(50)}
                      className="px-3 py-2 bg-emerald-100 hover:bg-emerald-200 text-emerald-700 font-semibold rounded-lg transition-all"
                    >
                      50%
                    </button>
                    <button
                      type="button"
                      onClick={() => handleQuickAmount(75)}
                      className="px-3 py-2 bg-emerald-100 hover:bg-emerald-200 text-emerald-700 font-semibold rounded-lg transition-all"
                    >
                      75%
                    </button>
                    <button
                      type="button"
                      onClick={() => handleQuickAmount(100)}
                      className="px-3 py-2 bg-emerald-100 hover:bg-emerald-200 text-emerald-700 font-semibold rounded-lg transition-all"
                    >
                      All
                    </button>
                  </div>
                </div>

                {/* Error Message */}
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-3 bg-red-50 border border-red-200 rounded-lg"
                  >
                    <p className="text-sm text-red-600">{error}</p>
                  </motion.div>
                )}

                {/* Preview */}
                {amount && parseFloat(amount) > 0 && !error && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl border border-emerald-200"
                  >
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Withdrawal Amount:</span>
                        <span className="font-bold text-emerald-700">
                          {formatCurrency(parseFloat(amount))}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Remaining in Piggy:</span>
                        <span className="font-semibold text-gray-700">
                          {formatCurrency(piggyBalance - parseFloat(amount))}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Submit Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={!amount || parseFloat(amount) <= 0}
                  className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold text-lg py-4 rounded-xl shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  <ArrowRight className="w-5 h-5" />
                  Confirm Withdrawal
                </motion.button>
              </form>
            </>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
