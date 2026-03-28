"use client"

import type React from "react"
import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"
import { ArrowLeft, CheckCircle } from "lucide-react"

export default function RegisterPage() {
  const [fullName, setFullName] = useState("")
  const [userName, setUserName] = useState("")
  const [email, setEmail] = useState("")
  const [contactNumber, setContactNumber] = useState("")
  const [dob, setDob] = useState("")
  const [gender, setGender] = useState("")
  const [role, setRole] = useState("")
  const [course, setCourse] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isRegistered, setIsRegistered] = useState(false)
  const [generatedPassword, setGeneratedPassword] = useState("")
  const router = useRouter()
  const { toast } = useToast()

  const generatePassword = () => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*"
    let password = ""
    for (let i = 0; i < 12; i++) {
      password += chars.charAt(Math.floor(Math.random() * chars.length))
    }
    return password
  }

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!fullName || !email || !contactNumber || !dob || !gender || !role) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive",
      })
      return
    }

    if (role === "student" && !course) {
      toast({
        title: "Error",
        description: "Please select a course for student registration",
        variant: "destructive",
      })
      return
    }

    setIsLoading(true)

    // Simulate registration process
    setTimeout(() => {
      const password = generatePassword()
      setGeneratedPassword(password)
      setIsRegistered(true)
      setIsLoading(false)

      toast({
        title: "Registration Successful",
        description: "Your account has been created successfully!",
      })
    }, 2000)
  }

  if (isRegistered) {
    return (
      <div className="campus-erp-bg min-h-screen flex items-center justify-center p-4">
        <Card className="campus-erp-card w-full max-w-md">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
              <CheckCircle className="h-16 w-16 text-green-500" />
            </div>
            <CardTitle className="text-2xl font-bold text-green-600">Registration Successful!</CardTitle>
            <CardDescription>Your Campus ERP account has been created</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <h3 className="font-semibold text-green-800 mb-2">Account Details</h3>
              <p className="text-sm text-green-700 mb-2">
                <strong>Email:</strong> {email}
              </p>
              <p className="text-sm text-green-700 mb-2">
                <strong>Role:</strong> {role.charAt(0).toUpperCase() + role.slice(1)}
              </p>
              <p className="text-sm text-green-700">
                Your auto-generated password has been sent to your registered email address.
              </p>
            </div>

            <div className="space-y-2">
              <Button onClick={() => router.push("/login")} className="w-full campus-erp-button">
                Go to Login
              </Button>
              <Button
                onClick={() => router.push("/")}
                variant="outline"
                className="w-full border-2 border-red-500 text-red-600 hover:bg-red-50"
              >
                Back to Home
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="campus-erp-bg min-h-screen flex items-center justify-center p-4">
      <Card className="campus-erp-card w-full max-w-md">
        <CardHeader className="text-center">
          <div className="flex items-center justify-between mb-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => router.push("/")}
              className="text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Button>
          </div>
          <CardTitle className="text-2xl font-bold campus-erp-gradient bg-clip-text text-transparent">
            Register for Campus ERP
          </CardTitle>
          <CardDescription>Create your account to access the system</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleRegister} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="fullName">Full Name *</Label>
              <Input
                id="fullName"
                type="text"
                placeholder="Enter your full name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="campus-erp-input campus-erp-focus"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="fullName">User Name</Label>
              <Input
                id="userName"
                type="text"
                placeholder="Enter your user name"
                value={userName}
                onChange={(e) => setFullName(e.target.value)}
                className="campus-erp-input campus-erp-focus"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email Address *</Label>
              <Input
                id="email"
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="campus-erp-input campus-erp-focus"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="contactNumber">Contact Number *</Label>
              <Input
                id="contactNumber"
                type="tel"
                placeholder="Enter your contact number"
                value={contactNumber}
                onChange={(e) => setContactNumber(e.target.value)}
                className="campus-erp-input campus-erp-focus"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="dob">Date of Birth *</Label>
              <Input
                id="dob"
                type="date"
                value={dob}
                onChange={(e) => setDob(e.target.value)}
                className="campus-erp-input campus-erp-focus"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="gender">Gender *</Label>
              <Select value={gender} onValueChange={setGender} required>
                <SelectTrigger className="campus-erp-input campus-erp-focus">
                  <SelectValue placeholder="Select your gender" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="male">Male</SelectItem>
                  <SelectItem value="female">Female</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                  <SelectItem value="prefer-not-to-say">Prefer not to say</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="role">Role *</Label>
              <Select value={role} onValueChange={setRole} required>
                <SelectTrigger className="campus-erp-input campus-erp-focus">
                  <SelectValue placeholder="Select your role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="admin">Admin</SelectItem>
                  <SelectItem value="faculty">Faculty</SelectItem>
                  <SelectItem value="student">Student</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {role === "student" && (
              <div className="space-y-2">
                <Label htmlFor="course">Course *</Label>
                <Select value={course} onValueChange={setCourse} required>
                  <SelectTrigger className="campus-erp-input campus-erp-focus">
                    <SelectValue placeholder="Select your course" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="undergrad">Undergraduate</SelectItem>
                    <SelectItem value="postgrad">Postgraduate</SelectItem>
                    <SelectItem value="phd">PhD</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
              <p className="text-sm text-blue-700">
                <strong>Note:</strong> Your password will be auto-generated and sent to your registered email address.
              </p>
            </div>

            <Button type="submit" className="w-full campus-erp-button" disabled={isLoading}>
              {isLoading ? "Creating Account..." : "Register"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
