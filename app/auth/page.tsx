"use client"

import React, { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"
import { ArrowLeft, Eye, EyeOff, Mail, Lock, User, Phone, Calendar, Users, GraduationCap, Building, CheckCircle } from "lucide-react"

interface FormData {
  firstName: string
  lastName: string
  email: string
  phone: string
  password: string
  confirmPassword: string
  role: string
  department: string
  office: string
  adminCode: string
  course?: string
  semester?: string
  studentId?: string
  dob?: string
  gender?: string
}

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true)
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [isRegistered, setIsRegistered] = useState(false)
  const [generatedPassword, setGeneratedPassword] = useState("")
  const [mounted, setMounted] = useState(false)
  const [formData, setFormData] = useState<FormData>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    role: "",
    department: "",
    office: "",
    adminCode: "",
    course: "",
    semester: "",
    studentId: "",
    dob: "",
    gender: "",
  })

  const router = useRouter()
  const { toast } = useToast()

  useEffect(() => {
    setMounted(true)
  }, [])

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const generatePassword = () => {
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*"
    let password = ""
    for (let i = 0; i < 12; i++) {
      password += chars.charAt(Math.floor(Math.random() * chars.length))
    }
    return password
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.email || !formData.password || !formData.role) {
      toast({
        title: "Error",
        description: "Please fill in all fields",
        variant: "destructive",
      })
      return
    }

    setIsLoading(true)

    setTimeout(() => {
      localStorage.setItem("userRole", formData.role)
      localStorage.setItem("userEmail", formData.email)
      const userData = {
        id: formData.studentId || formData.email,
        email: formData.email,
        name: `${formData.firstName} ${formData.lastName}`,
        role: formData.role,
        department: formData.department,
        course: formData.course
      }
      localStorage.setItem("user", JSON.stringify(userData))
      
      // Dispatch custom event to trigger immediate auth state update
      window.dispatchEvent(new StorageEvent('storage', {
        key: 'user',
        newValue: JSON.stringify(userData),
        oldValue: null,
        storageArea: localStorage
      }))
      
      toast({
        title: "Success",
        description: "Logged in successfully!",
      })

      // Redirect to role-specific dashboard
      switch (formData.role) {
        case "student":
          router.push("/student")
          break
        case "faculty":
          router.push("/faculty")
          break
        case "admin":
          router.push("/admin")
          break
        default:
          router.push("/dashboard")
      }
      
      setIsLoading(false)
    }, 1500)
  }

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()

    const requiredFields = [
      formData.firstName,
      formData.lastName,
      formData.email,
      formData.phone,
      formData.dob,
      formData.gender,
      formData.role
    ]

    if (requiredFields.some(field => !field)) {
      toast({
        title: "Error",
        description: "Please fill in all required fields",
        variant: "destructive",
      })
      return
    }

    if (formData.role === "faculty" && !formData.department) {
      toast({
        title: "Error",
        description: "Please select a department for faculty registration",
        variant: "destructive",
      })
      return
    }

    if (formData.role === "admin" && formData.adminCode !== "ADMIN123") {
      toast({
        title: "Error",
        description: "Invalid admin code",
        variant: "destructive",
      })
      return
    }

    setIsLoading(true)

    setTimeout(() => {
      const password = generatePassword()
      setGeneratedPassword(password)
      setIsRegistered(true)

      localStorage.setItem("userRole", formData.role)
      localStorage.setItem("userEmail", formData.email)
      const userData = {
        id: formData.studentId || formData.email,
        email: formData.email,
        name: `${formData.firstName} ${formData.lastName}`,
        role: formData.role,
        department: formData.department,
        course: formData.course
      }
      localStorage.setItem("user", JSON.stringify(userData))
      
      // Dispatch custom event to trigger immediate auth state update
      window.dispatchEvent(new StorageEvent('storage', {
        key: 'user',
        newValue: JSON.stringify(userData),
        oldValue: null,
        storageArea: localStorage
      }))
      
      toast({
        title: "Registration Successful!",
        description: "Your account has been created successfully.",
      })

      setIsLoading(false)
    }, 1500)
  }

  const resetForm = () => {
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
      role: "",
      department: "",
      office: "",
      adminCode: "",
      course: "",
      semester: "",
      studentId: "",
      dob: "",
      gender: "",
    })
    setIsRegistered(false)
    setGeneratedPassword("")
  }

  const toggleMode = () => {
    setIsLogin(!isLogin)
    resetForm()
  }

  const handleBackToHome = () => {
    router.push("/")
  }

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    )
  }

  if (isRegistered) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-r from-blue-400 to-indigo-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
          <div className="absolute top-40 left-40 w-96 h-96 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
        </div>

        {/* Grid pattern overlay */}
        <div className="absolute inset-0 bg-grid-white/10 bg-grid-16"></div>

        <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
          <Card className="max-w-md w-full border-0 shadow-2xl bg-white/10 backdrop-blur-md overflow-hidden transform transition-all duration-500 hover:scale-[1.02] border border-white/20">
            <div className="h-1 bg-gradient-to-r from-green-500 to-emerald-500"></div>
            
            <CardHeader className="text-center pb-8">
              <div className="w-20 h-20 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="h-10 w-10 text-white" />
              </div>
              <CardTitle className="text-2xl font-bold text-white mb-2">
                Registration Successful!
              </CardTitle>
              <CardDescription className="text-white/80">
                Your account has been created successfully
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
                <h3 className="font-semibold text-green-300 mb-2">Your Account Details:</h3>
                <div className="space-y-1 text-sm">
                  <p className="text-white/90"><strong>Name:</strong> {formData.firstName} {formData.lastName}</p>
                  <p className="text-white/90"><strong>Email:</strong> {formData.email}</p>
                  <p className="text-white/90"><strong>Role:</strong> {formData.role.charAt(0).toUpperCase() + formData.role.slice(1)}</p>
                  <p className="text-white/90"><strong>Generated Password:</strong> <span className="font-mono bg-green-500/20 px-2 py-1 rounded text-green-300">{generatedPassword}</span></p>
                </div>
              </div>
              
              <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
                <p className="text-sm text-blue-300">
                  <strong>Important:</strong> Save your password securely. You'll need it to login to your dashboard.
                </p>
              </div>

              <div className="flex gap-3">
                <Button 
                  onClick={() => {
                    // Redirect to role-specific dashboard
                    switch (formData.role) {
                      case "student":
                        router.push("/student")
                        break
                      case "faculty":
                        router.push("/faculty")
                        break
                      case "admin":
                        router.push("/admin")
                        break
                      default:
                        router.push("/dashboard")
                    }
                  }} 
                  className="flex-1 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white shadow-lg cursor-pointer"
                >
                  Go to Dashboard
                </Button>
                <Button 
                  variant="outline" 
                  onClick={resetForm}
                  className="flex-1 border-white/20 text-white hover:bg-white/10 cursor-pointer"
                >
                  Register Another
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-r from-blue-400 to-indigo-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute top-40 left-40 w-96 h-96 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full blur-3xl"></div>
      </div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-grid-white/10 bg-grid-16"></div>

      <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-6xl">
          {/* Back Button */}
          <div className="mb-6 text-left">
            <Button
              variant="ghost"
              onClick={handleBackToHome}
              className="text-white/80 hover:text-white hover:bg-white/10 transition-all duration-200 backdrop-blur-sm border border-white/20 cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Home
            </Button>
          </div>

          {/* Main Auth Container */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left Side - Branding & Info */}
            <div className="text-center lg:text-left space-y-6 sm:space-y-8 animate-fadeIn">
              <div className="flex justify-center lg:justify-start mb-6 sm:mb-8">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full blur-lg opacity-30 animate-pulse"></div>
                  <div className="relative bg-gradient-to-r from-purple-500 to-pink-500 rounded-full p-4 sm:p-6">
                    <GraduationCap className="h-12 w-12 sm:h-16 sm:w-16 text-white" />
                  </div>
                </div>
              </div>
              
              <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-4 sm:mb-6">
                {isLogin ? "Welcome Back" : "Join Campus ERP"}
              </h1>
              
              <p className="text-lg sm:text-xl text-white/80 mb-6 sm:mb-8 leading-relaxed px-4 lg:px-0">
                {isLogin 
                  ? "Sign in to access your personalized dashboard and manage your academic journey"
                  : "Create your account and join our comprehensive campus management system"
                }
              </p>

              {/* Feature Pills */}
              <div className="flex flex-wrap justify-center lg:justify-start gap-2 sm:gap-3 mb-6 sm:mb-8 px-4 lg:px-0">
                <div className="px-3 py-1 sm:px-4 sm:py-2 bg-white/10 backdrop-blur-sm rounded-full text-white text-xs sm:text-sm border border-white/20">
                  🎓 Role-Based Access
                </div>
                <div className="px-3 py-1 sm:px-4 sm:py-2 bg-white/10 backdrop-blur-sm rounded-full text-white text-xs sm:text-sm border border-white/20">
                  📊 Real-time Analytics
                </div>
                <div className="px-3 py-1 sm:px-4 sm:py-2 bg-white/10 backdrop-blur-sm rounded-full text-white text-xs sm:text-sm border border-white/20">
                  🔒 Secure Authentication
                </div>
              </div>

              {/* Role Icons */}
              <div className="flex justify-center lg:justify-start gap-4 sm:gap-8 px-4 lg:px-0">
                <div className="text-center">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center mb-2 transform hover:scale-110 transition-transform duration-300">
                    <Users className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
                  </div>
                  <p className="text-white/80 text-xs sm:text-sm">Students</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center mb-2 transform hover:scale-110 transition-transform duration-300">
                    <Building className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
                  </div>
                  <p className="text-white/80 text-xs sm:text-sm">Faculty</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full flex items-center justify-center mb-2 transform hover:scale-110 transition-transform duration-300">
                    <Lock className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
                  </div>
                  <p className="text-white/80 text-xs sm:text-sm">Admin</p>
                </div>
              </div>
            </div>

            {/* Right Side - Auth Form */}
            <Card className="border-0 shadow-2xl bg-white/10 backdrop-blur-md overflow-hidden transform transition-all duration-500 hover:scale-[1.02] border border-white/20">
              <div className="h-1 bg-gradient-to-r from-purple-500 to-pink-500"></div>
              
              <CardHeader className="text-center pb-8">
                <CardTitle className="text-2xl font-bold text-white mb-2">
                  {isLogin ? "Sign In" : "Create Account"}
                </CardTitle>
                <CardDescription className="text-white/70">
                  {isLogin ? "Enter your credentials to continue" : "Fill in your information to get started"}
                </CardDescription>
              </CardHeader>

              <CardContent className="px-8 pb-8">
                <form onSubmit={isLogin ? handleLogin : handleRegister} className="space-y-6">
                  <div className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="email" className="text-sm font-medium text-white/90">Email Address</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-white/50" />
                        <Input
                          id="email"
                          type="email"
                          placeholder="Enter your email"
                          value={formData.email}
                          onChange={(e) => handleInputChange("email", e.target.value)}
                          className="pl-10 h-12 bg-white/10 border-white/20 text-white placeholder-white/50 focus:border-purple-400 focus:ring-purple-400 focus:ring-2 focus:ring-opacity-50 transition-all duration-300 hover:bg-white/15 cursor-pointer"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="password" className="text-sm font-medium text-white/90">Password</Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-white/50" />
                        <Input
                          id="password"
                          type={showPassword ? "text" : "password"}
                          placeholder="Enter your password"
                          value={formData.password}
                          onChange={(e) => handleInputChange("password", e.target.value)}
                          className="pl-10 pr-10 h-12 bg-white/10 border-white/20 text-white placeholder-white/50 focus:border-purple-400 focus:ring-purple-400 focus:ring-2 focus:ring-opacity-50 transition-all duration-300 hover:bg-white/15 cursor-pointer"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/50 hover:text-white transition-colors cursor-pointer"
                        >
                          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </button>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="role" className="text-sm font-medium text-white/90">Select Your Role</Label>
                      <Select value={formData.role} onValueChange={(value) => handleInputChange("role", value)} required>
                        <SelectTrigger className="h-12 bg-white/10 border-white/20 text-white focus:border-purple-400 focus:ring-purple-400 focus:ring-2 focus:ring-opacity-50 transition-all duration-300 hover:bg-white/15 cursor-pointer">
                          <SelectValue placeholder="Choose your role" />
                        </SelectTrigger>
                        <SelectContent className="bg-gray-900 border-gray-700">
                          <SelectItem value="student" className="text-white hover:bg-gray-800">
                            <div className="flex items-center gap-2">
                              <Users className="h-4 w-4" />
                              Student
                            </div>
                          </SelectItem>
                          <SelectItem value="faculty" className="text-white hover:bg-gray-800">
                            <div className="flex items-center gap-2">
                              <Building className="h-4 w-4" />
                              Faculty
                            </div>
                          </SelectItem>
                          <SelectItem value="admin" className="text-white hover:bg-gray-800">
                            <div className="flex items-center gap-2">
                              <Lock className="h-4 w-4" />
                              Administrator
                            </div>
                          </SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Role-based fields for registration */}
                    {!isLogin && formData.role && (
                      <div className="space-y-4 p-4 bg-white/5 rounded-lg border border-white/10">
                        <h3 className="text-white font-semibold mb-4">
                          {formData.role === "student" && "Student Information"}
                          {formData.role === "faculty" && "Faculty Information"}
                          {formData.role === "admin" && "Admin Information"}
                        </h3>
                        
                        {/* Common fields */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="firstName" className="text-sm font-medium text-white/90">First Name</Label>
                            <div className="relative">
                              <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-white/50" />
                              <Input
                                id="firstName"
                                type="text"
                                placeholder="First name"
                                value={formData.firstName}
                                onChange={(e) => handleInputChange("firstName", e.target.value)}
                                className="pl-10 h-10 bg-white/10 border-white/20 text-white placeholder-white/50 focus:border-purple-400 focus:ring-purple-400 focus:ring-2 focus:ring-opacity-50 transition-all duration-300 hover:bg-white/15 cursor-pointer"
                                required
                              />
                            </div>
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="lastName" className="text-sm font-medium text-white/90">Last Name</Label>
                            <div className="relative">
                              <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-white/50" />
                              <Input
                                id="lastName"
                                type="text"
                                placeholder="Last name"
                                value={formData.lastName}
                                onChange={(e) => handleInputChange("lastName", e.target.value)}
                                className="pl-10 h-10 bg-white/10 border-white/20 text-white placeholder-white/50 focus:border-purple-400 focus:ring-purple-400 focus:ring-2 focus:ring-opacity-50 transition-all duration-300 hover:bg-white/15 cursor-pointer"
                                required
                              />
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="phone" className="text-sm font-medium text-white/90">Phone Number</Label>
                            <div className="relative">
                              <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-white/50" />
                              <Input
                                id="phone"
                                type="tel"
                                placeholder="Phone number"
                                value={formData.phone}
                                onChange={(e) => handleInputChange("phone", e.target.value)}
                                className="pl-10 h-10 bg-white/10 border-white/20 text-white placeholder-white/50 focus:border-purple-400 focus:ring-purple-400 focus:ring-2 focus:ring-opacity-50 transition-all duration-300 hover:bg-white/15 cursor-pointer"
                                required
                              />
                            </div>
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="dob" className="text-sm font-medium text-white/90">Date of Birth</Label>
                            <div className="relative">
                              <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-white/50" />
                              <Input
                                id="dob"
                                type="date"
                                placeholder="Date of birth"
                                value={formData.dob}
                                onChange={(e) => handleInputChange("dob", e.target.value)}
                                className="pl-10 h-10 bg-white/10 border-white/20 text-white placeholder-white/50 focus:border-purple-400 focus:ring-purple-400 focus:ring-2 focus:ring-opacity-50 transition-all duration-300 hover:bg-white/15 cursor-pointer"
                                required
                              />
                            </div>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="gender" className="text-sm font-medium text-white/90">Gender</Label>
                          <Select value={formData.gender} onValueChange={(value) => handleInputChange("gender", value)} required>
                            <SelectTrigger className="h-10 bg-white/10 border-white/20 text-white focus:border-purple-400 focus:ring-purple-400 focus:ring-2 focus:ring-opacity-50 transition-all duration-300 hover:bg-white/15 cursor-pointer">
                              <SelectValue placeholder="Select gender" />
                            </SelectTrigger>
                            <SelectContent className="bg-gray-900 border-gray-700">
                              <SelectItem value="male" className="text-white hover:bg-gray-800">Male</SelectItem>
                              <SelectItem value="female" className="text-white hover:bg-gray-800">Female</SelectItem>
                              <SelectItem value="other" className="text-white hover:bg-gray-800">Other</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>

                        {/* Role-specific fields */}
                        {formData.role === "student" && (
                          <>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                              <div className="space-y-2">
                                <Label htmlFor="studentId" className="text-sm font-medium text-white/90">Student ID</Label>
                                <div className="relative">
                                  <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-white/50" />
                                  <Input
                                    id="studentId"
                                    type="text"
                                    placeholder="Student ID"
                                    value={formData.studentId}
                                    onChange={(e) => handleInputChange("studentId", e.target.value)}
                                    className="pl-10 h-10 bg-white/10 border-white/20 text-white placeholder-white/50 focus:border-purple-400 focus:ring-purple-400 focus:ring-2 focus:ring-opacity-50 transition-all duration-300 hover:bg-white/15 cursor-pointer"
                                    required
                                  />
                                </div>
                              </div>
                              <div className="space-y-2">
                                <Label htmlFor="course" className="text-sm font-medium text-white/90">Course</Label>
                                <Select value={formData.course} onValueChange={(value) => handleInputChange("course", value)} required>
                                  <SelectTrigger className="h-10 bg-white/10 border-white/20 text-white focus:border-purple-400 focus:ring-purple-400 focus:ring-2 focus:ring-opacity-50 transition-all duration-300 hover:bg-white/15 cursor-pointer">
                                    <SelectValue placeholder="Select course" />
                                  </SelectTrigger>
                                  <SelectContent className="bg-gray-900 border-gray-700">
                                    <SelectItem value="computer-science" className="text-white hover:bg-gray-800">Computer Science</SelectItem>
                                    <SelectItem value="engineering" className="text-white hover:bg-gray-800">Engineering</SelectItem>
                                    <SelectItem value="business" className="text-white hover:bg-gray-800">Business</SelectItem>
                                    <SelectItem value="medicine" className="text-white hover:bg-gray-800">Medicine</SelectItem>
                                    <SelectItem value="arts" className="text-white hover:bg-gray-800">Arts</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="semester" className="text-sm font-medium text-white/90">Semester</Label>
                              <Select value={formData.semester} onValueChange={(value) => handleInputChange("semester", value)} required>
                                <SelectTrigger className="h-10 bg-white/10 border-white/20 text-white focus:border-purple-400 focus:ring-purple-400 focus:ring-2 focus:ring-opacity-50 transition-all duration-300 hover:bg-white/15 cursor-pointer">
                                  <SelectValue placeholder="Select semester" />
                                </SelectTrigger>
                                <SelectContent className="bg-gray-900 border-gray-700">
                                  <SelectItem value="1" className="text-white hover:bg-gray-800">1st Semester</SelectItem>
                                  <SelectItem value="2" className="text-white hover:bg-gray-800">2nd Semester</SelectItem>
                                  <SelectItem value="3" className="text-white hover:bg-gray-800">3rd Semester</SelectItem>
                                  <SelectItem value="4" className="text-white hover:bg-gray-800">4th Semester</SelectItem>
                                  <SelectItem value="5" className="text-white hover:bg-gray-800">5th Semester</SelectItem>
                                  <SelectItem value="6" className="text-white hover:bg-gray-800">6th Semester</SelectItem>
                                  <SelectItem value="7" className="text-white hover:bg-gray-800">7th Semester</SelectItem>
                                  <SelectItem value="8" className="text-white hover:bg-gray-800">8th Semester</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                          </>
                        )}

                        {formData.role === "faculty" && (
                          <>
                            <div className="space-y-2">
                              <Label htmlFor="department" className="text-sm font-medium text-white/90">Department</Label>
                              <Select value={formData.department} onValueChange={(value) => handleInputChange("department", value)} required>
                                <SelectTrigger className="h-10 bg-white/10 border-white/20 text-white focus:border-purple-400 focus:ring-purple-400 focus:ring-2 focus:ring-opacity-50 transition-all duration-300 hover:bg-white/15 cursor-pointer">
                                  <SelectValue placeholder="Select department" />
                                </SelectTrigger>
                                <SelectContent className="bg-gray-900 border-gray-700">
                                  <SelectItem value="computer-science" className="text-white hover:bg-gray-800">Computer Science</SelectItem>
                                  <SelectItem value="engineering" className="text-white hover:bg-gray-800">Engineering</SelectItem>
                                  <SelectItem value="business" className="text-white hover:bg-gray-800">Business</SelectItem>
                                  <SelectItem value="medicine" className="text-white hover:bg-gray-800">Medicine</SelectItem>
                                  <SelectItem value="arts" className="text-white hover:bg-gray-800">Arts</SelectItem>
                                  <SelectItem value="science" className="text-white hover:bg-gray-800">Science</SelectItem>
                                </SelectContent>
                              </Select>
                            </div>
                            <div className="space-y-2">
                              <Label htmlFor="office" className="text-sm font-medium text-white/90">Office Location</Label>
                              <div className="relative">
                                <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-white/50" />
                                <Input
                                  id="office"
                                  type="text"
                                  placeholder="Office location"
                                  value={formData.office}
                                  onChange={(e) => handleInputChange("office", e.target.value)}
                                  className="pl-10 h-10 bg-white/10 border-white/20 text-white placeholder-white/50 focus:border-purple-400 focus:ring-purple-400 focus:ring-2 focus:ring-opacity-50 transition-all duration-300 hover:bg-white/15 cursor-pointer"
                                  required
                                />
                              </div>
                            </div>
                          </>
                        )}

                        {formData.role === "admin" && (
                          <div className="space-y-2">
                            <Label htmlFor="adminCode" className="text-sm font-medium text-white/90">Admin Code</Label>
                            <div className="relative">
                              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-white/50" />
                              <Input
                                id="adminCode"
                                type="password"
                                placeholder="Enter admin code"
                                value={formData.adminCode}
                                onChange={(e) => handleInputChange("adminCode", e.target.value)}
                                className="pl-10 h-10 bg-white/10 border-white/20 text-white placeholder-white/50 focus:border-purple-400 focus:ring-purple-400 focus:ring-2 focus:ring-opacity-50 transition-all duration-300 hover:bg-white/15 cursor-pointer"
                                required
                              />
                            </div>
                            <p className="text-xs text-white/60">Default admin code: ADMIN123</p>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  <Button 
                    type="submit" 
                    className="w-full h-12 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold transform transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg cursor-pointer"
                    disabled={isLoading}
                  >
                    {isLoading ? (
                      <div className="flex items-center gap-2">
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>{isLogin ? "Signing in..." : "Creating account..."}</span>
                      </div>
                    ) : (
                      <span>{isLogin ? "Sign In to Dashboard" : "Create Account"}</span>
                    )}
                  </Button>

                  <div className="text-center">
                    <p className="text-sm text-white/70">
                      {isLogin ? "Don't have an account?" : "Already have an account?"}
                      <button
                        type="button"
                        onClick={toggleMode}
                        className="ml-1 text-purple-300 hover:text-purple-200 font-medium transition-colors underline cursor-pointer"
                      >
                        {isLogin ? "Register here" : "Sign in"}
                      </button>
                    </p>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Bottom Info */}
          <div className="text-center mt-12 text-white/60">
            <p className="text-sm">
              Experience seamless campus management with our comprehensive ERP solution
            </p>
            <div className="flex items-center justify-center gap-6 mt-4">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                <span className="text-xs">Secure Authentication</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                <span className="text-xs">Real-time Updates</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                <span className="text-xs">24/7 Support</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.8s ease-out;
        }
        .bg-grid-white\/10 {
          background-image: linear-gradient(to right, rgba(255, 255, 255, 0.1) 1px, transparent 1px),
                            linear-gradient(to bottom, rgba(255, 255, 255, 0.1) 1px, transparent 1px);
          background-size: 16px 16px;
        }
      `}</style>
    </div>
  )
}
