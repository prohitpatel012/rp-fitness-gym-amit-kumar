'use client'

import Link from 'next/link'
import React from 'react'
import { IoReturnDownBack } from 'react-icons/io5'
import { AiOutlineLoading3Quarters, AiOutlineCheckCircle } from 'react-icons/ai'
import { useAuthStore } from '@/store/authStore'
import { useRouter } from 'next/navigation'

function Login() {
  const [email, setEmail] = React.useState("")
  const [password, setPassword] = React.useState("")
  const [error, setError] = React.useState("")
  const [submitting, setSubmitting] = React.useState(false)
  const [success, setSuccess] = React.useState(false)

  const { user, loading: authLoading } = useAuthStore()
  const setUser = useAuthStore((state) => state.setUser)
  const router = useRouter()

  React.useEffect(() => {
    if (!authLoading && user) {
      router.push('/')
    }
  }, [user, authLoading, router])

  const handleLoginSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitting(true)
    setError("")
    setSuccess(false)

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.error || "Something went wrong")
      } else {
        setUser(data.user)
        setSuccess(true)

        setTimeout(() => {
          router.push('/')
        }, 1500)
      }
    } catch (error) {
      setError("Something went wrong")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="flex flex-col min-h-screen px-4 sm:px-6 lg:px-8">

      {/* Back Button */}
      <Link className="py-6 w-fit cursor-pointer" href="/">
        <IoReturnDownBack size={24} />
      </Link>

      {/* Header */}
      <div className="space-y-2">
        <h1 className="text-center font-bold text-2xl sm:text-3xl tracking-wide">
          RP FITNESS APP
        </h1>
        <p className="text-center text-sm sm:text-base">
          Login in our App to achieve Your fab goal
        </p>
      </div>

      {/* Form */}
      <form
        className="mt-12 sm:mt-20 space-y-6 max-w-md mx-auto w-full"
        onSubmit={handleLoginSubmit}
      >

        <div className="flex flex-col space-y-2">
          <label className="text-gray-700 font-semibold">Email Address</label>
          <input
            type="email"
            className="border-2 border-black rounded-lg px-4 py-2"
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="flex flex-col space-y-2">
          <label className="text-gray-700 font-semibold">Password</label>
          <input
            type="password"
            className="border-2 border-black rounded-lg px-4 py-2"
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button
          type="submit"
          disabled={submitting || success}
          className="w-full bg-pink-500 text-white py-2 rounded-lg flex justify-center items-center gap-2"
        >
          {submitting && <AiOutlineLoading3Quarters className="animate-spin" />}
          {success && <AiOutlineCheckCircle />}
          {submitting ? 'Logging in...' : success ? 'Login Successful!' : 'Login'}
        </button>

        {error && (
          <p className="text-red-500 text-sm">{error}</p>
        )}

      </form>

    </div>
  )
}

export default Login