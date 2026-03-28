"use client"

import { Button } from "@/components/ui/button"
import { useAuth } from "@/lib/auth"
import {
  LayoutDashboard,
  User,
  Calendar,
  BookOpen,
  DollarSign,
  Library,
  Bell,
  HelpCircle,
  LogOut,
  GraduationCap,
} from "lucide-react"

interface StudentSidebarProps {
  activeTab: string
  setActiveTab: (tab: string) => void
}

export function StudentSidebar({ activeTab, setActiveTab }: StudentSidebarProps) {
  const { logout, user } = useAuth()

  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "profile", label: "My Profile", icon: User },
    { id: "timetable", label: "Timetable", icon: Calendar },
    { id: "results", label: "Exam Results", icon: BookOpen },
    { id: "finances", label: "Finances", icon: DollarSign },
    { id: "library", label: "Library", icon: Library },
    { id: "notices", label: "Notices & Events", icon: Bell },
    { id: "doubts", label: "Doubt Corner", icon: HelpCircle },
  ]

  return (
    <div className="fixed left-0 top-0 h-full w-64 glass-card border-r border-white/20 p-6 z-50">
      {/* Logo/Header */}
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 gradient-bg rounded-lg flex items-center justify-center">
          <GraduationCap className="h-6 w-6 text-white" />
        </div>
        <div>
          <h2 className="text-white font-bold text-lg">Student Portal</h2>
          <p className="text-white/60 text-sm">{user?.name}</p>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="space-y-2 mb-8">
        {menuItems.map((item) => {
          const Icon = item.icon
          return (
            <Button
              key={item.id}
              variant={activeTab === item.id ? "default" : "ghost"}
              className={`w-full justify-start text-left ${
                activeTab === item.id
                  ? "gradient-bg text-white glow-effect"
                  : "text-white/80 hover:text-white hover:bg-white/10"
              }`}
              onClick={() => setActiveTab(item.id)}
            >
              <Icon className="h-4 w-4 mr-3" />
              {item.label}
            </Button>
          )
        })}
      </nav>

      {/* User Info & Logout */}
      <div className="absolute bottom-6 left-6 right-6">
        <div className="bg-slate-800/80 rounded-lg p-4 mb-4 border border-white/10">
          <p className="text-white/90 text-sm">Course</p>
          <p className="text-white font-medium">{user?.course || "Computer Science"}</p>
        </div>
        <Button
          variant="outline"
          className="w-full border-red-400 text-red-300 hover:bg-red-500/20 bg-transparent"
          onClick={logout}
        >
          <LogOut className="h-4 w-4 mr-2" />
          Logout
        </Button>
      </div>
    </div>
  )
}
