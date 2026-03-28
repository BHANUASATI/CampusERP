"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis } from "recharts"
import { TrendingUp } from "lucide-react"

const attendanceData = [
  { name: "Present", value: 87, color: "#22c55e" },
  { name: "Absent", value: 13, color: "#ef4444" },
]

const subjectAttendance = [
  { subject: "DS", attendance: 90 },
  { subject: "DB", attendance: 85 },
  { subject: "Web", attendance: 88 },
  { subject: "ML", attendance: 82 },
]

const attendanceChartConfig = {
  present: {
    label: "Present",
    color: "#22c55e",
  },
  absent: {
    label: "Absent",
    color: "#ef4444",
  },
}

const subjectChartConfig = {
  attendance: {
    label: "Attendance %",
    color: "#3b82f6",
  },
}

export function AttendanceChart() {
  return (
    <Card className="glass-card border-white/20">
      <CardHeader>
        <CardTitle className="text-white flex items-center gap-2">
          <TrendingUp className="h-5 w-5" />
          Attendance Overview
        </CardTitle>
        <CardDescription className="text-white/60">Your attendance statistics</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Pie Chart */}
          <div className="h-48">
            <ChartContainer config={attendanceChartConfig}>
              <PieChart>
                <Pie
                  data={attendanceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {attendanceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <ChartTooltip content={<ChartTooltipContent />} />
              </PieChart>
            </ChartContainer>
          </div>

          {/* Subject-wise Bar Chart */}
          <div className="h-48">
            <ChartContainer config={subjectChartConfig}>
              <BarChart data={subjectAttendance}>
                <XAxis dataKey="subject" tick={{ fill: "#ffffff", fontSize: 12 }} />
                <YAxis tick={{ fill: "#ffffff", fontSize: 12 }} />
                <Bar dataKey="attendance" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                <ChartTooltip content={<ChartTooltipContent />} />
              </BarChart>
            </ChartContainer>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
