"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Activity, AlertCircle, CheckCircle, Info, Download, Filter, RefreshCw } from "lucide-react"

export function SystemLogs() {
  const [filterType, setFilterType] = useState("all")
  const [filterSeverity, setFilterSeverity] = useState("all")

  const logs = [
    {
      id: 1,
      timestamp: "2024-01-10 14:30:25",
      type: "authentication",
      severity: "info",
      message: "User login successful: john.doe@example.com",
      details: "IP: 192.168.1.100, Browser: Chrome",
    },
    {
      id: 2,
      timestamp: "2024-01-10 14:25:12",
      type: "system",
      severity: "warning",
      message: "High memory usage detected",
      details: "Memory usage: 85%, Threshold: 80%",
    },
    {
      id: 3,
      timestamp: "2024-01-10 14:20:08",
      type: "database",
      severity: "success",
      message: "Database backup completed successfully",
      details: "Backup size: 2.5GB, Duration: 15 minutes",
    },
    {
      id: 4,
      timestamp: "2024-01-10 14:15:45",
      type: "payment",
      severity: "info",
      message: "Payment processed: ₹50,000",
      details: "Student: Jane Smith, Method: UPI, Transaction ID: TXN123456",
    },
    {
      id: 5,
      timestamp: "2024-01-10 14:10:33",
      type: "security",
      severity: "error",
      message: "Failed login attempt detected",
      details: "IP: 203.0.113.1, Attempts: 5, Account: admin@example.com",
    },
    {
      id: 6,
      timestamp: "2024-01-10 14:05:21",
      type: "system",
      severity: "info",
      message: "Scheduled maintenance completed",
      details: "Services restarted, All systems operational",
    },
  ]

  const logTypes = ["authentication", "system", "database", "payment", "security"]
  const severityLevels = ["info", "success", "warning", "error"]

  const filteredLogs = logs.filter((log) => {
    const matchesType = filterType === "all" || log.type === filterType
    const matchesSeverity = filterSeverity === "all" || log.severity === filterSeverity
    return matchesType && matchesSeverity
  })

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case "error":
        return <AlertCircle className="h-4 w-4 text-red-400" />
      case "warning":
        return <AlertCircle className="h-4 w-4 text-yellow-400" />
      case "success":
        return <CheckCircle className="h-4 w-4 text-green-400" />
      default:
        return <Info className="h-4 w-4 text-blue-400" />
    }
  }

  const getSeverityBadge = (severity: string) => {
    const severityConfig = {
      error: "bg-red-500/20 text-red-300 border-red-400",
      warning: "bg-yellow-500/20 text-yellow-300 border-yellow-400",
      success: "bg-green-500/20 text-green-300 border-green-400",
      info: "bg-blue-500/20 text-blue-300 border-blue-400",
    }
    return (
      <Badge variant="outline" className={severityConfig[severity as keyof typeof severityConfig]}>
        {severity}
      </Badge>
    )
  }

  const getTypeBadge = (type: string) => {
    const typeColors = {
      authentication: "bg-purple-500/20 text-purple-300",
      system: "bg-blue-500/20 text-blue-300",
      database: "bg-green-500/20 text-green-300",
      payment: "bg-yellow-500/20 text-yellow-300",
      security: "bg-red-500/20 text-red-300",
    }
    return (
      <Badge variant="outline" className={typeColors[type as keyof typeof typeColors]}>
        {type}
      </Badge>
    )
  }

  const logStats = {
    total: logs.length,
    errors: logs.filter((l) => l.severity === "error").length,
    warnings: logs.filter((l) => l.severity === "warning").length,
    info: logs.filter((l) => l.severity === "info").length,
  }

  return (
    <div className="space-y-6">
      <div className="glass-card p-6 rounded-xl glow-effect">
        <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
          <Activity className="h-8 w-8" />
          System Logs
        </h1>
        <p className="text-white/80">Track admin activities and monitor system events.</p>
      </div>

      {/* Log Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="glass-card border-white/20">
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-white">{logStats.total}</p>
            <p className="text-white/60 text-sm">Total Logs</p>
          </CardContent>
        </Card>
        <Card className="glass-card border-white/20">
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-red-400">{logStats.errors}</p>
            <p className="text-white/60 text-sm">Errors</p>
          </CardContent>
        </Card>
        <Card className="glass-card border-white/20">
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-yellow-400">{logStats.warnings}</p>
            <p className="text-white/60 text-sm">Warnings</p>
          </CardContent>
        </Card>
        <Card className="glass-card border-white/20">
          <CardContent className="p-4 text-center">
            <p className="text-2xl font-bold text-blue-400">{logStats.info}</p>
            <p className="text-white/60 text-sm">Info</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Actions */}
      <Card className="glass-card border-white/20">
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <Filter className="h-5 w-5 text-white/60" />
              <Select value={filterType} onValueChange={setFilterType}>
                <SelectTrigger className="w-48 bg-white/10 border-white/20 text-white">
                  <SelectValue placeholder="Filter by type" />
                </SelectTrigger>
                <SelectContent className="bg-slate-900/90 border-slate-700">
                  <SelectItem value="all" className="text-white hover:bg-white/10">
                    All Types
                  </SelectItem>
                  {logTypes.map((type) => (
                    <SelectItem key={type} value={type} className="text-white hover:bg-white/10">
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={filterSeverity} onValueChange={setFilterSeverity}>
                <SelectTrigger className="w-48 bg-white/10 border-white/20 text-white">
                  <SelectValue placeholder="Filter by severity" />
                </SelectTrigger>
                <SelectContent className="bg-slate-900/90 border-slate-700">
                  <SelectItem value="all" className="text-white hover:bg-white/10">
                    All Severities
                  </SelectItem>
                  {severityLevels.map((severity) => (
                    <SelectItem key={severity} value={severity} className="text-white hover:bg-white/10">
                      {severity}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex gap-2">
              <Button variant="outline" className="border-white/20 text-white hover:bg-white/10 bg-transparent">
                <RefreshCw className="h-4 w-4 mr-2" />
                Refresh
              </Button>
              <Button variant="outline" className="border-white/20 text-white hover:bg-white/10 bg-transparent">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Logs List */}
      <Card className="glass-card border-white/20">
        <CardHeader>
          <CardTitle className="text-white">System Activity Logs ({filteredLogs.length})</CardTitle>
          <CardDescription className="text-white/60">Real-time system events and admin activities</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {filteredLogs.map((log) => (
              <div key={log.id} className="p-4 bg-white/5 rounded-lg border-l-4 border-l-blue-500">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-3">
                    {getSeverityIcon(log.severity)}
                    <div>
                      <p className="text-white font-medium">{log.message}</p>
                      <p className="text-white/60 text-sm">{log.timestamp}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    {getTypeBadge(log.type)}
                    {getSeverityBadge(log.severity)}
                  </div>
                </div>
                {log.details && (
                  <div className="mt-3 p-3 bg-white/5 rounded-lg">
                    <p className="text-white/80 text-sm">{log.details}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
