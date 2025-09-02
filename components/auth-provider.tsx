"use client"

import type React from "react"
import { createContext, useContext, useState, useEffect } from "react"

interface AuthContextType {
  isAuthenticated: boolean
  login: () => void
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
    // Simulate checking for a token or session in localStorage
    const token = localStorage.getItem("admin_token")
    if (token === "mock_admin_token") {
      // Simple mock token check
      setIsAuthenticated(true)
    }
  }, [])

  const login = () => {
    // In a real app, this would involve API calls and setting a real token
    localStorage.setItem("admin_token", "mock_admin_token")
    setIsAuthenticated(true)
  }

  const logout = () => {
    localStorage.removeItem("admin_token")
    setIsAuthenticated(false)
  }

  return <AuthContext.Provider value={{ isAuthenticated, login, logout }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
