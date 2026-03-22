import React from 'react'
import { Button } from "@/components/ui/button"
import { FaInstagram, FaFacebook, FaYoutube, FaPhone } from "react-icons/fa"

function GymInfoBento() {
  return (
    <section className="bg-black text-white py-16 px-4">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">

        {/* 🟥 LEFT SIDE - FULL HEIGHT MAIN CARD */}
        <div className="md:col-span-2 bg-gradient-to-br from-red-600 to-red-800 rounded-2xl p-6 flex flex-col justify-between min-h-[500px] hover:scale-[1.01] transition">

          <div>
            <span className="text-xs bg-white text-black px-3 py-1 rounded-full font-medium">
              Upcoming Event
            </span>

            <h2 className="text-3xl font-bold mt-4">
              Summer Transformation Challenge 2026
            </h2>

            <p className="text-sm text-gray-200 mt-3 max-w-md">
              Join the biggest fitness challenge of the year.
              Compete, transform, and win exclusive prizes including
              free memberships and personal training sessions.
            </p>
          </div>

          <div className="flex gap-3 mt-6">
            <Button className="bg-white text-black hover:bg-gray-200">
              Register Now
            </Button>
            <Button variant="outline" className="border-white text-white">
              Learn More
            </Button>
          </div>

        </div>

        {/* 🟦 RIGHT SIDE STACK */}
        <div className="flex flex-col gap-4">

          {/* ABOUT */}
          <div className="bg-zinc-900 rounded-2xl p-5 hover:scale-[1.02] transition">
            <h3 className="text-lg font-semibold">About GYMPRO</h3>
            <p className="text-sm text-gray-400 mt-2">
              Modern gym focused on strength, discipline, and transformation.
            </p>
          </div>

          {/* CONTACT */}
          <div className="bg-zinc-900 rounded-2xl p-5 hover:scale-[1.02] transition">
            <h3 className="text-lg font-semibold">Contact</h3>

            <div className="text-sm text-gray-400 mt-3 space-y-2">
              <p className="flex items-center gap-2">
                <FaPhone /> +91 98765 43210
              </p>
              <p>support@gympro.com</p>
              <p>5AM - 11PM</p>
            </div>
          </div>

          {/* LOCATION */}
          <div className="bg-zinc-900 rounded-2xl p-5 hover:scale-[1.02] transition">
            <h3 className="text-lg font-semibold">Location</h3>
            <p className="text-sm text-gray-400 mt-2">
              MG Road, Varanasi, Uttar Pradesh, India
            </p>
          </div>

          {/* SOCIAL */}
          <div className="bg-zinc-900 rounded-2xl p-5 hover:scale-[1.02] transition">
            <h3 className="text-lg font-semibold">Follow Us</h3>

            <div className="flex gap-4 mt-3 text-xl text-gray-300">
              <FaInstagram className="hover:text-red-500 cursor-pointer" />
              <FaFacebook className="hover:text-red-500 cursor-pointer" />
              <FaYoutube className="hover:text-red-500 cursor-pointer" />
            </div>
          </div>

        </div>

      </div>
    </section>
  )
}

export default GymInfoBento