'use client'

import { useAuthStore } from "@/store/authStore"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import Link from "next/link"

export default function TrainerDashboard() {
  const user = useAuthStore((state) => state.user)
  const loading = useAuthStore((state) => state.loading)
  const router = useRouter()

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login')
      return
    }

    // Trainers can access their dashboard and user dashboard, but not admin
    if (!loading && user && user.role !== 'trainer' && user.role !== 'admin') {
      router.push('/dashboard')
      return
    }
  }, [user, loading, router])

  if (loading || !user || (user.role !== 'trainer' && user.role !== 'admin')) {
    return <div>Loading...</div>
  }

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Trainer Dashboard</h1>

        <div className="mb-6">
          <Link
            href="/dashboard/user"
            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
          >
            View User Dashboard
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Trainer specific content */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4">My Profile</h2>
            <p className="text-gray-600">Welcome, {user.name}!</p>
            <p className="text-gray-600">Email: {user.email}</p>
            <p className="text-gray-600">Role: Trainer</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4">My Clients</h2>
            <p className="text-gray-600">Manage your client list and progress</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4">Workout Plans</h2>
            <p className="text-gray-600">Create and manage workout plans</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4">Schedule</h2>
            <p className="text-gray-600">Manage your training sessions</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4">Progress Reports</h2>
            <p className="text-gray-600">View client progress and analytics</p>
          </div>
        </div>
      </div>
    </div>
  )
}