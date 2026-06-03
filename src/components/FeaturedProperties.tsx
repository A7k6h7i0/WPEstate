"use client";

import { motion } from "framer-motion";
import PropertyCard from "./PropertyCard";
import { properties } from "@/lib/data";

export default function FeaturedProperties() {
  return (
    <section className="py-16 sm:py-24 bg-wpestate-light w-full">
      <div className="site-container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-wpestate-blue font-bold tracking-wider uppercase text-sm mb-2 block"
          >
            Discover
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-6"
          >
            Featured Properties
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-gray-600 text-lg"
          >
            Handpicked selection of the most exclusive and beautiful properties available right now.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6 sm:gap-8">
          {properties.slice(0, 6).map((property, index) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
        
        <div className="text-center mt-16">
          <motion.a
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
            href="/properties"
            className="inline-block px-8 py-4 border-2 border-wpestate-blue text-wpestate-blue hover:bg-wpestate-blue hover:text-white rounded-xl font-bold transition-colors"
          >
            View All Properties
          </motion.a>
        </div>
      </div>
    </section>
  );
}
