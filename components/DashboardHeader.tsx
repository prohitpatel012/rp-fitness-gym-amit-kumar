'use client'

import React, { useState } from 'react'
import { BiMenu, BiX, BiUser, BiLogOut, BiHome, BiBarChart, BiGroup, BiDumbbell } from 'react-icons/bi'
import { Button } from "@/components/ui/button"
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useAuthStore } from '@/store/authStore'

function DashboardHeader() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()
  const { user, logout } = useAuthStore()

  const handleLogout = async () => {
    await logout()
    // Redirect to home page after logout
    window.location.href = '/'
  }

  // Dashboard navigation based on user role
  const getDashboardNavLinks = () => {
    if (!user) return []

    const baseLinks = [
      { name: "Dashboard", href: "/dashboard", icon: BiHome },
    ]

    switch (user.role) {
      case 'user':
        return [
          ...baseLinks,
          { name: "My Profile", href: "/dashboard/user", icon: BiUser },
        ]
      case 'trainer':
        return [
          ...baseLinks,
          { name: "My Profile", href: "/dashboard/trainer", icon: BiUser },
          { name: "User Dashboard", href: "/dashboard/user", icon: BiDumbbell },
        ]
      case 'admin':
        return [
          ...baseLinks,
          { name: "Admin Panel", href: "/dashboard/admin", icon: BiBarChart },
          { name: "Trainer Dashboard", href: "/dashboard/trainer", icon: BiGroup },
          { name: "User Dashboard", href: "/dashboard/user", icon: BiDumbbell },
        ]
      default:
        return baseLinks
    }
  }

  const dashboardNavLinks = getDashboardNavLinks()

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md border-b border-gray-200">

      <div className="max-w-7xl mx-auto px-4 py-3">

        {/* 🔹 Mobile Layout */}
        <div className="flex items-center justify-between md:hidden">

          {/* Left - Menu */}
          <div>
            {isOpen ? (
              <BiX
                size={28}
                onClick={() => setIsOpen(false)}
                className="cursor-pointer text-gray-700"
              />
            ) : (
              <BiMenu
                size={28}
                onClick={() => setIsOpen(true)}
                className="cursor-pointer text-gray-700"
              />
            )}
          </div>

          {/* Center - Logo */}
          <Link href="/dashboard" className="absolute left-1/2 -translate-x-1/2">
            <h1 className="text-xl font-bold text-red-600 tracking-wide">
              GYM<span className="text-black">PRO</span>
            </h1>
          </Link>

          {/* Right - User Menu */}
          <div className="flex items-center gap-2">
            <div className="text-right">
              <p className="text-sm font-medium text-gray-700">{user?.name}</p>
              <p className="text-xs text-gray-500 capitalize">{user?.role}</p>
            </div>
            <Button
              onClick={handleLogout}
              variant="outline"
              size="sm"
              className="text-xs"
            >
              <BiLogOut size={16} />
            </Button>
          </div>

        </div>

        {/* 🔹 Desktop Layout */}
        <div className="hidden md:flex justify-between items-center">

          {/* Logo */}
          <Link href="/dashboard">
            <h1 className="text-2xl font-bold text-red-600 tracking-wide cursor-pointer">
              GYM<span className="text-black">PRO</span>
            </h1>
          </Link>

          {/* Navigation */}
          <nav className="flex items-center gap-6">
            {dashboardNavLinks.map((link) => {
              const isActive = pathname === link.href ||
                (link.href === '/dashboard' && pathname.startsWith('/dashboard/'))

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition duration-300 ${
                    isActive
                      ? "bg-red-50 text-red-600"
                      : "text-gray-700 hover:bg-gray-50 hover:text-red-500"
                  }`}
                >
                  <link.icon size={18} />
                  {link.name}
                </Link>
              )
            })}
          </nav>

          {/* User Info & Logout */}
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm font-medium text-gray-700">{user?.name}</p>
              <p className="text-xs text-gray-500 capitalize">{user?.role} Dashboard</p>
            </div>
            <Button
              onClick={handleLogout}
              variant="outline"
              className="flex items-center gap-2"
            >
              <BiLogOut size={16} />
              Logout
            </Button>
          </div>

        </div>
      </div>

      {/* 🔹 Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-lg px-6 py-4 space-y-3 border-t border-gray-200">
          {/* User Info */}
          <div className="pb-3 border-b border-gray-200">
            <p className="text-sm font-medium text-gray-700">{user?.name}</p>
            <p className="text-xs text-gray-500 capitalize">{user?.role} Dashboard</p>
          </div>

          {/* Navigation Links */}
          {dashboardNavLinks.map((link) => {
            const isActive = pathname === link.href ||
              (link.href === '/dashboard' && pathname.startsWith('/dashboard/'))

            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`flex items-center gap-3 px-3 py-2 rounded-md text-base font-medium ${
                  isActive
                    ? "bg-red-50 text-red-600"
                    : "text-gray-700 hover:bg-gray-50 hover:text-red-500"
                }`}
              >
                <link.icon size={20} />
                {link.name}
              </Link>
            )
          })}

          {/* Logout */}
          <Button
            onClick={handleLogout}
            variant="outline"
            className="w-full flex items-center gap-3 justify-center mt-3"
          >
            <BiLogOut size={20} />
            Logout
          </Button>
        </div>
      )}
    </header>
  )
}

export default DashboardHeader