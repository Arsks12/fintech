"use client";

import ProtectedRoute from "@/components/ProtectedRoute";
import Dashboard from "@/components/Dashboard";

export default function Home() {
  return (
    <ProtectedRoute>
      <main className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
        <Dashboard />
      </main>
    </ProtectedRoute>
  );
}
