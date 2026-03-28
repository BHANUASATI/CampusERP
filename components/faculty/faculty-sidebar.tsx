"use client"

import { Button } from "@/components/ui/button"
import { useAuth } from "@/lib/auth"
import {
  LayoutDashboard,
  BookOpen,
  Users,
  UserCheck,
  FileText,
  MessageSquare,
  HelpCircle,
  FolderOpen,
  Settings,
  LogOut,
  GraduationCap,
} from "lucide-react"

interface FacultySidebarProps {
  activeTab: string
  setActiveTab: (tab: string) => void
}

export function FacultySidebar({ activeTab, setActiveTab }: FacultySidebarProps) {
  const { logout, user } = useAuth()

  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "courses", label: "My Courses", icon: BookOpen },
    { id: "classes", label: "Class Management", icon: Users },
    { id: "attendance", label: "Attendance", icon: UserCheck },
    { id: "examination", label: "Examination", icon: FileText },
    { id: "communication", label: "Communication", icon: MessageSquare },
    { id: "doubts", label: "Doubt Corner", icon: HelpCircle },
    { id: "resources", label: "Resources", icon: FolderOpen },
    { id: "settings", label: "Settings", icon: Settings },
  ]

  return (
    <div className="fixed left-0 top-0 h-full w-64 glass-card border-r border-white/20 p-6 z-50">
      {/* Logo/Header */}
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 gradient-bg rounded-lg flex items-center justify-center">
          <GraduationCap className="h-6 w-6 text-white" />
        </div>
        <div>
          <h2 className="text-white font-bold text-lg">Faculty Portal</h2>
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
        <div className="bg-white/5 rounded-lg p-4 mb-4">
          <p className="text-white/80 text-sm">Department</p>
          <p className="text-white font-medium">{user?.department || "Computer Science"}</p>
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
