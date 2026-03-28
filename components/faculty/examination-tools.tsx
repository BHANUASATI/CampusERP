"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ChartTooltip, ChartTooltipContent } from "@/components/ui/chart"
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, PieChart, Pie, Cell } from "recharts"
import { FileText, Upload, BarChart3, Award, Calendar, Users } from "lucide-react"

export function ExaminationTools() {
  const [newExam, setNewExam] = useState({
    title: "",
    subject: "",
    date: "",
    duration: "",
    totalMarks: "",
    instructions: "",
  })

  const exams = [
    {
      id: 1,
      title: "Mid-term Examination",
      subject: "Data Structures",
      date: "2024-01-15",
      duration: "3 hours",
      totalMarks: 100,
      status: "upcoming",
      enrolled: 45,
    },
    {
      id: 2,
      title: "Unit Test 1",
      subject: "Database Systems",
      date: "2024-01-10",
      duration: "2 hours",
      totalMarks: 50,
      status: "completed",
      enrolled: 38,
      avgScore: 42,
    },
  ]

  const gradeDistribution = [
    { grade: "A+", count: 8, color: "#22c55e" },
    { grade: "A", count: 12, color: "#3b82f6" },
    { grade: "B+", count: 10, color: "#f59e0b" },
    { grade: "B", count: 6, color: "#ef4444" },
    { grade: "C", count: 2, color: "#6b7280" },
  ]

  const performanceData = [
    { subject: "DS", avgScore: 78 },
    { subject: "DB", avgScore: 82 },
    { subject: "Web", avgScore: 85 },
  ]

  const handleCreateExam = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Creating exam:", newExam)
    setNewExam({
      title: "",
      subject: "",
      date: "",
      duration: "",
      totalMarks: "",
      instructions: "",
    })
  }

  return (
    <div className="space-y-6">
      <div className="glass-card p-6 rounded-xl glow-effect">
        <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
          <FileText className="h-8 w-8" />
          Examination Tools
        </h1>
        <p className="text-white/80">Create exams, upload question papers, and analyze performance.</p>
      </div>

      <Tabs defaultValue="exams" className="space-y-6">
        <TabsList className="bg-white/10 border border-white/20">
          <TabsTrigger value="exams" className="text-white data-[state=active]:bg-white/20">
            Exams
          </TabsTrigger>
          <TabsTrigger value="create" className="text-white data-[state=active]:bg-white/20">
            Create Exam
          </TabsTrigger>
          <TabsTrigger value="grading" className="text-white data-[state=active]:bg-white/20">
            Grading
          </TabsTrigger>
          <TabsTrigger value="analytics" className="text-white data-[state=active]:bg-white/20">
            Analytics
          </TabsTrigger>
        </TabsList>

        <TabsContent value="exams" className="space-y-6">
          <Card className="glass-card border-white/20">
            <CardHeader>
              <CardTitle className="text-white">Examination Schedule</CardTitle>
              <CardDescription className="text-white/60">Manage your upcoming and completed exams</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {exams.map((exam) => (
                  <div key={exam.id} className="p-4 bg-white/5 rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h3 className="text-white font-medium">{exam.title}</h3>
                        <p className="text-white/60 text-sm">{exam.subject}</p>
                      </div>
                      <Badge
                        variant={exam.status === "upcoming" ? "default" : "secondary"}
                        className={
                          exam.status === "upcoming" ? "bg-blue-500/20 text-blue-300" : "bg-green-500/20 text-green-300"
                        }
                      >
                        {exam.status}
                      </Badge>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-white/60" />
                        <span className="text-white/80 text-sm">{exam.date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <FileText className="h-4 w-4 text-white/60" />
                        <span className="text-white/80 text-sm">{exam.duration}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Award className="h-4 w-4 text-white/60" />
                        <span className="text-white/80 text-sm">{exam.totalMarks} marks</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4 text-white/60" />
                        <span className="text-white/80 text-sm">{exam.enrolled} students</span>
                      </div>
                    </div>
                    {exam.status === "completed" && exam.avgScore && (
                      <div className="mt-3 pt-3 border-t border-white/20">
                        <p className="text-white/80 text-sm">
                          Average Score: {exam.avgScore}/{exam.totalMarks}
                        </p>
                      </div>
                    )}
                    <div className="flex gap-2 mt-4">
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-white/20 text-white hover:bg-white/10 bg-transparent"
                      >
                        {exam.status === "upcoming" ? "Edit" : "View Results"}
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-white/20 text-white hover:bg-white/10 bg-transparent"
                      >
                        <Upload className="h-4 w-4 mr-1" />
                        Question Paper
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="create" className="space-y-6">
          <Card className="glass-card border-white/20">
            <CardHeader>
              <CardTitle className="text-white">Create New Exam</CardTitle>
              <CardDescription className="text-white/60">Set up a new examination for your students</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleCreateExam} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="title" className="text-white/90">
                      Exam Title
                    </Label>
                    <Input
                      id="title"
                      placeholder="e.g., Mid-term Examination"
                      value={newExam.title}
                      onChange={(e) => setNewExam({ ...newExam, title: e.target.value })}
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/60"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="subject" className="text-white/90">
                      Subject
                    </Label>
                    <select
                      id="subject"
                      value={newExam.subject}
                      onChange={(e) => setNewExam({ ...newExam, subject: e.target.value })}
                      className="w-full p-2 bg-white/10 border border-white/20 rounded-md text-white"
                      required
                    >
                      <option value="">Select Subject</option>
                      <option value="data-structures">Data Structures</option>
                      <option value="database-systems">Database Systems</option>
                      <option value="web-development">Web Development</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="date" className="text-white/90">
                      Exam Date
                    </Label>
                    <Input
                      id="date"
                      type="date"
                      value={newExam.date}
                      onChange={(e) => setNewExam({ ...newExam, date: e.target.value })}
                      className="bg-white/10 border-white/20 text-white"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="duration" className="text-white/90">
                      Duration
                    </Label>
                    <Input
                      id="duration"
                      placeholder="e.g., 3 hours"
                      value={newExam.duration}
                      onChange={(e) => setNewExam({ ...newExam, duration: e.target.value })}
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/60"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="totalMarks" className="text-white/90">
                      Total Marks
                    </Label>
                    <Input
                      id="totalMarks"
                      type="number"
                      placeholder="100"
                      value={newExam.totalMarks}
                      onChange={(e) => setNewExam({ ...newExam, totalMarks: e.target.value })}
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/60"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="instructions" className="text-white/90">
                    Instructions
                  </Label>
                  <Textarea
                    id="instructions"
                    placeholder="Enter exam instructions..."
                    value={newExam.instructions}
                    onChange={(e) => setNewExam({ ...newExam, instructions: e.target.value })}
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/60 min-h-24"
                  />
                </div>

                <Button type="submit" className="w-full gradient-bg hover:scale-105 transition-all duration-300">
                  Create Exam
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="grading" className="space-y-6">
          <Card className="glass-card border-white/20">
            <CardHeader>
              <CardTitle className="text-white">Grade Distribution</CardTitle>
              <CardDescription className="text-white/60">View and analyze grade distribution</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={gradeDistribution}
                        cx="50%"
                        cy="50%"
                        innerRadius={40}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="count"
                      >
                        {gradeDistribution.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <ChartTooltip content={<ChartTooltipContent />} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                <div className="space-y-3">
                  {gradeDistribution.map((grade, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                      <div className="flex items-center gap-3">
                        <div className="w-4 h-4 rounded" style={{ backgroundColor: grade.color }} />
                        <span className="text-white font-medium">Grade {grade.grade}</span>
                      </div>
                      <span className="text-white">{grade.count} students</span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <Card className="glass-card border-white/20">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <BarChart3 className="h-5 w-5" />
                Performance Analytics
              </CardTitle>
              <CardDescription className="text-white/60">Subject-wise performance comparison</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={performanceData}>
                    <XAxis dataKey="subject" tick={{ fill: "white", fontSize: 12 }} />
                    <YAxis tick={{ fill: "white", fontSize: 12 }} />
                    <Bar dataKey="avgScore" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                    <ChartTooltip content={<ChartTooltipContent />} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
