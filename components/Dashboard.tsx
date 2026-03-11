"use client";

import { motion } from "framer-motion";
import { Wallet, PiggyBank, TrendingUp, DollarSign, RotateCcw, LogOut, Repeat, Sun, Moon } from "lucide-react";
import { createUserStore, formatCurrency } from "@/lib/store";
import { useAuth } from "@/lib/auth";
import { useTheme } from "@/lib/theme";
import { useMemo, useState } from "react";
import BalanceCard from "./BalanceCard";
import TransactionForm from "./TransactionForm";
import TransactionHistory from "./TransactionHistory";
import StatisticsGrid from "./StatisticsGrid";
import SubscriptionManager from "./SubscriptionManager";
import SmartInsights from "./SmartInsights";
import WithdrawModal from "./WithdrawModal";

export default function Dashboard() {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [activeTab, setActiveTab] = useState<"roundup" | "subscriptions">("roundup");
  const [showWithdrawModal, setShowWithdrawModal] = useState(false);
  
  // Create user-specific store
  const useUserStore = useMemo(() => {
    return createUserStore(user?.id || "default");
  }, [user?.id]);
  
  const { 
    mainBalance, 
    piggyBalance, 
    transactions, 
    subscriptions,
    resetBalances, 
    addTransaction, 
    clearHistory,
    withdrawFromPiggy,
    addSubscription,
    updateSubscription,
    deleteSubscription,
    getUpcomingRenewals
  } = useUserStore();

  const totalSpent = transactions.reduce((sum, t) => sum + t.amount, 0);
  const totalSaved = transactions.reduce((sum, t) => sum + t.spareChange, 0);
  const avgRoundup = transactions.length > 0 ? totalSaved / transactions.length : 0;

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

  const handleReset = () => {
    if (confirm("Are you sure you want to reset all balances and clear all transactions? This will reset your account to ₹1,00,000 and clear your piggy bank.")) {
      resetBalances();
    }
  };

  const handleLogout = () => {
    if (confirm("Are you sure you want to log out?")) {
      logout();
    }
  };

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* User Info Bar */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-end items-center mb-4"
        >
          <div className="flex items-center gap-4 bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full border border-white/30">
            <div className="text-right">
              <p className="text-white/80 text-sm">Welcome back,</p>
              <p className="text-white font-bold">{user?.name}</p>
            </div>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={toggleTheme}
              className="flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 text-white font-semibold rounded-lg transition-all"
              title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {theme === "dark" ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 bg-white/20 hover:bg-white/30 text-white font-semibold rounded-lg transition-all"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </motion.button>
          </div>
        </motion.div>

        {/* Header */}
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8 md:mb-12"
        >
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, type: "spring" }}
            className="inline-block"
          >
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 flex items-center justify-center gap-3">
              <PiggyBank className="w-12 h-12 md:w-16 md:h-16" />
              Smart Finance Hub
            </h1>
          </motion.div>
          <p className="text-white/90 text-lg md:text-xl mb-6">
            Manage your savings and track your subscriptions
          </p>
          
          {/* Tab Navigation */}
          <div className="flex items-center justify-center gap-2 mb-6">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveTab("roundup")}
              className={`flex items-center gap-2 px-6 py-3 font-semibold rounded-xl transition-all border ${
                activeTab === "roundup"
                  ? "bg-white text-indigo-600 border-white shadow-lg"
                  : "bg-white/20 text-white border-white/30 hover:bg-white/30"
              }`}
            >
              <PiggyBank className="w-5 h-5" />
              Round-Up Savings
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveTab("subscriptions")}
              className={`flex items-center gap-2 px-6 py-3 font-semibold rounded-xl transition-all border ${
                activeTab === "subscriptions"
                  ? "bg-white text-indigo-600 border-white shadow-lg"
                  : "bg-white/20 text-white border-white/30 hover:bg-white/30"
              }`}
            >
              <Repeat className="w-5 h-5" />
              Subscriptions
            </motion.button>
          </div>
          
          {activeTab === "roundup" && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleReset}
              className="inline-flex items-center gap-2 px-6 py-3 bg-white/20 hover:bg-white/30 backdrop-blur-sm text-white font-semibold rounded-xl transition-all border border-white/30"
            >
              <RotateCcw className="w-5 h-5" />
              Reset Account
            </motion.button>
          )}
        </motion.header>

        {/* Main Dashboard */}
        <div className="space-y-6">
          {activeTab === "roundup" ? (
            <>
              {/* Balance Cards */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6"
              >
                <BalanceCard
                  title="Main Account"
                  balance={mainBalance}
                  icon={<Wallet className="w-8 h-8" />}
                  gradient="from-blue-500 to-cyan-500"
                />
                <BalanceCard
                  title="Virtual Piggy Bank"
                  balance={piggyBalance}
                  icon={<PiggyBank className="w-8 h-8" />}
                  gradient="from-emerald-500 to-teal-500"
                  onWithdraw={() => setShowWithdrawModal(true)}
                />
              </motion.div>

              {/* Transaction Form */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <TransactionForm mainBalance={mainBalance} addTransaction={addTransaction} />
              </motion.div>

              {/* Statistics */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                <StatisticsGrid
                  totalTransactions={transactions.length}
                  totalSpent={totalSpent}
                  totalSaved={totalSaved}
                  avgRoundup={avgRoundup}
                />
              </motion.div>

              {/* Transaction History */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <TransactionHistory transactions={transactions} clearHistory={clearHistory} />
              </motion.div>
            </>
          ) : (
            /* Subscription Manager */
            <>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
              >
                <SubscriptionManager
                  subscriptions={subscriptions}
                  addSubscription={addSubscription}
                  updateSubscription={updateSubscription}
                  deleteSubscription={deleteSubscription}
                  getUpcomingRenewals={getUpcomingRenewals}
                />
              </motion.div>
              
              {/* Smart Insights for Subscriptions */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <SmartInsights
                  totalMonthly={totalMonthly}
                  totalYearly={totalYearly}
                  activeCount={activeSubscriptions.length}
                  subscriptions={subscriptions}
                  mainBalance={mainBalance}
                  piggyBalance={piggyBalance}
                  totalSaved={totalSaved}
                />
              </motion.div>
            </>
          )}
        </div>
      </div>

      {/* Withdraw Modal */}
      <WithdrawModal
        isOpen={showWithdrawModal}
        onClose={() => setShowWithdrawModal(false)}
        onWithdraw={withdrawFromPiggy}
        piggyBalance={piggyBalance}
      />
    </div>
  );
}
