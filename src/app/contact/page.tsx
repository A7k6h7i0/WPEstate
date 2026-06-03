"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";

export default function Contact() {
  return (
    <>
      <Navbar />
      <main className="flex-grow w-full pt-28 sm:pt-32 pb-16 sm:pb-20 bg-wpestate-light min-h-screen">
        <div className="site-container flex justify-center">
          <div className="w-full max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-2xl shadow-sm p-6 sm:p-8 md:p-12"
          >
            <h1 className="text-3xl sm:text-4xl font-bold text-center mb-8">Contact Us</h1>
            <p className="text-gray-600 text-center mb-10">
              Have a question about WPResidence, WPRentals, or our other products? Send us a message and we'll get back to you as soon as possible.
            </p>
            
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                  <input
                    type="text"
                    id="name"
                    className="w-full px-4 py-3 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-wpestate-blue focus:border-transparent transition-shadow"
                    placeholder="Your Name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-3 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-wpestate-blue focus:border-transparent transition-shadow"
                    placeholder="you@example.com"
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                <input
                  type="text"
                  id="subject"
                  className="w-full px-4 py-3 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-wpestate-blue focus:border-transparent transition-shadow"
                  placeholder="How can we help?"
                />
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                <textarea
                  id="message"
                  rows={6}
                  className="w-full px-4 py-3 rounded border border-gray-300 focus:outline-none focus:ring-2 focus:ring-wpestate-blue focus:border-transparent transition-shadow"
                  placeholder="Your message here..."
                ></textarea>
              </div>
              
              <div className="text-center pt-4">
                <button
                  type="submit"
                  className="px-8 py-4 bg-wpestate-blue text-white rounded font-medium hover:bg-black transition-colors w-full sm:w-auto"
                >
                  Send Message
                </button>
              </div>
            </form>
          </motion.div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
