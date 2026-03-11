"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

interface User {
  id: string;
  email: string;
  name: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check if user is logged in on mount
    const storedUser = localStorage.getItem("currentUser");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  const signup = async (name: string, email: string, password: string): Promise<boolean> => {
    try {
      // Get existing users
      const usersData = localStorage.getItem("users");
      const users = usersData ? JSON.parse(usersData) : {};

      // Check if user already exists
      if (users[email]) {
        alert("User with this email already exists!");
        return false;
      }

      // Create new user
      const userId = `user_${Date.now()}`;
      const newUser = {
        id: userId,
        name,
        email,
        password, // In production, this should be hashed!
        createdAt: new Date().toISOString(),
      };

      users[email] = newUser;
      localStorage.setItem("users", JSON.stringify(users));

      // Log the user in
      const userSession = { id: userId, email, name };
      setUser(userSession);
      localStorage.setItem("currentUser", JSON.stringify(userSession));

      // Initialize user's savings data
      localStorage.setItem(`roundup-savings-storage-${userId}`, JSON.stringify({
        state: {
          mainBalance: 100000.0,
          piggyBalance: 0.0,
          transactions: [],
        },
        version: 0,
      }));

      return true;
    } catch (error) {
      console.error("Signup error:", error);
      return false;
    }
  };

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      const usersData = localStorage.getItem("users");
      const users = usersData ? JSON.parse(usersData) : {};

      const user = users[email];
      if (!user) {
        alert("User not found!");
        return false;
      }

      if (user.password !== password) {
        alert("Invalid password!");
        return false;
      }

      const userSession = { id: user.id, email: user.email, name: user.name };
      setUser(userSession);
      localStorage.setItem("currentUser", JSON.stringify(userSession));

      return true;
    } catch (error) {
      console.error("Login error:", error);
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("currentUser");
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
