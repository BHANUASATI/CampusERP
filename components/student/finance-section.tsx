"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { DollarSign, CreditCard, Smartphone, Building, Download, Calendar } from "lucide-react"

export function FinanceSection() {
  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState("")

  const feeStructure = [
    { type: "Tuition Fee", amount: 50000, status: "paid", dueDate: "2024-01-15" },
    { type: "Lab Fee", amount: 5000, status: "paid", dueDate: "2024-01-15" },
    { type: "Library Fee", amount: 2000, status: "pending", dueDate: "2024-02-15" },
    { type: "Exam Fee", amount: 3000, status: "pending", dueDate: "2024-02-20" },
  ]

  const paymentHistory = [
    { id: "TXN001", type: "Tuition Fee", amount: 50000, date: "2024-01-10", method: "UPI", status: "success" },
    { id: "TXN002", type: "Lab Fee", amount: 5000, date: "2024-01-10", method: "Card", status: "success" },
  ]

  const totalPending = feeStructure.filter((fee) => fee.status === "pending").reduce((sum, fee) => sum + fee.amount, 0)

  const handlePayment = () => {
    // Handle payment processing
    console.log("Processing payment with method:", selectedPaymentMethod)
  }

  return (
    <div className="space-y-6">
      <div className="glass-card p-6 rounded-xl glow-effect">
        <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
          <DollarSign className="h-8 w-8" />
          Finances
        </h1>
        <p className="text-white/80">Manage your fee payments and view transaction history.</p>
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="bg-white/10 border border-white/20">
          <TabsTrigger value="overview" className="text-white data-[state=active]:bg-white/20">
            Overview
          </TabsTrigger>
          <TabsTrigger value="payment" className="text-white data-[state=active]:bg-white/20">
            Make Payment
          </TabsTrigger>
          <TabsTrigger value="history" className="text-white data-[state=active]:bg-white/20">
            History
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Fee Summary */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="glass-card border-white/20">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white/80 text-sm">Total Fees</p>
                    <p className="text-2xl font-bold text-white">₹60,000</p>
                  </div>
                  <DollarSign className="h-8 w-8 text-blue-400" />
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card border-white/20">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white/80 text-sm">Paid Amount</p>
                    <p className="text-2xl font-bold text-green-400">₹55,000</p>
                  </div>
                  <Badge className="bg-green-500/20 text-green-300">Paid</Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card border-white/20">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white/80 text-sm">Pending Amount</p>
                    <p className="text-2xl font-bold text-red-400">₹{totalPending.toLocaleString()}</p>
                  </div>
                  <Badge variant="destructive">Due</Badge>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Fee Breakdown */}
          <Card className="glass-card border-white/20">
            <CardHeader>
              <CardTitle className="text-white">Fee Structure</CardTitle>
              <CardDescription className="text-white/60">Detailed breakdown of your fees</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {feeStructure.map((fee, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                    <div>
                      <p className="text-white font-medium">{fee.type}</p>
                      <p className="text-white/60 text-sm flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        Due: {fee.dueDate}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-white font-bold">₹{fee.amount.toLocaleString()}</p>
                      <Badge
                        variant={fee.status === "paid" ? "default" : "destructive"}
                        className={
                          fee.status === "paid" ? "bg-green-500/20 text-green-300" : "bg-red-500/20 text-red-300"
                        }
                      >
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
          <Card className="glass-card border-white/20">
            <CardHeader>
              <CardTitle className="text-white">Make Payment</CardTitle>
              <CardDescription className="text-white/60">
                Pay your pending fees using various payment methods
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Pending Fees */}
              <div className="space-y-4">
                <h3 className="text-white font-medium">Pending Fees</h3>
                {feeStructure
                  .filter((fee) => fee.status === "pending")
                  .map((fee, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                      <div>
                        <p className="text-white font-medium">{fee.type}</p>
                        <p className="text-white/60 text-sm">Due: {fee.dueDate}</p>
                      </div>
                      <p className="text-white font-bold">₹{fee.amount.toLocaleString()}</p>
                    </div>
                  ))}
                <div className="border-t border-white/20 pt-4">
                  <div className="flex items-center justify-between">
                    <p className="text-white font-bold text-lg">Total Amount</p>
                    <p className="text-white font-bold text-xl">₹{totalPending.toLocaleString()}</p>
                  </div>
                </div>
              </div>

              {/* Payment Methods */}
              <div className="space-y-4">
                <h3 className="text-white font-medium">Select Payment Method</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Button
                    variant={selectedPaymentMethod === "upi" ? "default" : "outline"}
                    className={`p-6 h-auto flex-col gap-2 ${
                      selectedPaymentMethod === "upi"
                        ? "gradient-bg glow-effect"
                        : "border-white/20 text-white hover:bg-white/10"
                    }`}
                    onClick={() => setSelectedPaymentMethod("upi")}
                  >
                    <Smartphone className="h-8 w-8" />
                    <span>UPI Payment</span>
                  </Button>

                  <Button
                    variant={selectedPaymentMethod === "card" ? "default" : "outline"}
                    className={`p-6 h-auto flex-col gap-2 ${
                      selectedPaymentMethod === "card"
                        ? "gradient-bg glow-effect"
                        : "border-white/20 text-white hover:bg-white/10"
                    }`}
                    onClick={() => setSelectedPaymentMethod("card")}
                  >
                    <CreditCard className="h-8 w-8" />
                    <span>Credit/Debit Card</span>
                  </Button>

                  <Button
                    variant={selectedPaymentMethod === "netbanking" ? "default" : "outline"}
                    className={`p-6 h-auto flex-col gap-2 ${
                      selectedPaymentMethod === "netbanking"
                        ? "gradient-bg glow-effect"
                        : "border-white/20 text-white hover:bg-white/10"
                    }`}
                    onClick={() => setSelectedPaymentMethod("netbanking")}
                  >
                    <Building className="h-8 w-8" />
                    <span>Net Banking</span>
                  </Button>
                </div>
              </div>

              <Button
                onClick={handlePayment}
                disabled={!selectedPaymentMethod}
                className="w-full gradient-bg hover:scale-105 transition-all duration-300 glow-effect py-3"
              >
                Pay ₹{totalPending.toLocaleString()}
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="history" className="space-y-6">
          <Card className="glass-card border-white/20">
            <CardHeader>
              <CardTitle className="text-white">Payment History</CardTitle>
              <CardDescription className="text-white/60">View all your past transactions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {paymentHistory.map((payment) => (
                  <div key={payment.id} className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                    <div>
                      <p className="text-white font-medium">{payment.type}</p>
                      <p className="text-white/60 text-sm">
                        {payment.date} • {payment.method} • {payment.id}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-white font-bold">₹{payment.amount.toLocaleString()}</p>
                      <Badge className="bg-green-500/20 text-green-300">Success</Badge>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-4 border-t border-white/20">
                <Button variant="outline" className="border-white/20 text-white hover:bg-white/10 bg-transparent">
                  <Download className="h-4 w-4 mr-2" />
                  Download Receipt
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
