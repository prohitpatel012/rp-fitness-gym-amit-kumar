'use client'

import React, { useState } from 'react'
import { BiMenu, BiX } from 'react-icons/bi'
import { Button } from "@/components/ui/button"
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const navLinks = [
  { name: "Programs", href: "/competetion" },
  { name: "Pricing", href: "/pricing" },
]

function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md shadow-sm">

      <div className="max-w-7xl mx-auto px-4 py-3">

        {/* 🔹 Mobile Layout */}
        <div className="flex items-center justify-between md:hidden">

          {/* Left - Menu */}
          <div>
            {isOpen ? (
              <BiX
                size={28}
                onClick={() => setIsOpen(false)}
                className="cursor-pointer"
              />
            ) : (
              <BiMenu
                size={28}
                onClick={() => setIsOpen(true)}
                className="cursor-pointer"
              />
            )}
          </div>

          {/* Center - Logo */}
          <Link href="/" className="absolute left-1/2 -translate-x-1/2">
            <h1 className="text-xl font-bold text-red-600 tracking-wide">
              GYM<span className="text-black">PRO</span>
            </h1>
          </Link>

          {/* Right - Login */}
          <Link href="/login">
            <Button className="bg-red-600 hover:bg-red-700 text-white px-4 py-1 text-sm">
              Login
            </Button>
          </Link>

        </div>

        {/* 🔹 Desktop Layout */}
        <div className="hidden md:flex justify-between items-center">

          {/* Logo */}
          <Link href="/">
            <h1 className="text-2xl font-bold text-red-600 tracking-wide cursor-pointer">
              GYM<span className="text-black">PRO</span>
            </h1>
          </Link>

          {/* Menu */}
          <nav className="flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href

              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`relative text-sm font-medium transition duration-300 ${
                    isActive
                      ? "text-red-600"
                      : "text-gray-700 hover:text-red-500"
                  }`}
                >
                  {link.name}

                  <span
                    className={`absolute left-0 -bottom-1 h-[2px] bg-red-600 transition-all duration-300 ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              )
            })}

            <Link href="/login">
              <Button className="bg-red-600 hover:bg-red-700 text-white rounded-full px-6">
                Login
              </Button>
            </Link>
          </nav>

        </div>
      </div>

      {/* 🔹 Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-lg px-6 py-4 space-y-4 animate-in slide-in-from-top duration-300">
          {navLinks.map((link) => {
            const isActive = pathname === link.href

            return (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`block text-base font-medium ${
                  isActive
                    ? "text-red-600"
                    : "text-gray-700 hover:text-red-500"
                }`}
              >
                {link.name}
              </Link>
            )
          })}
        </div>
      )}
    </header>
  )
}

export default Header