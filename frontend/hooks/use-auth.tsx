"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import { useRouter } from "next/navigation"

type UserRole = "admin" | "staff" | "student"

interface User {
  id: string
  email: string
  name: string
  role: UserRole
}

interface AuthContextType {
  user: User | null
  login: (email: string, password: string, role: UserRole) => void
  logout: () => void
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Mock user data
const mockUsers: Record<string, User> = {
  "admin@school.edu": {
    id: "1",
    email: "admin@school.edu",
    name: "Sarah Johnson",
    role: "admin",
  },
  "staff@school.edu": {
    id: "2",
    email: "staff@school.edu",
    name: "Michael Chen",
    role: "staff",
  },
  "student@school.edu": {
    id: "3",
    email: "student@school.edu",
    name: "Emma Davis",
    role: "student",
  },
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    // Check for stored user session
    const storedUser = localStorage.getItem("user")
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    setIsLoading(false)
  }, [])

  const login = (email: string, password: string, role: UserRole) => {
    // Mock authentication
    if (password === "demo123" && mockUsers[email] && mockUsers[email].role === role) {
      const user = mockUsers[email]
      setUser(user)
      localStorage.setItem("user", JSON.stringify(user))

      // Redirect based on role
      switch (role) {
        case "admin":
          router.push("/admin")
          break
        case "staff":
          router.push("/staff")
          break
        case "student":
          router.push("/student")
          break
      }
    } else {
      alert("Invalid credentials")
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("user")
    router.push("/")
  }

  return <AuthContext.Provider value={{ user, login, logout, isLoading }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
