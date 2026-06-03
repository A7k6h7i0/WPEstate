"use client";

import { motion } from "framer-motion";
import { Users, Clock, Award, ShieldCheck } from "lucide-react";

const stats = [
  { icon: <Users size={40} />, count: "50k+", label: "Happy Customers" },
  { icon: <Clock size={40} />, count: "14", label: "Years Experience" },
  { icon: <Award size={40} />, count: "5 Star", label: "Support Rating" },
  { icon: <ShieldCheck size={40} />, count: "100%", label: "Secure Transactions" },
];

export default function WhyChooseUs() {
  return (
    <section className="py-16 sm:py-24 bg-white relative overflow-hidden w-full">
      {/* Decorative Background */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-wpestate-light rounded-l-full opacity-50 -z-10 translate-x-1/3" />
      
      <div className="site-container">
        <div className="flex flex-col lg:flex-row items-center gap-10 sm:gap-16">
          <div className="lg:w-1/2">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-wpestate-blue font-bold tracking-wider uppercase text-sm mb-2 block"
            >
              Why Choose Us
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight"
            >
              We provide the best <br className="hidden md:block" /> real estate experience
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-gray-600 text-lg mb-8 leading-relaxed"
            >
              Since 2012, we have been building premium WordPress products for the real estate industry. Our tools empower agents, agencies, and buyers to connect seamlessly. With over 50,000 customers, our reputation for quality code, stunning design, and impeccable support speaks for itself.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="flex space-x-4"
            >
              <button className="px-8 py-4 bg-wpestate-blue text-white rounded-xl font-bold hover:bg-black transition-colors">
                Learn More
              </button>
            </motion.div>
          </div>
          
          <div className="lg:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 w-full">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white p-6 sm:p-8 rounded-3xl shadow-xl border border-gray-50 flex flex-col items-center text-center group"
              >
                <div className="text-wpestate-blue mb-4 group-hover:scale-110 transition-transform">
                  {stat.icon}
                </div>
                <h3 className="text-4xl font-black text-foreground mb-2">{stat.count}</h3>
                <p className="text-gray-500 font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
