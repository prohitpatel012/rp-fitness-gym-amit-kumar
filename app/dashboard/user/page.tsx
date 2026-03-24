'use client'

import { useAuthStore } from "@/store/authStore"
import { useRouter } from "next/navigation"
import { useEffect } from "react"

export default function UserDashboard() {
  const user = useAuthStore((state) => state.user)
  const loading = useAuthStore((state) => state.loading)
  const router = useRouter()



  useEffect(() => {
    if (!loading && !user) {
      router.push('/login')
      return
    }

    // Users can only access their own dashboard
    if (!loading && user && user.role !== 'user') {
      router.push('/dashboard')
      return
    }
  }, [user, loading, router])

  if (loading || !user || user.role !== 'user') {
    return <div>Loading...</div>
  }

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">User Dashboard</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* User specific content */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4">My Profile</h2>
            <p className="text-gray-600">Welcome, {user.name}!</p>
            <p className="text-gray-600">Email: {user.email}</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4">My Workouts</h2>
            <p className="text-gray-600">View your workout history and progress</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4">Nutrition</h2>
            <p className="text-gray-600">Track your meals and nutrition goals</p>
          </div>
        </div>
      </div>
    </div>
  )
}