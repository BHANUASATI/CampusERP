"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { XAxis, YAxis, AreaChart, Area, PieChart, Pie, Cell, LineChart, Line } from "recharts"
import { DollarSign, TrendingUp, TrendingDown, Download, CreditCard, Users, Calendar } from "lucide-react"

export function FinancialAnalytics() {
  const monthlyRevenue = [
    { month: "Jan", revenue: 2450000, expenses: 180000 },
    { month: "Feb", revenue: 2680000, expenses: 195000 },
    { month: "Mar", revenue: 2520000, expenses: 175000 },
    { month: "Apr", revenue: 2890000, expenses: 210000 },
    { month: "May", revenue: 3120000, expenses: 225000 },
    { month: "Jun", revenue: 2950000, expenses: 200000 },
  ]

  const paymentMethods = [
    { method: "UPI", amount: 1250000, color: "#3b82f6" },
    { method: "Credit Card", amount: 980000, color: "#be123c" },
    { method: "Net Banking", amount: 720000, color: "#f97316" },
    { method: "Cash", amount: 50000, color: "#6b7280" },
  ]

  const feeCollection = [
    { category: "Tuition Fee", collected: 18500000, pending: 1500000 },
    { category: "Lab Fee", collected: 2800000, pending: 200000 },
    { category: "Library Fee", collected: 950000, pending: 50000 },
    { category: "Exam Fee", collected: 1200000, pending: 100000 },
  ]

  const dailyTransactions = [
    { date: "Jan 1", transactions: 45, amount: 125000 },
    { date: "Jan 2", transactions: 52, amount: 142000 },
    { date: "Jan 3", transactions: 38, amount: 98000 },
    { date: "Jan 4", transactions: 61, amount: 165000 },
    { date: "Jan 5", transactions: 47, amount: 128000 },
    { date: "Jan 6", transactions: 55, amount: 148000 },
    { date: "Jan 7", transactions: 42, amount: 115000 },
  ]

  const totalRevenue = monthlyRevenue.reduce((sum, month) => sum + month.revenue, 0)
  const totalExpenses = monthlyRevenue.reduce((sum, month) => sum + month.expenses, 0)
  const netProfit = totalRevenue - totalExpenses
  const profitMargin = ((netProfit / totalRevenue) * 100).toFixed(1)

  const revenueChartConfig = {
    revenue: {
      label: "Revenue",
      color: "#3b82f6",
    },
    expenses: {
      label: "Expenses",
      color: "#be123c",
    },
  }

  const paymentChartConfig = {
    amount: {
      label: "Amount",
      color: "#8884d8",
    },
  }

  const transactionChartConfig = {
    transactions: {
      label: "Transactions",
      color: "#3b82f6",
    },
    amount: {
      label: "Amount",
      color: "#be123c",
    },
  }

  return (
    <div className="space-y-6">
      <div className="glass-card p-6 rounded-xl glow-effect">
        <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
          <DollarSign className="h-8 w-8" />
          Financial Analytics
        </h1>
        <p className="text-white/80">Power BI-style 3D analytics of collections, dues, and transactions.</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="glass-card border-white/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/80 text-sm">Total Revenue</p>
                <p className="text-2xl font-bold text-white">₹{(totalRevenue / 10000000).toFixed(1)}Cr</p>
              </div>
              <TrendingUp className="h-8 w-8 text-green-400" />
            </div>
            <Badge className="mt-2 bg-green-500/40 text-green-100">+12% from last period</Badge>
          </CardContent>
        </Card>

        <Card className="glass-card border-white/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/80 text-sm">Net Profit</p>
                <p className="text-2xl font-bold text-white">₹{(netProfit / 10000000).toFixed(1)}Cr</p>
              </div>
              <DollarSign className="h-8 w-8 text-blue-400" />
            </div>
            <Badge className="mt-2 bg-blue-500/40 text-blue-100">{profitMargin}% margin</Badge>
          </CardContent>
        </Card>

        <Card className="glass-card border-white/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/80 text-sm">Pending Dues</p>
                <p className="text-2xl font-bold text-white">₹18.5L</p>
              </div>
              <TrendingDown className="h-8 w-8 text-red-400" />
            </div>
            <Badge variant="destructive" className="mt-2 bg-red-500/40 text-red-100">
              Needs attention
            </Badge>
          </CardContent>
        </Card>

        <Card className="glass-card border-white/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/90 text-sm">Collection Rate</p>
                <p className="text-2xl font-bold text-white">92.4%</p>
              </div>
              <CreditCard className="h-8 w-8 text-purple-400" />
            </div>
            <Badge className="campus-erp-badge-success mt-2">Excellent</Badge>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="space-y-6">
        <TabsList className="bg-white/10 border border-white/20">
          <TabsTrigger value="overview" className="text-white data-[state=active]:bg-white/20">
            Overview
          </TabsTrigger>
          <TabsTrigger value="collections" className="text-white data-[state=active]:bg-white/20">
            Collections
          </TabsTrigger>
          <TabsTrigger value="transactions" className="text-white data-[state=active]:bg-white/20">
            Transactions
          </TabsTrigger>
          <TabsTrigger value="reports" className="text-white data-[state=active]:bg-white/20">
            Reports
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Revenue vs Expenses */}
            <Card className="glass-card border-white/20">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Revenue vs Expenses
                </CardTitle>
                <CardDescription className="text-white/60">Monthly comparison</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer config={revenueChartConfig} className="h-80">
                  <AreaChart data={monthlyRevenue}>
                    <XAxis dataKey="month" tick={{ fill: "#ffffff", fontSize: 12 }} />
                    <YAxis tick={{ fill: "#ffffff", fontSize: 12 }} />
                    <Area
                      type="monotone"
                      dataKey="revenue"
                      stackId="1"
                      stroke="#3b82f6"
                      fill="#3b82f6"
                      fillOpacity={0.6}
                    />
                    <Area
                      type="monotone"
                      dataKey="expenses"
                      stackId="2"
                      stroke="#be123c"
                      fill="#be123c"
                      fillOpacity={0.6}
                    />
                    <ChartTooltip content={<ChartTooltipContent />} />
                  </AreaChart>
                </ChartContainer>
              </CardContent>
            </Card>

            {/* Payment Methods Distribution */}
            <Card className="glass-card border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Payment Methods</CardTitle>
                <CardDescription className="text-white/60">Distribution by payment type</CardDescription>
              </CardHeader>
              <CardContent>
                <ChartContainer config={paymentChartConfig} className="h-80">
                  <PieChart>
                    <Pie
                      data={paymentMethods}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={120}
                      paddingAngle={5}
                      dataKey="amount"
                    >
                      {paymentMethods.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <ChartTooltip content={<ChartTooltipContent />} />
                  </PieChart>
                </ChartContainer>
                <div className="grid grid-cols-2 gap-2 mt-4">
                  {paymentMethods.map((method, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded" style={{ backgroundColor: method.color }} />
                      <span className="text-white/80 text-sm">{method.method}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="collections" className="space-y-6">
          <Card className="glass-card border-white/20">
            <CardHeader>
              <CardTitle className="text-white">Fee Collection Status</CardTitle>
              <CardDescription className="text-white/60">Category-wise collection analysis</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {feeCollection.map((category, index) => {
                  const total = category.collected + category.pending
                  const collectionRate = (category.collected / total) * 100
                  return (
                    <div key={index} className="space-y-3">
                      <div className="flex items-center justify-between">
                        <h3 className="text-white font-medium">{category.category}</h3>
                        <Badge
                          variant={collectionRate > 90 ? "default" : "secondary"}
                          className={
                            collectionRate > 90 ? "bg-green-500/40 text-green-100" : "bg-yellow-500/40 text-yellow-100"
                          }
                        >
                          {collectionRate.toFixed(1)}%
                        </Badge>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="dark-content-bg rounded-lg p-3">
                          <p className="text-white/60 text-sm">Collected</p>
                          <p className="text-white font-bold">₹{(category.collected / 100000).toFixed(1)}L</p>
                        </div>
                        <div className="dark-content-bg rounded-lg p-3">
                          <p className="text-white/60 text-sm">Pending</p>
                          <p className="text-white font-bold">₹{(category.pending / 100000).toFixed(1)}L</p>
                        </div>
                        <div className="dark-content-bg rounded-lg p-3">
                          <p className="text-white/60 text-sm">Total</p>
                          <p className="text-white font-bold">₹{(total / 100000).toFixed(1)}L</p>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="transactions" className="space-y-6">
          <Card className="glass-card border-white/20">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Daily Transaction Analysis
              </CardTitle>
              <CardDescription className="text-white/60">Transaction volume and amount trends</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer config={transactionChartConfig} className="h-80">
                <LineChart data={dailyTransactions}>
                  <XAxis dataKey="date" tick={{ fill: "#ffffff", fontSize: 12 }} />
                  <YAxis yAxisId="left" tick={{ fill: "#ffffff", fontSize: 12 }} />
                  <YAxis yAxisId="right" orientation="right" tick={{ fill: "#ffffff", fontSize: 12 }} />
                  <Line
                    yAxisId="left"
                    type="monotone"
                    dataKey="transactions"
                    stroke="#3b82f6"
                    strokeWidth={3}
                    dot={{ fill: "#3b82f6", strokeWidth: 2, r: 4 }}
                  />
                  <Line
                    yAxisId="right"
                    type="monotone"
                    dataKey="amount"
                    stroke="#be123c"
                    strokeWidth={3}
                    dot={{ fill: "#be123c", strokeWidth: 2, r: 4 }}
                  />
                  <ChartTooltip content={<ChartTooltipContent />} />
                </LineChart>
              </ChartContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reports" className="space-y-6">
          <Card className="glass-card border-white/20">
            <CardHeader>
              <CardTitle className="text-white">Export Reports</CardTitle>
              <CardDescription className="text-white/60">Download financial reports in various formats</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <div className="dark-content-bg rounded-lg p-6 text-center">
                  <Users className="h-12 w-12 text-blue-400 mx-auto mb-4" />
                  <h3 className="text-white font-medium mb-2">Fee Collection Report</h3>
                  <p className="text-white/60 text-sm mb-4">Detailed fee collection analysis</p>
                  <Button
                    variant="outline"
                    className="w-full border-white/20 text-white hover:bg-white/10 bg-transparent"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Download PDF
                  </Button>
                </div>

                <div className="dark-content-bg rounded-lg p-6 text-center">
                  <DollarSign className="h-12 w-12 text-green-400 mx-auto mb-4" />
                  <h3 className="text-white font-medium mb-2">Revenue Report</h3>
                  <p className="text-white/60 text-sm mb-4">Monthly revenue breakdown</p>
                  <Button
                    variant="outline"
                    className="w-full border-white/20 text-white hover:bg-white/10 bg-transparent"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Download Excel
                  </Button>
                </div>

                <div className="dark-content-bg rounded-lg p-6 text-center">
                  <TrendingUp className="h-12 w-12 text-purple-400 mx-auto mb-4" />
                  <h3 className="text-white font-medium mb-2">Financial Summary</h3>
                  <p className="text-white/60 text-sm mb-4">Complete financial overview</p>
                  <Button
                    variant="outline"
                    className="w-full border-white/20 text-white hover:bg-white/10 bg-transparent"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Download PDF
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
