"use client"

import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { DollarSign, Users, TrendingUp, AlertCircle, Download, Eye, Edit, Plus } from "lucide-react"

// Mock data for admin dashboard
const financialOverview = {
  totalRevenue: 2450000,
  pendingPayments: 125000,
  collectionRate: 94.2,
  overdueAmount: 45000,
}

const recentTransactions = [
  { id: "1", student: "John Smith", amount: 1200, type: "Tuition", status: "completed", date: "2024-01-15" },
  { id: "2", student: "Sarah Johnson", amount: 800, type: "Lab Fee", status: "pending", date: "2024-01-14" },
  { id: "3", student: "Mike Chen", amount: 1500, type: "Tuition", status: "completed", date: "2024-01-14" },
  { id: "4", student: "Emma Davis", amount: 300, type: "Library Fee", status: "overdue", date: "2024-01-10" },
  { id: "5", student: "Alex Wilson", amount: 1200, type: "Tuition", status: "completed", date: "2024-01-13" },
]

const studentStats = [
  { grade: "Grade 9", total: 120, paid: 115, pending: 5 },
  { grade: "Grade 10", total: 115, paid: 108, pending: 7 },
  { grade: "Grade 11", total: 110, paid: 102, pending: 8 },
  { grade: "Grade 12", total: 105, paid: 100, pending: 5 },
]

export function AdminDashboard() {
  return (
    <DashboardLayout title="Financial Overview" role="admin">
      <div className="space-y-8">
        {/* Financial Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="bg-gradient-to-br from-teal-500 to-teal-600 text-white border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium opacity-90">Total Revenue</CardTitle>
              <DollarSign className="h-4 w-4 opacity-90" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${financialOverview.totalRevenue.toLocaleString()}</div>
              <p className="text-xs opacity-90 mt-1">+12.5% from last month</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium opacity-90">Pending Payments</CardTitle>
              <TrendingUp className="h-4 w-4 opacity-90" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${financialOverview.pendingPayments.toLocaleString()}</div>
              <p className="text-xs opacity-90 mt-1">25 students pending</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium opacity-90">Collection Rate</CardTitle>
              <Users className="h-4 w-4 opacity-90" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{financialOverview.collectionRate}%</div>
              <p className="text-xs opacity-90 mt-1">Above target (90%)</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-500 to-red-500 text-white border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium opacity-90">Overdue Amount</CardTitle>
              <AlertCircle className="h-4 w-4 opacity-90" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${financialOverview.overdueAmount.toLocaleString()}</div>
              <p className="text-xs opacity-90 mt-1">8 students overdue</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Transactions */}
          <Card className="shadow-sm">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-slate-800">Recent Transactions</CardTitle>
                  <CardDescription>Latest payment activities</CardDescription>
                </div>
                <Button variant="outline" size="sm" className="flex items-center space-x-2 bg-transparent">
                  <Download className="h-4 w-4" />
                  <span>Export</span>
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentTransactions.map((transaction) => (
                  <div key={transaction.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-lg">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3">
                        <div>
                          <p className="font-medium text-slate-800">{transaction.student}</p>
                          <p className="text-sm text-slate-500">
                            {transaction.type} • {transaction.date}
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <span className="font-semibold text-slate-800">${transaction.amount}</span>
                      <Badge
                        variant={
                          transaction.status === "completed"
                            ? "default"
                            : transaction.status === "pending"
                              ? "secondary"
                              : "destructive"
                        }
                        className={
                          transaction.status === "completed"
                            ? "bg-green-100 text-green-800"
                            : transaction.status === "pending"
                              ? "bg-yellow-100 text-yellow-800"
                              : "bg-red-100 text-red-800"
                        }
                      >
                        {transaction.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Student Payment Status by Grade */}
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle className="text-slate-800">Payment Status by Grade</CardTitle>
              <CardDescription>Collection progress across grade levels</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {studentStats.map((grade) => (
                  <div key={grade.grade} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-slate-700">{grade.grade}</span>
                      <span className="text-sm text-slate-500">
                        {grade.paid}/{grade.total} paid
                      </span>
                    </div>
                    <Progress value={(grade.paid / grade.total) * 100} className="h-2" />
                    <div className="flex justify-between text-xs text-slate-500">
                      <span>{Math.round((grade.paid / grade.total) * 100)}% collected</span>
                      <span>{grade.pending} pending</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle className="text-slate-800">Quick Actions</CardTitle>
            <CardDescription>Common administrative tasks</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Button className="flex items-center space-x-2 bg-teal-600 hover:bg-teal-700 h-12">
                <Plus className="h-4 w-4" />
                <span>Add New Student</span>
              </Button>
              <Button variant="outline" className="flex items-center space-x-2 h-12 bg-transparent">
                <Eye className="h-4 w-4" />
                <span>View All Payments</span>
              </Button>
              <Button variant="outline" className="flex items-center space-x-2 h-12 bg-transparent">
                <Edit className="h-4 w-4" />
                <span>Manage Fee Structure</span>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
