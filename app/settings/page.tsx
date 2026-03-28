"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { 
  User, 
  Bell, 
  Shield, 
  Palette, 
  Globe, 
  Mail, 
  Smartphone, 
  Monitor, 
  Moon, 
  Sun, 
  Volume2, 
  Wifi, 
  Database, 
  Key,
  Eye,
  EyeOff,
  Lock,
  Unlock,
  Check,
  X,
  AlertCircle,
  Info,
  Settings as SettingsIcon
} from "lucide-react"
import { useRouter } from "next/navigation"

export default function SettingsPage() {
  const router = useRouter()
  
  // Profile Settings
  const [profileData, setProfileData] = useState({
    firstName: "Bhanu",
    lastName: "Asati",
    email: "bhanuasati13@gmail.com",
    phone: "+1234567890",
    department: "Computer Science",
    office: "Room 301",
    bio: "Experienced faculty member specializing in Computer Science and Software Engineering.",
  })

  // Notification Settings
  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    pushNotifications: true,
    smsNotifications: false,
    assignmentReminders: true,
    classReminders: true,
    gradeUpdates: true,
    systemUpdates: false,
  })

  // Privacy Settings
  const [privacy, setPrivacy] = useState({
    profileVisibility: "public",
    showEmail: true,
    showPhone: false,
    showDepartment: true,
    twoFactorAuth: false,
    dataSharing: false,
  })

  // Appearance Settings
  const [appearance, setAppearance] = useState({
    theme: "light",
    language: "english",
    fontSize: "medium",
    sidebarCollapsed: false,
    animations: true,
    compactMode: false,
  })

  // Security Settings
  const [security, setSecurity] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
    sessionTimeout: "30",
    loginAlerts: true,
    passwordStrength: "strong",
  })

  const handleSaveProfile = () => {
    // Save profile logic here
    console.log("Profile saved:", profileData)
  }

  const handleSaveNotifications = () => {
    // Save notifications logic here
    console.log("Notifications saved:", notifications)
  }

  const handleSavePrivacy = () => {
    // Save privacy logic here
    console.log("Privacy saved:", privacy)
  }

  const handleSaveAppearance = () => {
    // Save appearance logic here
    console.log("Appearance saved:", appearance)
  }

  const handleSaveSecurity = () => {
    // Save security logic here
    console.log("Security saved:", security)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-200 dark:bg-blue-900 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-200 dark:bg-purple-900 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute top-40 left-40 w-80 h-80 bg-pink-200 dark:bg-pink-900 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10">
        {/* Header */}
        <div className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl border-b border-white/20 dark:border-gray-700/20 shadow-lg">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Button
                  variant="ghost"
                  size="sm"
                  className="cursor-pointer hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all duration-200"
                  onClick={() => router.back()}
                >
                  <SettingsIcon className="h-5 w-5" />
                </Button>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Settings
                </h1>
              </div>
              <Button
                onClick={() => router.push("/dashboard")}
                className="cursor-pointer hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all duration-200"
              >
                Back to Dashboard
              </Button>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Tabs defaultValue="profile" className="space-y-6">
            <TabsList className="grid w-full grid-cols-2 sm:grid-cols-3 lg:w-auto lg:inline-flex bg-white/90 dark:bg-gray-800/90 backdrop-blur-xl p-1 rounded-xl shadow-lg border border-white/20 dark:border-gray-700/20">
              <TabsTrigger value="profile" className="gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-purple-500 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer">
                <User className="h-4 w-4" />
                <span className="hidden sm:inline">Profile</span>
              </TabsTrigger>
              <TabsTrigger value="notifications" className="gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-purple-500 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer">
                <Bell className="h-4 w-4" />
                <span className="hidden sm:inline">Notifications</span>
              </TabsTrigger>
              <TabsTrigger value="privacy" className="gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-purple-500 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer">
                <Shield className="h-4 w-4" />
                <span className="hidden sm:inline">Privacy</span>
              </TabsTrigger>
              <TabsTrigger value="appearance" className="gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-purple-500 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer">
                <Palette className="h-4 w-4" />
                <span className="hidden sm:inline">Appearance</span>
              </TabsTrigger>
              <TabsTrigger value="security" className="gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-500 data-[state=active]:to-purple-500 data-[state=active]:text-white data-[state=active]:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer">
                <Key className="h-4 w-4" />
                <span className="hidden sm:inline">Security</span>
              </TabsTrigger>
            </TabsList>

            {/* Profile Tab */}
            <TabsContent value="profile" className="space-y-6">
              <Card className="border-0 shadow-lg bg-white dark:bg-gray-800">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="h-5 w-5" />
                    Profile Information
                  </CardTitle>
                  <CardDescription>
                    Update your personal information and contact details
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="firstName">First Name</Label>
                        <Input
                          id="firstName"
                          value={profileData.firstName}
                          onChange={(e) => setProfileData({...profileData, firstName: e.target.value})}
                          className="cursor-pointer"
                        />
                      </div>
                      <div>
                        <Label htmlFor="lastName">Last Name</Label>
                        <Input
                          id="lastName"
                          value={profileData.lastName}
                          onChange={(e) => setProfileData({...profileData, lastName: e.target.value})}
                          className="cursor-pointer"
                        />
                      </div>
                      <div>
                        <Label htmlFor="email">Email</Label>
                        <Input
                          id="email"
                          type="email"
                          value={profileData.email}
                          onChange={(e) => setProfileData({...profileData, email: e.target.value})}
                          className="cursor-pointer"
                        />
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input
                          id="phone"
                          value={profileData.phone}
                          onChange={(e) => setProfileData({...profileData, phone: e.target.value})}
                          className="cursor-pointer"
                        />
                      </div>
                      <div>
                        <Label htmlFor="department">Department</Label>
                        <Select value={profileData.department} onValueChange={(value) => setProfileData({...profileData, department: value})}>
                          <SelectTrigger className="cursor-pointer">
                            <SelectValue placeholder="Select department" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Computer Science">Computer Science</SelectItem>
                            <SelectItem value="Engineering">Engineering</SelectItem>
                            <SelectItem value="Business">Business Administration</SelectItem>
                            <SelectItem value="Arts & Sciences">Arts & Sciences</SelectItem>
                            <SelectItem value="Medicine">Medicine</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="office">Office</Label>
                        <Input
                          id="office"
                          value={profileData.office}
                          onChange={(e) => setProfileData({...profileData, office: e.target.value})}
                          className="cursor-pointer"
                        />
                      </div>
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="bio">Bio</Label>
                    <textarea
                      id="bio"
                      value={profileData.bio}
                      onChange={(e) => setProfileData({...profileData, bio: e.target.value})}
                      className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer hover:border-blue-500 dark:hover:border-blue-400 transition-colors duration-200 resize-none"
                      rows={4}
                    />
                  </div>
                  <div className="flex justify-end">
                    <Button onClick={handleSaveProfile} className="cursor-pointer hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all duration-200">
                      Save Profile
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Notifications Tab */}
            <TabsContent value="notifications" className="space-y-6">
              <Card className="border-0 shadow-lg bg-white dark:bg-gray-800">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Bell className="h-5 w-5" />
                    Notification Preferences
                  </CardTitle>
                  <CardDescription>
                    Choose how you want to receive notifications
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="emailNotifications" className="text-base font-medium">Email Notifications</Label>
                        <p className="text-sm text-gray-500">Receive notifications via email</p>
                      </div>
                      <Switch
                        id="emailNotifications"
                        checked={notifications.emailNotifications}
                        onCheckedChange={(checked) => setNotifications({...notifications, emailNotifications: checked})}
                        className="cursor-pointer"
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="pushNotifications" className="text-base font-medium">Push Notifications</Label>
                        <p className="text-sm text-gray-500">Receive push notifications in browser</p>
                      </div>
                      <Switch
                        id="pushNotifications"
                        checked={notifications.pushNotifications}
                        onCheckedChange={(checked) => setNotifications({...notifications, pushNotifications: checked})}
                        className="cursor-pointer"
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <Label htmlFor="smsNotifications" className="text-base font-medium">SMS Notifications</Label>
                        <p className="text-sm text-gray-500">Receive notifications via SMS</p>
                      </div>
                      <Switch
                        id="smsNotifications"
                        checked={notifications.smsNotifications}
                        onCheckedChange={(checked) => setNotifications({...notifications, smsNotifications: checked})}
                        className="cursor-pointer"
                      />
                    </div>
                  </div>
                  
                  <div className="border-t pt-6">
                    <h3 className="text-lg font-semibold mb-4">Notification Types</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <Label htmlFor="assignmentReminders" className="text-base font-medium">Assignment Reminders</Label>
                          <p className="text-sm text-gray-500">Get reminded about upcoming assignments</p>
                        </div>
                        <Switch
                          id="assignmentReminders"
                          checked={notifications.assignmentReminders}
                          onCheckedChange={(checked) => setNotifications({...notifications, assignmentReminders: checked})}
                          className="cursor-pointer"
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <Label htmlFor="classReminders" className="text-base font-medium">Class Reminders</Label>
                          <p className="text-sm text-gray-500">Get notified about upcoming classes</p>
                        </div>
                        <Switch
                          id="classReminders"
                          checked={notifications.classReminders}
                          onCheckedChange={(checked) => setNotifications({...notifications, classReminders: checked})}
                          className="cursor-pointer"
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <Label htmlFor="gradeUpdates" className="text-base font-medium">Grade Updates</Label>
                          <p className="text-sm text-gray-500">Get notified when grades are posted</p>
                        </div>
                        <Switch
                          id="gradeUpdates"
                          checked={notifications.gradeUpdates}
                          onCheckedChange={(checked) => setNotifications({...notifications, gradeUpdates: checked})}
                          className="cursor-pointer"
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <Label htmlFor="systemUpdates" className="text-base font-medium">System Updates</Label>
                          <p className="text-sm text-gray-500">Get notified about system changes</p>
                        </div>
                        <Switch
                          id="systemUpdates"
                          checked={notifications.systemUpdates}
                          onCheckedChange={(checked) => setNotifications({...notifications, systemUpdates: checked})}
                          className="cursor-pointer"
                        />
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex justify-end">
                    <Button onClick={handleSaveNotifications} className="cursor-pointer hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all duration-200">
                      Save Preferences
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Privacy Tab */}
            <TabsContent value="privacy" className="space-y-6">
              <Card className="border-0 shadow-lg bg-white dark:bg-gray-800">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="h-5 w-5" />
                    Privacy Settings
                  </CardTitle>
                  <CardDescription>
                    Control your privacy and data sharing preferences
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="profileVisibility" className="text-base font-medium">Profile Visibility</Label>
                      <Select value={privacy.profileVisibility} onValueChange={(value) => setPrivacy({...privacy, profileVisibility: value})}>
                        <SelectTrigger className="cursor-pointer">
                          <SelectValue placeholder="Select visibility" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="public">Public</SelectItem>
                          <SelectItem value="private">Private</SelectItem>
                          <SelectItem value="faculty">Faculty Only</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Information Sharing</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <Label htmlFor="showEmail" className="text-base font-medium">Show Email</Label>
                          <p className="text-sm text-gray-500">Display email in your profile</p>
                        </div>
                        <Switch
                          id="showEmail"
                          checked={privacy.showEmail}
                          onCheckedChange={(checked) => setPrivacy({...privacy, showEmail: checked})}
                          className="cursor-pointer"
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <Label htmlFor="showPhone" className="text-base font-medium">Show Phone</Label>
                          <p className="text-sm text-gray-500">Display phone number in your profile</p>
                        </div>
                        <Switch
                          id="showPhone"
                          checked={privacy.showPhone}
                          onCheckedChange={(checked) => setPrivacy({...privacy, showPhone: checked})}
                          className="cursor-pointer"
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <Label htmlFor="showDepartment" className="text-base font-medium">Show Department</Label>
                          <p className="text-sm text-gray-500">Display department in your profile</p>
                        </div>
                        <Switch
                          id="showDepartment"
                          checked={privacy.showDepartment}
                          onCheckedChange={(checked) => setPrivacy({...privacy, showDepartment: checked})}
                          className="cursor-pointer"
                        />
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Security</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <Label htmlFor="twoFactorAuth" className="text-base font-medium">Two-Factor Authentication</Label>
                          <p className="text-sm text-gray-500">Add an extra layer of security</p>
                        </div>
                        <Switch
                          id="twoFactorAuth"
                          checked={privacy.twoFactorAuth}
                          onCheckedChange={(checked) => setPrivacy({...privacy, twoFactorAuth: checked})}
                          className="cursor-pointer"
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <Label htmlFor="dataSharing" className="text-base font-medium">Data Sharing</Label>
                          <p className="text-sm text-gray-500">Allow data sharing with third parties</p>
                        </div>
                        <Switch
                          id="dataSharing"
                          checked={privacy.dataSharing}
                          onCheckedChange={(checked) => setPrivacy({...privacy, dataSharing: checked})}
                          className="cursor-pointer"
                        />
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex justify-end">
                    <Button onClick={handleSavePrivacy} className="cursor-pointer hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all duration-200">
                      Save Privacy Settings
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Appearance Tab */}
            <TabsContent value="appearance" className="space-y-6">
              <Card className="border-0 shadow-lg bg-white dark:bg-gray-800">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Palette className="h-5 w-5" />
                    Appearance Settings
                  </CardTitle>
                  <CardDescription>
                    Customize the look and feel of your interface
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="theme" className="text-base font-medium">Theme</Label>
                        <Select value={appearance.theme} onValueChange={(value) => setAppearance({...appearance, theme: value})}>
                          <SelectTrigger className="cursor-pointer">
                            <SelectValue placeholder="Select theme" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="light">Light</SelectItem>
                            <SelectItem value="dark">Dark</SelectItem>
                            <SelectItem value="system">System</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="language" className="text-base font-medium">Language</Label>
                        <Select value={appearance.language} onValueChange={(value) => setAppearance({...appearance, language: value})}>
                          <SelectTrigger className="cursor-pointer">
                            <SelectValue placeholder="Select language" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="english">English</SelectItem>
                            <SelectItem value="spanish">Spanish</SelectItem>
                            <SelectItem value="french">French</SelectItem>
                            <SelectItem value="german">German</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="fontSize" className="text-base font-medium">Font Size</Label>
                        <Select value={appearance.fontSize} onValueChange={(value) => setAppearance({...appearance, fontSize: value})}>
                          <SelectTrigger className="cursor-pointer">
                            <SelectValue placeholder="Select font size" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="small">Small</SelectItem>
                            <SelectItem value="medium">Medium</SelectItem>
                            <SelectItem value="large">Large</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <Label htmlFor="sessionTimeout" className="text-base font-medium">Session Timeout</Label>
                        <Select value={appearance.sessionTimeout} onValueChange={(value) => setAppearance({...appearance, sessionTimeout: value})}>
                          <SelectTrigger className="cursor-pointer">
                            <SelectValue placeholder="Select timeout" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="15">15 minutes</SelectItem>
                            <SelectItem value="30">30 minutes</SelectItem>
                            <SelectItem value="60">1 hour</SelectItem>
                            <SelectItem value="120">2 hours</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Interface Options</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <Label htmlFor="sidebarCollapsed" className="text-base font-medium">Compact Sidebar</Label>
                          <p className="text-sm text-gray-500">Use collapsed sidebar by default</p>
                        </div>
                        <Switch
                          id="sidebarCollapsed"
                          checked={appearance.sidebarCollapsed}
                          onCheckedChange={(checked) => setAppearance({...appearance, sidebarCollapsed: checked})}
                          className="cursor-pointer"
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <Label htmlFor="animations" className="text-base font-medium">Animations</Label>
                          <p className="text-sm text-gray-500">Enable interface animations</p>
                        </div>
                        <Switch
                          id="animations"
                          checked={appearance.animations}
                          onCheckedChange={(checked) => setAppearance({...appearance, animations: checked})}
                          className="cursor-pointer"
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          <Label htmlFor="compactMode" className="text-base font-medium">Compact Mode</Label>
                          <p className="text-sm text-gray-500">Use compact layout</p>
                        </div>
                        <Switch
                          id="compactMode"
                          checked={appearance.compactMode}
                          onCheckedChange={(checked) => setAppearance({...appearance, compactMode: checked})}
                          className="cursor-pointer"
                        />
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex justify-end">
                    <Button onClick={handleSaveAppearance} className="cursor-pointer hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all duration-200">
                      Save Appearance
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Security Tab */}
            <TabsContent value="security" className="space-y-6">
              <Card className="border-0 shadow-lg bg-white dark:bg-gray-800">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Key className="h-5 w-5" />
                    Security Settings
                  </CardTitle>
                  <CardDescription>
                    Manage your account security and authentication
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Change Password</h3>
                    <div className="space-y-4">
                      <div>
                        <Label htmlFor="currentPassword">Current Password</Label>
                        <Input
                          id="currentPassword"
                          type="password"
                          value={security.currentPassword}
                          onChange={(e) => setSecurity({...security, currentPassword: e.target.value})}
                          className="cursor-pointer"
                        />
                      </div>
                      <div>
                        <Label htmlFor="newPassword">New Password</Label>
                        <Input
                          id="newPassword"
                          type="password"
                          value={security.newPassword}
                          onChange={(e) => setSecurity({...security, newPassword: e.target.value})}
                          className="cursor-pointer"
                        />
                      </div>
                      <div>
                        <Label htmlFor="confirmPassword">Confirm Password</Label>
                        <Input
                          id="confirmPassword"
                          type="password"
                          value={security.confirmPassword}
                          onChange={(e) => setSecurity({...security, confirmPassword: e.target.value})}
                          className="cursor-pointer"
                        />
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Security Options</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div>
                          <Label htmlFor="loginAlerts" className="text-base font-medium">Login Alerts</Label>
                          <p className="text-sm text-gray-500">Get notified about login attempts</p>
                        </div>
                        <Switch
                          id="loginAlerts"
                          checked={security.loginAlerts}
                          onCheckedChange={(checked) => setSecurity({...security, loginAlerts: checked})}
                          className="cursor-pointer"
                        />
                      </div>
                      <div>
                        <Label htmlFor="passwordStrength" className="text-base font-medium">Password Strength</Label>
                        <Select value={security.passwordStrength} onValueChange={(value) => setSecurity({...security, passwordStrength: value})}>
                          <SelectTrigger className="cursor-pointer">
                            <SelectValue placeholder="Select strength" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="weak">Weak</SelectItem>
                            <SelectItem value="medium">Medium</SelectItem>
                            <SelectItem value="strong">Strong</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex justify-end">
                    <Button onClick={handleSaveSecurity} className="cursor-pointer hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all duration-200">
                      Update Security
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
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
      `}</style>
    </div>
  )
}
