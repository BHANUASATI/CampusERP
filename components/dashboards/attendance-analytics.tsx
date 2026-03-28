"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line } from "recharts"
import { UserCheck, TrendingUp, Users, Calendar, Award } from "lucide-react"
import { useState } from "react"

export function AttendanceAnalytics() {
  const [selectedPeriod, setSelectedPeriod] = useState("monthly")

  const overallStats = [
    { subject: "Data Structures", attendance: 87, students: 45, trend: "+2%" },
    { subject: "Database Systems", attendance: 82, students: 38, trend: "-1%" },
    { subject: "Web Development", attendance: 90, students: 42, trend: "+5%" },
    { subject: "Machine Learning", attendance: 78, students: 35, trend: "+3%" },
  ]

  const attendanceDistribution = [
    { range: "90-100%", count: 85, color: "#22c55e" },
    { range: "80-89%", count: 65, color: "#3b82f6" },
    { range: "70-79%", count: 35, color: "#f59e0b" },
    { range: "60-69%", count: 15, color: "#ef4444" },
    { range: "Below 60%", count: 8, color: "#6b7280" },
  ]

  const monthlyTrend = [
    { month: "Jan", attendance: 85 },
    { month: "Feb", attendance: 87 },
    { month: "Mar", attendance: 84 },
    { month: "Apr", attendance: 89 },
    { month: "May", attendance: 86 },
    { month: "Jun", attendance: 88 },
  ]

  const departmentStats = [
    { department: "Computer Science", avgAttendance: 86, totalStudents: 120 },
    { department: "Information Technology", avgAttendance: 84, totalStudents: 95 },
    { department: "Electronics", avgAttendance: 88, totalStudents: 80 },
  ]

  const totalStudents = attendanceDistribution.reduce((sum, range) => sum + range.count, 0)
  const avgAttendance = overallStats.reduce((sum, subject) => sum + subject.attendance, 0) / overallStats.length

  return (
    <div className="space-y-6">
      <div className="glass-card p-6 rounded-xl glow-effect">
        <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
          <UserCheck className="h-8 w-8" />
          Attendance Analytics
        </h1>
        <p className="text-white/80">Comprehensive attendance analysis with 3D pie/bar charts.</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="glass-card border-white/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/80 text-sm">Overall Attendance</p>
                <p className="text-2xl font-bold text-white">{avgAttendance.toFixed(1)}%</p>
              </div>
              <TrendingUp className="h-8 w-8 text-green-400" />
            </div>
            <Badge className="mt-2 bg-green-500/20 text-green-300">+2.5% from last month</Badge>
          </CardContent>
        </Card>

        <Card className="glass-card border-white/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/80 text-sm">Total Students</p>
                <p className="text-2xl font-bold text-white">{totalStudents}</p>
              </div>
              <Users className="h-8 w-8 text-blue-400" />
            </div>
            <Badge className="mt-2 bg-blue-500/20 text-blue-300">Active</Badge>
          </CardContent>
        </Card>

        <Card className="glass-card border-white/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/80 text-sm">High Performers</p>
                <p className="text-2xl font-bold text-white">{attendanceDistribution[0].count}</p>
              </div>
              <Award className="h-8 w-8 text-yellow-400" />
            </div>
            <Badge className="mt-2 bg-yellow-500/20 text-yellow-300">90%+ Attendance</Badge>
          </CardContent>
        </Card>

        <Card className="glass-card border-white/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/80 text-sm">At Risk</p>
                <p className="text-2xl font-bold text-white">{attendanceDistribution[4].count}</p>
              </div>
              <Calendar className="h-8 w-8 text-red-400" />
            </div>
            <Badge variant="destructive" className="mt-2 bg-red-500/20 text-red-300">
              Below 60%
            </Badge>
          </CardContent>
        </Card>
      </div>

      {/* Period Selection */}
      <Card className="glass-card border-white/20">
        <CardContent className="p-4">
          <div className="flex items-center gap-4">
            <span className="text-white/80">View Period:</span>
            <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
              <SelectTrigger className="w-40 bg-white/10 border-white/20 text-white">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-slate-900/90 border-slate-700">
                <SelectItem value="daily" className="text-white hover:bg-white/10">
                  Daily
                </SelectItem>
                <SelectItem value="weekly" className="text-white hover:bg-white/10">
                  Weekly
                </SelectItem>
                <SelectItem value="monthly" className="text-white hover:bg-white/10">
                  Monthly
                </SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Attendance Distribution */}
        <Card className="glass-card border-white/20">
          <CardHeader>
            <CardTitle className="text-white">Attendance Distribution</CardTitle>
            <CardDescription className="text-white/60">Student distribution by attendance percentage</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={attendanceDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={120}
                    paddingAngle={5}
                    dataKey="count"
                  >
                    {attendanceDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <ChartTooltip content={<ChartTooltipContent />} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-4">
              {attendanceDistribution.map((range, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded" style={{ backgroundColor: range.color }} />
                  <span className="text-white/80 text-sm">{range.range}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Monthly Trend */}
        <Card className="glass-card border-white/20">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Attendance Trend
            </CardTitle>
            <CardDescription className="text-white/60">Monthly attendance progression</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={monthlyTrend}>
                  <XAxis dataKey="month" tick={{ fill: "white", fontSize: 12 }} />
                  <YAxis tick={{ fill: "white", fontSize: 12 }} />
                  <Line
                    type="monotone"
                    dataKey="attendance"
                    stroke="#3b82f6"
                    strokeWidth={3}
                    dot={{ fill: "#3b82f6", strokeWidth: 2, r: 6 }}
                  />
                  <ChartTooltip content={<ChartTooltipContent />} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Subject-wise Analysis */}
      <Card className="glass-card border-white/20">
        <CardHeader>
          <CardTitle className="text-white">Subject-wise Attendance</CardTitle>
          <CardDescription className="text-white/60">Detailed breakdown by subject</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {overallStats.map((subject, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                <div>
                  <h3 className="text-white font-medium">{subject.subject}</h3>
                  <p className="text-white/60 text-sm">{subject.students} students enrolled</p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-white font-bold text-lg">{subject.attendance}%</p>
                    <Badge
                      variant={subject.trend.startsWith("+") ? "default" : "secondary"}
                      className={
                        subject.trend.startsWith("+") ? "bg-green-500/20 text-green-300" : "bg-red-500/20 text-red-300"
                      }
                    >
                      {subject.trend}
                    </Badge>
                  </div>
                  <div className="w-24 bg-white/10 rounded-full h-2">
                    <div
                      className="bg-gradient-to-r from-blue-500 to-green-500 h-2 rounded-full"
                      style={{ width: `${subject.attendance}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Department Comparison */}
      <Card className="glass-card border-white/20">
        <CardHeader>
          <CardTitle className="text-white">Department Comparison</CardTitle>
          <CardDescription className="text-white/60">Average attendance by department</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={departmentStats}>
                <XAxis dataKey="department" tick={{ fill: "white", fontSize: 12 }} />
                <YAxis tick={{ fill: "white", fontSize: 12 }} />
                <Bar dataKey="avgAttendance" fill="#be123c" radius={[4, 4, 0, 0]} />
                <ChartTooltip content={<ChartTooltipContent />} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
