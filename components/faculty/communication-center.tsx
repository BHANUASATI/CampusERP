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
import { MessageSquare, Send, Calendar, Video, Users, Bell } from "lucide-react"

export function CommunicationCenter() {
  const [newAnnouncement, setNewAnnouncement] = useState({
    title: "",
    message: "",
    priority: "normal",
    targetClass: "",
  })

  const [newClass, setNewClass] = useState({
    title: "",
    date: "",
    time: "",
    type: "online",
    meetingLink: "",
  })

  const announcements = [
    {
      id: 1,
      title: "Assignment Deadline Extended",
      message: "The deadline for Data Structures assignment has been extended to Jan 25th.",
      date: "2024-01-10",
      priority: "high",
      class: "Data Structures",
    },
    {
      id: 2,
      title: "Extra Class Scheduled",
      message: "Additional doubt clearing session scheduled for tomorrow at 3 PM.",
      date: "2024-01-09",
      priority: "normal",
      class: "Database Systems",
    },
  ]

  const scheduledClasses = [
    {
      id: 1,
      title: "Doubt Clearing Session",
      date: "2024-01-15",
      time: "03:00 PM",
      type: "online",
      meetingLink: "https://meet.google.com/abc-def-ghi",
      attendees: 25,
    },
    {
      id: 2,
      title: "Project Discussion",
      date: "2024-01-18",
      time: "10:00 AM",
      type: "offline",
      room: "CS-101",
      attendees: 30,
    },
  ]

  const handleSendAnnouncement = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Sending announcement:", newAnnouncement)
    setNewAnnouncement({ title: "", message: "", priority: "normal", targetClass: "" })
  }

  const handleScheduleClass = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Scheduling class:", newClass)
    setNewClass({ title: "", date: "", time: "", type: "online", meetingLink: "" })
  }

  return (
    <div className="space-y-6">
      <div className="glass-card p-6 rounded-xl glow-effect">
        <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
          <MessageSquare className="h-8 w-8" />
          Communication Center
        </h1>
        <p className="text-white/80">Send announcements, schedule classes, and communicate with students.</p>
      </div>

      <Tabs defaultValue="announcements" className="space-y-6">
        <TabsList className="bg-white/10 border border-white/20">
          <TabsTrigger value="announcements" className="text-white data-[state=active]:bg-white/20">
            Announcements
          </TabsTrigger>
          <TabsTrigger value="schedule" className="text-white data-[state=active]:bg-white/20">
            Schedule Classes
          </TabsTrigger>
          <TabsTrigger value="messaging" className="text-white data-[state=active]:bg-white/20">
            Messaging
          </TabsTrigger>
        </TabsList>

        <TabsContent value="announcements" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Send Announcement */}
            <Card className="glass-card border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Send Announcement</CardTitle>
                <CardDescription className="text-white/60">
                  Broadcast important messages to your students
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSendAnnouncement} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="title" className="text-white/90">
                      Title
                    </Label>
                    <Input
                      id="title"
                      placeholder="Announcement title"
                      value={newAnnouncement.title}
                      onChange={(e) => setNewAnnouncement({ ...newAnnouncement, title: e.target.value })}
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/60"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="targetClass" className="text-white/90">
                      Target Class
                    </Label>
                    <select
                      id="targetClass"
                      value={newAnnouncement.targetClass}
                      onChange={(e) => setNewAnnouncement({ ...newAnnouncement, targetClass: e.target.value })}
                      className="w-full p-2 bg-white/10 border border-white/20 rounded-md text-white"
                      required
                    >
                      <option value="">Select Class</option>
                      <option value="all">All Classes</option>
                      <option value="data-structures">Data Structures</option>
                      <option value="database-systems">Database Systems</option>
                      <option value="web-development">Web Development</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="priority" className="text-white/90">
                      Priority
                    </Label>
                    <select
                      id="priority"
                      value={newAnnouncement.priority}
                      onChange={(e) => setNewAnnouncement({ ...newAnnouncement, priority: e.target.value })}
                      className="w-full p-2 bg-white/10 border border-white/20 rounded-md text-white"
                    >
                      <option value="normal">Normal</option>
                      <option value="high">High</option>
                      <option value="urgent">Urgent</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-white/90">
                      Message
                    </Label>
                    <Textarea
                      id="message"
                      placeholder="Type your announcement..."
                      value={newAnnouncement.message}
                      onChange={(e) => setNewAnnouncement({ ...newAnnouncement, message: e.target.value })}
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/60 min-h-24"
                      required
                    />
                  </div>

                  <Button type="submit" className="w-full gradient-bg hover:scale-105 transition-all duration-300">
                    <Send className="h-4 w-4 mr-2" />
                    Send Announcement
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Recent Announcements */}
            <Card className="glass-card border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Recent Announcements</CardTitle>
                <CardDescription className="text-white/60">Your latest announcements</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {announcements.map((announcement) => (
                  <div key={announcement.id} className="p-4 bg-white/5 rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-white font-medium">{announcement.title}</h3>
                      <Badge
                        variant={announcement.priority === "high" ? "destructive" : "secondary"}
                        className={
                          announcement.priority === "high"
                            ? "bg-red-500/20 text-red-300"
                            : "bg-blue-500/20 text-blue-300"
                        }
                      >
                        {announcement.priority}
                      </Badge>
                    </div>
                    <p className="text-white/80 text-sm mb-3">{announcement.message}</p>
                    <div className="flex items-center justify-between text-xs text-white/60">
                      <span>{announcement.class}</span>
                      <span>{announcement.date}</span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="schedule" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Schedule New Class */}
            <Card className="glass-card border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Schedule Class</CardTitle>
                <CardDescription className="text-white/60">Schedule online or offline classes</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleScheduleClass} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="classTitle" className="text-white/90">
                      Class Title
                    </Label>
                    <Input
                      id="classTitle"
                      placeholder="e.g., Doubt Clearing Session"
                      value={newClass.title}
                      onChange={(e) => setNewClass({ ...newClass, title: e.target.value })}
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/60"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="classDate" className="text-white/90">
                        Date
                      </Label>
                      <Input
                        id="classDate"
                        type="date"
                        value={newClass.date}
                        onChange={(e) => setNewClass({ ...newClass, date: e.target.value })}
                        className="bg-white/10 border-white/20 text-white"
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="classTime" className="text-white/90">
                        Time
                      </Label>
                      <Input
                        id="classTime"
                        type="time"
                        value={newClass.time}
                        onChange={(e) => setNewClass({ ...newClass, time: e.target.value })}
                        className="bg-white/10 border-white/20 text-white"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="classType" className="text-white/90">
                      Class Type
                    </Label>
                    <select
                      id="classType"
                      value={newClass.type}
                      onChange={(e) => setNewClass({ ...newClass, type: e.target.value })}
                      className="w-full p-2 bg-white/10 border border-white/20 rounded-md text-white"
                    >
                      <option value="online">Online</option>
                      <option value="offline">Offline</option>
                    </select>
                  </div>

                  {newClass.type === "online" && (
                    <div className="space-y-2">
                      <Label htmlFor="meetingLink" className="text-white/90">
                        Meeting Link
                      </Label>
                      <Input
                        id="meetingLink"
                        placeholder="https://meet.google.com/..."
                        value={newClass.meetingLink}
                        onChange={(e) => setNewClass({ ...newClass, meetingLink: e.target.value })}
                        className="bg-white/10 border-white/20 text-white placeholder:text-white/60"
                      />
                    </div>
                  )}

                  <Button type="submit" className="w-full gradient-bg hover:scale-105 transition-all duration-300">
                    <Calendar className="h-4 w-4 mr-2" />
                    Schedule Class
                  </Button>
                </form>
              </CardContent>
            </Card>

            {/* Scheduled Classes */}
            <Card className="glass-card border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Scheduled Classes</CardTitle>
                <CardDescription className="text-white/60">Your upcoming classes</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {scheduledClasses.map((class_) => (
                  <div key={class_.id} className="p-4 bg-white/5 rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="text-white font-medium">{class_.title}</h3>
                      <Badge
                        variant="outline"
                        className={
                          class_.type === "online" ? "border-blue-400 text-blue-300" : "border-green-400 text-green-300"
                        }
                      >
                        {class_.type === "online" ? (
                          <Video className="h-3 w-3 mr-1" />
                        ) : (
                          <Users className="h-3 w-3 mr-1" />
                        )}
                        {class_.type}
                      </Badge>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-white/60" />
                        <span className="text-white/80 text-sm">
                          {class_.date} at {class_.time}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="h-4 w-4 text-white/60" />
                        <span className="text-white/80 text-sm">{class_.attendees} expected attendees</span>
                      </div>
                      {class_.type === "online" && class_.meetingLink && (
                        <div className="pt-2">
                          <Button
                            variant="outline"
                            size="sm"
                            className="border-white/20 text-white hover:bg-white/10 bg-transparent"
                          >
                            Join Meeting
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="messaging" className="space-y-6">
          <Card className="glass-card border-white/20">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <Bell className="h-5 w-5" />
                Direct Messaging
              </CardTitle>
              <CardDescription className="text-white/60">Send direct messages to individual students</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="text-center py-8">
                <MessageSquare className="h-12 w-12 text-white/40 mx-auto mb-4" />
                <p className="text-white/60">Direct messaging feature coming soon</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
