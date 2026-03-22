import React from 'react'
import { Button } from "@/components/ui/button"

const products = [
  {
    name: "Protein Bottle",
    desc: "Leak-proof shaker for daily protein intake",
    img: "https://images.unsplash.com/photo-1611078489935-0cb964de46d6?auto=format&fit=crop&w=800&q=80",
    tag: "Best Seller"
  },
  {
    name: "Protein Powder",
    desc: "High-quality whey protein for muscle growth",
    img: "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?auto=format&fit=crop&w=800&q=80",
    tag: "Popular"
  },
  {
    name: "Gym Bottle",
    desc: "Hydration bottle for intense workouts",
    img: "https://images.unsplash.com/photo-1600180758890-6b94519a8ba6?auto=format&fit=crop&w=800&q=80",
    tag: "Essential"
  },
  {
    name: "Gym Gloves",
    desc: "Improve grip & protect your hands",
    img: "https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&w=800&q=80",
    tag: "Pro Gear"
  },
  {
    name: "Yoga Mat",
    desc: "Comfortable non-slip workout mat",
    img: "https://images.unsplash.com/photo-1599901860904-17e6ed7083a0?auto=format&fit=crop&w=800&q=80",
    tag: "Essential"
  },
  {
    name: "Resistance Bands",
    desc: "Perfect for home workouts & rehab",
    img: "https://images.unsplash.com/photo-1598289431512-b97b0917affc?auto=format&fit=crop&w=800&q=80",
    tag: "Trending"
  },
]

function Accessories() {
  return (
    <section className="bg-black text-white py-16 px-4">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold">
            Fitness Store & Accessories
          </h2>
          <p className="text-gray-400 mt-3">
            Premium gear to boost your performance & lifestyle
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">

          {products.map((item, index) => (
            <div
              key={index}
              className="bg-zinc-900 rounded-2xl overflow-hidden border border-zinc-800 hover:scale-[1.03] transition duration-300"
            >

              {/* Image */}
              <div className="h-48 overflow-hidden">
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Content */}
              <div className="p-4">

                {/* Tag */}
                <span className="text-xs bg-red-600 px-3 py-1 rounded-full">
                  {item.tag}
                </span>

                {/* Title */}
                <h3 className="text-lg font-semibold mt-3">
                  {item.name}
                </h3>

                {/* Desc */}
                <p className="text-sm text-gray-400 mt-1">
                  {item.desc}
                </p>

                {/* Button */}
                <Button className="mt-4 bg-red-600 hover:bg-red-700 w-full">
                  View Product
                </Button>

              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  )
}

export default Accessories