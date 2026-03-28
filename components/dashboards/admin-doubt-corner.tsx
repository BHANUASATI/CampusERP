"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { HelpCircle, MessageCircle, Clock, CheckCircle, AlertTriangle, Filter, Eye } from "lucide-react"

export function AdminDoubtCorner() {
  const [filterStatus, setFilterStatus] = useState("all")
  const [filterSubject, setFilterSubject] = useState("all")

  const doubts = [
    {
      id: 1,
      student: "John Doe",
      faculty: "Dr. Smith",
      subject: "Data Structures",
      title: "Binary Tree Traversal",
      status: "pending",
      priority: "high",
      submittedDate: "2024-01-10",
      responseTime: "2 days",
    },
    {
      id: 2,
      student: "Jane Smith",
      faculty: "Dr. Johnson",
      subject: "Database Systems",
      title: "SQL Joins Confusion",
      status: "in-progress",
      priority: "medium",
      submittedDate: "2024-01-09",
      responseTime: "1 day",
    },
    {
      id: 3,
      student: "Mike Johnson",
      faculty: "Dr. Brown",
      subject: "Web Development",
      title: "React State Management",
      status: "resolved",
      priority: "low",
      submittedDate: "2024-01-08",
      responseTime: "4 hours",
    },
    {
      id: 4,
      student: "Sarah Wilson",
      faculty: "Dr. Smith",
      subject: "Data Structures",
      title: "Graph Algorithms",
      status: "escalated",
      priority: "urgent",
      submittedDate: "2024-01-07",
      responseTime: "5 days",
    },
  ]

  const subjects = ["Data Structures", "Database Systems", "Web Development", "Machine Learning"]

  const filteredDoubts = doubts.filter((doubt) => {
    const matchesStatus = filterStatus === "all" || doubt.status === filterStatus
    const matchesSubject = filterSubject === "all" || doubt.subject === filterSubject
    return matchesStatus && matchesSubject
  })

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      pending: { color: "bg-yellow-500/20 text-yellow-300", icon: Clock },
      "in-progress": { color: "bg-blue-500/20 text-blue-300", icon: MessageCircle },
      resolved: { color: "bg-green-500/20 text-green-300", icon: CheckCircle },
      escalated: { color: "bg-red-500/20 text-red-300", icon: AlertTriangle },
    }
    const config = statusConfig[status as keyof typeof statusConfig]
    const Icon = config.icon
    return (
      <Badge variant="outline" className={config.color}>
        <Icon className="h-3 w-3 mr-1" />
        {status}
      </Badge>
    )
  }

  const getPriorityBadge = (priority: string) => {
    const priorityColors = {
      urgent: "bg-red-500/20 text-red-300 border-red-400",
      high: "bg-orange-500/20 text-orange-300 border-orange-400",
      medium: "bg-yellow-500/20 text-yellow-300 border-yellow-400",
      low: "bg-green-500/20 text-green-300 border-green-400",
    }
    return (
      <Badge variant="outline" className={priorityColors[priority as keyof typeof priorityColors]}>
        {priority}
      </Badge>
    )
  }

  const stats = {
    total: doubts.length,
    pending: doubts.filter((d) => d.status === "pending").length,
    inProgress: doubts.filter((d) => d.status === "in-progress").length,
    resolved: doubts.filter((d) => d.status === "resolved").length,
    escalated: doubts.filter((d) => d.status === "escalated").length,
  }

  return (
    <div className="space-y-6">
      <div className="glass-card p-6 rounded-xl glow-effect">
        <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
          <HelpCircle className="h-8 w-8" />
          Doubt Corner - Admin View
        </h1>
        <p className="text-white/80">Monitor doubt progress and faculty response efficiency.</p>
      </div>

      {/* Statistics Overview */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card className="glass-card border-white/20">
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-white">{stats.total}</p>
            <p className="text-white/60 text-sm">Total Doubts</p>
          </CardContent>
        </Card>
        <Card className="glass-card border-white/20">
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-yellow-400">{stats.pending}</p>
            <p className="text-white/60 text-sm">Pending</p>
          </CardContent>
        </Card>
        <Card className="glass-card border-white/20">
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-blue-400">{stats.inProgress}</p>
            <p className="text-white/60 text-sm">In Progress</p>
          </CardContent>
        </Card>
        <Card className="glass-card border-white/20">
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-green-400">{stats.resolved}</p>
            <p className="text-white/60 text-sm">Resolved</p>
          </CardContent>
        </Card>
        <Card className="glass-card border-white/20">
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-red-400">{stats.escalated}</p>
            <p className="text-white/60 text-sm">Escalated</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="glass-card border-white/20">
        <CardContent className="p-4">
          <div className="flex items-center gap-4">
            <Filter className="h-5 w-5 text-white/60" />
            <Select value={filterStatus} onValueChange={setFilterStatus}>
              <SelectTrigger className="w-48 bg-white/10 border-white/20 text-white">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent className="bg-slate-900/90 border-slate-700">
                <SelectItem value="all" className="text-white hover:bg-white/10">
                  All Status
                </SelectItem>
                <SelectItem value="pending" className="text-white hover:bg-white/10">
                  Pending
                </SelectItem>
                <SelectItem value="in-progress" className="text-white hover:bg-white/10">
                  In Progress
                </SelectItem>
                <SelectItem value="resolved" className="text-white hover:bg-white/10">
                  Resolved
                </SelectItem>
                <SelectItem value="escalated" className="text-white hover:bg-white/10">
                  Escalated
                </SelectItem>
              </SelectContent>
            </Select>

            <Select value={filterSubject} onValueChange={setFilterSubject}>
              <SelectTrigger className="w-48 bg-white/10 border-white/20 text-white">
                <SelectValue placeholder="Filter by subject" />
              </SelectTrigger>
              <SelectContent className="bg-slate-900/90 border-slate-700">
                <SelectItem value="all" className="text-white hover:bg-white/10">
                  All Subjects
                </SelectItem>
                {subjects.map((subject) => (
                  <SelectItem key={subject} value={subject} className="text-white hover:bg-white/10">
                    {subject}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Doubts List */}
      <Card className="glass-card border-white/20">
        <CardHeader>
          <CardTitle className="text-white">Doubt Management ({filteredDoubts.length})</CardTitle>
          <CardDescription className="text-white/60">Monitor and track all student doubts</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredDoubts.map((doubt) => (
              <div key={doubt.id} className="p-4 bg-white/5 rounded-lg">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-white font-medium">{doubt.title}</h3>
                    <p className="text-white/60 text-sm">
                      {doubt.student} → {doubt.faculty} • {doubt.subject}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    {getStatusBadge(doubt.status)}
                    {getPriorityBadge(doubt.priority)}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
                  <div>
                    <p className="text-white/60 text-xs">Submitted</p>
                    <p className="text-white text-sm">{doubt.submittedDate}</p>
                  </div>
                  <div>
                    <p className="text-white/60 text-xs">Response Time</p>
                    <p className="text-white text-sm">{doubt.responseTime}</p>
                  </div>
                  <div>
                    <p className="text-white/60 text-xs">Faculty</p>
                    <p className="text-white text-sm">{doubt.faculty}</p>
                  </div>
                  <div>
                    <p className="text-white/60 text-xs">Priority</p>
                    <p className="text-white text-sm capitalize">{doubt.priority}</p>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-white/20 text-white hover:bg-white/10 bg-transparent"
                  >
                    <Eye className="h-4 w-4 mr-2" />
                    View Details
                  </Button>
                  {doubt.status === "escalated" && (
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-red-400 text-red-300 hover:bg-red-500/20 bg-transparent"
                    >
                      <AlertTriangle className="h-4 w-4 mr-2" />
                      Urgent Action
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
