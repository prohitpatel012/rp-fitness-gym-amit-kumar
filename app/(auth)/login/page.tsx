import Link from 'next/link'
import React from 'react'
import { IoReturnDownBack } from 'react-icons/io5'

function Login() {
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
            <form className="mt-12 sm:mt-20 space-y-6 max-w-md mx-auto w-full">
                <div className="flex flex-col space-y-2">
                    <label htmlFor="email" className="text-gray-700 font-semibold">
                        Email Address
                    </label>
                    <input
                        id="email"
                        type="email"
                        placeholder="ropatel@gmail.com"
                        className="border-2 border-black rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-pink-300 transition duration-200 w-full"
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
                    />
                </div>

                {/* Submit Button */}
                <button
                    type="submit"
                    className="w-full bg-pink-500 text-white font-semibold py-2 rounded-lg hover:bg-pink-600 transition duration-200"
                >
                    Login
                </button>
            </form>

            {/* Footer */}
            <div className="mt-6 text-center">
                <p className="text-sm">
                    Don’t have an account?{" "}
                    <Link href="/signup" className="text-pink-500 font-semibold hover:underline">
                        Sign up
                    </Link>
                </p>
            </div>
        </div>
    )
}

export default Login