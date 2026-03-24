'use client'

import Link from 'next/link'
import React, { useState } from 'react'
import { AiOutlineLoading3Quarters, AiOutlineCheckCircle } from 'react-icons/ai'
import { IoReturnDownBack } from 'react-icons/io5'
import { useAuthStore } from '@/store/authStore'
import { useRouter } from 'next/navigation'


function Register() {
const [email, setEmail] = useState("")
const [password, setPassword] = useState("")
const [name, setName] = useState("")
const [error, setError] = useState("")
const [submitting, setSubmitting] = useState(false)
const [success, setSuccess] = useState(false)

const { user, loading: authLoading } = useAuthStore()
const router = useRouter()

// Redirect if already logged in
React.useEffect(() => {
    if (!authLoading && user) {
        router.push('/')
    }
}, [user, authLoading, router])



const handleRegiserSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitting(true)
    setError("")
    setSuccess(false)

    try {
        const res = await fetch("/api/auth/register", {
            method : "POST",
            headers : {
                "Content-Type" : "application/json"
            },
            body : JSON.stringify({name, email, password})
        })
        const data = await res.json()
        if(!res.ok){
            setError(data.error || "Something went wrong")
        } else {
            // Registration successful
            setSuccess(true)

            // Redirect to login page after a short delay
            setTimeout(() => {
                router.push('/login')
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
            <form className="mt-12 sm:mt-20 space-y-6 max-w-md mx-auto w-full" onSubmit={handleRegiserSubmit}   >


                <div className="flex flex-col space-y-2">
                    <label htmlFor="name" className="text-gray-700 font-semibold">
                        Name
                    </label>
                    <input
                        id="name"
                        type="name"
                        placeholder="Rohit Patel"
                        className="border-2 border-black rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-300 transition duration-200 w-full"
                        onChange={(e) => setName(e.target.value)}

                    />
                </div>

                <div className="flex flex-col space-y-2">
                    <label htmlFor="email" className="text-gray-700 font-semibold">
                        Email Address
                    </label>
                    <input
                        id="email"
                        type="email"
                        placeholder="ropatel@gmail.com"
                        className="border-2 border-black rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-300 transition duration-200 w-full"
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>

                <div className="flex flex-col space-y-2">
                    <label htmlFor="password" className="text-gray-700 font-semibold">
                        Password
                    </label>
                    <input
                        id="password"
                        type="password"
                        placeholder="••••••"
                        className="border-2 border-black rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-300 transition duration-200 w-full"
                        onChange={(e) => setPassword(e.target.value)}

                    />
                </div>

                {/* Submit Button */}
                <button
                    type="submit"
                    disabled={submitting || success}
                    className="w-full bg-pink-500 text-white font-semibold py-2 rounded-lg hover:bg-pink-600 transition duration-200 disabled:bg-pink-400 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                    {submitting && <AiOutlineLoading3Quarters className="animate-spin" size={20} />}
                    {success && <AiOutlineCheckCircle size={20} />}
                    {submitting ? 'Registering...' : success ? 'Registration Successful!' : 'Register'}
                </button>

                {/* Success Message */}
                {success && (
                    <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg flex items-center gap-3">
                        <AiOutlineCheckCircle className="text-green-600" size={24} />
                        <div>
                            <p className="text-green-800 font-semibold">Registration Successful!</p>
                            <p className="text-green-600 text-sm">Redirecting to login page...</p>
                        </div>
                    </div>
                )}

                {/* Error Message */}
                {error && (
                    <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
                        <p className="text-red-800 font-semibold">Registration Failed</p>
                        <p className="text-red-600 text-sm">{error}</p>
                    </div>
                )}
            </form>

            {/* Footer */}
            <div className="mt-6 text-center">
                <p className="text-sm">
                    Don’t have an account?{" "}
                    <Link href="/login" className="text-pink-500 font-semibold hover:underline">
                       Login
                    </Link>
                </p>
            </div>
        </div>
    )
}

export default Register