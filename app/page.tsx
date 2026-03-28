"use client"

import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { GraduationCap, Users, Building, BookOpen, ArrowRight, Sparkles, TrendingUp, Monitor, Smartphone, Tablet, Laptop, Shield, Zap, Globe, Award, Clock, CheckCircle } from "lucide-react"

export default function WelcomePage() {
  const router = useRouter()

  return (
    <div className="min-h-screen relative overflow-hidden" style={{
      backgroundImage: 'url("https://images.unsplash.com/photo-1556761175-5973dc0f32e7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1920&q=80")',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundRepeat: 'no-repeat',
      backgroundAttachment: 'fixed'
    }}>
      {/* Simple dark overlay for text visibility */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/70 via-blue-900/70 to-indigo-900/70"></div>

      <div className="relative z-10 min-h-screen flex items-center justify-center p-4">
        <div className="w-full max-w-6xl">
          {/* Responsive Navigation Bar */}
          <nav className="flex flex-col sm:flex-row justify-between items-center mb-8 sm:mb-16 backdrop-blur-sm bg-white/10 rounded-full px-4 sm:px-8 py-3 sm:py-4 border border-white/20">
            <div className="flex items-center gap-3 mb-3 sm:mb-0">
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                <GraduationCap className="h-4 w-4 sm:h-6 sm:w-6 text-white" />
              </div>
              <span className="text-white font-bold text-lg sm:text-xl">Campus ERP</span>
            </div>
            <div className="flex items-center gap-3 sm:gap-6">
              <div className="flex items-center gap-2 text-white/80 text-xs sm:text-sm">
                <Shield className="h-3 w-3 sm:h-4 sm:w-4" />
                <span className="hidden sm:inline">Secure</span>
                <span className="sm:hidden">🔒</span>
              </div>
              <div className="flex items-center gap-2 text-white/80 text-xs sm:text-sm">
                <Zap className="h-3 w-3 sm:h-4 sm:w-4" />
                <span className="hidden sm:inline">Fast</span>
                <span className="sm:hidden">⚡</span>
              </div>
              <div className="flex items-center gap-2 text-white/80 text-xs sm:text-sm">
                <Globe className="h-3 w-3 sm:h-4 sm:w-4" />
                <span className="hidden sm:inline">Global</span>
                <span className="sm:hidden">🌍</span>
              </div>
            </div>
          </nav>

          {/* Responsive Hero Section */}
          <div className="text-center mb-12 sm:mb-16 lg:mb-20 animate-fadeIn">
            <div className="flex justify-center mb-6 sm:mb-8">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full blur-lg opacity-30 animate-pulse"></div>
                <div className="relative bg-gradient-to-r from-purple-500 to-pink-500 rounded-full p-4 sm:p-6 lg:p-8 shadow-2xl">
                  <GraduationCap className="h-12 w-12 sm:h-16 sm:w-16 lg:h-20 lg:w-20 text-white" />
                </div>
              </div>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent mb-4 sm:mb-6 leading-tight px-4">
              Campus ERP
            </h1>
            
            <p className="text-lg sm:text-xl lg:text-2xl xl:text-3xl text-white/90 mb-6 sm:mb-8 max-w-4xl mx-auto leading-relaxed font-light px-4">
              Transform Your Educational Experience with Our Comprehensive Campus Management System
            </p>
            
            <div className="flex items-center justify-center gap-2 sm:gap-3 text-base sm:text-lg lg:text-xl text-white/80 mb-8 sm:mb-12 px-4">
              <Sparkles className="h-4 w-4 sm:h-5 sm:w-5 lg:h-6 lg:w-6 text-yellow-400 animate-pulse" />
              <span className="font-medium text-sm sm:text-base">Empowering Education Management Worldwide</span>
              <Sparkles className="h-4 w-4 sm:h-5 sm:w-5 lg:h-6 lg:w-6 text-yellow-400 animate-pulse" />
            </div>

            {/* Responsive Stats Bar */}
            <div className="flex flex-wrap justify-center gap-4 sm:gap-8 lg:gap-12 mb-12 sm:mb-16 px-4">
              <div className="text-center">
                <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-1 sm:mb-2">10K+</div>
                <div className="text-white/70 text-xs sm:text-sm">Active Students</div>
              </div>
              <div className="text-center">
                <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-1 sm:mb-2">500+</div>
                <div className="text-white/70 text-xs sm:text-sm">Faculty Members</div>
              </div>
              <div className="text-center">
                <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-1 sm:mb-2">99.9%</div>
                <div className="text-white/70 text-xs sm:text-sm">Uptime</div>
              </div>
              <div className="text-center">
                <div className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-1 sm:mb-2">24/7</div>
                <div className="text-white/70 text-xs sm:text-sm">Support</div>
              </div>
            </div>
          </div>

          {/* Enhanced Feature Cards with Images */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 mb-12 lg:mb-20 px-4">
            <Card className="border-0 shadow-2xl bg-white/10 backdrop-blur-md overflow-hidden transform transition-all duration-500 hover:scale-105 hover:shadow-3xl cursor-pointer border border-white/20 group">
              <div className="relative h-48 sm:h-56 lg:h-64 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" 
                  alt="Student Portal" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute top-4 right-4 bg-blue-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                  Student
                </div>
              </div>
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <Users className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-xl lg:text-2xl font-bold text-white mb-2 cursor-pointer hover:text-blue-300 transition-colors duration-300">
                  Student Portal
                </CardTitle>
                <CardDescription className="text-white/80 text-sm lg:text-lg">
                  Access courses, grades, and academic resources
                </CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <ul className="space-y-2 lg:space-y-3 text-white/90">
                  <li className="flex items-center justify-center gap-2 cursor-pointer hover:text-blue-300 transition-colors duration-300">
                    <CheckCircle className="h-3 w-3 lg:h-4 lg:w-4 text-blue-400" />
                    <span className="text-xs lg:text-sm">Course Management</span>
                  </li>
                  <li className="flex items-center justify-center gap-2 cursor-pointer hover:text-blue-300 transition-colors duration-300">
                    <CheckCircle className="h-3 w-3 lg:h-4 lg:w-4 text-blue-400" />
                    <span className="text-xs lg:text-sm">Grade Tracking</span>
                  </li>
                  <li className="flex items-center justify-center gap-2 cursor-pointer hover:text-blue-300 transition-colors duration-300">
                    <CheckCircle className="h-3 w-3 lg:h-4 lg:w-4 text-blue-400" />
                    <span className="text-xs lg:text-sm">Assignment Portal</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-2xl bg-white/10 backdrop-blur-md overflow-hidden transform transition-all duration-500 hover:scale-105 hover:shadow-3xl cursor-pointer border border-white/20 group">
              <div className="relative h-48 sm:h-56 lg:h-64 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" 
                  alt="Faculty Dashboard" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                  Faculty
                </div>
              </div>
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <Building className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-xl lg:text-2xl font-bold text-white mb-2 cursor-pointer hover:text-green-300 transition-colors duration-300">
                  Faculty Dashboard
                </CardTitle>
                <CardDescription className="text-white/80 text-sm lg:text-lg">
                  Manage classes, students, and academic content
                </CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <ul className="space-y-2 lg:space-y-3 text-white/90">
                  <li className="flex items-center justify-center gap-2 cursor-pointer hover:text-green-300 transition-colors duration-300">
                    <CheckCircle className="h-3 w-3 lg:h-4 lg:w-4 text-green-400" />
                    <span className="text-xs lg:text-sm">Class Management</span>
                  </li>
                  <li className="flex items-center justify-center gap-2 cursor-pointer hover:text-green-300 transition-colors duration-300">
                    <CheckCircle className="h-3 w-3 lg:h-4 lg:w-4 text-green-400" />
                    <span className="text-xs lg:text-sm">Student Analytics</span>
                  </li>
                  <li className="flex items-center justify-center gap-2 cursor-pointer hover:text-green-300 transition-colors duration-300">
                    <CheckCircle className="h-3 w-3 lg:h-4 lg:w-4 text-green-400" />
                    <span className="text-xs lg:text-sm">Content Creation</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-2xl bg-white/10 backdrop-blur-md overflow-hidden transform transition-all duration-500 hover:scale-105 hover:shadow-3xl cursor-pointer border border-white/20 group">
              <div className="relative h-48 sm:h-56 lg:h-64 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" 
                  alt="Admin Control" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
                <div className="absolute top-4 right-4 bg-purple-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                  Admin
                </div>
              </div>
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                  <TrendingUp className="h-8 w-8 text-white" />
                </div>
                <CardTitle className="text-xl lg:text-2xl font-bold text-white mb-2 cursor-pointer hover:text-purple-300 transition-colors duration-300">
                  Admin Control
                </CardTitle>
                <CardDescription className="text-white/80 text-sm lg:text-lg">
                  Oversee entire campus operations
                </CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <ul className="space-y-2 lg:space-y-3 text-white/90">
                  <li className="flex items-center justify-center gap-2 cursor-pointer hover:text-purple-300 transition-colors duration-300">
                    <CheckCircle className="h-3 w-3 lg:h-4 lg:w-4 text-purple-400" />
                    <span className="text-xs lg:text-sm">System Administration</span>
                  </li>
                  <li className="flex items-center justify-center gap-2 cursor-pointer hover:text-purple-300 transition-colors duration-300">
                    <CheckCircle className="h-3 w-3 lg:h-4 lg:w-4 text-purple-400" />
                    <span className="text-xs lg:text-sm">User Management</span>
                  </li>
                  <li className="flex items-center justify-center gap-2 cursor-pointer hover:text-purple-300 transition-colors duration-300">
                    <CheckCircle className="h-3 w-3 lg:h-4 lg:w-4 text-purple-400" />
                    <span className="text-xs lg:text-sm">Resource Management</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          {/* Single Unified Login/Register Card */}
          <div className="flex justify-center mb-12 sm:mb-16 lg:mb-20 px-4">
            <Card className="border-0 shadow-2xl bg-white/10 backdrop-blur-md overflow-hidden transform transition-all duration-500 hover:scale-105 hover:shadow-3xl cursor-pointer max-w-md w-full sm:max-w-lg border border-white/20 group">
              <div className="relative h-48 sm:h-56 lg:h-64 overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80" 
                  alt="Get Started" 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute top-4 right-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                  Portal Access
                </div>
              </div>
              <CardHeader className="text-center pb-4 sm:pb-6">
                <div className="flex justify-center gap-4 sm:gap-8 mb-4 sm:mb-6">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg">
                    <BookOpen className="h-6 w-6 sm:h-8 sm:w-8 lg:h-10 lg:w-10 text-white" />
                  </div>
                  <div className="w-12 h-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg">
                    <Users className="h-6 w-6 sm:h-8 sm:w-8 lg:h-10 lg:w-10 text-white" />
                  </div>
                </div>
                <CardTitle className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white mb-2 sm:mb-4 cursor-pointer hover:scale-105 transition-transform duration-300">
                  Get Started
                </CardTitle>
                <CardDescription className="text-base sm:text-lg lg:text-xl text-white/90">
                  Login to your account or create a new one
                </CardDescription>
              </CardHeader>
              <CardContent className="text-center pb-6 sm:pb-8 space-y-4 sm:space-y-6">
                <Button 
                  onClick={() => router.push("/auth")} 
                  className="w-full bg-gradient-to-r from-white to-gray-100 text-purple-600 hover:from-gray-100 hover:to-white font-bold py-3 sm:py-4 lg:py-6 px-6 sm:px-8 lg:px-12 text-base sm:text-lg lg:text-xl transform transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/25 cursor-pointer relative overflow-hidden group"
                >
                  <span className="relative z-10 flex items-center gap-2 sm:gap-3">
                    Login or Register
                    <ArrowRight className="h-4 w-4 sm:h-5 sm:w-5 lg:h-6 lg:w-6 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                </Button>
                <p className="text-white/80 text-sm sm:text-base lg:text-lg px-4">
                  Join students, faculty, and administrators in our comprehensive campus management system
                </p>
                <div className="flex justify-center gap-2 sm:gap-4 flex-wrap">
                  <div className="flex items-center gap-1 sm:gap-2 text-white/70 text-xs sm:text-sm">
                    <Shield className="h-3 w-3 sm:h-4 sm:w-4" />
                    <span className="hidden sm:inline">Secure</span>
                    <span className="sm:hidden">🔒</span>
                  </div>
                  <div className="flex items-center gap-1 sm:gap-2 text-white/70 text-xs sm:text-sm">
                    <Zap className="h-3 w-3 sm:h-4 sm:w-4" />
                    <span className="hidden sm:inline">Fast</span>
                    <span className="sm:hidden">⚡</span>
                  </div>
                  <div className="flex items-center gap-1 sm:gap-2 text-white/70 text-xs sm:text-sm">
                    <Award className="h-3 w-3 sm:h-4 sm:w-4" />
                    <span className="hidden sm:inline">Reliable</span>
                    <span className="sm:hidden">🏆</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Responsive Footer */}
          <div className="text-center mt-12 sm:mt-16 lg:mt-20 text-white/60 px-4">
            <p className="text-base sm:text-lg mb-6 sm:mb-8">
              Experience seamless campus management with our comprehensive ERP solution
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-8 mb-6 sm:mb-8">
              <div className="flex items-center gap-2 sm:gap-3 px-4 sm:px-6 py-2 sm:py-3 bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
                <div className="w-2 h-2 sm:w-3 sm:h-3 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-xs sm:text-sm">Secure Authentication</span>
              </div>
              <div className="flex items-center gap-2 sm:gap-3 px-4 sm:px-6 py-2 sm:py-3 bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
                <div className="w-2 h-2 sm:w-3 sm:h-3 bg-blue-400 rounded-full animate-pulse"></div>
                <span className="text-xs sm:text-sm">Real-time Updates</span>
              </div>
              <div className="flex items-center gap-2 sm:gap-3 px-4 sm:px-6 py-2 sm:py-3 bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
                <div className="w-2 h-2 sm:w-3 sm:h-3 bg-purple-400 rounded-full animate-pulse"></div>
                <span className="text-xs sm:text-sm">24/7 Support</span>
              </div>
            </div>
            
            {/* Device Compatibility Section */}
            <div className="mb-8">
              <h3 className="text-white/80 text-sm sm:text-base mb-4">Available on all devices</h3>
              <div className="flex justify-center gap-4 sm:gap-6">
                <div className="flex flex-col items-center gap-2 text-white/60">
                  <Monitor className="h-6 w-6 sm:h-8 sm:w-8" />
                  <span className="text-xs">Desktop</span>
                </div>
                <div className="flex flex-col items-center gap-2 text-white/60">
                  <Laptop className="h-6 w-6 sm:h-8 sm:w-8" />
                  <span className="text-xs">Laptop</span>
                </div>
                <div className="flex flex-col items-center gap-2 text-white/60">
                  <Tablet className="h-6 w-6 sm:h-8 sm:w-8" />
                  <span className="text-xs">Tablet</span>
                </div>
                <div className="flex flex-col items-center gap-2 text-white/60">
                  <Smartphone className="h-6 w-6 sm:h-8 sm:w-8" />
                  <span className="text-xs">Mobile</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 text-white/50 text-xs sm:text-sm">
              <div className="flex items-center gap-2">
                <Clock className="h-3 w-3 sm:h-4 sm:w-4" />
                <span>© 2024 Campus ERP</span>
              </div>
              <div className="flex items-center gap-2">
                <Globe className="h-3 w-3 sm:h-4 sm:w-4" />
                <span>Global Reach</span>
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
        @keyframes gradientShift {
          0% { background-position: 0% 0%; }
          50% { background-position: 100% 100%; }
          100% { background-position: 0% 0%; }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.8s ease-out;
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); opacity: 0.3; }
          50% { transform: translateY(-20px) rotate(180deg); opacity: 0.8; }
        }
        .animate-float {
          animation: float linear infinite;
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
