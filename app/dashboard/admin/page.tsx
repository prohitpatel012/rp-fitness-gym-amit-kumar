'use client'

import { useAuthStore } from "@/store/authStore"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import Link from "next/link"

export default function AdminDashboard() {
  const user = useAuthStore((state) => state.user)
  const loading = useAuthStore((state) => state.loading)
  const router = useRouter()

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login')
      return
    }

    // Only admins can access admin dashboard
    if (!loading && user && user.role !== 'admin') {
      router.push('/dashboard')
      return
    }
  }, [user, loading, router])

  if (loading || !user || user.role !== 'admin') {
    return <div>Loading...</div>
  }

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Admin Dashboard</h1>

        <div className="mb-6 space-x-4">
          <Link
            href="/dashboard/user"
            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
          >
            View User Dashboard
          </Link>
          <Link
            href="/dashboard/trainer"
            className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors"
          >
            View Trainer Dashboard
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Admin specific content */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4">My Profile</h2>
            <p className="text-gray-600">Welcome, {user.name}!</p>
            <p className="text-gray-600">Email: {user.email}</p>
            <p className="text-gray-600">Role: Administrator</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4">User Management</h2>
            <p className="text-gray-600">Manage all users, trainers, and admins</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4">System Analytics</h2>
            <p className="text-gray-600">View system-wide statistics and reports</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4">Content Management</h2>
            <p className="text-gray-600">Manage workout plans, programs, and content</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4">Financial Reports</h2>
            <p className="text-gray-600">View revenue, subscriptions, and payments</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4">System Settings</h2>
            <p className="text-gray-600">Configure system-wide settings and preferences</p>
          </div>
        </div>
      </div>
    </div>
  )
}