"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { AdminSidebar } from "./admin-sidebar"
import { UserManagement } from "./user-management"
import { FinancialAnalytics } from "./financial-analytics"
import { AttendanceAnalytics } from "./attendance-analytics"
import { AdminDoubtCorner } from "./admin-doubt-corner"
import { SystemLogs } from "./system-logs"
import { Users, DollarSign, TrendingUp, AlertCircle, BookOpen, Activity, Shield, Database } from "lucide-react"

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("dashboard")

  // Mock data
  const systemStats = {
    totalUsers: 245,
    totalStudents: 180,
    totalFaculty: 15,
    totalRevenue: 2450000,
    pendingFees: 125000,
    avgAttendance: 86,
    activeDoubts: 12,
    systemHealth: 98,
  }

  const recentActivities = [
    { type: "user", message: "New student registered: John Smith", time: "2 hours ago" },
    { type: "payment", message: "Fee payment received: ₹50,000", time: "4 hours ago" },
    { type: "system", message: "Database backup completed", time: "6 hours ago" },
    { type: "doubt", message: "New doubt submitted in Data Structures", time: "8 hours ago" },
  ]

  const quickStats = [
    {
      title: "Total Users",
      value: systemStats.totalUsers,
      change: "+12%",
      icon: Users,
      color: "blue",
    },
    {
      title: "Monthly Revenue",
      value: `₹${(systemStats.totalRevenue / 100000).toFixed(1)}L`,
      change: "+8%",
      icon: DollarSign,
      color: "green",
    },
    {
      title: "Avg Attendance",
      value: `${systemStats.avgAttendance}%`,
      change: "+3%",
      icon: TrendingUp,
      color: "purple",
    },
    {
      title: "System Health",
      value: `${systemStats.systemHealth}%`,
      change: "Excellent",
      icon: Activity,
      color: "emerald",
    },
  ]

  const renderDashboardContent = () => (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="glass-card p-6 rounded-xl glow-effect">
        <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
          <Shield className="h-8 w-8" />
          Admin Dashboard
        </h1>
        <p className="text-white/80">Monitor system performance, manage users, and oversee operations.</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {quickStats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <Card key={index} className="glass-card border-white/20">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white/80 text-sm">{stat.title}</p>
                    <p className="text-2xl font-bold text-white">{stat.value}</p>
                  </div>
                  <Icon
                    className={`h-8 w-8 ${
                      stat.color === "blue"
                        ? "text-blue-400"
                        : stat.color === "green"
                          ? "text-green-400"
                          : stat.color === "purple"
                            ? "text-purple-400"
                            : "text-emerald-400"
                    }`}
                  />
                </div>
                <Badge
                  variant="secondary"
                  className={`mt-2 ${
                    stat.color === "blue"
                      ? "bg-blue-500/40 text-blue-100"
                      : stat.color === "green"
                        ? "bg-green-500/40 text-green-100"
                        : stat.color === "purple"
                          ? "bg-purple-500/40 text-purple-100"
                          : "bg-emerald-500/40 text-emerald-100"
                  }`}
                >
                  {stat.change}
                </Badge>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* System Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="glass-card border-white/20">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Users className="h-5 w-5" />
              User Distribution
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 dark-content-bg rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-blue-400 rounded-full" />
                  <span className="text-white">Students</span>
                </div>
                <div className="text-right">
                  <p className="text-white font-medium">{systemStats.totalStudents}</p>
                  <p className="text-white/80 text-sm">
                    {Math.round((systemStats.totalStudents / systemStats.totalUsers) * 100)}%
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-between p-3 dark-content-bg rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-green-400 rounded-full" />
                  <span className="text-white">Faculty</span>
                </div>
                <div className="text-right">
                  <p className="text-white font-medium">{systemStats.totalFaculty}</p>
                  <p className="text-white/80 text-sm">
                    {Math.round((systemStats.totalFaculty / systemStats.totalUsers) * 100)}%
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-between p-3 dark-content-bg rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-purple-400 rounded-full" />
                  <span className="text-white">Admins</span>
                </div>
                <div className="text-right">
                  <p className="text-white font-medium">
                    {systemStats.totalUsers - systemStats.totalStudents - systemStats.totalFaculty}
                  </p>
                  <p className="text-white/80 text-sm">2%</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="glass-card border-white/20">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Activity className="h-5 w-5" />
              Recent Activities
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentActivities.map((activity, index) => (
              <div key={index} className="flex items-start gap-3 p-3 dark-content-bg rounded-lg">
                <div
                  className={`w-2 h-2 rounded-full mt-2 ${
                    activity.type === "user"
                      ? "bg-blue-400"
                      : activity.type === "payment"
                        ? "bg-green-400"
                        : activity.type === "system"
                          ? "bg-purple-400"
                          : "bg-yellow-400"
                  }`}
                />
                <div className="flex-1">
                  <p className="text-white text-sm">{activity.message}</p>
                  <p className="text-white/70 text-xs">{activity.time}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Financial Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="glass-card border-white/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/80 text-sm">Total Revenue</p>
                <p className="text-2xl font-bold text-white">₹{(systemStats.totalRevenue / 100000).toFixed(1)}L</p>
              </div>
              <DollarSign className="h-8 w-8 text-green-400" />
            </div>
            <Badge className="mt-2 bg-green-500/40 text-green-100">This Month</Badge>
          </CardContent>
        </Card>

        <Card className="glass-card border-white/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/80 text-sm">Pending Fees</p>
                <p className="text-2xl font-bold text-white">₹{(systemStats.pendingFees / 1000).toFixed(0)}K</p>
              </div>
              <AlertCircle className="h-8 w-8 text-yellow-400" />
            </div>
            <Badge variant="outline" className="mt-2 border-yellow-400 text-yellow-200">
              Needs Follow-up
            </Badge>
          </CardContent>
        </Card>

        <Card className="glass-card border-white/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/80 text-sm">Active Doubts</p>
                <p className="text-2xl font-bold text-white">{systemStats.activeDoubts}</p>
              </div>
              <BookOpen className="h-8 w-8 text-blue-400" />
            </div>
            <Badge variant="secondary" className="mt-2 bg-blue-500/40 text-blue-100">
              Pending Review
            </Badge>
          </CardContent>
        </Card>
      </div>

      {/* System Health */}
      <Card className="glass-card border-white/20">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Database className="h-5 w-5" />
            System Health Monitor
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-2 bg-green-500/20 rounded-full flex items-center justify-center">
                <Database className="h-8 w-8 text-green-400" />
              </div>
              <p className="text-white font-medium">Database</p>
              <p className="text-green-400 text-sm">Healthy</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-2 bg-blue-500/20 rounded-full flex items-center justify-center">
                <Activity className="h-8 w-8 text-blue-400" />
              </div>
              <p className="text-white font-medium">Server</p>
              <p className="text-blue-400 text-sm">Running</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-2 bg-purple-500/20 rounded-full flex items-center justify-center">
                <Shield className="h-8 w-8 text-purple-400" />
              </div>
              <p className="text-white font-medium">Security</p>
              <p className="text-purple-400 text-sm">Secure</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-2 bg-emerald-500/20 rounded-full flex items-center justify-center">
                <TrendingUp className="h-8 w-8 text-emerald-400" />
              </div>
              <p className="text-white font-medium">Performance</p>
              <p className="text-emerald-400 text-sm">Optimal</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )

  return (
    <div className="min-h-screen gradient-bg floating-particles">
      <div className="flex">
        <AdminSidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        <main className="flex-1 p-6 ml-64">
          {activeTab === "dashboard" && renderDashboardContent()}
          {activeTab === "users" && <UserManagement />}
          {activeTab === "finances" && <FinancialAnalytics />}
          {activeTab === "reports" && <div className="text-white">Reports Content</div>}
          {activeTab === "attendance" && <AttendanceAnalytics />}
          {activeTab === "doubts" && <AdminDoubtCorner />}
          {activeTab === "library" && <div className="text-white">Library Management Content</div>}
          {activeTab === "logs" && <SystemLogs />}
        </main>
      </div>
    </div>
  )
}
