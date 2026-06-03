"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { properties, agents } from "@/lib/data";
import { motion } from "framer-motion";
import { MapPin, Bed, Bath, Square, CheckCircle, Mail, Phone } from "lucide-react";
import Image from "next/image";
import { use } from "react";

export default function SingleProperty({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  // Default to first property if not found in mock data
  const property = properties.find((p) => p.id === id) || properties[0];
  const agent = agents.find((a) => a.id === property.agentId) || agents[0];

  return (
    <>
      <Navbar />
      
      {/* Property Hero Gallery */}
      <div className="pt-20 sm:pt-24 bg-gray-900 w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1 h-[40vh] sm:h-[50vh] lg:h-[60vh]">
          {property.images.map((img, idx) => (
            <div key={idx} className={`relative overflow-hidden group ${idx === 0 ? "md:col-span-2 lg:col-span-2" : "hidden lg:block"}`}>
              <Image 
                src={img} 
                alt={`${property.title} - Image ${idx + 1}`} 
                fill 
                className="object-cover group-hover:scale-105 transition-transform duration-700" 
              />
            </div>
          ))}
        </div>
      </div>

      <main className="py-8 sm:py-12 bg-gray-50 min-h-screen w-full">
        <div className="site-container">
          
          <div className="flex flex-col lg:flex-row gap-12">
            
            {/* Main Content */}
            <div className="lg:w-2/3">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 shadow-sm border border-gray-100 mb-8"
              >
                <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-6">
                  <div>
                    <span className="inline-block px-3 py-1 bg-wpestate-blue/10 text-wpestate-blue rounded-full text-sm font-bold mb-3">
                      {property.status}
                    </span>
                    <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-2">{property.title}</h1>
                    <div className="flex items-center text-gray-500 text-lg">
                      <MapPin size={18} className="mr-2" />
                      {property.location}
                    </div>
                  </div>
                  <div className="mt-4 md:mt-0 md:text-right">
                    <p className="text-3xl sm:text-4xl font-bold text-wpestate-blue">{property.price}</p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 py-6 border-y border-gray-100 mb-8">
                  <div className="flex flex-col items-center justify-center p-4 bg-gray-50 rounded-xl">
                    <Bed size={24} className="text-wpestate-blue mb-2" />
                    <span className="font-bold text-xl">{property.beds}</span>
                    <span className="text-gray-500 text-sm">Bedrooms</span>
                  </div>
                  <div className="flex flex-col items-center justify-center p-4 bg-gray-50 rounded-xl">
                    <Bath size={24} className="text-wpestate-blue mb-2" />
                    <span className="font-bold text-xl">{property.baths}</span>
                    <span className="text-gray-500 text-sm">Bathrooms</span>
                  </div>
                  <div className="flex flex-col items-center justify-center p-4 bg-gray-50 rounded-xl">
                    <Square size={24} className="text-wpestate-blue mb-2" />
                    <span className="font-bold text-xl">{property.sqft}</span>
                    <span className="text-gray-500 text-sm">Square Feet</span>
                  </div>
                </div>

                <h3 className="text-2xl font-bold mb-4">Description</h3>
                <p className="text-gray-600 leading-relaxed mb-8 text-lg">
                  {property.description}
                </p>

                <h3 className="text-2xl font-bold mb-4">Amenities</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {property.amenities.map((amenity, idx) => (
                    <div key={idx} className="flex items-center text-gray-700">
                      <CheckCircle size={18} className="text-green-500 mr-2 flex-shrink-0" />
                      {amenity}
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Sticky Sidebar */}
            <div className="lg:w-1/3">
              <div className="sticky top-24">
                <motion.div 
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100"
                >
                  <h3 className="text-xl font-bold mb-6 border-b pb-4">Contact Agent</h3>
                  
                  <div className="flex items-center mb-6">
                    <div className="relative w-16 h-16 rounded-full overflow-hidden mr-4">
                      <Image src={agent.image} alt={agent.name} fill className="object-cover" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg">{agent.name}</h4>
                      <p className="text-gray-500 text-sm">{agent.role}</p>
                    </div>
                  </div>

                  <div className="space-y-3 mb-6">
                    <div className="flex items-center text-gray-600">
                      <Phone size={18} className="mr-3 text-wpestate-blue" />
                      {agent.phone}
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Mail size={18} className="mr-3 text-wpestate-blue" />
                      {agent.email}
                    </div>
                  </div>

                  <form className="space-y-4">
                    <input type="text" placeholder="Your Name" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-wpestate-blue" />
                    <input type="email" placeholder="Your Email" className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-wpestate-blue" />
                    <textarea rows={4} placeholder="I'm interested in this property..." className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-wpestate-blue"></textarea>
                    <button type="button" className="w-full bg-wpestate-blue text-white py-4 rounded-xl font-bold hover:bg-black transition-colors">
                      Send Message
                    </button>
                  </form>
                </motion.div>
              </div>
            </div>

          </div>
        </div>
      </main>
      
      <Footer />
    </>
  );
}
