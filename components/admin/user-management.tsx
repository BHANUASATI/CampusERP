"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Users, Plus, Search, Filter, Edit, Trash2, UserPlus } from "lucide-react"

export function UserManagement() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterRole, setFilterRole] = useState("all")
  const [newUser, setNewUser] = useState({
    name: "",
    email: "",
    role: "student",
    course: "",
    department: "",
  })

  const users = [
    {
      id: 1,
      name: "John Doe",
      email: "john.doe@example.com",
      role: "student",
      course: "Computer Science",
      joinDate: "2024-01-15",
      status: "active",
    },
    {
      id: 2,
      name: "Dr. Jane Smith",
      email: "jane.smith@example.com",
      role: "faculty",
      department: "Computer Science",
      joinDate: "2023-08-01",
      status: "active",
    },
    {
      id: 3,
      name: "Mike Johnson",
      email: "mike.johnson@example.com",
      role: "student",
      course: "Information Technology",
      joinDate: "2024-01-10",
      status: "inactive",
    },
    {
      id: 4,
      name: "Admin User",
      email: "admin@example.com",
      role: "admin",
      joinDate: "2023-01-01",
      status: "active",
    },
  ]

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesRole = filterRole === "all" || user.role === filterRole
    return matchesSearch && matchesRole
  })

  const handleAddUser = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Adding user:", newUser)
    setNewUser({ name: "", email: "", role: "student", course: "", department: "" })
  }

  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case "admin":
        return "bg-red-500/20 text-red-300"
      case "faculty":
        return "bg-blue-500/20 text-blue-300"
      case "student":
        return "bg-green-500/20 text-green-300"
      default:
        return "bg-gray-500/20 text-gray-300"
    }
  }

  const getStatusBadgeColor = (status: string) => {
    return status === "active" ? "bg-green-500/20 text-green-300" : "bg-red-500/20 text-red-300"
  }

  return (
    <div className="space-y-6">
      <div className="glass-card p-6 rounded-xl glow-effect">
        <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
          <Users className="h-8 w-8" />
          User Management
        </h1>
        <p className="text-white/80">Add, remove, and manage students, faculty, and admin users.</p>
      </div>

      <Tabs defaultValue="users" className="space-y-6">
        <TabsList className="bg-white/10 border border-white/20">
          <TabsTrigger value="users" className="text-white data-[state=active]:bg-white/20">
            All Users
          </TabsTrigger>
          <TabsTrigger value="add" className="text-white data-[state=active]:bg-white/20">
            Add User
          </TabsTrigger>
          <TabsTrigger value="bulk" className="text-white data-[state=active]:bg-white/20">
            Bulk Import
          </TabsTrigger>
        </TabsList>

        <TabsContent value="users" className="space-y-6">
          {/* Search and Filter */}
          <Card className="glass-card border-white/20">
            <CardContent className="p-4">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-white/60" />
                  <Input
                    placeholder="Search users..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 bg-white/10 border-white/20 text-white placeholder:text-white/60"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <Filter className="h-4 w-4 text-white/60" />
                  <Select value={filterRole} onValueChange={setFilterRole}>
                    <SelectTrigger className="w-40 bg-white/10 border-white/20 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-900/90 border-slate-700">
                      <SelectItem value="all" className="text-white hover:bg-white/10">
                        All Roles
                      </SelectItem>
                      <SelectItem value="student" className="text-white hover:bg-white/10">
                        Students
                      </SelectItem>
                      <SelectItem value="faculty" className="text-white hover:bg-white/10">
                        Faculty
                      </SelectItem>
                      <SelectItem value="admin" className="text-white hover:bg-white/10">
                        Admins
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Users List */}
          <Card className="glass-card border-white/20">
            <CardHeader>
              <CardTitle className="text-white">Users ({filteredUsers.length})</CardTitle>
              <CardDescription className="text-white/60">Manage all system users</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredUsers.map((user) => (
                  <div key={user.id} className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                        <span className="text-white font-medium">{user.name.charAt(0)}</span>
                      </div>
                      <div>
                        <p className="text-white font-medium">{user.name}</p>
                        <p className="text-white/60 text-sm">{user.email}</p>
                        <p className="text-white/60 text-xs">
                          {user.role === "student" && user.course}
                          {user.role === "faculty" && user.department}
                          {user.role === "admin" && "System Administrator"}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <Badge variant="outline" className={getRoleBadgeColor(user.role)}>
                          {user.role}
                        </Badge>
                        <Badge variant="outline" className={`mt-1 ${getStatusBadgeColor(user.status)}`}>
                          {user.status}
                        </Badge>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          className="border-white/20 text-white hover:bg-white/10 bg-transparent"
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="border-red-400 text-red-300 hover:bg-red-500/20 bg-transparent"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="add" className="space-y-6">
          <Card className="glass-card border-white/20">
            <CardHeader>
              <CardTitle className="text-white">Add New User</CardTitle>
              <CardDescription className="text-white/60">Create a new user account</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleAddUser} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-white/90">
                      Full Name
                    </Label>
                    <Input
                      id="name"
                      placeholder="Enter full name"
                      value={newUser.name}
                      onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/60"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-white/90">
                      Email Address
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="Enter email address"
                      value={newUser.email}
                      onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/60"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="role" className="text-white/90">
                      Role
                    </Label>
                    <Select value={newUser.role} onValueChange={(value) => setNewUser({ ...newUser, role: value })}>
                      <SelectTrigger className="bg-white/10 border-white/20 text-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="bg-slate-900/90 border-slate-700">
                        <SelectItem value="student" className="text-white hover:bg-white/10">
                          Student
                        </SelectItem>
                        <SelectItem value="faculty" className="text-white hover:bg-white/10">
                          Faculty
                        </SelectItem>
                        <SelectItem value="admin" className="text-white hover:bg-white/10">
                          Admin
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {newUser.role === "student" && (
                    <div className="space-y-2">
                      <Label htmlFor="course" className="text-white/90">
                        Course
                      </Label>
                      <Input
                        id="course"
                        placeholder="Enter course"
                        value={newUser.course}
                        onChange={(e) => setNewUser({ ...newUser, course: e.target.value })}
                        className="bg-white/10 border-white/20 text-white placeholder:text-white/60"
                        required
                      />
                    </div>
                  )}

                  {newUser.role === "faculty" && (
                    <div className="space-y-2">
                      <Label htmlFor="department" className="text-white/90">
                        Department
                      </Label>
                      <Input
                        id="department"
                        placeholder="Enter department"
                        value={newUser.department}
                        onChange={(e) => setNewUser({ ...newUser, department: e.target.value })}
                        className="bg-white/10 border-white/20 text-white placeholder:text-white/60"
                        required
                      />
                    </div>
                  )}
                </div>

                <Button type="submit" className="w-full gradient-bg hover:scale-105 transition-all duration-300">
                  <UserPlus className="h-4 w-4 mr-2" />
                  Add User
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="bulk" className="space-y-6">
          <Card className="glass-card border-white/20">
            <CardHeader>
              <CardTitle className="text-white">Bulk Import Users</CardTitle>
              <CardDescription className="text-white/60">Import multiple users from CSV file</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8">
                <Plus className="h-12 w-12 text-white/40 mx-auto mb-4" />
                <p className="text-white/60 mb-4">Upload a CSV file to import multiple users at once</p>
                <Button variant="outline" className="border-white/20 text-white hover:bg-white/10 bg-transparent">
                  Choose File
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
