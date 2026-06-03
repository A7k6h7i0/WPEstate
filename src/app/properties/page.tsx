"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PropertyCard from "@/components/PropertyCard";
import { properties } from "@/lib/data";
import { motion } from "framer-motion";
import { Search, MapPin, Home as HomeIcon, DollarSign, Filter } from "lucide-react";

export default function PropertiesCatalog() {
  return (
    <>
      <Navbar />
      
      {/* Page Header */}
      <div className="page-header relative w-full bg-wpestate-blue">
        <div className="absolute inset-0 z-0 opacity-20">
          <div className="absolute inset-0 bg-black/50" />
        </div>
        <div className="site-container relative z-10 text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">Properties Catalog</h1>
          <p className="text-base sm:text-lg md:text-xl text-white/80">Browse our extensive list of premium properties</p>
        </div>
      </div>

      <main className="flex-grow w-full py-12 sm:py-16 bg-gray-50">
        <div className="site-container">
          <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
            
            {/* Sidebar Filter */}
            <div className="lg:w-1/4">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 sticky top-24"
              >
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold">Advanced Search</h3>
                  <Filter size={20} className="text-wpestate-blue" />
                </div>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Keyword</label>
                    <div className="relative">
                      <Search className="absolute left-3 top-3 text-gray-400" size={18} />
                      <input type="text" placeholder="Search..." className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-wpestate-blue focus:outline-none" />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-3 text-gray-400" size={18} />
                      <input type="text" placeholder="City or Zip" className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-wpestate-blue focus:outline-none" />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Property Type</label>
                    <div className="relative">
                      <HomeIcon className="absolute left-3 top-3 text-gray-400" size={18} />
                      <select className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-wpestate-blue focus:outline-none appearance-none">
                        <option>All Types</option>
                        <option>Villa</option>
                        <option>Apartment</option>
                        <option>House</option>
                      </select>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-gray-100">
                    <button className="w-full bg-wpestate-blue text-white py-3 rounded-lg font-bold hover:bg-black transition-colors">
                      Apply Filters
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Properties Grid */}
            <div className="lg:w-3/4">
              <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6">
                <p className="text-gray-600 text-sm sm:text-base">Showing 1 - {properties.length} of {properties.length} results</p>
                <select className="w-full sm:w-auto border border-gray-200 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-wpestate-blue">
                  <option>Sort by Newest</option>
                  <option>Price: Low to High</option>
                  <option>Price: High to Low</option>
                </select>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8">
                {properties.map((property, index) => (
                  <PropertyCard key={property.id} property={property} />
                ))}
              </div>
              
              {/* Pagination Placeholder */}
              <div className="flex justify-center mt-12">
                <div className="flex space-x-2">
                  <button className="w-10 h-10 rounded-full bg-wpestate-blue text-white flex items-center justify-center font-bold">1</button>
                  <button className="w-10 h-10 rounded-full bg-white text-gray-600 border border-gray-200 hover:bg-gray-50 flex items-center justify-center font-bold">2</button>
                  <button className="w-10 h-10 rounded-full bg-white text-gray-600 border border-gray-200 hover:bg-gray-50 flex items-center justify-center font-bold">3</button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
