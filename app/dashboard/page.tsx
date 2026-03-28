"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import AdminDashboard from "@/components/dashboards/admin-dashboard"
import FacultyDashboard from "@/components/dashboards/faculty-dashboard"
import StudentDashboard from "@/components/dashboards/student-dashboard"
import { Button } from "@/components/ui/button"
import { LogOut } from "lucide-react"
import { useToast } from "@/hooks/use-toast"
import { useAuth } from "@/lib/auth"

export default function DashboardPage() {
  const [userRole, setUserRole] = useState<string | null>(null)
  const [userEmail, setUserEmail] = useState<string | null>(null)
  const router = useRouter()
  const { toast } = useToast()
  const { user, logout } = useAuth()

  useEffect(() => {
    // Try to get user from auth context first
    if (user) {
      setUserRole(user.role)
      setUserEmail(user.email)
      return
    }

    // Fallback to localStorage for backward compatibility
    const role = localStorage.getItem("userRole")
    const email = localStorage.getItem("userEmail")

    // If no auth data, set default student role for testing
    if (!role || !email) {
      console.log('No user found, setting default student role')
      setUserRole("student")
      setUserEmail("student@test.com")
      return
    }

    setUserRole(role)
    setUserEmail(email)
  }, [user, router])

  const handleLogout = () => {
    logout()
    toast({
      title: "Logged out",
      description: "You have been successfully logged out",
    })
    router.push("/")
  }

  if (!userRole) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    )
  }

  const renderDashboard = () => {
    switch (userRole) {
      case "admin":
        return <AdminDashboard />
      case "faculty":
        return <FacultyDashboard />
      case "student":
        return <StudentDashboard />
      default:
        return <div>Invalid role</div>
    }
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Dashboard Content */}
      <main className="campus-erp-transition">{renderDashboard()}</main>
    </div>
  )
}
