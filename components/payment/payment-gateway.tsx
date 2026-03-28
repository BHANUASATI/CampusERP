"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { CreditCard, Lock, Calendar, User } from "lucide-react"
import { toast } from "@/hooks/use-toast"

interface PaymentGatewayProps {
  amount: number
  description: string
  onPaymentSuccess: (paymentId: string) => void
  onPaymentCancel: () => void
}

export function PaymentGateway({ amount, description, onPaymentSuccess, onPaymentCancel }: PaymentGatewayProps) {
  const [paymentData, setPaymentData] = useState({
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    cardholderName: "",
    paymentMethod: "card",
  })
  const [isProcessing, setIsProcessing] = useState(false)

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsProcessing(true)

    // Simulate payment processing
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // Simulate successful payment
      const paymentId = `PAY_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`

      toast({
        title: "Payment Successful",
        description: `Payment of ₹${amount} completed successfully`,
      })

      onPaymentSuccess(paymentId)
    } catch (error) {
      toast({
        title: "Payment Failed",
        description: "Please try again or use a different payment method",
        variant: "destructive",
      })
    } finally {
      setIsProcessing(false)
    }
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
    const v = value.replace(/\s+/g, "").replace(/[^0-9]/gi, "")
    if (v.length >= 2) {
      return v.substring(0, 2) + "/" + v.substring(2, 4)
    }
    return v
  }

  return (
    <Card className="glass-card border-white/20 glow-effect max-w-md mx-auto">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl font-bold text-white glow-effect flex items-center justify-center gap-2">
          <Lock className="h-6 w-6" />
          Secure Payment
        </CardTitle>
        <CardDescription className="text-white/80">{description}</CardDescription>
        <div className="text-3xl font-bold text-white glow-effect">₹{amount.toLocaleString()}</div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label className="text-white/90">Payment Method</Label>
          <Select
            value={paymentData.paymentMethod}
            onValueChange={(value) => setPaymentData({ ...paymentData, paymentMethod: value })}
          >
            <SelectTrigger className="bg-white/10 border-white/20 text-white focus:border-white/40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-slate-900/90 border-slate-700">
              <SelectItem value="card" className="text-white hover:bg-white/10">
                <div className="flex items-center gap-2">
                  <CreditCard className="h-4 w-4" />
                  Credit/Debit Card
                </div>
              </SelectItem>
              <SelectItem value="upi" className="text-white hover:bg-white/10">
                UPI Payment
              </SelectItem>
              <SelectItem value="netbanking" className="text-white hover:bg-white/10">
                Net Banking
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

        {paymentData.paymentMethod === "card" && (
          <form onSubmit={handlePayment} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="cardholderName" className="text-white/90 flex items-center gap-2">
                <User className="h-4 w-4" />
                Cardholder Name
              </Label>
              <Input
                id="cardholderName"
                type="text"
                placeholder="Enter cardholder name"
                value={paymentData.cardholderName}
                onChange={(e) => setPaymentData({ ...paymentData, cardholderName: e.target.value })}
                className="bg-white/10 border-white/20 text-white placeholder:text-white/60 focus:border-white/40 focus:glow-effect"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="cardNumber" className="text-white/90 flex items-center gap-2">
                <CreditCard className="h-4 w-4" />
                Card Number
              </Label>
              <Input
                id="cardNumber"
                type="text"
                placeholder="1234 5678 9012 3456"
                value={paymentData.cardNumber}
                onChange={(e) => setPaymentData({ ...paymentData, cardNumber: formatCardNumber(e.target.value) })}
                maxLength={19}
                className="bg-white/10 border-white/20 text-white placeholder:text-white/60 focus:border-white/40 focus:glow-effect"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="expiryDate" className="text-white/90 flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  Expiry Date
                </Label>
                <Input
                  id="expiryDate"
                  type="text"
                  placeholder="MM/YY"
                  value={paymentData.expiryDate}
                  onChange={(e) => setPaymentData({ ...paymentData, expiryDate: formatExpiryDate(e.target.value) })}
                  maxLength={5}
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/60 focus:border-white/40 focus:glow-effect"
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cvv" className="text-white/90">
                  CVV
                </Label>
                <Input
                  id="cvv"
                  type="password"
                  placeholder="123"
                  value={paymentData.cvv}
                  onChange={(e) => setPaymentData({ ...paymentData, cvv: e.target.value.replace(/\D/g, "") })}
                  maxLength={4}
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/60 focus:border-white/40 focus:glow-effect"
                  required
                />
              </div>
            </div>

            <div className="flex gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={onPaymentCancel}
                className="flex-1 bg-white/10 border-white/20 text-white hover:bg-white/20"
                disabled={isProcessing}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isProcessing}
                className="flex-1 gradient-bg hover:scale-105 transition-all duration-300 glow-effect text-white font-semibold"
              >
                {isProcessing ? "Processing..." : `Pay ₹${amount}`}
              </Button>
            </div>
          </form>
        )}

        {paymentData.paymentMethod === "upi" && (
          <div className="space-y-4">
            <div className="text-center p-6 bg-white/10 rounded-lg border border-white/20">
              <div className="text-white/80 mb-4">Scan QR Code or use UPI ID</div>
              <div className="w-32 h-32 bg-white/20 rounded-lg mx-auto mb-4 flex items-center justify-center">
                <div className="text-white/60 text-sm">QR Code</div>
              </div>
              <div className="text-white/80 text-sm">UPI ID: payment@studentms.upi</div>
            </div>
            <div className="flex gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={onPaymentCancel}
                className="flex-1 bg-white/10 border-white/20 text-white hover:bg-white/20"
              >
                Cancel
              </Button>
              <Button
                onClick={() => handlePayment({ preventDefault: () => {} } as React.FormEvent)}
                disabled={isProcessing}
                className="flex-1 gradient-bg hover:scale-105 transition-all duration-300 glow-effect text-white font-semibold"
              >
                {isProcessing ? "Processing..." : "Verify Payment"}
              </Button>
            </div>
          </div>
        )}

        {paymentData.paymentMethod === "netbanking" && (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label className="text-white/90">Select Your Bank</Label>
              <Select>
                <SelectTrigger className="bg-white/10 border-white/20 text-white focus:border-white/40">
                  <SelectValue placeholder="Choose your bank" />
                </SelectTrigger>
                <SelectContent className="bg-slate-900/90 border-slate-700">
                  <SelectItem value="sbi" className="text-white hover:bg-white/10">
                    State Bank of India
                  </SelectItem>
                  <SelectItem value="hdfc" className="text-white hover:bg-white/10">
                    HDFC Bank
                  </SelectItem>
                  <SelectItem value="icici" className="text-white hover:bg-white/10">
                    ICICI Bank
                  </SelectItem>
                  <SelectItem value="axis" className="text-white hover:bg-white/10">
                    Axis Bank
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={onPaymentCancel}
                className="flex-1 bg-white/10 border-white/20 text-white hover:bg-white/20"
              >
                Cancel
              </Button>
              <Button
                onClick={() => handlePayment({ preventDefault: () => {} } as React.FormEvent)}
                disabled={isProcessing}
                className="flex-1 gradient-bg hover:scale-105 transition-all duration-300 glow-effect text-white font-semibold"
              >
                {isProcessing ? "Processing..." : "Proceed to Bank"}
              </Button>
            </div>
          </div>
        )}

        <div className="text-center text-xs text-white/60">
          <Lock className="h-3 w-3 inline mr-1" />
          Your payment information is secure and encrypted
        </div>
      </CardContent>
    </Card>
  )
}
