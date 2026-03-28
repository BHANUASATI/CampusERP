"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { FacultySidebar } from "./faculty-sidebar"
import { ClassManagement } from "./class-management"
import { AttendanceManagement } from "./attendance-management"
import { ExaminationTools } from "./examination-tools"
import { CommunicationCenter } from "./communication-center"
import { FacultyDoubtCorner } from "./faculty-doubt-corner"
import { Users, BookOpen, Calendar, TrendingUp, Clock, Award, AlertCircle } from "lucide-react"

export function FacultyDashboard() {
  const [activeTab, setActiveTab] = useState("dashboard")

  // Mock data
  const todayClasses = [
    { subject: "Data Structures", time: "09:00 AM", room: "CS-101", students: 45 },
    { subject: "Database Systems", time: "11:00 AM", room: "CS-102", students: 38 },
    { subject: "Web Development", time: "02:00 PM", room: "CS-103", students: 42 },
  ]

  const recentActivities = [
    { type: "assignment", message: "New assignment uploaded for Data Structures", time: "2 hours ago" },
    { type: "attendance", message: "Attendance marked for Database Systems", time: "4 hours ago" },
    { type: "doubt", message: "New doubt submitted by John Doe", time: "6 hours ago" },
  ]

  const classStats = [
    { subject: "Data Structures", students: 45, avgAttendance: 87, assignments: 8 },
    { subject: "Database Systems", students: 38, avgAttendance: 82, assignments: 6 },
    { subject: "Web Development", students: 42, avgAttendance: 90, assignments: 10 },
  ]

  const renderDashboardContent = () => (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="glass-card p-6 rounded-xl glow-effect">
        <h1 className="text-3xl font-bold text-white mb-2">Welcome back, Professor!</h1>
        <p className="text-white/80">Manage your classes, track student progress, and communicate effectively.</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="glass-card border-white/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/80 text-sm">Total Students</p>
                <p className="text-2xl font-bold text-white">125</p>
              </div>
              <Users className="h-8 w-8 text-blue-400" />
            </div>
            <Badge variant="secondary" className="mt-2 bg-blue-500/20 text-blue-300">
              Active
            </Badge>
          </CardContent>
        </Card>

        <Card className="glass-card border-white/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/80 text-sm">Avg Attendance</p>
                <p className="text-2xl font-bold text-white">86%</p>
              </div>
              <TrendingUp className="h-8 w-8 text-green-400" />
            </div>
            <Badge variant="secondary" className="mt-2 bg-green-500/20 text-green-300">
              Good
            </Badge>
          </CardContent>
        </Card>

        <Card className="glass-card border-white/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/80 text-sm">Pending Doubts</p>
                <p className="text-2xl font-bold text-white">8</p>
              </div>
              <AlertCircle className="h-8 w-8 text-yellow-400" />
            </div>
            <Badge variant="outline" className="mt-2 border-yellow-400 text-yellow-300">
              Needs Attention
            </Badge>
          </CardContent>
        </Card>

        <Card className="glass-card border-white/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/80 text-sm">Assignments</p>
                <p className="text-2xl font-bold text-white">24</p>
              </div>
              <Award className="h-8 w-8 text-purple-400" />
            </div>
            <Badge variant="secondary" className="mt-2 bg-purple-500/20 text-purple-300">
              Published
            </Badge>
          </CardContent>
        </Card>
      </div>

      {/* Today's Schedule & Recent Activities */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="glass-card border-white/20">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Today's Classes
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {todayClasses.map((class_, index) => (
              <div key={index} className="flex items-center justify-between p-3 dark-content-bg rounded-lg">
                <div>
                  <p className="text-white font-medium">{class_.subject}</p>
                  <p className="text-white/80 text-sm">{class_.room}</p>
                </div>
                <div className="text-right">
                  <p className="text-white text-sm">{class_.time}</p>
                  <p className="text-white/70 text-xs">{class_.students} students</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="glass-card border-white/20">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Recent Activities
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentActivities.map((activity, index) => (
              <div key={index} className="flex items-start gap-3 p-3 dark-content-bg rounded-lg">
                <div
                  className={`w-2 h-2 rounded-full mt-2 ${
                    activity.type === "assignment"
                      ? "bg-blue-400"
                      : activity.type === "attendance"
                        ? "bg-green-400"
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

      {/* Class Statistics */}
      <Card className="glass-card border-white/20">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <BookOpen className="h-5 w-5" />
            Class Statistics
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {classStats.map((stat, index) => (
              <div key={index} className="dark-content-bg rounded-lg p-4 space-y-3">
                <h3 className="text-white font-medium">{stat.subject}</h3>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-white/80 text-sm">Students</span>
                    <span className="text-white text-sm">{stat.students}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/80 text-sm">Avg Attendance</span>
                    <span className="text-white text-sm">{stat.avgAttendance}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-white/80 text-sm">Assignments</span>
                    <span className="text-white text-sm">{stat.assignments}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )

  return (
    <div className="min-h-screen gradient-bg floating-particles">
      <div className="flex">
        <FacultySidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        <main className="flex-1 p-6 ml-64">
          {activeTab === "dashboard" && renderDashboardContent()}
          {activeTab === "courses" && <div className="text-white">My Courses Content</div>}
          {activeTab === "classes" && <ClassManagement />}
          {activeTab === "attendance" && <AttendanceManagement />}
          {activeTab === "examination" && <ExaminationTools />}
          {activeTab === "communication" && <CommunicationCenter />}
          {activeTab === "doubts" && <FacultyDoubtCorner />}
          {activeTab === "resources" && <div className="text-white">Resources Content</div>}
        </main>
      </div>
    </div>
  )
}
