"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent } from "@/components/ui/card"
import { CreditCard, Lock, CheckCircle } from "lucide-react"

interface PaymentModalProps {
  isOpen: boolean
  onClose: () => void
  selectedFees: Array<{ type: string; amount: number }>
  totalAmount: number
  onPaymentSuccess: () => void
}

export function PaymentModal({ isOpen, onClose, selectedFees, totalAmount, onPaymentSuccess }: PaymentModalProps) {
  const [step, setStep] = useState<"payment" | "processing" | "success">("payment")
  const [paymentMethod, setPaymentMethod] = useState("")
  const [cardNumber, setCardNumber] = useState("")
  const [expiryDate, setExpiryDate] = useState("")
  const [cvv, setCvv] = useState("")
  const [cardName, setCardName] = useState("")

  const handlePayment = async () => {
    setStep("processing")

    // Simulate payment processing
    setTimeout(() => {
      setStep("success")
      setTimeout(() => {
        onPaymentSuccess()
        onClose()
        setStep("payment")
      }, 2000)
    }, 3000)
  }

  const formatCardNumber = (value: string) => {
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "")
    const matches = v.match(/\d{4,16}/g)
    const match = (matches && matches[0]) || ""
    const parts = []
    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4))
    }
    if (parts.length) {
      return parts.join(" ")
    } else {
      return v
    }
  }

  const formatExpiryDate = (value: string) => {
    const v = value.replace(/\D/g, "")
    if (v.length >= 2) {
      return v.substring(0, 2) + "/" + v.substring(2, 4)
    }
    return v
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        {step === "payment" && (
          <>
            <DialogHeader>
              <DialogTitle className="flex items-center space-x-2">
                <Lock className="h-5 w-5 text-teal-600" />
                <span>Secure Payment</span>
              </DialogTitle>
              <DialogDescription>Complete your payment securely</DialogDescription>
            </DialogHeader>

            <div className="space-y-6">
              {/* Payment Summary */}
              <Card className="bg-slate-50">
                <CardContent className="p-4">
                  <h4 className="font-medium text-slate-800 mb-3">Payment Summary</h4>
                  <div className="space-y-2">
                    {selectedFees.map((fee, index) => (
                      <div key={index} className="flex justify-between text-sm">
                        <span className="text-slate-600">{fee.type}</span>
                        <span className="font-medium">${fee.amount}</span>
                      </div>
                    ))}
                    <div className="border-t pt-2 flex justify-between font-semibold">
                      <span>Total</span>
                      <span className="text-teal-600">${totalAmount}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Payment Method */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Payment Method</Label>
                  <Select value={paymentMethod} onValueChange={setPaymentMethod}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select payment method" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="card">Credit/Debit Card</SelectItem>
                      <SelectItem value="bank">Bank Transfer</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                {paymentMethod === "card" && (
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="cardName">Cardholder Name</Label>
                      <Input
                        id="cardName"
                        placeholder="John Doe"
                        value={cardName}
                        onChange={(e) => setCardName(e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="cardNumber">Card Number</Label>
                      <Input
                        id="cardNumber"
                        placeholder="1234 5678 9012 3456"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
                        maxLength={19}
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="expiry">Expiry Date</Label>
                        <Input
                          id="expiry"
                          placeholder="MM/YY"
                          value={expiryDate}
                          onChange={(e) => setExpiryDate(formatExpiryDate(e.target.value))}
                          maxLength={5}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="cvv">CVV</Label>
                        <Input
                          id="cvv"
                          placeholder="123"
                          value={cvv}
                          onChange={(e) => setCvv(e.target.value.replace(/\D/g, ""))}
                          maxLength={4}
                        />
                      </div>
                    </div>
                  </div>
                )}

                {paymentMethod === "bank" && (
                  <Card className="bg-blue-50 border-blue-200">
                    <CardContent className="p-4">
                      <h4 className="font-medium text-blue-800 mb-2">Bank Transfer Details</h4>
                      <div className="text-sm text-blue-700 space-y-1">
                        <p>
                          <strong>Account Name:</strong> EduFinance School
                        </p>
                        <p>
                          <strong>Account Number:</strong> 1234567890
                        </p>
                        <p>
                          <strong>Routing Number:</strong> 987654321
                        </p>
                        <p>
                          <strong>Reference:</strong> STU2024001-{Date.now()}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>

              <div className="flex space-x-3">
                <Button variant="outline" onClick={onClose} className="flex-1 bg-transparent">
                  Cancel
                </Button>
                <Button
                  onClick={handlePayment}
                  disabled={
                    !paymentMethod || (paymentMethod === "card" && (!cardNumber || !expiryDate || !cvv || !cardName))
                  }
                  className="flex-1 bg-teal-600 hover:bg-teal-700"
                >
                  <CreditCard className="h-4 w-4 mr-2" />
                  Pay ${totalAmount}
                </Button>
              </div>

              <div className="flex items-center justify-center space-x-2 text-xs text-slate-500">
                <Lock className="h-3 w-3" />
                <span>Secured by 256-bit SSL encryption</span>
              </div>
            </div>
          </>
        )}

        {step === "processing" && (
          <div className="text-center py-8">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600 mx-auto mb-4"></div>
            <h3 className="text-lg font-medium text-slate-800 mb-2">Processing Payment</h3>
            <p className="text-slate-600">Please wait while we process your payment...</p>
          </div>
        )}

        {step === "success" && (
          <div className="text-center py-8">
            <div className="mx-auto mb-4 h-12 w-12 rounded-full bg-green-100 flex items-center justify-center">
              <CheckCircle className="h-6 w-6 text-green-600" />
            </div>
            <h3 className="text-lg font-medium text-slate-800 mb-2">Payment Successful!</h3>
            <p className="text-slate-600">Your payment of ${totalAmount} has been processed successfully.</p>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
