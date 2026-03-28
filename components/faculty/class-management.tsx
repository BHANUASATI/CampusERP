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
import { Upload, FileText, Users, Calendar, Download, Plus } from "lucide-react"

export function ClassManagement() {
  const [newMaterial, setNewMaterial] = useState({
    title: "",
    description: "",
    type: "notes",
    file: null as File | null,
  })

  const classMaterials = [
    {
      id: 1,
      title: "Introduction to Data Structures",
      type: "notes",
      uploadDate: "2024-01-10",
      downloads: 45,
      size: "2.5 MB",
    },
    {
      id: 2,
      title: "Assignment 1: Arrays and Linked Lists",
      type: "assignment",
      uploadDate: "2024-01-08",
      submissions: 38,
      dueDate: "2024-01-20",
    },
    {
      id: 3,
      title: "Binary Trees Lecture Recording",
      type: "video",
      uploadDate: "2024-01-05",
      views: 52,
      duration: "45 min",
    },
  ]

  const assignments = [
    {
      id: 1,
      title: "Arrays and Linked Lists",
      subject: "Data Structures",
      dueDate: "2024-01-20",
      submissions: 38,
      totalStudents: 45,
      status: "active",
    },
    {
      id: 2,
      title: "SQL Queries Practice",
      subject: "Database Systems",
      dueDate: "2024-01-25",
      submissions: 25,
      totalStudents: 38,
      status: "active",
    },
  ]

  const handleUploadMaterial = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Uploading material:", newMaterial)
    setNewMaterial({ title: "", description: "", type: "notes", file: null })
  }

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setNewMaterial({ ...newMaterial, file })
    }
  }

  return (
    <div className="space-y-6">
      <div className="glass-card p-6 rounded-xl glow-effect">
        <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
          <Users className="h-8 w-8" />
          Class Management
        </h1>
        <p className="text-white/80">Upload notes, assignments, and manage class materials.</p>
      </div>

      <Tabs defaultValue="materials" className="space-y-6">
        <TabsList className="bg-white/10 border border-white/20">
          <TabsTrigger value="materials" className="text-white data-[state=active]:bg-white/20">
            Materials
          </TabsTrigger>
          <TabsTrigger value="assignments" className="text-white data-[state=active]:bg-white/20">
            Assignments
          </TabsTrigger>
          <TabsTrigger value="upload" className="text-white data-[state=active]:bg-white/20">
            Upload New
          </TabsTrigger>
        </TabsList>

        <TabsContent value="materials" className="space-y-6">
          <Card className="glass-card border-white/20">
            <CardHeader>
              <CardTitle className="text-white">Class Materials</CardTitle>
              <CardDescription className="text-white/60">
                Manage your uploaded notes, videos, and resources
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {classMaterials.map((material) => (
                  <div key={material.id} className="flex items-center justify-between p-4 bg-white/5 rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
                        <FileText className="h-5 w-5 text-blue-400" />
                      </div>
                      <div>
                        <p className="text-white font-medium">{material.title}</p>
                        <p className="text-white/60 text-sm">
                          Uploaded: {material.uploadDate}
                          {material.type === "notes" && ` • ${material.size}`}
                          {material.type === "video" && ` • ${material.duration}`}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <Badge
                          variant="outline"
                          className={
                            material.type === "notes"
                              ? "border-blue-400 text-blue-300"
                              : material.type === "assignment"
                                ? "border-green-400 text-green-300"
                                : "border-purple-400 text-purple-300"
                          }
                        >
                          {material.type}
                        </Badge>
                        <p className="text-white/60 text-sm mt-1">
                          {"downloads" in material && `${material.downloads} downloads`}
                          {"submissions" in material && `${material.submissions} submissions`}
                          {"views" in material && `${material.views} views`}
                        </p>
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-white/20 text-white hover:bg-white/10 bg-transparent"
                      >
                        <Download className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="assignments" className="space-y-6">
          <Card className="glass-card border-white/20">
            <CardHeader>
              <CardTitle className="text-white">Active Assignments</CardTitle>
              <CardDescription className="text-white/60">Track assignment submissions and deadlines</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {assignments.map((assignment) => (
                  <div key={assignment.id} className="p-4 bg-white/5 rounded-lg">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h3 className="text-white font-medium">{assignment.title}</h3>
                        <p className="text-white/60 text-sm">{assignment.subject}</p>
                      </div>
                      <Badge
                        variant={assignment.status === "active" ? "default" : "secondary"}
                        className="bg-green-500/20 text-green-300"
                      >
                        {assignment.status}
                      </Badge>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-white/60" />
                        <span className="text-white/80 text-sm">Due: {assignment.dueDate}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4 text-white/60" />
                        <span className="text-white/80 text-sm">
                          {assignment.submissions}/{assignment.totalStudents} submitted
                        </span>
                      </div>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          className="border-white/20 text-white hover:bg-white/10 bg-transparent"
                        >
                          View Submissions
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="border-white/20 text-white hover:bg-white/10 bg-transparent"
                        >
                          Grade
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="upload" className="space-y-6">
          <Card className="glass-card border-white/20">
            <CardHeader>
              <CardTitle className="text-white">Upload New Material</CardTitle>
              <CardDescription className="text-white/60">
                Add notes, assignments, or other resources for your students
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleUploadMaterial} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="title" className="text-white/90">
                      Title
                    </Label>
                    <Input
                      id="title"
                      placeholder="Enter material title"
                      value={newMaterial.title}
                      onChange={(e) => setNewMaterial({ ...newMaterial, title: e.target.value })}
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/60"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="type" className="text-white/90">
                      Type
                    </Label>
                    <select
                      id="type"
                      value={newMaterial.type}
                      onChange={(e) => setNewMaterial({ ...newMaterial, type: e.target.value })}
                      className="w-full p-2 bg-white/10 border border-white/20 rounded-md text-white"
                    >
                      <option value="notes">Notes</option>
                      <option value="assignment">Assignment</option>
                      <option value="video">Video</option>
                      <option value="resource">Resource</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="description" className="text-white/90">
                    Description
                  </Label>
                  <Textarea
                    id="description"
                    placeholder="Describe the material..."
                    value={newMaterial.description}
                    onChange={(e) => setNewMaterial({ ...newMaterial, description: e.target.value })}
                    className="bg-white/10 border-white/20 text-white placeholder:text-white/60 min-h-24"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="file" className="text-white/90">
                    Upload File
                  </Label>
                  <div className="flex items-center gap-2">
                    <Input
                      id="file"
                      type="file"
                      onChange={handleFileUpload}
                      className="bg-white/10 border-white/20 text-white file:bg-white/20 file:border-0 file:text-white"
                      accept=".pdf,.doc,.docx,.ppt,.pptx,.mp4,.avi,.mov"
                    />
                    <Upload className="h-4 w-4 text-white/60" />
                  </div>
                  {newMaterial.file && <p className="text-white/60 text-sm">Selected: {newMaterial.file.name}</p>}
                </div>

                <Button type="submit" className="w-full gradient-bg hover:scale-105 transition-all duration-300">
                  <Plus className="h-4 w-4 mr-2" />
                  Upload Material
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
