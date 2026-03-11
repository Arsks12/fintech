"use client";

import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, Lightbulb, Target, Zap, AlertTriangle } from "lucide-react";

interface SmartInsightsProps {
  totalMonthly: number;
  totalYearly: number;
  activeCount: number;
  subscriptions: any[];
  mainBalance: number;
  piggyBalance: number;
  totalSaved: number;
}

export default function SmartInsights({
  totalMonthly,
  totalYearly,
  activeCount,
  subscriptions,
  mainBalance,
  piggyBalance,
  totalSaved,
}: SmartInsightsProps) {
  const insights = [];

  // Insight 1: Subscription spending vs savings
  if (totalSaved > 0) {
    const ratio = (totalMonthly / totalSaved).toFixed(1);
    insights.push({
      icon: <TrendingUp className="w-6 h-6" />,
      title: "Subscription vs Savings Ratio",
      description: `You're spending ₹${totalMonthly.toFixed(0)}/month on subscriptions while saving ₹${totalSaved.toFixed(0)} from round-ups. Your subscription spending is ${ratio}x your savings!`,
      type: parseFloat(ratio) > 5 ? "warning" : "info",
      color: parseFloat(ratio) > 5 ? "from-orange-500 to-red-500" : "from-blue-500 to-cyan-500",
    });
  }

  // Insight 2: Highest spending category
  if (subscriptions.length > 0) {
    const activeOnes = subscriptions.filter((s) => s.status === "active");
    const categorySpend: { [key: string]: number } = {};
    
    activeOnes.forEach((sub) => {
      const monthly =
        sub.frequency === "monthly"
          ? sub.amount
          : sub.frequency === "yearly"
          ? sub.amount / 12
          : (sub.amount * 52) / 12;
      categorySpend[sub.category] = (categorySpend[sub.category] || 0) + monthly;
    });

    const topCategory = Object.entries(categorySpend).sort((a, b) => b[1] - a[1])[0];
    
    if (topCategory) {
      insights.push({
        icon: <Target className="w-6 h-6" />,
        title: "Top Spending Category",
        description: `Your "${topCategory[0]}" subscriptions cost ₹${topCategory[1].toFixed(0)}/month. Consider reviewing these to optimize your spending.`,
        type: "info",
        color: "from-purple-500 to-pink-500",
      });
    }
  }

  // Insight 3: Balance health check
  const monthsOfSubscriptions = mainBalance / (totalMonthly || 1);
  if (totalMonthly > 0) {
    if (monthsOfSubscriptions < 3) {
      insights.push({
        icon: <AlertTriangle className="w-6 h-6" />,
        title: "Balance Alert",
        description: `Your main balance can cover only ${monthsOfSubscriptions.toFixed(1)} months of subscriptions. Consider reducing subscriptions or increasing your balance.`,
        type: "warning",
        color: "from-red-500 to-orange-500",
      });
    } else if (monthsOfSubscriptions > 10) {
      insights.push({
        icon: <Zap className="w-6 h-6" />,
        title: "Great Financial Health!",
        description: `Excellent! Your balance can cover ${monthsOfSubscriptions.toFixed(0)} months of subscriptions. You're in a strong position.`,
        type: "success",
        color: "from-green-500 to-emerald-500",
      });
    }
  }

  // Insight 4: Savings potential
  if (piggyBalance > totalMonthly * 0.5 && totalMonthly > 0) {
    insights.push({
      icon: <Lightbulb className="w-6 h-6" />,
      title: "Savings Opportunity",
      description: `Your piggy bank (₹${piggyBalance.toFixed(0)}) could cover half your monthly subscriptions! Consider using it to prepay for annual plans and save more.`,
      type: "success",
      color: "from-teal-500 to-green-500",
    });
  }

  // Insight 5: Unused subscriptions detection
  const pausedCount = subscriptions.filter((s) => s.status === "paused").length;
  if (pausedCount > 0) {
    insights.push({
      icon: <TrendingDown className="w-6 h-6" />,
      title: "Paused Subscriptions",
      description: `You have ${pausedCount} paused subscription${pausedCount > 1 ? "s" : ""}. Consider canceling them permanently to avoid accidental charges.`,
      type: "info",
      color: "from-yellow-500 to-orange-500",
    });
  }

  // Insight 6: Smart recommendation
  if (activeCount >= 5) {
    insights.push({
      icon: <Lightbulb className="w-6 h-6" />,
      title: "Bundling Opportunity",
      description: `You have ${activeCount} active subscriptions. Look for bundle deals - many providers offer discounts when you combine services!`,
      type: "success",
      color: "from-indigo-500 to-blue-500",
    });
  }

  if (insights.length === 0) {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl shadow-2xl p-6 md:p-8"
    >
      <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
        <Lightbulb className="w-7 h-7 text-yellow-500" />
        Smart Insights
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {insights.map((insight, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className={`bg-gradient-to-br ${insight.color} p-5 rounded-xl text-white`}
          >
            <div className="flex items-start gap-3">
              <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                {insight.icon}
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-lg mb-1">{insight.title}</h4>
                <p className="text-white/90 text-sm leading-relaxed">
                  {insight.description}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl border border-indigo-100">
        <p className="text-sm text-gray-700 flex items-start gap-2">
          <Zap className="w-5 h-5 text-indigo-600 flex-shrink-0 mt-0.5" />
          <span>
            <strong>Pro Tip:</strong> Use your round-up savings to prepay annual subscriptions. Many services offer 20-30% discounts for yearly plans!
          </span>
        </p>
      </div>
    </motion.div>
  );
}
