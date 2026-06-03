"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Bed, Bath, Square, Heart, Share2 } from "lucide-react";

interface PropertyCardProps {
  property: {
    id: string;
    title: string;
    price: string;
    location: string;
    beds: number;
    baths: number;
    sqft: number;
    type: string;
    status: string;
    image: string;
  };
}

export default function PropertyCard({ property }: PropertyCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -10 }}
      transition={{ duration: 0.4 }}
      className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all group border border-gray-100"
    >
      <div className="relative h-52 sm:h-64 w-full overflow-hidden">
        <Image
          src={property.image}
          alt={property.title}
          fill
          className="object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60" />
        
        {/* Badges */}
        <div className="absolute top-4 left-4 flex space-x-2">
          <span className="bg-wpestate-blue text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm">
            {property.status}
          </span>
        </div>
        <div className="absolute top-4 right-4 flex space-x-2">
          <button className="p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white hover:text-red-500 transition-colors">
            <Heart size={16} />
          </button>
          <button className="p-2 bg-white/20 backdrop-blur-md rounded-full text-white hover:bg-white hover:text-wpestate-blue transition-colors">
            <Share2 size={16} />
          </button>
        </div>

        {/* Price */}
        <div className="absolute bottom-4 left-4">
          <p className="text-white text-2xl font-bold drop-shadow-md">{property.price}</p>
        </div>
      </div>

      <div className="p-4 sm:p-6">
        <div className="flex items-center text-gray-500 text-sm mb-2">
          <MapPin size={14} className="mr-1" />
          {property.location}
        </div>
        <Link href={`/properties/${property.id}`}>
          <h3 className="text-xl font-bold text-foreground mb-4 hover:text-wpestate-blue transition-colors line-clamp-1">
            {property.title}
          </h3>
        </Link>
        
        <div className="grid grid-cols-3 gap-2 sm:gap-4 py-4 border-t border-gray-100">
          <div className="flex flex-col sm:flex-row items-center sm:items-center text-gray-600 text-center sm:text-left">
            <Bed size={18} className="mb-1 sm:mb-0 sm:mr-2 text-wpestate-blue shrink-0" />
            <span className="font-medium text-sm sm:text-base">{property.beds} <span className="text-xs text-gray-400 font-normal">Beds</span></span>
          </div>
          <div className="flex flex-col sm:flex-row items-center text-gray-600 text-center sm:text-left">
            <Bath size={18} className="mb-1 sm:mb-0 sm:mr-2 text-wpestate-blue shrink-0" />
            <span className="font-medium text-sm sm:text-base">{property.baths} <span className="text-xs text-gray-400 font-normal">Baths</span></span>
          </div>
          <div className="flex flex-col sm:flex-row items-center text-gray-600 text-center sm:text-left">
            <Square size={18} className="mb-1 sm:mb-0 sm:mr-2 text-wpestate-blue shrink-0" />
            <span className="font-medium text-sm sm:text-base">{property.sqft} <span className="text-xs text-gray-400 font-normal hidden sm:inline">SqFt</span><span className="text-xs text-gray-400 font-normal sm:hidden">ft²</span></span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
