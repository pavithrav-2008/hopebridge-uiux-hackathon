"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 60 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="px-8 py-20 lg:px-20"
    >
      
      <div className="grid lg:grid-cols-2 gap-14 items-center">

        {/* LEFT CONTENT */}
        <div>

          <p className="text-emerald-600 font-semibold mb-4">
            Empowering Communities Worldwide
          </p>

          <h1 className="text-5xl lg:text-7xl font-bold leading-tight text-gray-900">
            Creating Hope Through 
            <span className="text-emerald-600"> Meaningful Action</span>
          </h1>

          <p className="text-gray-600 text-lg mt-6 leading-relaxed">
            HopeBridge connects donors, volunteers, and nonprofits
            to create lasting impact in education, healthcare,
            and community development.
          </p>

          <div className="flex gap-4 mt-8">

            <Link href="/donate">
              <button className="bg-emerald-600 hover:bg-emerald-700 transition text-white px-7 py-3 rounded-full font-medium">
                Donate Now
              </button>
            </Link>

            <Link href="/programs">
              <button className="border border-gray-300 px-7 py-3 rounded-full font-medium hover:bg-gray-100 transition">
                Explore Programs
              </button>
            </Link>

          </div>

        </div>

        {/* RIGHT SIDE */}
        <div className="relative">

          <div className="bg-emerald-100 rounded-[40px] p-10 h-[500px] flex items-center justify-center">

            <img
              src="https://images.unsplash.com/photo-1524069290683-0457abfe42c3?q=80&w=1200&auto=format&fit=crop"
              alt="children"
              className="rounded-[30px] object-cover h-full w-full"
            />

          </div>

        </div>

      </div>

    </motion.section>
  );
}