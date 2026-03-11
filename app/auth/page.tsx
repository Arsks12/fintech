"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth";
import AuthForm from "@/components/AuthForm";
import { motion } from "framer-motion";
import { PiggyBank } from "lucide-react";

export default function AuthPage() {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const { login, signup } = useAuth();
  const router = useRouter();

  const handleSubmit = async (data: { name?: string; email: string; password: string }) => {
    let success = false;

    if (mode === "login") {
      success = await login(data.email, data.password);
    } else {
      success = await signup(data.name!, data.email, data.password);
    }

    if (success) {
      router.push("/");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
      <div className="w-full max-w-md">
        {/* Logo/Brand */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center gap-3 text-white">
            <PiggyBank className="w-12 h-12" />
            <h1 className="text-4xl font-bold">Round-Up Savings</h1>
          </div>
        </motion.div>

        <AuthForm
          mode={mode}
          onSubmit={handleSubmit}
          onToggleMode={() => setMode(mode === "login" ? "signup" : "login")}
        />
      </div>
    </div>
  );
}
