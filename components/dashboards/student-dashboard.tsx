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
  AlertCircle,
  GraduationCap,
  DollarSign,
  Library,
  HelpCircle,
  X
} from "lucide-react"
import { ResponsiveContainer, LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts"

// Real student data fetching functions
// Real student data fetching functions
const fetchStudentData = async (studentId: string) => {
  // In a real application, these would be API calls
  // For now, we'll use localStorage to simulate persistent data
  
  const getStoredData = (key: string, defaultValue: any) => {
    const stored = localStorage.getItem(key)
    return stored ? JSON.parse(stored) : defaultValue
  }

  // Get user info for personalized content
  const userInfo = getStoredData('user', {})
  const studentName = userInfo.name || 'Student'
  const studentEmail = userInfo.email || 'student@example.com'
  const studentCourse = userInfo.course || 'Computer Science'

  // Initialize data if not exists with personalized content
  if (!localStorage.getItem(`student_${studentId}_courses`)) {
    const initialCourses = [
      { 
        id: 1, 
        name: `${studentCourse} Fundamentals`, 
        code: "CS101",
        instructor: "Dr. Sarah Johnson", 
        credits: 3,
        schedule: "Mon/Wed/Fri 9:00 AM",
        room: "Room 301",
        progress: 68,
        grade: "B+",
        nextClass: "Today 2:00 PM",
        assignments: 5,
        attendance: 87,
        upcomingExam: "Midterm - Oct 25",
        description: `Introduction to ${studentCourse} concepts and fundamentals`
      },
      { 
        id: 2, 
        name: "Data Structures & Algorithms", 
        code: "CS201",
        instructor: "Prof. Michael Chen", 
        credits: 4,
        schedule: "Tue/Thu 10:00 AM",
        room: "Room 205",
        progress: 45,
        grade: "A-",
        nextClass: "Tomorrow 10:00 AM",
        assignments: 4,
        attendance: 92,
        upcomingExam: "Quiz - Oct 22",
        description: "Advanced data structures and algorithm analysis"
      },
      { 
        id: 3, 
        name: "Web Development", 
        code: "CS301",
        instructor: "Dr. Emily Davis", 
        credits: 3,
        schedule: "Mon/Wed 2:00 PM",
        room: "Lab 102",
        progress: 82,
        grade: "B",
        nextClass: "Today 4:00 PM",
        assignments: 6,
        attendance: 85,
        upcomingExam: "Project Due - Oct 28",
        description: "Modern web development with React and Node.js"
      },
      { 
        id: 4, 
        name: "Database Systems", 
        code: "CS302",
        instructor: "Dr. Robert Wilson", 
        credits: 3,
        schedule: "Fri 9:00 AM",
        room: "Room 150",
        progress: 55,
        grade: "A",
        nextClass: "Friday 9:00 AM",
        assignments: 3,
        attendance: 90,
        upcomingExam: "Final - Nov 15",
        description: "Database design and SQL programming"
      },
    ]
    localStorage.setItem(`student_${studentId}_courses`, JSON.stringify(initialCourses))
  }

  if (!localStorage.getItem(`student_${studentId}_assignments`)) {
    const initialAssignments = [
      { id: 1, title: "Algorithm Analysis", course: "CS101", dueDate: "Oct 20", status: "pending", grade: null },
      { id: 2, title: "Web Project Milestone", course: "CS301", dueDate: "Oct 22", status: "in-progress", grade: null },
      { id: 3, title: "Database Design", course: "CS302", dueDate: "Oct 25", status: "pending", grade: null },
      { id: 4, title: "Tree Implementation", course: "CS201", dueDate: "Oct 18", status: "submitted", grade: "A" },
    ]
    localStorage.setItem(`student_${studentId}_assignments`, JSON.stringify(initialAssignments))
  }

  if (!localStorage.getItem(`student_${studentId}_grades`)) {
    const initialGrades = [
      { semester: "Fall 2023", gpa: 3.7, credits: 15 },
      { semester: "Spring 2024", gpa: 3.9, credits: 18 },
      { semester: "Summer 2024", gpa: 3.8, credits: 6 },
      { semester: "Fall 2024", gpa: 3.85, credits: 16 },
    ]
    localStorage.setItem(`student_${studentId}_grades`, JSON.stringify(initialGrades))
  }

  if (!localStorage.getItem(`student_${studentId}_attendance`)) {
    const initialAttendance = [
      { course: "CS 101", week1: 92, week2: 88, week3: 95, week4: 90, week5: 93 },
      { course: "Data Struct", week1: 85, week2: 87, week3: 89, week4: 91, week5: 88 },
      { course: "Web Dev", week1: 94, week2: 96, week3: 93, week4: 97, week5: 95 },
      { course: "Database", week1: 88, week2: 85, week3: 92, week4: 89, week5: 91 },
    ]
    localStorage.setItem(`student_${studentId}_attendance`, JSON.stringify(initialAttendance))
  }

  if (!localStorage.getItem(`student_${studentId}_achievements`)) {
    const initialAchievements = [
      { id: 1, title: "Dean's List", description: "Academic Excellence", date: "Fall 2024", icon: "Award" },
      { id: 2, title: "Perfect Attendance", description: "100% Attendance", date: "Spring 2024", icon: "CheckCircle" },
      { id: 3, title: "Coding Competition", description: "2nd Place", date: "Oct 2024", icon: "Target" },
    ]
    localStorage.setItem(`student_${studentId}_achievements`, JSON.stringify(initialAchievements))
  }

  if (!localStorage.getItem(`student_${studentId}_events`)) {
    const initialEvents = [
      { id: 1, title: "Midterm Exams", date: "Oct 25-30", type: "academic", priority: "high" },
      { id: 2, title: "Career Fair", date: "Nov 5", type: "career", priority: "medium" },
      { id: 3, title: "Cultural Fest", date: "Nov 10-12", type: "event", priority: "low" },
    ]
    localStorage.setItem(`student_${studentId}_events`, JSON.stringify(initialEvents))
  }

  if (!localStorage.getItem(`student_${studentId}_schedule`)) {
    const initialSchedule = [
      { id: 1, course: "CS101", time: "9:00 AM - 10:30 AM", activity: "Lecture", room: "Room 301" },
      { id: 2, course: "CS201", time: "11:00 AM - 12:30 PM", activity: "Study Session", room: "Library" },
      { id: 3, course: "CS301", time: "2:00 PM - 5:00 PM", activity: "Lab Work", room: "Lab 102" },
      { id: 4, course: "CS302", time: "4:00 PM - 5:30 PM", activity: "Group Study", room: "Study Room A" },
    ]
    localStorage.setItem(`student_${studentId}_schedule`, JSON.stringify(initialSchedule))
  }

  return {
    enrolledCourses: getStoredData(`student_${studentId}_courses`, []),
    assignmentsData: getStoredData(`student_${studentId}_assignments`, []),
    gradeHistory: getStoredData(`student_${studentId}_grades`, []),
    attendanceData: getStoredData(`student_${studentId}_attendance`, []),
    achievements: getStoredData(`student_${studentId}_achievements`, []),
    upcomingEvents: getStoredData(`student_${studentId}_events`, []),
    studySchedule: getStoredData(`student_${studentId}_schedule`, []),
  }
}

const COLORS = ['#dc2626', '#2563eb', '#f59e0b', '#10b981', '#8b5cf6']

export default function StudentDashboard() {
  const [activeTab, setActiveTab] = useState("overview")
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const router = useRouter()
  const { user, logout } = useAuth()
  
  const [studentData, setStudentData] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [selectedCourse, setSelectedCourse] = useState<any>(null)
  const [showCourseDetails, setShowCourseDetails] = useState(false)
  const [showAssignmentDetails, setShowAssignmentDetails] = useState(false)
  const [selectedAssignment, setSelectedAssignment] = useState<any>(null)

  // Navigation handlers
  const handleNavigation = (path: string) => {
    router.push(path)
  }

  const handleCourseClick = (course: any) => {
    setSelectedCourse(course)
    setShowCourseDetails(true)
  }

  const handleAssignmentClick = (assignment: any) => {
    setSelectedAssignment(assignment)
    setShowAssignmentDetails(true)
  }

  const handleEnrollCourse = () => {
    alert('Course enrollment feature coming soon! This will open the course catalog.')
  }

  const handleViewProfile = () => {
    alert('Profile page coming soon! This will show your detailed profile.')
  }

  const handleMessages = () => {
    alert('Messages feature coming soon! This will show your inbox and conversations.')
  }

  const handleSearch = () => {
    alert('Search functionality coming soon! This will open the search interface.')
  }

  const handleNotifications = () => {
    alert('Notifications center coming soon! This will show all your notifications.')
  }

  const handleLogout = () => {
    console.log('Student logout initiated')
    alert('Logout button clicked! Processing logout...')
    
    try {
      // Clear any student-specific data
      const studentId = user?.id || 'default'
      localStorage.removeItem(`student_${studentId}_courses`)
      localStorage.removeItem(`student_${studentId}_assignments`)
      localStorage.removeItem(`student_${studentId}_grades`)
      localStorage.removeItem(`student_${studentId}_attendance`)
      localStorage.removeItem(`student_${studentId}_achievements`)
      localStorage.removeItem(`student_${studentId}_events`)
      localStorage.removeItem(`student_${studentId}_schedule`)
      
      // Clear additional student data
      localStorage.removeItem('student_session')
      localStorage.removeItem('student_preferences')
      
      // Clear all auth data as fallback
      localStorage.removeItem('user')
      localStorage.removeItem('userRole')
      localStorage.removeItem('userEmail')
      
      console.log('Student data cleared, logging out...')
      
      // Logout user and redirect
      if (typeof logout === 'function') {
        logout()
        console.log('Logout function called successfully')
      } else {
        console.log('Logout function not available, using fallback')
      }
      
      // Always redirect to home page
      setTimeout(() => {
        router.push("/")
      }, 100)
      
    } catch (error) {
      console.error('Logout error:', error)
      // Force redirect even if there's an error
      router.push("/")
    }
  }

  const handleAssignmentAction = (assignment: any, action: string) => {
    switch (action) {
      case 'view':
        alert(`Viewing assignment: ${assignment.title}`)
        break
      case 'submit':
        alert(`Submitting assignment: ${assignment.title}`)
        // Update assignment status
        const updatedAssignments = studentData.assignmentsData.map((a: any) => 
          a.id === assignment.id ? { ...a, status: 'submitted' } : a
        )
        setStudentData({ ...studentData, assignmentsData: updatedAssignments })
        localStorage.setItem(`student_${user?.id || 'default'}_assignments`, JSON.stringify(updatedAssignments))
        break
      case 'edit':
        alert(`Editing assignment: ${assignment.title}`)
        break
      default:
        break
    }
  }

  const handleCourseAction = (course: any, action: string) => {
    switch (action) {
      case 'view':
        alert(`Viewing course details: ${course.name}`)
        break
      case 'materials':
        alert(`Opening course materials: ${course.name}`)
        break
      case 'grades':
        alert(`Viewing grades for: ${course.name}`)
        break
      case 'attendance':
        alert(`Viewing attendance for: ${course.name}`)
        break
      default:
        break
    }
  }

  useEffect(() => {
    const loadStudentData = async () => {
      console.log('Loading student data...')
      console.log('User:', user)
      
      // Check if user is available and has correct role
      if (!user || user.role !== 'student') {
        console.log('User is not a student or not logged in')
        setLoading(false)
        return
      }
      
      const studentId = user?.id || user?.email || "default_student"
      console.log('Student ID:', studentId)
      
      try {
        const data = await fetchStudentData(studentId)
        console.log('Student data loaded:', data)
        setStudentData(data)
      } catch (error) {
        console.error('Error loading student data:', error)
        // Set default data if there's an error
        setStudentData({
          enrolledCourses: [],
          assignmentsData: [],
          gradeHistory: [],
          attendanceData: [],
          achievements: [],
          upcomingEvents: [],
          studySchedule: [],
        })
      } finally {
        setLoading(false)
      }
    }
    
    loadStudentData()
  }, [user]) // Add user dependency to re-run when user changes

  // Add polling to check for auth state changes more frequently
  useEffect(() => {
    const checkAuthState = () => {
      const storedRole = localStorage.getItem("userRole")
      const storedEmail = localStorage.getItem("userEmail")
      const storedUser = localStorage.getItem("user")
      
      if (storedRole && storedEmail) {
        const currentUser = user
        const storedUserObj = storedUser ? JSON.parse(storedUser) : null
        
        // If stored user is different from current user, force a re-render
        if (!currentUser || (storedUserObj && storedUserObj.role !== currentUser.role)) {
          console.log('Auth state changed, forcing re-render')
          // This will trigger the useEffect above to re-run
          window.location.reload()
        }
      }
    }

    // Check immediately
    checkAuthState()
    
    // Check every 500ms for the first 5 seconds after login
    const interval = setInterval(checkAuthState, 500)
    const timeout = setTimeout(() => clearInterval(interval), 5000)
    
    return () => {
      clearInterval(interval)
      clearTimeout(timeout)
    }
  }, [user])

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    )
  }

  if (!studentData) {
    console.log('No student data, using fallback')
    // Use fallback data
    setStudentData({
      enrolledCourses: [],
      assignmentsData: [],
      gradeHistory: [],
      attendanceData: [],
      achievements: [],
      upcomingEvents: [],
      studySchedule: [],
    })
    return null // This will trigger a re-render with the data
  }

  // Calculate real values from data with safety checks
  const currentGPA = studentData.gradeHistory?.[studentData.gradeHistory.length - 1]?.gpa || 3.5
  const totalCredits = studentData.gradeHistory?.reduce((sum: number, semester: any) => sum + semester.credits, 0) || 55
  const averageAttendance = studentData.attendanceData?.length > 0 
    ? Math.round(studentData.attendanceData.reduce((sum: number, course: any) => sum + course.week5, 0) / studentData.attendanceData.length)
    : 85
  const pendingAssignments = studentData.assignmentsData?.filter((a: any) => a.status === "pending")?.length || 3
  
  // Icon mapping for achievements
  const iconMap: any = {
    Award,
    CheckCircle,
    Target
  }

  console.log('Rendering student dashboard with data:', studentData)
  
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
                    Student Management System
                  </p>
                </div>
              </div>

              {/* Center Section - Full Width Navigation */}
              <div className="flex-1 lg:flex lg:items-center lg:justify-center">
                <div className="flex flex-wrap items-center justify-center gap-1 sm:gap-2 lg:gap-4">
                  <Button variant="ghost" size="sm" className="gap-2 hover:bg-purple-100 dark:hover:bg-purple-900/20 rounded-lg transition-all duration-200 hover:scale-105 px-3 py-2 cursor-pointer" onClick={() => handleNavigation("/")}>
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
                  <Button variant="ghost" size="sm" className="gap-2 hover:bg-indigo-100 dark:hover:bg-indigo-900/20 rounded-lg transition-all duration-200 hover:scale-105 px-3 py-2 cursor-pointer" onClick={() => handleNavigation("/settings")}>
                    <Settings className="h-4 w-4 sm:h-5 sm:w-5" />
                    <span className="text-sm">Settings</span>
                  </Button>
                  <Button variant="ghost" size="sm" className="gap-2 hover:bg-teal-100 dark:hover:bg-teal-900/20 rounded-lg transition-all duration-200 hover:scale-105 px-3 py-2 cursor-pointer" onClick={handleViewProfile}>
                    <Users className="h-4 w-4 sm:h-5 sm:w-5" />
                    <span className="text-sm">Profile</span>
                  </Button>
                  <Button variant="ghost" size="sm" className="gap-2 hover:bg-cyan-100 dark:hover:bg-cyan-900/20 rounded-lg transition-all duration-200 hover:scale-105 px-3 py-2 cursor-pointer" onClick={handleMessages}>
                    <MessageSquare className="h-4 w-4 sm:h-5 sm:w-5" />
                    <span className="text-sm">Messages</span>
                  </Button>
                  <Button variant="ghost" size="sm" className="gap-2 hover:bg-amber-100 dark:hover:bg-amber-900/20 rounded-lg transition-all duration-200 hover:scale-105 px-3 py-2 cursor-pointer" onClick={handleSearch}>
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
                      <span className="text-white font-bold text-xs sm:text-sm">{user?.name?.split(' ').map((n: string) => n[0]).join('').toUpperCase() || 'SA'}</span>
                    </div>
                    <div className="absolute -bottom-1 -right-1 w-2 h-2 sm:w-3 sm:h-3 bg-green-500 rounded-full border border-white dark:border-gray-800 animate-pulse"></div>
                  </div>
                  <div className="hidden md:block">
                    <p className="font-semibold text-gray-900 dark:text-gray-100 text-sm hover:text-purple-600 dark:hover:text-purple-400 transition-colors duration-300 cursor-pointer">{user?.name || 'Student'}</p>
                  </div>
                  <div className="hidden lg:flex items-center gap-2">
                    <Badge className="bg-gradient-to-r from-green-500 to-emerald-500 text-white border-0 shadow-md text-sm px-2 py-1 cursor-pointer hover:scale-105 transition-transform duration-300">
                      Student
                    </Badge>
                    <span className="text-xs text-gray-500 dark:text-gray-400">• Online</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <Button variant="outline" size="sm" className="gap-2 bg-white/60 dark:bg-gray-700/60 backdrop-blur-sm border border-gray-200 dark:border-gray-600 hover:bg-purple-50 dark:hover:bg-purple-900/20 transition-all duration-300 hover:scale-105 hover:shadow-lg px-3 py-2 cursor-pointer" onClick={handleNotifications}>
                  <Bell className="h-4 w-4 sm:h-5 sm:w-5" />
                  <Badge className="ml-1 bg-red-500 text-white animate-pulse text-sm">3</Badge>
                </Button>
                <Button className="gap-2 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 hover:from-blue-600 hover:via-purple-600 hover:to-pink-600 text-white font-semibold shadow-lg transform transition-all duration-300 hover:scale-105 hover:shadow-xl px-4 py-2 cursor-pointer" onClick={handleEnrollCourse}>
                  <Plus className="h-4 w-4 sm:h-5 sm:w-5" />
                  <span className="hidden sm:inline">Enroll Course</span>
                </Button>
                <Button variant="outline" size="sm" className="gap-2 bg-white/60 dark:bg-gray-700/60 backdrop-blur-sm border border-gray-200 dark:border-gray-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all duration-300 hover:scale-105 hover:shadow-lg px-3 py-2 cursor-pointer hover:text-red-600" onClick={handleLogout}>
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
                        <span className="text-white font-bold text-sm">{user?.name?.split(' ').map((n: string) => n[0]).join('').toUpperCase() || 'SA'}</span>
                      </div>
                      <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white dark:border-gray-800 animate-pulse"></div>
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900 dark:text-gray-100 text-sm">{user?.name || 'Student'}</p>
                      <Badge className="bg-gradient-to-r from-green-500 to-emerald-500 text-white border-0 shadow-md text-sm mt-1 px-2 py-1 cursor-pointer hover:scale-105 transition-transform duration-300">Student</Badge>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <Button variant="ghost" size="sm" className="gap-2 hover:bg-purple-100 dark:hover:bg-purple-900/20 rounded-lg transition-all duration-200 hover:scale-105 justify-start py-2 cursor-pointer" onClick={() => handleNavigation("/")}>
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
                    <Button variant="ghost" size="sm" className="gap-2 hover:bg-indigo-100 dark:hover:bg-indigo-900/20 rounded-lg transition-all duration-200 hover:scale-105 justify-start py-2 cursor-pointer" onClick={() => handleNavigation("/settings")}>
                      <Settings className="h-4 w-4" />
                      <span className="text-sm">Settings</span>
                    </Button>
                    <Button variant="ghost" size="sm" className="gap-2 hover:bg-teal-100 dark:hover:bg-teal-900/20 rounded-lg transition-all duration-200 hover:scale-105 justify-start py-2 cursor-pointer" onClick={handleViewProfile}>
                      <Users className="h-4 w-4" />
                      <span className="text-sm">Profile</span>
                    </Button>
                    <Button variant="ghost" size="sm" className="gap-2 hover:bg-cyan-100 dark:hover:bg-cyan-900/20 rounded-lg transition-all duration-200 hover:scale-105 justify-start py-2 cursor-pointer" onClick={handleMessages}>
                      <MessageSquare className="h-4 w-4" />
                      <span className="text-sm">Messages</span>
                    </Button>
                    <Button variant="ghost" size="sm" className="gap-2 hover:bg-amber-100 dark:hover:bg-amber-900/20 rounded-lg transition-all duration-200 hover:scale-105 justify-start py-2 cursor-pointer" onClick={handleSearch}>
                      <Search className="h-4 w-4" />
                      <span className="text-sm">Search</span>
                    </Button>
                    <Button variant="ghost" size="sm" className="gap-2 hover:bg-red-100 dark:hover:bg-red-900/20 rounded-lg transition-all duration-200 hover:scale-105 justify-start py-2 cursor-pointer hover:text-red-600" onClick={handleLogout}>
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
                  <p className="text-blue-100 text-xs sm:text-sm font-medium">Current GPA</p>
                  <p className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mt-1">{currentGPA}</p>
                  <Badge className="bg-white/20 text-white border-white/30 mt-1 sm:mt-2 text-xs">Excellent</Badge>
                </div>
                <div className="w-8 h-8 sm:w-10 sm:w-12 lg:w-12 bg-white/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <Award className="h-5 w-5 sm:h-6 sm:h-6 lg:h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="group border-0 shadow-lg bg-gradient-to-br from-green-500 to-green-600 text-white transform transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:rotate-1 cursor-pointer">
            <CardContent className="p-3 sm:p-4 lg:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100 text-xs sm:text-sm font-medium">Enrolled Courses</p>
                  <p className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mt-1">{studentData.enrolledCourses?.length || 0}</p>
                  <Badge className="bg-white/20 text-white border-white/30 mt-1 sm:mt-2 text-xs">Active</Badge>
                </div>
                <div className="w-8 h-8 sm:w-10 sm:w-12 lg:w-12 bg-white/20 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <BookOpen className="h-5 w-5 sm:h-6 sm:h-6 lg:h-6 text-white" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="group border-0 shadow-lg bg-gradient-to-br from-orange-500 to-orange-600 text-white transform transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:rotate-1 cursor-pointer">
            <CardContent className="p-3 sm:p-4 lg:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-orange-100 text-xs sm:text-sm font-medium">Pending</p>
                  <p className="text-xl sm:text-2xl lg:text-3xl font-bold text-white mt-1">{pendingAssignments}</p>
                  <Badge className="bg-white/20 text-white border-white/30 mt-1 sm:mt-2 text-xs">Assignments</Badge>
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
                  <Badge className="bg-white/20 text-white border-white/30 mt-1 sm:mt-2 text-xs">Good</Badge>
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

          {/* Overview Tab Content */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* GPA Progress Chart */}
              <Card className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl border border-white/20 dark:border-gray-700/20 shadow-xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-gray-900 dark:text-gray-100">
                    <TrendingUp className="h-5 w-5 text-blue-500" />
                    GPA Progress
                  </CardTitle>
                  <CardDescription>Track your academic performance over semesters</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={studentData.gradeHistory}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                      <XAxis dataKey="semester" stroke="#6b7280" />
                      <YAxis stroke="#6b7280" />
                      <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: 'none', borderRadius: '8px' }} />
                      <Line type="monotone" dataKey="gpa" stroke="#3b82f6" strokeWidth={3} dot={{ fill: '#3b82f6', r: 6 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Attendance Chart */}
              <Card className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl border border-white/20 dark:border-gray-700/20 shadow-xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-gray-900 dark:text-gray-100">
                    <UserCheck className="h-5 w-5 text-green-500" />
                    Attendance Overview
                  </CardTitle>
                  <CardDescription>Weekly attendance percentage by course</CardDescription>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={studentData.attendanceData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                      <XAxis dataKey="course" stroke="#6b7280" />
                      <YAxis stroke="#6b7280" />
                      <Tooltip contentStyle={{ backgroundColor: '#1f2937', border: 'none', borderRadius: '8px' }} />
                      <Bar dataKey="week5" fill="#10b981" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>

            {/* Academic Achievements */}
            <Card className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl border border-white/20 dark:border-gray-700/20 shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-gray-900 dark:text-gray-100">
                  <Award className="h-5 w-5 text-yellow-500" />
                  Academic Achievements
                </CardTitle>
                <CardDescription>Your accomplishments and recognitions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {studentData.achievements.map((achievement: any) => {
                    const IconComponent = iconMap[achievement.icon] || Award
                    return (
                      <div key={achievement.id} className="bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 p-4 rounded-lg border border-yellow-200 dark:border-yellow-800 hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer">
                        <div className="flex items-center gap-3 mb-2">
                          <IconComponent className="h-6 w-6 text-yellow-600 dark:text-yellow-400" />
                          <h3 className="font-semibold text-gray-900 dark:text-gray-100">{achievement.title}</h3>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">{achievement.description}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-500">{achievement.date}</p>
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Upcoming Events */}
            <Card className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl border border-white/20 dark:border-gray-700/20 shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-gray-900 dark:text-gray-100">
                  <Calendar className="h-5 w-5 text-purple-500" />
                  Upcoming Events
                </CardTitle>
                <CardDescription>Important dates and events to remember</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {studentData.upcomingEvents.map((event: any) => (
                    <div key={event.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200 cursor-pointer">
                      <div className="flex items-center gap-3">
                        <div className={`w-2 h-2 rounded-full ${
                          event.priority === 'high' ? 'bg-red-500' : 
                          event.priority === 'medium' ? 'bg-yellow-500' : 'bg-green-500'
                        }`} />
                        <div>
                          <p className="font-medium text-gray-900 dark:text-gray-100">{event.title}</p>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{event.date}</p>
                        </div>
                      </div>
                      <Badge variant="outline" className={
                        event.type === 'academic' ? 'border-blue-500 text-blue-600 dark:text-blue-400' :
                        event.type === 'career' ? 'border-purple-500 text-purple-600 dark:text-purple-400' :
                        'border-green-500 text-green-600 dark:text-green-400'
                      }>
                        {event.type}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Courses Tab Content */}
          <TabsContent value="courses" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {studentData.enrolledCourses.map((course: any) => (
                <Card key={course.id} className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl border border-white/20 dark:border-gray-700/20 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 cursor-pointer" onClick={() => handleCourseClick(course)}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-gray-900 dark:text-gray-100">{course.name}</CardTitle>
                        <CardDescription className="flex items-center gap-2 mt-1">
                          <span className="font-medium">{course.code}</span>
                          <span>•</span>
                          <span>{course.credits} credits</span>
                        </CardDescription>
                        {course.description && (
                          <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">{course.description}</p>
                        )}
                      </div>
                      <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300">
                        {course.grade}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-gray-600 dark:text-gray-400">Instructor</p>
                        <p className="font-medium text-gray-900 dark:text-gray-100">{course.instructor}</p>
                      </div>
                      <div>
                        <p className="text-gray-600 dark:text-gray-400">Schedule</p>
                        <p className="font-medium text-gray-900 dark:text-gray-100">{course.schedule}</p>
                      </div>
                      <div>
                        <p className="text-gray-600 dark:text-gray-400">Room</p>
                        <p className="font-medium text-gray-900 dark:text-gray-100">{course.room}</p>
                      </div>
                      <div>
                        <p className="text-gray-600 dark:text-gray-400">Next Class</p>
                        <p className="font-medium text-gray-900 dark:text-gray-100">{course.nextClass}</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600 dark:text-gray-400">Progress</span>
                        <span className="font-medium text-gray-900 dark:text-gray-100">{course.progress}%</span>
                      </div>
                      <Progress value={course.progress} className="h-2" />
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Attendance</span>
                      <span className="font-medium text-gray-900 dark:text-gray-100">{course.attendance}%</span>
                    </div>
                    <div className="pt-2 border-t border-gray-200 dark:border-gray-700">
                      <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">{course.upcomingExam}</p>
                    </div>
                    <div className="flex gap-2 pt-2">
                      <Button variant="outline" size="sm" className="flex-1 hover:bg-blue-50 dark:hover:bg-blue-900/20" onClick={(e) => { e.stopPropagation(); handleCourseAction(course, 'materials'); }}>
                        <BookOpen className="h-4 w-4 mr-1" />
                        Materials
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1 hover:bg-green-50 dark:hover:bg-green-900/20" onClick={(e) => { e.stopPropagation(); handleCourseAction(course, 'grades'); }}>
                        <Award className="h-4 w-4 mr-1" />
                        Grades
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1 hover:bg-purple-50 dark:hover:bg-purple-900/20" onClick={(e) => { e.stopPropagation(); handleCourseAction(course, 'attendance'); }}>
                        <UserCheck className="h-4 w-4 mr-1" />
                        Attendance
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Assignments Tab Content */}
          <TabsContent value="assignments" className="space-y-6">
            <Card className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl border border-white/20 dark:border-gray-700/20 shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-gray-900 dark:text-gray-100">
                  <FileText className="h-5 w-5 text-orange-500" />
                  Assignments
                </CardTitle>
                <CardDescription>Track your assignment submissions and grades</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {studentData.assignmentsData.map((assignment: any) => (
                    <div key={assignment.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200 cursor-pointer" onClick={() => handleAssignmentClick(assignment)}>
                      <div className="flex-1">
                        <h3 className="font-medium text-gray-900 dark:text-gray-100">{assignment.title}</h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">{assignment.course}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-500">Due: {assignment.dueDate}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge className={
                          assignment.status === 'submitted' ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300' :
                          assignment.status === 'in-progress' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300' :
                          'bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-300'
                        }>
                          {assignment.status}
                        </Badge>
                        {assignment.grade && (
                          <Badge className="bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-300">
                            {assignment.grade}
                          </Badge>
                        )}
                        <div className="flex gap-1">
                          <Button variant="outline" size="sm" className="hover:bg-blue-50 dark:hover:bg-blue-900/20 cursor-pointer" onClick={(e) => { e.stopPropagation(); handleAssignmentAction(assignment, 'view'); }}>
                            <Eye className="h-4 w-4" />
                          </Button>
                          {assignment.status !== 'submitted' && (
                            <Button variant="outline" size="sm" className="hover:bg-green-50 dark:hover:bg-green-900/20 cursor-pointer" onClick={(e) => { e.stopPropagation(); handleAssignmentAction(assignment, 'submit'); }}>
                              <Upload className="h-4 w-4" />
                            </Button>
                          )}
                          {assignment.status === 'submitted' && (
                            <Button variant="outline" size="sm" className="hover:bg-purple-50 dark:hover:bg-purple-900/20 cursor-pointer" onClick={(e) => { e.stopPropagation(); handleAssignmentAction(assignment, 'edit'); }}>
                              <Edit className="h-4 w-4" />
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Schedule Tab Content */}
          <TabsContent value="schedule" className="space-y-6">
            <Card className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl border border-white/20 dark:border-gray-700/20 shadow-xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-gray-900 dark:text-gray-100">
                  <Calendar className="h-5 w-5 text-pink-500" />
                  Study Schedule
                </CardTitle>
                <CardDescription>Your daily academic schedule</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {studentData.studySchedule.map((item: any) => (
                    <div key={item.id} className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200 cursor-pointer" onClick={() => alert(`Schedule details for ${item.course}: ${item.activity} at ${item.time} in ${item.room}`)}>
                      <div className="flex items-center gap-4">
                        <div className="w-2 h-12 bg-gradient-to-b from-pink-500 to-purple-500 rounded-full"></div>
                        <div>
                          <h3 className="font-medium text-gray-900 dark:text-gray-100">{item.course}</h3>
                          <p className="text-sm text-gray-600 dark:text-gray-400">{item.activity}</p>
                          <p className="text-sm text-gray-500 dark:text-gray-500">{item.room}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-gray-900 dark:text-gray-100">{item.time}</p>
                        <Button variant="outline" size="sm" className="mt-1 hover:bg-blue-50 dark:hover:bg-blue-900/20">
                          <Calendar className="h-4 w-4 mr-1" />
                          View Details
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Course Details Modal */}
        {showCourseDetails && selectedCourse && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">{selectedCourse.name}</h2>
                <Button variant="ghost" size="sm" onClick={() => setShowCourseDetails(false)}>
                  <X className="h-4 w-4" />
                </Button>
              </div>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Course Code</p>
                    <p className="font-medium text-gray-900 dark:text-gray-100">{selectedCourse.code}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Credits</p>
                    <p className="font-medium text-gray-900 dark:text-gray-100">{selectedCourse.credits}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Instructor</p>
                    <p className="font-medium text-gray-900 dark:text-gray-100">{selectedCourse.instructor}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Room</p>
                    <p className="font-medium text-gray-900 dark:text-gray-100">{selectedCourse.room}</p>
                  </div>
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Schedule</p>
                  <p className="font-medium text-gray-900 dark:text-gray-100">{selectedCourse.schedule}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Description</p>
                  <p className="text-gray-900 dark:text-gray-100">{selectedCourse.description || 'No description available'}</p>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Progress</span>
                    <span className="font-medium text-gray-900 dark:text-gray-100">{selectedCourse.progress}%</span>
                  </div>
                  <Progress value={selectedCourse.progress} className="h-2" />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Current Grade</span>
                  <Badge className="bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300">
                    {selectedCourse.grade}
                  </Badge>
                </div>
                <div className="flex gap-2 pt-4">
                  <Button className="flex-1" onClick={() => handleCourseAction(selectedCourse, 'materials')}>
                    <BookOpen className="h-4 w-4 mr-2" />
                    Course Materials
                  </Button>
                  <Button variant="outline" className="flex-1" onClick={() => handleCourseAction(selectedCourse, 'grades')}>
                    <Award className="h-4 w-4 mr-2" />
                    View Grades
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Assignment Details Modal */}
        {showAssignmentDetails && selectedAssignment && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-gray-800 rounded-xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">{selectedAssignment.title}</h2>
                <Button variant="ghost" size="sm" onClick={() => setShowAssignmentDetails(false)}>
                  <X className="h-4 w-4" />
                </Button>
              </div>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Course</p>
                    <p className="font-medium text-gray-900 dark:text-gray-100">{selectedAssignment.course}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Due Date</p>
                    <p className="font-medium text-gray-900 dark:text-gray-100">{selectedAssignment.dueDate}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Status</p>
                    <Badge className={
                      selectedAssignment.status === 'submitted' ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-300' :
                      selectedAssignment.status === 'in-progress' ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/20 dark:text-blue-300' :
                      'bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-300'
                    }>
                      {selectedAssignment.status}
                    </Badge>
                  </div>
                  {selectedAssignment.grade && (
                    <div>
                      <p className="text-sm text-gray-600 dark:text-gray-400">Grade</p>
                      <Badge className="bg-purple-100 text-purple-800 dark:bg-purple-900/20 dark:text-purple-300">
                        {selectedAssignment.grade}
                      </Badge>
                    </div>
                  )}
                </div>
                <div className="pt-4">
                  <h3 className="font-medium text-gray-900 dark:text-gray-100 mb-2">Assignment Description</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    This is a detailed assignment description. In a real application, this would contain the full assignment requirements, 
                    instructions, and any additional resources needed to complete the assignment.
                  </p>
                </div>
                <div className="flex gap-2 pt-4">
                  {selectedAssignment.status !== 'submitted' && (
                    <>
                      <Button className="flex-1" onClick={() => handleAssignmentAction(selectedAssignment, 'view')}>
                        <Eye className="h-4 w-4 mr-2" />
                        View Assignment
                      </Button>
                      <Button variant="outline" className="flex-1" onClick={() => handleAssignmentAction(selectedAssignment, 'submit')}>
                        <Upload className="h-4 w-4 mr-2" />
                        Submit Work
                      </Button>
                    </>
                  )}
                  {selectedAssignment.status === 'submitted' && (
                    <>
                      <Button className="flex-1" onClick={() => handleAssignmentAction(selectedAssignment, 'view')}>
                        <Eye className="h-4 w-4 mr-2" />
                        View Submission
                      </Button>
                      <Button variant="outline" className="flex-1" onClick={() => handleAssignmentAction(selectedAssignment, 'edit')}>
                        <Edit className="h-4 w-4 mr-2" />
                        Edit Submission
                      </Button>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
