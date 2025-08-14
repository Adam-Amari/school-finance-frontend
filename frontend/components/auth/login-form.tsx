"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useAuth } from "@/hooks/use-auth"

export function LoginForm() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [role, setRole] = useState<"admin" | "staff" | "student">("student")
  const { login } = useAuth()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    login(email, password, role)
  }

  return (
    <Card className="shadow-xl border-0 bg-white/95 backdrop-blur">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl font-semibold text-slate-800">Sign In</CardTitle>
        <CardDescription className="text-slate-600">
          Enter your credentials to access the finance system
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email" className="text-slate-700 font-medium">
              Email
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border-slate-200 focus:border-teal-500 focus:ring-teal-500"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password" className="text-slate-700 font-medium">
              Password
            </Label>
            <Input
              id="password"
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="border-slate-200 focus:border-teal-500 focus:ring-teal-500"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="role" className="text-slate-700 font-medium">
              Role
            </Label>
            <Select value={role} onValueChange={(value: "admin" | "staff" | "student") => setRole(value)}>
              <SelectTrigger className="border-slate-200 focus:border-teal-500 focus:ring-teal-500">
                <SelectValue placeholder="Select your role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="student">Student</SelectItem>
                <SelectItem value="staff">Staff</SelectItem>
                <SelectItem value="admin">Administrator</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button type="submit" className="w-full bg-teal-600 hover:bg-teal-700 text-white font-medium py-2.5">
            Sign In
          </Button>
        </form>
        <div className="mt-6 text-center">
          <p className="text-sm text-slate-500">
            Demo credentials: admin@school.edu / staff@school.edu / student@school.edu (password: demo123)
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
