"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, CreditCard, FileText, Clock, CheckCircle, AlertTriangle, Plus } from "lucide-react"

// Mock data for staff dashboard
const todayStats = {
  paymentsProcessed: 15,
  totalAmount: 18500,
  pendingApprovals: 3,
  studentsHelped: 22,
}

const recentPayments = [
  {
    id: "1",
    student: "Alice Brown",
    studentId: "STU001",
    amount: 1200,
    method: "Card",
    status: "completed",
    time: "10:30 AM",
  },
  {
    id: "2",
    student: "David Wilson",
    studentId: "STU002",
    amount: 800,
    method: "Cash",
    status: "completed",
    time: "10:15 AM",
  },
  {
    id: "3",
    student: "Lisa Garcia",
    studentId: "STU003",
    amount: 1500,
    method: "Bank Transfer",
    status: "pending",
    time: "09:45 AM",
  },
  {
    id: "4",
    student: "Tom Anderson",
    studentId: "STU004",
    amount: 300,
    method: "Card",
    status: "completed",
    time: "09:30 AM",
  },
]

const pendingRequests = [
  {
    id: "1",
    student: "Maria Rodriguez",
    type: "Payment Plan",
    amount: 2400,
    reason: "Financial hardship",
    date: "2024-01-15",
  },
  {
    id: "2",
    student: "James Kim",
    type: "Late Fee Waiver",
    amount: 50,
    reason: "Medical emergency",
    date: "2024-01-14",
  },
  {
    id: "3",
    student: "Sophie Chen",
    type: "Refund Request",
    amount: 400,
    reason: "Course withdrawal",
    date: "2024-01-14",
  },
]

export function StaffDashboard() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState("")
  const [paymentAmount, setPaymentAmount] = useState("")

  return (
    <DashboardLayout title="Staff Operations" role="staff">
      <div className="space-y-8">
        {/* Today's Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="bg-gradient-to-br from-blue-500 to-blue-600 text-white border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium opacity-90">Payments Today</CardTitle>
              <CreditCard className="h-4 w-4 opacity-90" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{todayStats.paymentsProcessed}</div>
              <p className="text-xs opacity-90 mt-1">+3 from yesterday</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium opacity-90">Total Amount</CardTitle>
              <FileText className="h-4 w-4 opacity-90" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${todayStats.totalAmount.toLocaleString()}</div>
              <p className="text-xs opacity-90 mt-1">Processed today</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-orange-500 to-orange-600 text-white border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium opacity-90">Pending Approvals</CardTitle>
              <Clock className="h-4 w-4 opacity-90" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{todayStats.pendingApprovals}</div>
              <p className="text-xs opacity-90 mt-1">Require attention</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-teal-500 to-teal-600 text-white border-0">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium opacity-90">Students Helped</CardTitle>
              <CheckCircle className="h-4 w-4 opacity-90" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{todayStats.studentsHelped}</div>
              <p className="text-xs opacity-90 mt-1">Today's interactions</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="payments" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 bg-slate-100">
            <TabsTrigger value="payments" className="data-[state=active]:bg-white">
              Process Payments
            </TabsTrigger>
            <TabsTrigger value="recent" className="data-[state=active]:bg-white">
              Recent Activity
            </TabsTrigger>
            <TabsTrigger value="requests" className="data-[state=active]:bg-white">
              Pending Requests
            </TabsTrigger>
          </TabsList>

          <TabsContent value="payments" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Student Search & Payment Processing */}
              <Card className="shadow-sm">
                <CardHeader>
                  <CardTitle className="text-slate-800">Process Payment</CardTitle>
                  <CardDescription>Search for student and process payment</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="student-search">Student Search</Label>
                    <div className="relative">
                      <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                      <Input
                        id="student-search"
                        placeholder="Search by name or student ID..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="amount">Payment Amount</Label>
                    <Input
                      id="amount"
                      type="number"
                      placeholder="Enter amount"
                      value={paymentAmount}
                      onChange={(e) => setPaymentAmount(e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="payment-method">Payment Method</Label>
                    <Select value={selectedPaymentMethod} onValueChange={setSelectedPaymentMethod}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select payment method" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="cash">Cash</SelectItem>
                        <SelectItem value="card">Credit/Debit Card</SelectItem>
                        <SelectItem value="bank">Bank Transfer</SelectItem>
                        <SelectItem value="check">Check</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <Button className="w-full bg-teal-600 hover:bg-teal-700">
                    <CreditCard className="h-4 w-4 mr-2" />
                    Process Payment
                  </Button>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card className="shadow-sm">
                <CardHeader>
                  <CardTitle className="text-slate-800">Quick Actions</CardTitle>
                  <CardDescription>Common staff operations</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <Plus className="h-4 w-4 mr-2" />
                    Create Payment Plan
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <FileText className="h-4 w-4 mr-2" />
                    Generate Receipt
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <AlertTriangle className="h-4 w-4 mr-2" />
                    Report Issue
                  </Button>
                  <Button variant="outline" className="w-full justify-start bg-transparent">
                    <Search className="h-4 w-4 mr-2" />
                    Student Account Lookup
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="recent" className="space-y-6">
            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle className="text-slate-800">Recent Payments</CardTitle>
                <CardDescription>Payments processed today</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentPayments.map((payment) => (
                    <div key={payment.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3">
                          <div>
                            <p className="font-medium text-slate-800">{payment.student}</p>
                            <p className="text-sm text-slate-500">
                              {payment.studentId} • {payment.method} • {payment.time}
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <span className="font-semibold text-slate-800">${payment.amount}</span>
                        <Badge
                          variant={payment.status === "completed" ? "default" : "secondary"}
                          className={
                            payment.status === "completed"
                              ? "bg-green-100 text-green-800"
                              : "bg-yellow-100 text-yellow-800"
                          }
                        >
                          {payment.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="requests" className="space-y-6">
            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle className="text-slate-800">Pending Requests</CardTitle>
                <CardDescription>Student requests requiring approval</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {pendingRequests.map((request) => (
                    <div key={request.id} className="p-4 bg-slate-50 rounded-lg">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <h4 className="font-medium text-slate-800">{request.student}</h4>
                            <Badge variant="outline" className="text-xs">
                              {request.type}
                            </Badge>
                          </div>
                          <p className="text-sm text-slate-600 mb-2">{request.reason}</p>
                          <p className="text-xs text-slate-500">Submitted: {request.date}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-slate-800 mb-3">${request.amount}</p>
                          <div className="flex space-x-2">
                            <Button size="sm" className="bg-green-600 hover:bg-green-700">
                              Approve
                            </Button>
                            <Button size="sm" variant="outline" className="bg-transparent">
                              Review
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}
