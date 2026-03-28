"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { HelpCircle, MessageCircle, Clock, CheckCircle, Send, Filter } from "lucide-react"

export function FacultyDoubtCorner() {
  const [selectedStatus, setSelectedStatus] = useState("all")
  const [replyText, setReplyText] = useState("")
  const [selectedDoubt, setSelectedDoubt] = useState<number | null>(null)

  const doubts = [
    {
      id: 1,
      student: "John Doe",
      rollNo: "CS001",
      subject: "Data Structures",
      title: "Binary Tree Traversal",
      description:
        "I'm having trouble understanding the inorder traversal algorithm. Can you explain the recursive approach?",
      status: "pending",
      date: "2024-01-10",
      attachments: ["tree_diagram.jpg"],
    },
    {
      id: 2,
      student: "Jane Smith",
      rollNo: "CS002",
      subject: "Database Systems",
      title: "SQL Joins Confusion",
      description: "What's the difference between LEFT JOIN and RIGHT JOIN? I'm getting confused with the syntax.",
      status: "pending",
      date: "2024-01-09",
      attachments: [],
    },
    {
      id: 3,
      student: "Mike Johnson",
      rollNo: "CS003",
      subject: "Web Development",
      title: "React State Management",
      description: "How do I manage state between multiple components in React?",
      status: "resolved",
      date: "2024-01-08",
      reply:
        "You can use React Context API or state management libraries like Redux. For simple cases, lifting state up to a common parent component works well.",
      attachments: [],
    },
  ]

  const filteredDoubts = doubts.filter((doubt) => selectedStatus === "all" || doubt.status === selectedStatus)

  const handleReply = (doubtId: number) => {
    if (replyText.trim()) {
      console.log("Replying to doubt", doubtId, "with:", replyText)
      setReplyText("")
      setSelectedDoubt(null)
    }
  }

  const markAsResolved = (doubtId: number) => {
    console.log("Marking doubt", doubtId, "as resolved")
  }

  return (
    <div className="space-y-6">
      <div className="glass-card p-6 rounded-xl glow-effect">
        <h1 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
          <HelpCircle className="h-8 w-8" />
          Doubt Corner - Faculty View
        </h1>
        <p className="text-white/80">Review and respond to student doubts across all your subjects.</p>
      </div>

      {/* Filters */}
      <Card className="glass-card border-white/20">
        <CardContent className="p-4">
          <div className="flex items-center gap-4">
            <Filter className="h-5 w-5 text-white/60" />
            <Select value={selectedStatus} onValueChange={setSelectedStatus}>
              <SelectTrigger className="w-48 bg-white/10 border-white/20 text-white">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-slate-900/90 border-slate-700">
                <SelectItem value="all" className="text-white hover:bg-white/10">
                  All Doubts
                </SelectItem>
                <SelectItem value="pending" className="text-white hover:bg-white/10">
                  Pending
                </SelectItem>
                <SelectItem value="resolved" className="text-white hover:bg-white/10">
                  Resolved
                </SelectItem>
              </SelectContent>
            </Select>
            <div className="flex gap-2 ml-auto">
              <Badge variant="outline" className="border-yellow-400 text-yellow-300">
                {doubts.filter((d) => d.status === "pending").length} Pending
              </Badge>
              <Badge variant="outline" className="border-green-400 text-green-300">
                {doubts.filter((d) => d.status === "resolved").length} Resolved
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Doubts List */}
      <div className="space-y-4">
        {filteredDoubts.map((doubt) => (
          <Card key={doubt.id} className="glass-card border-white/20">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-white text-lg">{doubt.title}</CardTitle>
                  <CardDescription className="text-white/60">
                    {doubt.student} ({doubt.rollNo}) • {doubt.subject}
                  </CardDescription>
                </div>
                <Badge
                  variant={doubt.status === "resolved" ? "default" : "secondary"}
                  className={
                    doubt.status === "resolved" ? "bg-green-500/20 text-green-300" : "bg-yellow-500/20 text-yellow-300"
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
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-white/5 rounded-lg p-4">
                <p className="text-white/90">{doubt.description}</p>
                {doubt.attachments.length > 0 && (
                  <div className="mt-3">
                    <p className="text-white/60 text-sm mb-2">Attachments:</p>
                    <div className="flex gap-2">
                      {doubt.attachments.map((attachment, index) => (
                        <Badge key={index} variant="outline" className="border-blue-400 text-blue-300">
                          {attachment}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {doubt.reply && (
                <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <MessageCircle className="h-4 w-4 text-blue-400" />
                    <span className="text-blue-300 text-sm font-medium">Your Reply:</span>
                  </div>
                  <p className="text-white/90">{doubt.reply}</p>
                </div>
              )}

              {doubt.status === "pending" && (
                <div className="space-y-3">
                  {selectedDoubt === doubt.id ? (
                    <div className="space-y-3">
                      <Textarea
                        placeholder="Type your reply..."
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        className="bg-white/10 border-white/20 text-white placeholder:text-white/60 min-h-24"
                      />
                      <div className="flex gap-2">
                        <Button
                          onClick={() => handleReply(doubt.id)}
                          className="gradient-bg hover:scale-105 transition-all duration-300"
                        >
                          <Send className="h-4 w-4 mr-2" />
                          Send Reply
                        </Button>
                        <Button
                          variant="outline"
                          onClick={() => setSelectedDoubt(null)}
                          className="border-white/20 text-white hover:bg-white/10 bg-transparent"
                        >
                          Cancel
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex gap-2">
                      <Button
                        onClick={() => setSelectedDoubt(doubt.id)}
                        variant="outline"
                        className="border-white/20 text-white hover:bg-white/10 bg-transparent"
                      >
                        <MessageCircle className="h-4 w-4 mr-2" />
                        Reply
                      </Button>
                      <Button
                        onClick={() => markAsResolved(doubt.id)}
                        variant="outline"
                        className="border-green-400 text-green-300 hover:bg-green-500/20 bg-transparent"
                      >
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Mark Resolved
                      </Button>
                    </div>
                  )}
                </div>
              )}

              <div className="text-xs text-white/60 pt-2 border-t border-white/20">Submitted: {doubt.date}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredDoubts.length === 0 && (
        <Card className="glass-card border-white/20">
          <CardContent className="text-center py-8">
            <HelpCircle className="h-12 w-12 text-white/40 mx-auto mb-4" />
            <p className="text-white/60">No doubts found for the selected filter</p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
