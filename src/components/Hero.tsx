"use client";

import { motion } from "framer-motion";
import { Search, MapPin, Home, DollarSign } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative w-full min-h-[min(100dvh,900px)] sm:min-h-[90vh] flex items-center justify-center pt-20 pb-12 sm:pb-16">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
          alt="Luxury Real Estate"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/40" />
      </div>

      <div className="site-container relative z-10">
        <div className="text-center w-full max-w-4xl mx-auto mb-8 sm:mb-12">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-4 sm:mb-6 drop-shadow-lg"
          >
            Find Your Next <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">
              Dream Home
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-base sm:text-lg md:text-xl text-white/90 mb-8 sm:mb-10 max-w-2xl mx-auto drop-shadow-md px-2 sm:px-0"
          >
            Explore our curated selection of premium real estate properties around the world.
          </motion.p>
        </div>

        {/* Floating Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="w-full bg-white/10 backdrop-blur-xl p-3 sm:p-6 rounded-2xl sm:rounded-3xl shadow-2xl border border-white/20"
        >
          <div className="bg-white rounded-2xl p-2 flex flex-col md:flex-row shadow-inner">
            <div className="flex-1 flex items-center px-4 py-3 md:py-0 border-b md:border-b-0 md:border-r border-gray-100">
              <MapPin className="text-gray-400 mr-3" size={20} />
              <input 
                type="text" 
                placeholder="Location, City, Zip..." 
                className="w-full focus:outline-none text-foreground placeholder-gray-400"
              />
            </div>
            <div className="flex-1 flex items-center px-4 py-3 md:py-0 border-b md:border-b-0 md:border-r border-gray-100">
              <Home className="text-gray-400 mr-3" size={20} />
              <select className="w-full focus:outline-none text-foreground bg-transparent appearance-none">
                <option value="">Property Type</option>
                <option value="house">House</option>
                <option value="apartment">Apartment</option>
                <option value="villa">Villa</option>
              </select>
            </div>
            <div className="flex-1 flex items-center px-4 py-3 md:py-0 border-b md:border-b-0 md:border-r md:mr-2 border-gray-100">
              <DollarSign className="text-gray-400 mr-3" size={20} />
              <select className="w-full focus:outline-none text-foreground bg-transparent appearance-none">
                <option value="">Price Range</option>
                <option value="0-500000">$0 - $500,000</option>
                <option value="500000-1000000">$500K - $1M</option>
                <option value="1000000+">$1M+</option>
              </select>
            </div>
            <button className="mt-2 md:mt-0 px-8 py-4 bg-wpestate-blue hover:bg-black text-white rounded-xl font-bold flex items-center justify-center transition-colors">
              <Search className="mr-2" size={20} />
              Search
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
