"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { PaymentModal } from "@/components/payment/payment-modal"
import { CreditCard, Calendar, Download, AlertCircle, CheckCircle, Clock, DollarSign } from "lucide-react"

// Mock data for student dashboard
const studentInfo = {
  name: "Emma Davis",
  studentId: "STU2024001",
  grade: "Grade 11",
  semester: "Spring 2024",
}

const accountSummary = {
  totalDue: 2400,
  totalPaid: 4800,
  nextDueDate: "2024-02-15",
  outstandingBalance: 800,
}

const feeBreakdown = [
  { type: "Tuition Fee", amount: 1500, status: "paid", dueDate: "2024-01-15" },
  { type: "Lab Fee", amount: 300, status: "paid", dueDate: "2024-01-15" },
  { type: "Library Fee", amount: 100, status: "overdue", dueDate: "2024-01-10" },
  { type: "Sports Fee", amount: 200, status: "pending", dueDate: "2024-02-15" },
  { type: "Activity Fee", amount: 150, status: "pending", dueDate: "2024-02-15" },
  { type: "Technology Fee", amount: 250, status: "pending", dueDate: "2024-02-15" },
]

const paymentHistory = [
  {
    id: "1",
    date: "2024-01-15",
    description: "Tuition Fee - Spring 2024",
    amount: 1500,
    method: "Bank Transfer",
    status: "completed",
  },
  {
    id: "2",
    date: "2024-01-15",
    description: "Lab Fee - Spring 2024",
    amount: 300,
    method: "Credit Card",
    status: "completed",
  },
  {
    id: "3",
    date: "2023-12-20",
    description: "Tuition Fee - Fall 2023",
    amount: 1500,
    method: "Bank Transfer",
    status: "completed",
  },
  {
    id: "4",
    date: "2023-12-20",
    description: "Activity Fee - Fall 2023",
    amount: 150,
    method: "Credit Card",
    status: "completed",
  },
]

export function StudentDashboard() {
  const [selectedFees, setSelectedFees] = useState<string[]>([])
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false) // Added payment modal state

  const handleFeeSelection = (feeType: string) => {
    setSelectedFees((prev) => (prev.includes(feeType) ? prev.filter((f) => f !== feeType) : [...prev, feeType]))
  }

  const selectedAmount = feeBreakdown
    .filter((fee) => selectedFees.includes(fee.type) && fee.status !== "paid")
    .reduce((sum, fee) => sum + fee.amount, 0)

  const selectedFeeDetails = feeBreakdown
    .filter((fee) => selectedFees.includes(fee.type) && fee.status !== "paid")
    .map((fee) => ({ type: fee.type, amount: fee.amount }))

  const paymentProgress = (accountSummary.totalPaid / (accountSummary.totalPaid + accountSummary.totalDue)) * 100

  const handlePaymentSuccess = () => {
    // Added payment success handler
    setSelectedFees([])
    // In a real app, this would update the backend
  }

  return (
    <DashboardLayout title={`Welcome, ${studentInfo.name}`} role="student">
      <div className="space-y-8">
        {/* Student Info & Account Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2 shadow-sm">
            <CardHeader>
              <CardTitle className="text-slate-800">Account Summary</CardTitle>
              <CardDescription>Your current financial status</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600">Student ID:</span>
                    <span className="font-medium text-slate-800">{studentInfo.studentId}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600">Grade:</span>
                    <span className="font-medium text-slate-800">{studentInfo.grade}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600">Semester:</span>
                    <span className="font-medium text-slate-800">{studentInfo.semester}</span>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600">Total Paid:</span>
                    <span className="font-semibold text-green-600">${accountSummary.totalPaid}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600">Outstanding:</span>
                    <span className="font-semibold text-orange-600">${accountSummary.outstandingBalance}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-600">Next Due:</span>
                    <span className="font-medium text-slate-800">{accountSummary.nextDueDate}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle className="text-slate-800">Payment Progress</CardTitle>
              <CardDescription>This semester</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-teal-600">{Math.round(paymentProgress)}%</div>
                <p className="text-sm text-slate-500">Completed</p>
              </div>
              <Progress value={paymentProgress} className="h-3" />
              <div className="flex justify-between text-xs text-slate-500">
                <span>Paid: ${accountSummary.totalPaid}</span>
                <span>Remaining: ${accountSummary.totalDue}</span>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content Tabs */}
        <Tabs defaultValue="fees" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 bg-slate-100">
            <TabsTrigger value="fees" className="data-[state=active]:bg-white">
              Current Fees
            </TabsTrigger>
            <TabsTrigger value="payment" className="data-[state=active]:bg-white">
              Make Payment
            </TabsTrigger>
            <TabsTrigger value="history" className="data-[state=active]:bg-white">
              Payment History
            </TabsTrigger>
          </TabsList>

          <TabsContent value="fees" className="space-y-6">
            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle className="text-slate-800">Fee Breakdown</CardTitle>
                <CardDescription>Current semester fees and their status</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {feeBreakdown.map((fee) => (
                    <div key={fee.type} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3">
                          <div>
                            <p className="font-medium text-slate-800">{fee.type}</p>
                            <p className="text-sm text-slate-500">Due: {fee.dueDate}</p>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <span className="font-semibold text-slate-800">${fee.amount}</span>
                        <Badge
                          variant={
                            fee.status === "paid" ? "default" : fee.status === "overdue" ? "destructive" : "secondary"
                          }
                          className={
                            fee.status === "paid"
                              ? "bg-green-100 text-green-800"
                              : fee.status === "overdue"
                                ? "bg-red-100 text-red-800"
                                : "bg-yellow-100 text-yellow-800"
                          }
                        >
                          {fee.status === "paid" && <CheckCircle className="h-3 w-3 mr-1" />}
                          {fee.status === "overdue" && <AlertCircle className="h-3 w-3 mr-1" />}
                          {fee.status === "pending" && <Clock className="h-3 w-3 mr-1" />}
                          {fee.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="payment" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Card className="shadow-sm">
                <CardHeader>
                  <CardTitle className="text-slate-800">Select Fees to Pay</CardTitle>
                  <CardDescription>Choose which fees you want to pay</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {feeBreakdown
                      .filter((fee) => fee.status !== "paid")
                      .map((fee) => (
                        <div
                          key={fee.type}
                          className={`p-3 rounded-lg border-2 cursor-pointer transition-colors ${
                            selectedFees.includes(fee.type)
                              ? "border-teal-500 bg-teal-50"
                              : "border-slate-200 bg-white hover:bg-slate-50"
                          }`}
                          onClick={() => handleFeeSelection(fee.type)}
                        >
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-medium text-slate-800">{fee.type}</p>
                              <p className="text-sm text-slate-500">Due: {fee.dueDate}</p>
                            </div>
                            <div className="flex items-center space-x-2">
                              <span className="font-semibold text-slate-800">${fee.amount}</span>
                              {fee.status === "overdue" && (
                                <Badge variant="destructive" className="bg-red-100 text-red-800">
                                  Overdue
                                </Badge>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-sm">
                <CardHeader>
                  <CardTitle className="text-slate-800">Payment Summary</CardTitle>
                  <CardDescription>Review your payment details</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-3">
                    <div className="flex justify-between text-slate-600">
                      <span>Selected Items:</span>
                      <span>{selectedFees.length}</span>
                    </div>
                    <div className="flex justify-between text-lg font-semibold text-slate-800">
                      <span>Total Amount:</span>
                      <span>${selectedAmount}</span>
                    </div>
                  </div>

                  <div className="border-t pt-4 space-y-4">
                    <Button
                      className="w-full bg-teal-600 hover:bg-teal-700"
                      disabled={selectedAmount === 0}
                      onClick={() => setIsPaymentModalOpen(true)} // Updated payment button to open modal
                    >
                      <CreditCard className="h-4 w-4 mr-2" />
                      Pay ${selectedAmount}
                    </Button>
                    <Button variant="outline" className="w-full bg-transparent">
                      <Calendar className="h-4 w-4 mr-2" />
                      Set up Payment Plan
                    </Button>
                  </div>

                  <div className="text-xs text-slate-500 text-center">
                    Secure payment processing with 256-bit SSL encryption
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="history" className="space-y-6">
            <Card className="shadow-sm">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-slate-800">Payment History</CardTitle>
                    <CardDescription>Your past payment transactions</CardDescription>
                  </div>
                  <Button variant="outline" size="sm" className="flex items-center space-x-2 bg-transparent">
                    <Download className="h-4 w-4" />
                    <span>Download</span>
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {paymentHistory.map((payment) => (
                    <div key={payment.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3">
                          <div className="p-2 bg-green-100 rounded-full">
                            <DollarSign className="h-4 w-4 text-green-600" />
                          </div>
                          <div>
                            <p className="font-medium text-slate-800">{payment.description}</p>
                            <p className="text-sm text-slate-500">
                              {payment.date} • {payment.method}
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <span className="font-semibold text-slate-800">${payment.amount}</span>
                        <Badge className="bg-green-100 text-green-800">
                          <CheckCircle className="h-3 w-3 mr-1" />
                          {payment.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      {isPaymentModalOpen && ( // Added payment modal condition
        <PaymentModal
          isOpen={isPaymentModalOpen}
          onClose={() => setIsPaymentModalOpen(false)}
          selectedFees={selectedFeeDetails}
          totalAmount={selectedAmount}
          onPaymentSuccess={handlePaymentSuccess}
        />
      )}
    </DashboardLayout>
  )
}
