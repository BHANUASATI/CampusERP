"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { StudentSidebar } from "./student-sidebar"
import { AttendanceChart } from "./attendance-chart"
import { DoubtCorner } from "./doubt-corner"
import { FinanceSection } from "./finance-section"
import { Calendar, Clock, BookOpen, TrendingUp, Bell, Award, DollarSign, AlertCircle } from "lucide-react"

export function StudentDashboard() {
  const [activeTab, setActiveTab] = useState("dashboard")

  // Mock data
  const upcomingClasses = [
    { subject: "Data Structures", time: "09:00 AM", room: "CS-101", professor: "Dr. Smith" },
    { subject: "Database Systems", time: "11:00 AM", room: "CS-102", professor: "Dr. Johnson" },
    { subject: "Web Development", time: "02:00 PM", room: "CS-103", professor: "Dr. Brown" },
  ]

  const examResults = [
    { subject: "Data Structures", marks: 85, total: 100, grade: "A" },
    { subject: "Database Systems", marks: 78, total: 100, grade: "B+" },
    { subject: "Web Development", marks: 92, total: 100, grade: "A+" },
  ]

  const upcomingExams = [
    { subject: "Machine Learning", date: "2024-01-15", time: "10:00 AM" },
    { subject: "Software Engineering", date: "2024-01-18", time: "02:00 PM" },
  ]

  const notices = [
    { title: "Mid-term Results Published", date: "2024-01-10", type: "academic" },
    { title: "Cultural Fest Registration Open", date: "2024-01-08", type: "event" },
    { title: "Library Hours Extended", date: "2024-01-05", type: "facility" },
  ]

  const renderDashboardContent = () => (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="glass-card p-6 rounded-xl glow-effect">
        <h1 className="text-3xl font-bold text-white mb-2">Welcome back, Student!</h1>
        <p className="text-white/80">Here's what's happening in your academic journey today.</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="glass-card border-white/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/80 text-sm">Overall Attendance</p>
                <p className="text-2xl font-bold text-white">87%</p>
              </div>
              <TrendingUp className="h-8 w-8 text-green-400" />
            </div>
            <Progress value={87} className="mt-2" />
          </CardContent>
        </Card>

        <Card className="glass-card border-white/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/80 text-sm">Current CGPA</p>
                <p className="text-2xl font-bold text-white">8.5</p>
              </div>
              <Award className="h-8 w-8 text-yellow-400" />
            </div>
            <Badge variant="secondary" className="mt-2 bg-green-500/20 text-green-300">
              Excellent
            </Badge>
          </CardContent>
        </Card>

        <Card className="glass-card border-white/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/80 text-sm">Pending Fees</p>
                <p className="text-2xl font-bold text-white">₹15,000</p>
              </div>
              <DollarSign className="h-8 w-8 text-red-400" />
            </div>
            <Badge variant="destructive" className="mt-2">
              Due Soon
            </Badge>
          </CardContent>
        </Card>

        <Card className="glass-card border-white/20">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white/80 text-sm">Active Doubts</p>
                <p className="text-2xl font-bold text-white">3</p>
              </div>
              <AlertCircle className="h-8 w-8 text-blue-400" />
            </div>
            <Badge variant="outline" className="mt-2 border-blue-400 text-blue-300">
              Pending
            </Badge>
          </CardContent>
        </Card>
      </div>

      {/* Today's Schedule & Attendance Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="glass-card border-white/20">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Calendar className="h-5 w-5" />
              Today's Schedule
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {upcomingClasses.map((class_, index) => (
              <div key={index} className="flex items-center justify-between p-3 dark-content-bg rounded-lg">
                <div>
                  <p className="text-white font-medium">{class_.subject}</p>
                  <p className="text-white/60 text-sm">{class_.professor}</p>
                </div>
                <div className="text-right">
                  <p className="text-white text-sm">{class_.time}</p>
                  <p className="text-white/70 text-xs">{class_.room}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <AttendanceChart />
      </div>

      {/* Recent Results & Upcoming Exams */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="glass-card border-white/20">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <BookOpen className="h-5 w-5" />
              Recent Results
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {examResults.map((result, index) => (
              <div key={index} className="flex items-center justify-between p-3 dark-content-bg rounded-lg">
                <div>
                  <p className="text-white font-medium">{result.subject}</p>
                  <p className="text-white/80 text-sm">
                    {result.marks}/{result.total}
                  </p>
                </div>
                <Badge
                  variant={result.grade.startsWith("A") ? "default" : "secondary"}
                  className={
                    result.grade.startsWith("A") ? "bg-green-500/30 text-green-200" : "bg-blue-500/30 text-blue-200"
                  }
                >
                  {result.grade}
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="glass-card border-white/20">
          <CardHeader>
            <CardTitle className="text-white flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Upcoming Exams
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {upcomingExams.map((exam, index) => (
              <div key={index} className="flex items-center justify-between p-3 dark-content-bg rounded-lg">
                <div>
                  <p className="text-white font-medium">{exam.subject}</p>
                  <p className="text-white/80 text-sm">{exam.time}</p>
                </div>
                <div className="text-right">
                  <p className="text-white text-sm">{exam.date}</p>
                  <Badge variant="outline" className="border-yellow-400 text-yellow-200 text-xs">
                    Upcoming
                  </Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Notices & Events */}
      <Card className="glass-card border-white/20">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Bell className="h-5 w-5" />
            Notices & Events
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {notices.map((notice, index) => (
            <div key={index} className="flex items-center justify-between p-3 dark-content-bg rounded-lg">
              <div className="flex items-center gap-3">
                <div
                  className={`w-2 h-2 rounded-full ${
                    notice.type === "academic"
                      ? "bg-blue-400"
                      : notice.type === "event"
                        ? "bg-green-400"
                        : "bg-yellow-400"
                  }`}
                />
                <div>
                  <p className="text-white font-medium">{notice.title}</p>
                  <p className="text-white/80 text-sm">{notice.date}</p>
                </div>
              </div>
              <Badge
                variant="outline"
                className={`${
                  notice.type === "academic"
                    ? "border-blue-400 text-blue-200"
                    : notice.type === "event"
                      ? "border-green-400 text-green-200"
                      : "border-yellow-400 text-yellow-200"
                }`}
              >
                {notice.type}
              </Badge>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )

  return (
    <div className="min-h-screen gradient-bg floating-particles">
      <div className="flex">
        <StudentSidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        <main className="flex-1 p-6 ml-64">
          {activeTab === "dashboard" && renderDashboardContent()}
          {activeTab === "timetable" && <div className="text-white">Timetable Content</div>}
          {activeTab === "results" && <div className="text-white">Exam Results Content</div>}
          {activeTab === "finances" && <FinanceSection />}
          {activeTab === "library" && <div className="text-white">Library Content</div>}
          {activeTab === "notices" && <div className="text-white">Notices Content</div>}
          {activeTab === "doubts" && <DoubtCorner />}
        </main>
      </div>
    </div>
  )
}
