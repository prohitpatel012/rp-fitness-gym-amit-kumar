import React from 'react'
import { Button } from "@/components/ui/button"

function Hero() {
  return (
    <section className=" bg-black text-white px-4 py-28">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-4">

        {/* 🔴 Main Hero Card */}
        <div className="md:col-span-2 bg-gradient-to-br from-red-600 to-red-800 rounded-2xl p-6 flex flex-col justify-between hover:scale-[1.02] transition">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold leading-tight">
              Transform Your Body <br /> Build Strength & Confidence
            </h1>
            <p className="text-sm text-gray-200 mt-3">
              Join GYMPRO and unlock expert training, personalized plans,
              and a fitness community that pushes you forward.
            </p>
          </div>

          <div className="flex gap-3 mt-5">
            <Button className="bg-white text-black hover:bg-gray-200">
              Get Started
            </Button>
            <Button variant="outline" className="border-white text-white">
              Explore Plans
            </Button>
          </div>
        </div>

        {/* 🟡 Trainers */}
        <div className="bg-zinc-900 rounded-2xl p-5 hover:scale-[1.02] transition">
          <h3 className="text-lg font-semibold">Expert Trainers</h3>
          <p className="text-sm text-gray-400 mt-2">
            Certified coaches to guide every step of your journey.
          </p>
        </div>

        {/* 🟢 Members */}
        <div className="bg-zinc-900 rounded-2xl p-5 hover:scale-[1.02] transition">
          <h3 className="text-lg font-semibold">5000+</h3>
          <p className="text-sm text-gray-400 mt-2">
            Active members transforming their lives daily.
          </p>
        </div>

        {/* 🔵 Routine (Dynamic Height) */}
        <div className="md:col-span-2 bg-zinc-900 rounded-2xl p-5 hover:scale-[1.02] transition">
          <h3 className="text-lg font-semibold mb-3">Weekly Workout Plan</h3>

          <div className="space-y-2 text-sm text-gray-300">
            <p><span className="text-white font-medium">Monday:</span> Chest + Triceps</p>
            <p><span className="text-white font-medium">Tuesday:</span> Back + Biceps</p>
            <p><span className="text-white font-medium">Wednesday:</span> Legs</p>
            <p><span className="text-white font-medium">Thursday:</span> Shoulders + Abs</p>
            <p><span className="text-white font-medium">Friday:</span> Full Body</p>
            <p><span className="text-white font-medium">Saturday:</span> HIIT / Cardio</p>
            <p><span className="text-white font-medium">Sunday:</span> Rest & Recovery</p>
          </div>
        </div>

        {/* 🟣 Timing */}
        <div className="bg-zinc-900 rounded-2xl p-5 hover:scale-[1.02] transition">
          <h3 className="text-lg font-semibold">Open 24/7</h3>
          <p className="text-sm text-gray-400 mt-2">
            Train anytime that fits your schedule.
          </p>
        </div>

        {/* 🟠 CTA */}
        <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-5 flex flex-col justify-between hover:scale-[1.02] transition">
          <div>
            <h3 className="text-lg font-semibold">Start Today</h3>
            <p className="text-sm text-gray-400 mt-2">
              Take the first step toward your dream physique.
            </p>
          </div>

          <Button className="mt-4 bg-red-600 hover:bg-red-700">
            Join Now
          </Button>
        </div>

      </div>
    </section>
  )
}

export default Hero