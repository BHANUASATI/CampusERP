"use client"

import { ProtectedRoute } from "@/components/layout/protected-route"
import FacultyDashboard from "@/components/dashboards/faculty-dashboard"

export default function FacultyPage() {
  return (
    <ProtectedRoute allowedRoles={["faculty"]}>
      <FacultyDashboard />
    </ProtectedRoute>
  )
}
