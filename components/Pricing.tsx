'use client'

import React from 'react'
import { Button } from "@/components/ui/button"

const plans = [
  {
    name: "Basic",
    price: "₹999",
    desc: "Perfect for beginners starting their fitness journey",
    features: [
      "Access to gym equipment",
      "Basic workout plan",
      "Locker facility",
      "1 trainer consultation"
    ],
    highlight: false
  },
  {
    name: "Pro",
    price: "₹1999",
    desc: "Best for serious transformation",
    features: [
      "Everything in Basic",
      "Personalized workout plan",
      "Diet guidance",
      "Weekly progress tracking",
      "Group training sessions"
    ],
    highlight: true
  },
  {
    name: "Elite",
    price: "₹3499",
    desc: "Maximum results with premium coaching",
    features: [
      "Everything in Pro",
      "1-on-1 personal trainer",
      "Custom diet + supplement plan",
      "Daily progress monitoring",
      "Recovery & injury support"
    ],
    highlight: false
  }
]

function Pricing() {
  return (
    <section className="min-h-screen bg-black text-white px-4 py-16">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold">
            Choose Your Transformation Plan
          </h1>
          <p className="text-gray-400 mt-3">
            Pick the plan that matches your fitness goals and start today
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

          {plans.map((plan, index) => (
            <div
              key={index}
              className={`rounded-2xl p-6 border transition hover:scale-[1.03] duration-300
              ${plan.highlight 
                ? "bg-gradient-to-br from-red-600 to-red-800 border-red-500" 
                : "bg-zinc-900 border-zinc-800"
              }`}
            >

              {/* Plan Name */}
              <h2 className="text-xl font-bold">{plan.name}</h2>
              <p className="text-sm text-gray-300 mt-1">{plan.desc}</p>

              {/* Price */}
              <div className="mt-4">
                <span className="text-3xl font-bold">{plan.price}</span>
                <span className="text-gray-400 text-sm"> / month</span>
              </div>

              {/* Features */}
              <ul className="mt-5 space-y-2 text-sm text-gray-300">
                {plan.features.map((f, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-red-500">✔</span>
                    {f}
                  </li>
                ))}
              </ul>

              {/* Button */}
              <Button
                className={`w-full mt-6 ${
                  plan.highlight
                    ? "bg-white text-black hover:bg-gray-200"
                    : "bg-red-600 hover:bg-red-700 text-white"
                }`}
              >
                Get Started
              </Button>

            </div>
          ))}

        </div>

      </div>
    </section>
  )
}

export default Pricing