"use client";

import ProtectedRoute from "@/components/ProtectedRoute";
import Dashboard from "@/components/Dashboard";

export default function Home() {
  return (
    <ProtectedRoute>
      <main className="min-h-screen">
        <Dashboard />
      </main>
    </ProtectedRoute>
  );
}
