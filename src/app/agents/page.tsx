"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { agents } from "@/lib/data";
import { motion } from "framer-motion";
import { Phone, Mail, Globe, MessageSquare, MessageCircle } from "lucide-react";
import Image from "next/image";

export default function AgentsDirectory() {
  return (
    <>
      <Navbar />
      
      {/* Page Header */}
      <div className="page-header relative w-full bg-wpestate-blue">
        <div className="absolute inset-0 z-0 opacity-20">
          <div className="absolute inset-0 bg-black/50" />
        </div>
        <div className="site-container relative z-10 text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">Our Agents</h1>
          <p className="text-base sm:text-lg md:text-xl text-white/80">Meet the experts who will help you find your dream home</p>
        </div>
      </div>

      <main className="flex-grow w-full py-16 sm:py-24 bg-gray-50">
        <div className="site-container">
          
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-8 sm:gap-10">
            {agents.map((agent, index) => (
              <motion.div 
                key={agent.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all group border border-gray-100"
              >
                <div className="relative h-80 w-full overflow-hidden">
                  <Image 
                    src={agent.image} 
                    alt={agent.name} 
                    fill 
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  {/* Overlay with Socials on Hover */}
                  <div className="absolute inset-0 bg-wpestate-blue/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-4">
                    <a href="#" className="w-12 h-12 rounded-full bg-white text-wpestate-blue flex items-center justify-center hover:bg-black hover:text-white transition-colors transform translate-y-4 group-hover:translate-y-0 duration-300 delay-75">
                      <Globe size={20} />
                    </a>
                    <a href="#" className="w-12 h-12 rounded-full bg-white text-wpestate-blue flex items-center justify-center hover:bg-black hover:text-white transition-colors transform translate-y-4 group-hover:translate-y-0 duration-300 delay-100">
                      <MessageSquare size={20} />
                    </a>
                    <a href="#" className="w-12 h-12 rounded-full bg-white text-wpestate-blue flex items-center justify-center hover:bg-black hover:text-white transition-colors transform translate-y-4 group-hover:translate-y-0 duration-300 delay-150">
                      <MessageCircle size={20} />
                    </a>
                  </div>
                </div>
                
                <div className="p-8 text-center relative">
                  <div className="absolute -top-6 left-1/2 -translate-x-1/2 bg-wpestate-blue text-white px-6 py-2 rounded-full font-bold shadow-lg text-sm whitespace-nowrap">
                    {agent.role}
                  </div>
                  
                  <h3 className="text-2xl font-bold mt-4 mb-2 group-hover:text-wpestate-blue transition-colors">{agent.name}</h3>
                  <p className="text-gray-600 mb-6 line-clamp-3">{agent.bio}</p>
                  
                  <div className="space-y-2 border-t border-gray-100 pt-6 text-sm">
                    <div className="flex items-center justify-center text-gray-700 hover:text-wpestate-blue transition-colors cursor-pointer">
                      <Phone size={16} className="mr-2" />
                      {agent.phone}
                    </div>
                    <div className="flex items-center justify-center text-gray-700 hover:text-wpestate-blue transition-colors cursor-pointer">
                      <Mail size={16} className="mr-2" />
                      {agent.email}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </main>

      <Footer />
    </>
  );
}
