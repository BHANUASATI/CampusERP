"use client"

import { ProtectedRoute } from "@/components/layout/protected-route"
import AdminDashboard from "@/components/dashboards/admin-dashboard"

export default function AdminPage() {
  return (
    <ProtectedRoute allowedRoles={["admin"]}>
      <AdminDashboard />
    </ProtectedRoute>
  )
}
