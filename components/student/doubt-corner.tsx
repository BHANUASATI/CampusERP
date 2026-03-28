"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { HelpCircle, Upload, MessageCircle, Clock, CheckCircle } from "lucide-react"

export function DoubtCorner() {
  const [newDoubt, setNewDoubt] = useState({
    subject: "",
    title: "",
    description: "",
    file: null as File | null,
  })

  const existingDoubts = [
    {
      id: 1,
      subject: "Data Structures",
      title: "Binary Tree Traversal",
      description: "Need help with inorder traversal implementation",
      status: "pending",
      date: "2024-01-10",
      faculty: "Dr. Smith",
    },
    {
      id: 2,
      subject: "Database Systems",
      title: "SQL Joins",
      description: "Confusion about left vs right joins",
      status: "resolved",
      date: "2024-01-08",
      faculty: "Dr. Johnson",
      reply: "Left join returns all records from left table and matching records from right table.",
    },
  ]

  const handleSubmitDoubt = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle doubt submission
    console.log("Submitting doubt:", newDoubt)
    setNewDoubt({ subject: "", title: "", description: "", file: null })
  }

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setNewDoubt({ ...newDoubt, file })
    }
  }

  return (
    <div className="space-y-6">
      <div className="glass-card p-6 rounded-xl glow-effect">
        <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
          <HelpCircle className="h-8 w-8" />
          Doubt Corner
        </h1>
        <p className="text-white/80">Submit your academic doubts and get help from faculty members.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Submit New Doubt */}
        <Card className="glass-card border-white/20">
          <CardHeader>
            <CardTitle className="text-white">Submit New Doubt</CardTitle>
            <CardDescription className="text-white/60">
              Describe your doubt clearly for better assistance
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmitDoubt} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="subject" className="text-white/90">
                  Subject
                </Label>
                <Select
                  value={newDoubt.subject}
                  onValueChange={(value) => setNewDoubt({ ...newDoubt, subject: value })}
                >
                  <SelectTrigger className="bg-white/10 border-white/20 text-white">
                    <SelectValue placeholder="Select subject" />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-900/90 border-slate-700">
                    <SelectItem value="data-structures" className="text-white hover:bg-white/10">
                      Data Structures
                    </SelectItem>
                    <SelectItem value="database-systems" className="text-white hover:bg-white/10">
                      Database Systems
                    </SelectItem>
                    <SelectItem value="web-development" className="text-white hover:bg-white/10">
                      Web Development
                    </SelectItem>
                    <SelectItem value="machine-learning" className="text-white hover:bg-white/10">
                      Machine Learning
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="title" className="text-white/90">
                  Doubt Title
                </Label>
                <Input
                  id="title"
                  placeholder="Brief title for your doubt"
                  value={newDoubt.title}
                  onChange={(e) => setNewDoubt({ ...newDoubt, title: e.target.value })}
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/60"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description" className="text-white/90">
                  Description
                </Label>
                <Textarea
                  id="description"
                  placeholder="Describe your doubt in detail..."
                  value={newDoubt.description}
                  onChange={(e) => setNewDoubt({ ...newDoubt, description: e.target.value })}
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/60 min-h-24"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="file" className="text-white/90">
                  Attach File (Optional)
                </Label>
                <div className="flex items-center gap-2">
                  <Input
                    id="file"
                    type="file"
                    onChange={handleFileUpload}
                    className="bg-white/10 border-white/20 text-white file:bg-white/20 file:border-0 file:text-white"
                    accept=".pdf,.doc,.docx,.jpg,.png"
                  />
                  <Upload className="h-4 w-4 text-white/60" />
                </div>
                {newDoubt.file && <p className="text-white/60 text-sm">Selected: {newDoubt.file.name}</p>}
              </div>

              <Button type="submit" className="w-full gradient-bg hover:scale-105 transition-all duration-300">
                Submit Doubt
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Existing Doubts */}
        <Card className="glass-card border-white/20">
          <CardHeader>
            <CardTitle className="text-white">Your Doubts</CardTitle>
            <CardDescription className="text-white/60">Track your submitted doubts and replies</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {existingDoubts.map((doubt) => (
              <div key={doubt.id} className="bg-white/5 rounded-lg p-4 space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="text-white font-medium">{doubt.title}</h4>
                    <p className="text-white/60 text-sm">{doubt.subject}</p>
                  </div>
                  <Badge
                    variant={doubt.status === "resolved" ? "default" : "secondary"}
                    className={
                      doubt.status === "resolved"
                        ? "bg-green-500/20 text-green-300"
                        : "bg-yellow-500/20 text-yellow-300"
                    }
                  >
                    {doubt.status === "resolved" ? (
                      <CheckCircle className="h-3 w-3 mr-1" />
                    ) : (
                      <Clock className="h-3 w-3 mr-1" />
                    )}
                    {doubt.status}
                  </Badge>
                </div>

                <p className="text-white/80 text-sm">{doubt.description}</p>

                {doubt.reply && (
                  <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-3">
                    <div className="flex items-center gap-2 mb-2">
                      <MessageCircle className="h-4 w-4 text-blue-400" />
                      <span className="text-blue-300 text-sm font-medium">{doubt.faculty} replied:</span>
                    </div>
                    <p className="text-white/90 text-sm">{doubt.reply}</p>
                  </div>
                )}

                <div className="flex items-center justify-between text-xs text-white/60">
                  <span>Submitted: {doubt.date}</span>
                  <span>Faculty: {doubt.faculty}</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
