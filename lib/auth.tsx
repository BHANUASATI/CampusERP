"use client"

import React, { createContext, useContext, useState, useEffect, type ReactNode } from "react"

export type UserRole = "student" | "faculty" | "admin"

export interface User {
  id: string
  email: string
  name: string
  role: UserRole
  course?: string // For students
  department?: string // For faculty
  adminCode?: string // For admin verification
}

interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<boolean>
  register: (userData: RegisterData) => Promise<boolean>
  logout: () => void
  isLoading: boolean
}

interface RegisterData {
  name: string
  email: string
  password: string
  role: UserRole
  course?: string
  department?: string
  adminCode?: string
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check for stored user session from auth page
    const storedUser = localStorage.getItem("user")
    const storedRole = localStorage.getItem("userRole")
    const storedEmail = localStorage.getItem("userEmail")
    
    console.log('Auth hook - Checking stored data:', { storedUser, storedRole, storedEmail })
    
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser)
      console.log('Auth hook - Using stored user:', parsedUser)
      setUser(parsedUser)
    } else if (storedRole && storedEmail) {
      // Create user object from auth page data
      const userFromAuth: User = {
        id: storedEmail,
        email: storedEmail,
        name: storedEmail.split("@")[0],
        role: storedRole as UserRole,
      }
      console.log('Auth hook - Creating user from auth data:', userFromAuth)
      setUser(userFromAuth)
      localStorage.setItem("user", JSON.stringify(userFromAuth))
    }
    setIsLoading(false)

    // Listen for storage changes (for cross-tab sync and immediate updates)
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'userRole' || e.key === 'userEmail' || e.key === 'user') {
        console.log('Auth hook - Storage changed:', e.key, e.newValue)
        // Re-check user data when storage changes
        const updatedStoredUser = localStorage.getItem("user")
        const updatedStoredRole = localStorage.getItem("userRole")
        const updatedStoredEmail = localStorage.getItem("userEmail")
        
        if (updatedStoredUser) {
          const parsedUser = JSON.parse(updatedStoredUser)
          setUser(parsedUser)
        } else if (updatedStoredRole && updatedStoredEmail) {
          const userFromAuth: User = {
            id: updatedStoredEmail,
            email: updatedStoredEmail,
            name: updatedStoredEmail.split("@")[0],
            role: updatedStoredRole as UserRole,
          }
          setUser(userFromAuth)
          localStorage.setItem("user", JSON.stringify(userFromAuth))
        }
      }
    }

    window.addEventListener('storage', handleStorageChange)
    
    return () => {
      window.removeEventListener('storage', handleStorageChange)
    }
  }, [])

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true)

    // Simulate API call - replace with actual authentication
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Mock user data - replace with actual API response
    const mockUser: User = {
      id: "1",
      email,
      name: email.split("@")[0],
      role: email.includes("admin") ? "admin" : email.includes("faculty") ? "faculty" : "student",
      course: email.includes("student") ? "Computer Science" : undefined,
      department: email.includes("faculty") ? "Computer Science" : undefined,
    }

    setUser(mockUser)
    localStorage.setItem("user", JSON.stringify(mockUser))
    setIsLoading(false)
    return true
  }

  const register = async (userData: RegisterData): Promise<boolean> => {
    setIsLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Validate admin code if role is admin
    if (userData.role === "admin" && userData.adminCode !== "ADMIN123") {
      setIsLoading(false)
      return false
    }

    const newUser: User = {
      id: Date.now().toString(),
      email: userData.email,
      name: userData.name,
      role: userData.role,
      course: userData.course,
      department: userData.department,
    }

    setUser(newUser)
    localStorage.setItem("user", JSON.stringify(newUser))
    setIsLoading(false)
    return true
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("user")
  }

  return <AuthContext.Provider value={{ user, login, register, logout, isLoading }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
