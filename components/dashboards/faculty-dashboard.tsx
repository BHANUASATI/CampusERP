"use client"

import React, { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/lib/auth"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { 
  BookOpen, 
  Users, 
  FileText, 
  Calendar, 
  TrendingUp, 
  Award, 
  Clock, 
  Eye, 
  Download,
  Home,
  Settings,
  MessageSquare,
  Search,
  LogOut,
  Menu,
  Bell,
  Plus,
  UserCheck,
  BookMarked,
  Target,
  Timer,
  ChevronRight,
  MoreVertical,
  CheckCircle,
  Filter,
  Mail,
  Phone,
  Upload,
  Edit,
  Trash2,
  AlertCircle
} from "lucide-react"
import { ResponsiveContainer, LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts"

// Enhanced mock data for faculty dashboard
const coursesData = [
  { 
    id: 1, 
    name: "Computer Science 101", 
    code: "CS101",
    students: 45, 
    status: "Active", 
    nextClass: "Today 2:00 PM",
    progress: 68,
    averageGrade: "B+",
    room: "Room 301",
    credits: 3,
    assignments: 5,
    pendingSubmissions: 12,
    upcomingExam: "Midterm - Oct 25",
    officeHours: "Mon/Wed 3-4 PM"
  },
  { 
    id: 2, 
    name: "Data Structures", 
    code: "CS201",
    students: 38, 
    status: "Active", 
    nextClass: "Tomorrow 10:00 AM",
    progress: 45,
    averageGrade: "A-",
    room: "Room 205",
    credits: 4,
    assignments: 4,
    pendingSubmissions: 8,
    upcomingExam: "Quiz - Oct 22",
    officeHours: "Tue/Thu 2-3 PM"
  },
  { 
    id: 3, 
    name: "Web Development", 
    code: "CS301",
    students: 52, 
    status: "Active", 
    nextClass: "Today 4:00 PM",
    progress: 82,
    averageGrade: "B",
    room: "Lab 102",
    credits: 3,
    assignments: 6,
    pendingSubmissions: 15,
    upcomingExam: "Project Due - Oct 28",
    officeHours: "Wed/Fri 1-2 PM"
  },
  { 
    id: 4, 
    name: "Database Systems", 
    code: "CS302",
    students: 41, 
    status: "Active", 
    nextClass: "Friday 9:00 AM",
    progress: 55,
    averageGrade: "A",
    room: "Room 150",
    credits: 3,
    assignments: 3,
    pendingSubmissions: 5,
    upcomingExam: "Final - Nov 15",
    officeHours: "Mon/Thu 10-11 AM"
  },
]

const assignmentsData = [
  { id: 1, title: "Algorithm Analysis", course: "CS101", dueDate: "Oct 20", submissions: 35, total: 45, status: "grading" },
  { id: 2, title: "Web Project Milestone", course: "CS301", dueDate: "Oct 22", submissions: 40, total: 52, status: "active" },
  { id: 3, title: "Database Design", course: "CS302", dueDate: "Oct 25", submissions: 30, total: 41, status: "active" },
  { id: 4, title: "Tree Implementation", course: "CS201", dueDate: "Oct 18", submissions: 38, total: 38, status: "graded" },
]

const announcementsData = [
  { id: 1, title: "Midterm Exam Schedule", course: "All Courses", date: "Oct 15", priority: "high" },
  { id: 2, title: "Assignment Extension", course: "CS101", date: "Oct 14", priority: "medium" },
  { id: 3, title: "Office Hours Change", course: "CS201", date: "Oct 13", priority: "low" },
]

const attendanceData = [
  { course: "CS 101", week1: 92, week2: 88, week3: 95, week4: 90, week5: 93 },
  { course: "Data Struct", week1: 85, week2: 87, week3: 89, week4: 91, week5: 88 },
  { course: "Web Dev", week1: 94, week2: 96, week3: 93, week4: 97, week5: 95 },
  { course: "Database", week1: 88, week2: 85, week3: 92, week4: 89, week5: 91 },
]

const gradeDistribution = [
  { grade: "A", count: 45, percentage: 28 },
  { grade: "B", count: 67, percentage: 42 },
  { grade: "C", count: 38, percentage: 24 },
  { grade: "D", count: 12, percentage: 8 },
  { grade: "F", count: 4, percentage: 3 },
]

const recentActivities = [
  { id: 1, type: "assignment", message: "12 new assignments submitted for Algorithm Analysis", time: "2 hours ago", course: "CS101", priority: "high", action: "grade" },
  {
    id: 2,
    type: "question",
    message: "5 students asked questions about Web Development project",
    time: "4 hours ago",
    course: "CS301",
    priority: "medium",
    action: "respond"
  },
  { id: 3, type: "grade", message: "Database Design grades published", time: "1 day ago", course: "CS302", priority: "low", action: "view" },
  {
    id: 4,
    type: "attendance",
    message: "Attendance marked for Data Structures lecture",
    time: "2 days ago",
    course: "CS201",
    priority: "low",
    action: "view"
  },
  {
    id: 5,
    type: "announcement",
    message: "Midterm exam announcement posted",
    time: "3 days ago",
    course: "All Courses",
    priority: "high",
    action: "edit"
  },
]

const studentsData = [
  { id: 1, name: "Alice Johnson", email: "alice@campus.edu", grade: "A", attendance: 95, status: "excellent" },
  { id: 2, name: "Bob Smith", email: "bob@campus.edu", grade: "B+", attendance: 88, status: "good" },
  { id: 3, name: "Carol Williams", email: "carol@campus.edu", grade: "A-", attendance: 92, status: "excellent" },
  { id: 4, name: "David Brown", email: "david@campus.edu", grade: "C+", attendance: 78, status: "needs_attention" },
  { id: 5, name: "Emma Davis", email: "emma@campus.edu", grade: "B", attendance: 85, status: "good" },
]

const scheduleData = [
  { id: 1, course: "Computer Science 101", time: "9:00 AM", room: "Room 301", type: "Lecture", duration: "2 hours" },
  { id: 2, course: "Office Hours", time: "11:00 AM", room: "Room 301", type: "Office", duration: "1 hour" },
  { id: 3, course: "Web Development", time: "2:00 PM", room: "Lab 102", type: "Lab", duration: "3 hours" },
  { id: 4, course: "Data Structures", time: "4:00 PM", room: "Room 205", type: "Lecture", duration: "2 hours" },
]

const COLORS = ['#dc2626', '#2563eb', '#f59e0b', '#10b981', '#8b5cf6']

export default function FacultyDashboard() {
  const [selectedCourse, setSelectedCourse] = useState(null)
  const [activeTab, setActiveTab] = useState("overview")
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const router = useRouter()
  const { user } = useAuth()

  // Role validation
  useEffect(() => {
    if (!user || user.role !== 'faculty') {
      console.log('User is not faculty or not logged in, redirecting...')
      if (user) {
        // Redirect to appropriate dashboard
        const dashboardRoutes: Record<string, string> = {
          student: "/student",
          admin: "/admin",
        }
        router.push(dashboardRoutes[user.role] || "/")
      } else {
        router.push("/auth")
      }
      return
    }
  }, [user, router])

  // Don't render if user is not faculty
  if (!user || user.role !== 'faculty') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    )
  }

  const totalStudents = coursesData.reduce((sum, course) => sum + course.students, 0)
  const totalPendingSubmissions = coursesData.reduce((sum, course) => sum + course.pendingSubmissions, 0)
  const averageAttendance = Math.round(attendanceData.reduce((sum, course) => sum + course.week5, 0) / attendanceData.length)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-200 dark:bg-blue-900 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-200 dark:bg-purple-900 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute top-40 left-40 w-80 h-80 bg-pink-200 dark:bg-pink-900 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      {/* Full Width Attractive Navbar */}
      <header className="relative z-20 bg-white/95 dark:bg-gray-800/95 backdrop-blur-xl border-b border-white/30 dark:border-gray-700/30 shadow-2xl">
        <div className="w-full px-4 sm:px-6 lg:px-8">
          <div className="py-4 sm:py-6">
            {/* Full Width Navbar Layout */}
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 sm:gap-6">
              {/* Left Section - Logo and Title */}
              <div className="flex items-center gap-3 sm:gap-4">
                <div className="relative group">
                  <div className="w-10 h-10 sm:w-12 lg:w-14 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg transform transition-all duration-300 hover:scale-110 hover:rotate-3 cursor-pointer">
                    <span className="text-white font-bold text-sm sm:text-base lg:text-lg">CE</span>
                  </div>
                  <div className="absolute -inset-0 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-xl opacity-0 group-hover:opacity-30 transition-opacity duration-300 blur-xl"></div>
                </div>
                <div className="hidden md:block">
                  <h1 className="text-lg sm:text-xl lg:text-2xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent cursor-pointer hover:scale-105 transition-transform duration-300">
                    Campus ERP
                  </h1>
                  <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-300 hidden lg:block cursor-pointer hover:text-blue-600 dark:hover:text-blue-400 transition-colors duration-300">
                    Faculty Management System
                  </p>
                </div>
              </div>

              {/* Center Section - Full Width Navigation */}
              <div className="flex-1 lg:flex lg:items-center lg:justify-center">
                <div className="flex flex-wrap items-center justify-center gap-1 sm:gap-2 lg:gap-4">
                  <Button variant="ghost" size="sm" className="gap-2 hover:bg-purple-100 dark:hover:bg-purple-900/20 rounded-lg transition-all duration-200 hover:scale-105 px-3 py-2 cursor-pointer" onClick={() => router.push("/")}>
                    <Home className="h-4 w-4 sm:h-5 sm:w-5" />
                    <span className="text-sm">Home</span>
                  </Button>
                  <Button variant="ghost" size="sm" className="gap-2 hover:bg-green-100 dark:hover:bg-green-900/20 rounded-lg transition-all duration-200 hover:scale-105 px-3 py-2 cursor-pointer" onClick={() => setActiveTab("courses")}>
                    <BookOpen className="h-4 w-4 sm:h-5 sm:w-5" />
                    <span className="text-sm">Courses</span>
                  </Button>
                  <Button variant="ghost" size="sm" className="gap-2 hover:bg-orange-100 dark:hover:bg-orange-900/20 rounded-lg transition-all duration-200 hover:scale-105 px-3 py-2 cursor-pointer" onClick={() => setActiveTab("assignments")}>
                    <FileText className="h-4 w-4 sm:h-5 sm:w-5" />
                    <span className="text-sm">Assignments</span>
                  </Button>
                  <Button variant="ghost" size="sm" className="gap-2 hover:bg-pink-100 dark:hover:bg-pink-900/20 rounded-lg transition-all duration-200 hover:scale-105 px-3 py-2 cursor-pointer" onClick={() => setActiveTab("schedule")}>
                    <Calendar className="h-4 w-4 sm:h-5 sm:w-5" />
                    <span className="text-sm">Schedule</span>
                  </Button>
                  <Button variant="ghost" size="sm" className="gap-2 hover:bg-indigo-100 dark:hover:bg-indigo-900/20 rounded-lg transition-all duration-200 hover:scale-105 px-3 py-2 cursor-pointer" onClick={() => router.push("/settings")}>
                    <Settings className="h-4 w-4 sm:h-5 sm:w-5" />
                    <span className="text-sm">Settings</span>
                  </Button>
                  <Button variant="ghost" size="sm" className="gap-2 hover:bg-teal-100 dark:hover:bg-teal-900/20 rounded-lg transition-all duration-200 hover:scale-105 px-3 py-2 cursor-pointer" onClick={() => alert("Profile page coming soon!")}>
                    <Users className="h-4 w-4 sm:h-5 sm:w-5" />
                    <span className="text-sm">Profile</span>
                  </Button>
                  <Button variant="ghost" size="sm" className="gap-2 hover:bg-cyan-100 dark:hover:bg-cyan-900/20 rounded-lg transition-all duration-200 hover:scale-105 px-3 py-2 cursor-pointer" onClick={() => alert("Messages page coming soon!")}>
                    <MessageSquare className="h-4 w-4 sm:h-5 sm:w-5" />
                    <span className="text-sm">Messages</span>
                  </Button>
                  <Button variant="ghost" size="sm" className="gap-2 hover:bg-amber-100 dark:hover:bg-amber-900/20 rounded-lg transition-all duration-200 hover:scale-105 px-3 py-2 cursor-pointer" onClick={() => alert("Search functionality coming soon!")}>
                    <Search className="h-4 w-4 sm:h-5 sm:w-5" />
                    <span className="text-sm">Search</span>
                  </Button>
                </div>
              </div>

              {/* Right Section - User and Actions */}
              <div className="flex items-center gap-2 sm:gap-3">
                {/* User Profile */}
                <div className="hidden sm:flex items-center gap-3 bg-white/60 dark:bg-gray-700/60 backdrop-blur-sm rounded-full px-4 py-2 border border-gray-200 dark:border-gray-600 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer">
                  <div className="relative">
                    <div className="w-8 h-8 sm:w-10 lg:w-12 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300">
                      <span className="text-white font-bold text-xs sm:text-sm">BA</span>
                    </div>
                    <div className="absolute -bottom-1 -right-1 w-2 h-2 sm:w-3 sm:h-3 bg-green-500 rounded-full border border-white dark:border-gray-800 animate-pulse"></div>
                  </div>
                  <div className="hidden md:block">
                    <p className="font-semibold text-gray-900 dark:text-gray-100 text-sm hover:text-purple-600 dark:hover:text-purple-400 transition-colors duration-300 cursor-pointer">Bhanu Asati</p>
                  </div>
                  <div className="hidden lg:flex items-center gap-2">
                    <Badge className="bg-gradient-to-r from-green-500 to-emerald-500 text-white border-0 shadow-md text-sm px-2 py-1 cursor-pointer hover:scale-105 transition-transform duration-300">
                      Faculty
                    </Badge>
                    <span className="text-xs text-gray-500 dark:text-gray-400">• Online</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <Button variant="outline" size="sm" className="gap-2 bg-white/60 dark:bg-gray-700/60 backdrop-blur-sm border border-gray-200 dark:border-gray-600 hover:bg-purple-50 dark:hover:bg-purple-900/20 transition-all duration-300 hover:scale-105 hover:shadow-lg px-3 py-2 cursor-pointer">
                  <Bell className="h-4 w-4 sm:h-5 sm:w-5" />
                  <Badge className="ml-1 bg-red-500 text-white animate-pulse text-sm">3</Badge>
                </Button>
                <Button className="gap-2 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 hover:from-blue-600 hover:via-purple-600 hover:to-pink-600 text-white font-semibold shadow-lg transform transition-all duration-300 hover:scale-105 hover:shadow-xl px-4 py-2 cursor-pointer">
                  <Plus className="h-4 w-4 sm:h-5 sm:w-5" />
                  <span className="hidden sm:inline">Create Assignment</span>
                </Button>
                <Button variant="outline" size="sm" className="gap-2 bg-white/60 dark:bg-gray-700/60 backdrop-blur-sm border border-gray-200 dark:border-gray-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all duration-300 hover:scale-105 hover:shadow-lg px-3 py-2 cursor-pointer hover:text-red-600" onClick={() => router.push("/")}>
                  <LogOut className="h-4 w-4 sm:h-5 sm:w-5" />
                  <span className="hidden sm:inline">Logout</span>
                </Button>

                {/* Mobile Menu Toggle */}
                <Button
                  variant="ghost"
                  size="sm"
                  className="lg:hidden p-2 cursor-pointer hover:bg-purple-50 dark:hover:bg-purple-900/20 transition-all duration-200 hover:scale-105"
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                  <Menu className="h-5 w-5" />
                </Button>
              </div>
            </div>

            {/* Full Width Mobile Navigation Menu */}
            {mobileMenuOpen && (
              <div className="lg:hidden border-t border-gray-200 dark:border-gray-700 pt-4 mt-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg cursor-pointer hover:bg-purple-50 dark:hover:bg-purple-900/20 transition-colors duration-200">
                    <div className="relative">
                      <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center shadow-md">
                        <span className="text-white font-bold text-sm">BA</span>
                      </div>
                      <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white dark:border-gray-800 animate-pulse"></div>
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900 dark:text-gray-100 text-sm">Bhanu Asati</p>
                      <Badge className="bg-gradient-to-r from-green-500 to-emerald-500 text-white border-0 shadow-md text-sm mt-1 px-2 py-1 cursor-pointer hover:scale-105 transition-transform duration-300">Faculty</Badge>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <Button variant="ghost" size="sm" className="gap-2 hover:bg-purple-100 dark:hover:bg-purple-900/20 rounded-lg transition-all duration-200 hover:scale-105 justify-start py-2 cursor-pointer" onClick={() => router.push("/")}>
                      <Home className="h-4 w-4" />
                      <span className="text-sm">Home</span>
                    </Button>
                    <Button variant="ghost" size="sm" className="gap-2 hover:bg-green-100 dark:hover:bg-green-900/20 rounded-lg transition-all duration-200 hover:scale-105 justify-start py-2 cursor-pointer" onClick={() => setActiveTab("courses")}>
                      <BookOpen className="h-4 w-4" />
                      <span className="text-sm">Courses</span>
                    </Button>
                    <Button variant="ghost" size="sm" className="gap-2 hover:bg-orange-100 dark:hover:bg-orange-900/20 rounded-lg transition-all duration-200 hover:scale-105 justify-start py-2 cursor-pointer" onClick={() => setActiveTab("assignments")}>
                      <FileText className="h-4 w-4" />
                      <span className="text-sm">Assignments</span>
                    </Button>
                    <Button variant="ghost" size="sm" className="gap-2 hover:bg-pink-100 dark:hover:bg-pink-900/20 rounded-lg transition-all duration-200 hover:scale-105 justify-start py-2 cursor-pointer" onClick={() => setActiveTab("schedule")}>
                      <Calendar className="h-4 w-4" />
                      <span className="text-sm">Schedule</span>
                    </Button>
                    <Button variant="ghost" size="sm" className="gap-2 hover:bg-indigo-100 dark:hover:bg-indigo-900/20 rounded-lg transition-all duration-200 hover:scale-105 justify-start py-2 cursor-pointer" onClick={() => router.push("/settings")}>
                      <Settings className="h-4 w-4" />
                      <span className="text-sm">Settings</span>
                    </Button>
                    <Button variant="ghost" size="sm" className="gap-2 hover:bg-teal-100 dark:hover:bg-teal-900/20 rounded-lg transition-all duration-200 hover:scale-105 justify-start py-2 cursor-pointer" onClick={() => alert("Profile page coming soon!")}>
                      <Users className="h-4 w-4" />
                      <span className="text-sm">Profile</span>
                    </Button>
                    <Button variant="ghost" size="sm" className="gap-2 hover:bg-cyan-100 dark:hover:bg-cyan-900/20 rounded-lg transition-all duration-200 hover:scale-105 justify-start py-2 cursor-pointer" onClick={() => alert("Messages page coming soon!")}>
                      <MessageSquare className="h-4 w-4" />
                      <span className="text-sm">Messages</span>
                    </Button>
                    <Button variant="ghost" size="sm" className="gap-2 hover:bg-amber-100 dark:hover:bg-amber-900/20 rounded-lg transition-all duration-200 hover:scale-105 justify-start py-2 cursor-pointer" onClick={() => alert("Search functionality coming soon!")}>
                      <Search className="h-4 w-4" />
                      <span className="text-sm">Search</span>
                    </Button>
                    <Button variant="ghost" size="sm" className="gap-2 hover:bg-red-100 dark:hover:bg-red-900/20 rounded-lg transition-all duration-200 hover:scale-105 justify-start py-2 cursor-pointer hover:text-red-600" onClick={() => router.push("/")}>
                      <LogOut className="h-4 w-4" />
                      <span className="text-sm">Logout</span>
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 px-4 sm:px-6 lg:px-8 py-6">
        {/* Enhanced Quick Stats */}
        <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 mb-6 sm:mb-8">
          <Card className="group border-0 shadow-lg bg-gradient-to-br from-blue-500 to-blue-600 text-white transform transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:rotate-1 cursor-pointer">
            <CardContent className="p-3 sm:p-4 lg:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-blue-100 text-xs sm:text-sm font-medium">Active Courses</p>
                  <p className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mt-1">{coursesData.length}</p>
                  <Badge className="bg-white/20 text-white border-white/30 mt-1 sm:mt-2 text-xs">This Semester</Badge>
                </div>
                <div className="w-8 h-8 sm:w-10 sm:w-12 lg:w-12 bg-white/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <BookOpen className="h-5 w-5 sm:h-6 sm:h-6 lg:h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="group border-0 shadow-lg bg-gradient-to-br from-green-500 to-green-600 text-white transform transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:rotate-1 cursor-pointer">
            <CardContent className="p-3 sm:p-4 lg:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100 text-xs sm:text-sm font-medium">Total Students</p>
                  <p className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mt-1">{totalStudents}</p>
                  <Badge className="bg-white/20 text-white border-white/30 mt-1 sm:mt-2 text-xs">Enrolled</Badge>
                </div>
                <div className="w-8 h-8 sm:w-10 sm:w-12 lg:w-12 bg-white/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Users className="h-5 w-5 sm:h-6 sm:h-6 lg:h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="group border-0 shadow-lg bg-gradient-to-br from-orange-500 to-orange-600 text-white transform transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:rotate-1 cursor-pointer">
            <CardContent className="p-3 sm:p-4 lg:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-orange-100 text-xs sm:text-sm font-medium">Pending</p>
                  <p className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mt-1">{totalPendingSubmissions}</p>
                  <Badge className="bg-white/20 text-white border-white/30 mt-1 sm:mt-2 text-xs">To Grade</Badge>
                </div>
                <div className="w-8 h-8 sm:w-10 sm:w-12 lg:w-12 bg-white/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <FileText className="h-5 w-5 sm:h-6 sm:h-6 lg:h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="group border-0 shadow-lg bg-gradient-to-br from-purple-500 to-purple-600 text-white transform transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:rotate-1 cursor-pointer">
            <CardContent className="p-3 sm:p-4 lg:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-100 text-xs sm:text-sm font-medium">Attendance</p>
                  <p className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mt-1">{averageAttendance}%</p>
                  <Badge className="bg-white/20 text-white border-white/30 mt-1 sm:mt-2 text-xs">Excellent</Badge>
                </div>
                <div className="w-8 h-8 sm:w-10 sm:w-12 lg:w-12 bg-white/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <UserCheck className="h-5 w-5 sm:h-6 sm:h-6 lg:h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

      {/* Main Content with Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 sm:grid-cols-4 lg:w-auto lg:inline-flex bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl p-1 rounded-xl shadow-lg border border-white/20 dark:border-gray-700/20">
            <TabsTrigger value="overview" className="gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-purple-500 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all duration-300 hover:scale-105 data-[state=active]:scale-105 cursor-pointer">
              <TrendingUp className="h-4 w-4" />
              <span className="hidden xs:inline sm:inline">Overview</span>
            </TabsTrigger>
            <TabsTrigger value="courses" className="gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-purple-500 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all duration-300 hover:scale-105 data-[state=active]:scale-105 cursor-pointer">
              <BookOpen className="h-4 w-4" />
              <span className="hidden xs:inline sm:inline">Courses</span>
            </TabsTrigger>
            <TabsTrigger value="assignments" className="gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-purple-500 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all duration-300 hover:scale-105 data-[state=active]:scale-105 cursor-pointer">
              <FileText className="h-4 w-4" />
              <span className="hidden xs:inline sm:inline">Assignments</span>
            </TabsTrigger>
            <TabsTrigger value="schedule" className="gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-purple-500 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all duration-300 hover:scale-105 data-[state=active]:scale-105 cursor-pointer">
              <Calendar className="h-4 w-4" />
              <span className="hidden xs:inline sm:inline">Schedule</span>
            </TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 lg:gap-6">
              {/* Enhanced Attendance Trends */}
              <Card className="group border-0 shadow-lg bg-white dark:bg-gray-800 hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] hover:-translate-y-1 cursor-pointer">
                <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
                      <div className="w-6 h-6 sm:w-8 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <Calendar className="h-3 w-3 sm:h-4 sm:w-4 text-blue-600 dark:text-blue-400" />
                      </div>
                      Attendance Trends
                    </CardTitle>
                    <CardDescription className="text-sm">Weekly attendance rates by course</CardDescription>
                  </div>
                  <Button variant="outline" size="sm" className="gap-2 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all duration-200 hover:scale-105 cursor-pointer">
                    <Download className="h-4 w-4" />
                    <span className="hidden sm:inline">Export</span>
                  </Button>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={250}>
                    <LineChart data={attendanceData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                      <XAxis dataKey="course" stroke="#6b7280" />
                      <YAxis domain={[80, 100]} stroke="#6b7280" />
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#1f2937', border: 'none', borderRadius: '8px' }}
                        labelStyle={{ color: '#f3f4f6' }}
                        itemStyle={{ color: '#f3f4f6' }}
                        formatter={(value) => [`${value}%`, "Attendance"]} 
                      />
                      <Line type="monotone" dataKey="week1" stroke="#dc2626" strokeWidth={2} dot={{ fill: '#dc2626' }} />
                      <Line type="monotone" dataKey="week2" stroke="#2563eb" strokeWidth={2} dot={{ fill: '#2563eb' }} />
                      <Line type="monotone" dataKey="week3" stroke="#f59e0b" strokeWidth={2} dot={{ fill: '#f59e0b' }} />
                      <Line type="monotone" dataKey="week4" stroke="#10b981" strokeWidth={2} dot={{ fill: '#10b981' }} />
                      <Line type="monotone" dataKey="week5" stroke="#8b5cf6" strokeWidth={2} dot={{ fill: '#8b5cf6' }} />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Enhanced Grade Distribution */}
              <Card className="group border-0 shadow-lg bg-white dark:bg-gray-800 hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] hover:-translate-y-1 cursor-pointer">
                <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
                      <div className="w-6 h-6 sm:w-8 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <Award className="h-3 w-3 sm:h-4 sm:w-4 text-green-600 dark:text-green-400" />
                      </div>
                      Grade Distribution
                    </CardTitle>
                    <CardDescription className="text-sm">Overall grade breakdown across all courses</CardDescription>
                  </div>
                  <Button variant="outline" size="sm" className="gap-2 hover:bg-green-50 dark:hover:bg-green-900/20 transition-all duration-200 hover:scale-105 cursor-pointer">
                    <Download className="h-4 w-4" />
                    <span className="hidden sm:inline">Export</span>
                  </Button>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={250}>
                    <PieChart>
                      <Pie
                        data={gradeDistribution}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({ grade, percentage }) => `${grade}: ${percentage}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="count"
                      >
                        {gradeDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Enhanced Recent Activities */}
            <Card className="group border-0 shadow-lg bg-white dark:bg-gray-800 hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] hover:-translate-y-1 cursor-pointer">
              <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <CardTitle className="flex items-center gap-2 text-lg sm:text-xl">
                    <div className="w-6 h-6 sm:w-8 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <Clock className="h-3 w-3 sm:h-4 sm:w-4 text-purple-600 dark:text-purple-400" />
                    </div>
                    Recent Activities
                  </CardTitle>
                  <CardDescription className="text-sm">Latest updates and notifications</CardDescription>
                </div>
                <Button variant="outline" size="sm" className="gap-2 hover:bg-purple-50 dark:hover:bg-purple-900/20 transition-all duration-200 hover:scale-105 cursor-pointer">
                  <Eye className="h-4 w-4" />
                  <span className="hidden sm:inline">View All</span>
                </Button>
              </CardHeader>
              <CardContent>
                <div className="space-y-3 sm:space-y-4">
                  {recentActivities.map((activity, index) => (
                    <div 
                      key={activity.id} 
                      className="group flex flex-col sm:flex-row sm:items-start gap-3 sm:gap-4 p-3 sm:p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-200 hover:shadow-md hover:scale-[1.01] animate-slideInUp cursor-pointer"
                      style={{ animationDelay: `${index * 100}ms` }}
                    >
                      <div className={`w-8 h-8 sm:w-10 rounded-full flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300 ${
                        activity.priority === 'high' ? 'bg-red-100' : 
                        activity.priority === 'medium' ? 'bg-yellow-100' : 'bg-green-100'
                      }`}>
                        {activity.type === "assignment" && <FileText className={`h-4 w-4 sm:h-5 sm:w-5 ${
                          activity.priority === 'high' ? 'text-red-600' : 
                          activity.priority === 'medium' ? 'text-yellow-600' : 'text-green-600'
                        }`} />}
                        {activity.type === "question" && <MessageSquare className={`h-4 w-4 sm:h-5 sm:w-5 ${
                          activity.priority === 'high' ? 'text-red-600' : 
                          activity.priority === 'medium' ? 'text-yellow-600' : 'text-green-600'
                        }`} />}
                        {activity.type === "grade" && <CheckCircle className={`h-4 w-4 sm:h-5 sm:w-5 ${
                          activity.priority === 'high' ? 'text-red-600' : 
                          activity.priority === 'medium' ? 'text-yellow-600' : 'text-green-600'
                        }`} />}
                        {activity.type === "attendance" && <Calendar className={`h-4 w-4 sm:h-5 sm:w-5 ${
                          activity.priority === 'high' ? 'text-red-600' : 
                          activity.priority === 'medium' ? 'text-yellow-600' : 'text-green-600'
                        }`} />}
                        {activity.type === "announcement" && <Bell className={`h-4 w-4 sm:h-5 sm:w-5 ${
                          activity.priority === 'high' ? 'text-red-600' : 
                          activity.priority === 'medium' ? 'text-yellow-600' : 'text-green-600'
                        }`} />}
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-gray-900 dark:text-gray-100 text-sm">{activity.message}</p>
                        <div className="flex flex-wrap items-center gap-2 mt-1">
                          <Badge variant="outline" className="text-xs">
                            {activity.course}
                          </Badge>
                          <span className="text-xs text-gray-500 dark:text-gray-400">{activity.time}</span>
                          {activity.priority === 'high' && (
                            <Badge className="bg-red-100 text-red-800 border-red-200 text-xs">High Priority</Badge>
                          )}
                        </div>
                      </div>
                      <Button size="sm" className="gap-1 hover:scale-105 transition-all duration-200 w-full sm:w-auto">
                        {activity.action === 'grade' && <Edit className="h-4 w-4" />}
                        {activity.action === 'respond' && <MessageSquare className="h-4 w-4" />}
                        {activity.action === 'view' && <Eye className="h-4 w-4" />}
                        {activity.action === 'edit' && <Edit className="h-4 w-4" />}
                        <span className="hidden sm:inline">{activity.action}</span>
                      </Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Other tabs content */}
          <TabsContent value="courses" className="space-y-6">
            <Card className="border-0 shadow-lg bg-white dark:bg-gray-800">
              <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <BookOpen className="h-5 w-5 text-blue-500" />
                    My Courses
                  </CardTitle>
                  <CardDescription>Manage your courses and track student progress</CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="gap-2">
                    <Filter className="h-4 w-4" />
                    <span className="hidden sm:inline">Filter</span>
                  </Button>
                  <Button className="gap-2 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600">
                    <Plus className="h-4 w-4" />
                    <span className="hidden sm:inline">New Course</span>
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
                  {coursesData.map((course) => (
                    <Card key={course.id} className="border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                      <CardHeader className="pb-4">
                        <div className="flex items-start justify-between">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 sm:w-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                              <BookOpen className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
                            </div>
                            <div>
                              <h3 className="font-semibold text-sm sm:text-base lg:text-lg">{course.name}</h3>
                              <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">{course.code} • {course.credits} credits</p>
                            </div>
                          </div>
                          <Badge className="bg-green-100 text-green-800 border-green-200 text-xs">{course.status}</Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-3 sm:space-y-4">
                        <div className="grid grid-cols-2 gap-3 sm:gap-4">
                          <div>
                            <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">Students</p>
                            <p className="text-sm sm:text-lg font-semibold">{course.students}</p>
                          </div>
                          <div>
                            <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">Avg Grade</p>
                            <p className="text-sm sm:text-lg font-semibold">{course.averageGrade}</p>
                          </div>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-3 sm:gap-4">
                          <div>
                            <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">Assignments</p>
                            <p className="text-sm sm:text-lg font-semibold">{course.assignments}</p>
                          </div>
                          <div>
                            <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">Pending</p>
                            <p className="text-sm sm:text-lg font-semibold text-orange-600">{course.pendingSubmissions}</p>
                          </div>
                        </div>
                        
                        <div>
                          <div className="flex items-center justify-between mb-2">
                            <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">Progress</p>
                            <span className="text-xs sm:text-sm font-medium">{course.progress}%</span>
                          </div>
                          <Progress value={course.progress} className="h-2" />
                        </div>

                        <div className="space-y-1 sm:space-y-2">
                          <div className="flex items-center justify-between text-xs sm:text-sm">
                            <span className="text-gray-500 dark:text-gray-400">Next Class:</span>
                            <span className="font-medium">{course.nextClass}</span>
                          </div>
                          <div className="flex items-center justify-between text-xs sm:text-sm">
                            <span className="text-gray-500 dark:text-gray-400">Room:</span>
                            <span className="font-medium">{course.room}</span>
                          </div>
                          <div className="flex items-center justify-between text-xs sm:text-sm">
                            <span className="text-gray-500 dark:text-gray-400">Office Hours:</span>
                            <span className="font-medium">{course.officeHours}</span>
                          </div>
                          <div className="flex items-center justify-between text-xs sm:text-sm">
                            <span className="text-gray-500 dark:text-gray-400">Upcoming:</span>
                            <span className="font-medium text-red-600">{course.upcomingExam}</span>
                          </div>
                        </div>

                        <div className="flex gap-2 pt-2">
                          <Button size="sm" className="flex-1 gap-1 text-xs sm:text-sm">
                            <Eye className="h-3 w-3 sm:h-4 sm:w-4" />
                            <span className="hidden sm:inline">View</span>
                            <span className="sm:hidden">V</span>
                          </Button>
                          <Button size="sm" variant="outline" className="flex-1 gap-1 text-xs sm:text-sm">
                            <Edit className="h-3 w-3 sm:h-4 sm:w-4" />
                            <span className="hidden sm:inline">Edit</span>
                            <span className="sm:hidden">E</span>
                          </Button>
                          <Button size="sm" variant="outline" className="gap-1 text-xs sm:text-sm">
                            <MoreVertical className="h-3 w-3 sm:h-4 sm:w-4" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="assignments" className="space-y-6">
            <Card className="border-0 shadow-lg bg-white dark:bg-gray-800">
              <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="h-5 w-5 text-orange-500" />
                    Assignments
                  </CardTitle>
                  <CardDescription>Manage assignments and grade student submissions</CardDescription>
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="gap-2">
                    <Filter className="h-4 w-4" />
                    <span className="hidden sm:inline">Filter</span>
                  </Button>
                  <Button className="gap-2 bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600">
                    <Plus className="h-4 w-4" />
                    <span className="hidden sm:inline">Create Assignment</span>
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {assignmentsData.map((assignment) => (
                    <Card key={assignment.id} className="border border-gray-200 dark:border-gray-700 hover:shadow-md transition-all duration-200">
                      <CardContent className="p-4 sm:p-6">
                        <div className="flex flex-col lg:flex-row lg:items-start gap-4">
                          <div className="flex-1">
                            <div className="flex flex-col sm:flex-row sm:items-center sm:gap-3 mb-2">
                              <h3 className="font-semibold text-base sm:text-lg">{assignment.title}</h3>
                              <Badge variant="outline" className="text-xs w-fit">{assignment.course}</Badge>
                              <Badge className={
                                assignment.status === 'grading' ? 'bg-orange-100 text-orange-800' :
                                assignment.status === 'active' ? 'bg-blue-100 text-blue-800' :
                                'bg-green-100 text-green-800'
                              }>
                                {assignment.status}
                              </Badge>
                            </div>
                            
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-4">
                              <div className="flex items-center gap-2">
                                <Calendar className="h-4 w-4 text-gray-500" />
                                <span className="text-sm text-gray-600 dark:text-gray-400">Due: {assignment.dueDate}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Users className="h-4 w-4 text-gray-500" />
                                <span className="text-sm text-gray-600 dark:text-gray-400">
                                  {assignment.submissions}/{assignment.total} submitted
                                </span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Target className="h-4 w-4 text-gray-500" />
                                <span className="text-sm text-gray-600 dark:text-gray-400">
                                  {Math.round((assignment.submissions / assignment.total) * 100)}% completion
                                </span>
                              </div>
                            </div>

                            <div className="w-full">
                              <Progress value={(assignment.submissions / assignment.total) * 100} className="h-2 mb-4" />
                            </div>
                          </div>

                          <div className="flex flex-col sm:flex-row gap-2 lg:ml-4">
                            {assignment.status === 'grading' && (
                              <Button size="sm" className="gap-1 w-full sm:w-auto">
                                <Edit className="h-4 w-4" />
                                Grade
                              </Button>
                            )}
                            {assignment.status === 'active' && (
                              <Button size="sm" variant="outline" className="gap-1 w-full sm:w-auto">
                                <Eye className="h-4 w-4" />
                                View
                              </Button>
                            )}
                            <Button size="sm" variant="outline" className="gap-1 w-full sm:w-auto">
                              <Download className="h-4 w-4" />
                              <span className="hidden sm:inline">Export</span>
                              <span className="sm:hidden">Exp</span>
                            </Button>
                            <Button size="sm" variant="outline" className="gap-1 w-full sm:w-auto">
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="schedule" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-6">
              {/* Today's Schedule */}
              <Card className="border-0 shadow-lg bg-white dark:bg-gray-800">
                <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Calendar className="h-5 w-5 text-orange-500" />
                      Today's Schedule
                    </CardTitle>
                    <CardDescription>Your teaching and office hours for today</CardDescription>
                  </div>
                  <Button variant="outline" size="sm" className="gap-2">
                    <Calendar className="h-4 w-4" />
                    <span className="hidden sm:inline">Week View</span>
                  </Button>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 sm:space-y-4">
                    {scheduleData.map((item, index) => (
                      <div 
                        key={item.id}
                        className="flex items-center gap-3 sm:gap-4 p-3 sm:p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-200"
                        style={{ animationDelay: `${index * 100}ms` }}
                      >
                        <div className={`w-2 h-10 sm:h-12 rounded-full ${
                          item.type === 'Lecture' ? 'bg-blue-500' :
                          item.type === 'Lab' ? 'bg-green-500' :
                          'bg-purple-500'
                        }`} />
                        <div className="flex-1">
                          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                            <div>
                              <h4 className="font-semibold text-sm sm:text-base">{item.course}</h4>
                              <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">{item.room} • {item.duration}</p>
                            </div>
                            <div className="text-right mt-1 sm:mt-0">
                              <p className="font-medium text-sm sm:text-base">{item.time}</p>
                              <Badge variant="outline" className="text-xs">{item.type}</Badge>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Announcements */}
              <Card className="border-0 shadow-lg bg-white dark:bg-gray-800">
                <CardHeader className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      <Bell className="h-5 w-5 text-red-500" />
                      Recent Announcements
                    </CardTitle>
                    <CardDescription>Important announcements for your courses</CardDescription>
                  </div>
                  <Button variant="outline" size="sm" className="gap-2">
                    <Plus className="h-4 w-4" />
                    <span className="hidden sm:inline">New</span>
                  </Button>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 sm:space-y-4">
                    {announcementsData.map((announcement, index) => (
                      <div 
                        key={announcement.id}
                        className="flex items-start gap-3 sm:gap-4 p-3 sm:p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-200"
                        style={{ animationDelay: `${index * 100}ms` }}
                      >
                        <div className={`w-8 h-8 sm:w-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                          announcement.priority === 'high' ? 'bg-red-100' : 
                          announcement.priority === 'medium' ? 'bg-yellow-100' : 'bg-green-100'
                        }`}>
                          <AlertCircle className={`h-4 w-4 sm:h-5 sm:w-5 ${
                            announcement.priority === 'high' ? 'text-red-600' : 
                            announcement.priority === 'medium' ? 'text-yellow-600' : 'text-green-600'
                          }`} />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-sm sm:text-base">{announcement.title}</h4>
                          <div className="flex flex-wrap items-center gap-2 mt-1">
                            <Badge variant="outline" className="text-xs">
                              {announcement.course}
                            </Badge>
                            <span className="text-xs text-gray-500 dark:text-gray-400">{announcement.date}</span>
                            {announcement.priority === 'high' && (
                              <Badge className="bg-red-100 text-red-800 border-red-200 text-xs">High Priority</Badge>
                            )}
                          </div>
                        </div>
                        <Button size="sm" variant="outline" className="gap-1">
                          <Edit className="h-4 w-4" />
                          <span className="hidden sm:inline">Edit</span>
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Office Hours Summary */}
            <Card className="border-0 shadow-lg bg-white dark:bg-gray-800">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-purple-500" />
                  Office Hours This Week
                </CardTitle>
                <CardDescription>Your availability for student consultations</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                  {coursesData.map((course) => (
                    <div key={course.id} className="p-3 sm:p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                      <div className="flex items-center gap-2 mb-2">
                        <BookOpen className="h-4 w-4 text-blue-500" />
                        <h4 className="font-semibold text-xs sm:text-sm">{course.code}</h4>
                      </div>
                      <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">{course.officeHours}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{course.room}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      <style jsx>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.6s ease-out;
        }
        @keyframes slideInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-slideInUp {
          animation: slideInUp 0.5s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </div>
  )
}
