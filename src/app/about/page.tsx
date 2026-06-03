"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import Image from "next/image";

export default function AboutUs() {
  return (
    <>
      <Navbar />
      
      {/* Page Header */}
      <div className="page-header relative w-full bg-wpestate-blue">
        <div className="absolute inset-0 z-0 opacity-20">
          <div className="absolute inset-0 bg-black/50" />
        </div>
        <div className="site-container relative z-10 text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">About WPEstate</h1>
          <p className="text-base sm:text-lg md:text-xl text-white/80">Our story, mission, and the team behind the success.</p>
        </div>
      </div>

      <main className="flex-grow w-full py-16 sm:py-24 bg-white">
        <div className="site-container">
          
          <div className="flex flex-col lg:flex-row items-center gap-10 sm:gap-16 mb-16 sm:mb-24">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:w-1/2"
            >
              <div className="relative h-[280px] sm:h-[400px] md:h-[500px] lg:h-[600px] w-full rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl">
                <Image 
                  src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80" 
                  alt="Our Office" 
                  fill 
                  className="object-cover"
                />
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:w-1/2"
            >
              <span className="text-wpestate-blue font-bold tracking-wider uppercase text-sm mb-2 block">Our Story</span>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
                Redefining the standard of luxury real estate.
              </h2>
              <p className="text-gray-600 text-lg mb-6 leading-relaxed">
                Founded in 2012, WPEstate was born out of a desire to create a more transparent, efficient, and beautiful real estate experience. We realized that the digital landscape for real estate was cluttered and uninspiring, so we set out to build tools that empower agents and delight buyers.
              </p>
              <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                Today, we are proud to serve over 50,000 customers worldwide. Our team is dedicated to continuous innovation, ensuring that our products not only meet but exceed the expectations of the modern real estate industry.
              </p>
              
              <div className="grid grid-cols-2 gap-8 border-t border-gray-100 pt-8 mt-8">
                <div>
                  <h4 className="text-4xl font-black text-wpestate-blue mb-2">12+</h4>
                  <p className="text-gray-500 font-medium">Years of Excellence</p>
                </div>
                <div>
                  <h4 className="text-4xl font-black text-wpestate-blue mb-2">$2B+</h4>
                  <p className="text-gray-500 font-medium">Property Value Sold</p>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </main>

      <Footer />
    </>
  );
}
