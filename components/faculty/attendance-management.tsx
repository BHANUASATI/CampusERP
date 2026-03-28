"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, LineChart, Line } from "recharts"
import { UserCheck, Calendar, TrendingUp, Download, Save } from "lucide-react"

export function AttendanceManagement() {
  const [selectedClass, setSelectedClass] = useState("")
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split("T")[0])

  const classes = [
    { id: "ds", name: "Data Structures", students: 45 },
    { id: "db", name: "Database Systems", students: 38 },
    { id: "web", name: "Web Development", students: 42 },
  ]

  const students = [
    { id: 1, name: "John Doe", rollNo: "CS001", present: true },
    { id: 2, name: "Jane Smith", rollNo: "CS002", present: true },
    { id: 3, name: "Mike Johnson", rollNo: "CS003", present: false },
    { id: 4, name: "Sarah Wilson", rollNo: "CS004", present: true },
    { id: 5, name: "David Brown", rollNo: "CS005", present: false },
  ]

  const attendanceStats = [
    { date: "Jan 1", attendance: 85 },
    { date: "Jan 2", attendance: 88 },
    { date: "Jan 3", attendance: 82 },
    { date: "Jan 4", attendance: 90 },
    { date: "Jan 5", attendance: 87 },
  ]

  const classAttendance = [
    { class: "DS", attendance: 87 },
    { class: "DB", attendance: 82 },
    { class: "Web", attendance: 90 },
  ]

  const [attendanceData, setAttendanceData] = useState(students)

  const toggleAttendance = (studentId: number) => {
    setAttendanceData((prev) =>
      prev.map((student) => (student.id === studentId ? { ...student, present: !student.present } : student)),
    )
  }

  const saveAttendance = () => {
    console.log("Saving attendance for", selectedClass, "on", selectedDate, attendanceData)
  }

  const presentCount = attendanceData.filter((s) => s.present).length
  const attendancePercentage = Math.round((presentCount / attendanceData.length) * 100)

  return (
    <div className="space-y-6">
      <div className="glass-card p-6 rounded-xl glow-effect">
        <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
          <UserCheck className="h-8 w-8" />
          Attendance Management
        </h1>
        <p className="text-white/80">Mark attendance and track student participation.</p>
      </div>

      <Tabs defaultValue="mark" className="space-y-6">
        <TabsList className="bg-white/10 border border-white/20">
          <TabsTrigger value="mark" className="text-white data-[state=active]:bg-white/20">
            Mark Attendance
          </TabsTrigger>
          <TabsTrigger value="reports" className="text-white data-[state=active]:bg-white/20">
            Reports
          </TabsTrigger>
          <TabsTrigger value="analytics" className="text-white data-[state=active]:bg-white/20">
            Analytics
          </TabsTrigger>
        </TabsList>

        <TabsContent value="mark" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Class Selection */}
            <Card className="glass-card border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Select Class</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label className="text-white/90 text-sm">Class</label>
                  <Select value={selectedClass} onValueChange={setSelectedClass}>
                    <SelectTrigger className="bg-white/10 border-white/20 text-white">
                      <SelectValue placeholder="Select a class" />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-900/90 border-slate-700">
                      {classes.map((cls) => (
                        <SelectItem key={cls.id} value={cls.id} className="text-white hover:bg-white/10">
                          {cls.name} ({cls.students} students)
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label className="text-white/90 text-sm">Date</label>
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full p-2 bg-white/10 border border-white/20 rounded-md text-white"
                  />
                </div>

                {selectedClass && (
                  <div className="bg-white/5 rounded-lg p-4">
                    <p className="text-white/80 text-sm">Today's Attendance</p>
                    <p className="text-2xl font-bold text-white">{attendancePercentage}%</p>
                    <p className="text-white/60 text-sm">
                      {presentCount}/{attendanceData.length} present
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Student List */}
            <Card className="glass-card border-white/20 lg:col-span-2">
              <CardHeader>
                <CardTitle className="text-white">Student Attendance</CardTitle>
                <CardDescription className="text-white/60">
                  {selectedClass
                    ? `Mark attendance for ${classes.find((c) => c.id === selectedClass)?.name}`
                    : "Select a class to mark attendance"}
                </CardDescription>
              </CardHeader>
              <CardContent>
                {selectedClass ? (
                  <div className="space-y-4">
                    <div className="space-y-3">
                      {attendanceData.map((student) => (
                        <div key={student.id} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                          <div className="flex items-center gap-3">
                            <Checkbox
                              checked={student.present}
                              onCheckedChange={() => toggleAttendance(student.id)}
                              className="border-white/40 data-[state=checked]:bg-green-500 data-[state=checked]:border-green-500"
                            />
                            <div>
                              <p className="text-white font-medium">{student.name}</p>
                              <p className="text-white/60 text-sm">{student.rollNo}</p>
                            </div>
                          </div>
                          <Badge
                            variant={student.present ? "default" : "destructive"}
                            className={
                              student.present ? "bg-green-500/20 text-green-300" : "bg-red-500/20 text-red-300"
                            }
                          >
                            {student.present ? "Present" : "Absent"}
                          </Badge>
                        </div>
                      ))}
                    </div>

                    <div className="flex gap-4 pt-4 border-t border-white/20">
                      <Button
                        onClick={saveAttendance}
                        className="gradient-bg hover:scale-105 transition-all duration-300"
                      >
                        <Save className="h-4 w-4 mr-2" />
                        Save Attendance
                      </Button>
                      <Button variant="outline" className="border-white/20 text-white hover:bg-white/10 bg-transparent">
                        <Download className="h-4 w-4 mr-2" />
                        Export
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Calendar className="h-12 w-12 text-white/40 mx-auto mb-4" />
                    <p className="text-white/60">Select a class to start marking attendance</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="reports" className="space-y-6">
          <Card className="glass-card border-white/20">
            <CardHeader>
              <CardTitle className="text-white">Attendance Reports</CardTitle>
              <CardDescription className="text-white/60">Generate and download attendance reports</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {classes.map((cls) => (
                  <div key={cls.id} className="bg-white/5 rounded-lg p-4">
                    <h3 className="text-white font-medium mb-2">{cls.name}</h3>
                    <p className="text-white/60 text-sm mb-4">{cls.students} students</p>
                    <div className="space-y-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full border-white/20 text-white hover:bg-white/10 bg-transparent"
                      >
                        Weekly Report
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="w-full border-white/20 text-white hover:bg-white/10 bg-transparent"
                      >
                        Monthly Report
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="glass-card border-white/20">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Attendance Trend
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={attendanceStats}>
                      <XAxis dataKey="date" tick={{ fill: "white", fontSize: 12 }} />
                      <YAxis tick={{ fill: "white", fontSize: 12 }} />
                      <Line type="monotone" dataKey="attendance" stroke="#3b82f6" strokeWidth={2} />
                      <ChartTooltip content={<ChartTooltipContent />} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card className="glass-card border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Class Comparison</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={classAttendance}>
                      <XAxis dataKey="class" tick={{ fill: "white", fontSize: 12 }} />
                      <YAxis tick={{ fill: "white", fontSize: 12 }} />
                      <Bar dataKey="attendance" fill="#be123c" radius={[4, 4, 0, 0]} />
                      <ChartTooltip content={<ChartTooltipContent />} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
