"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

const blogPosts = [
  {
    title: "How to Build a Real Estate Website in 2024",
    excerpt: "Learn the essential features every modern real estate website needs to attract buyers and sellers.",
    date: "May 15, 2024",
    category: "Tutorials",
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Introducing WPRentals v4.0",
    excerpt: "Discover the new features and improvements in the latest version of our popular vacation rental theme.",
    date: "April 28, 2024",
    category: "Updates",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Optimizing Your Property Listings for SEO",
    excerpt: "A comprehensive guide to making your property listings rank higher in search engine results.",
    date: "March 12, 2024",
    category: "SEO",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Blog() {
  return (
    <>
      <Navbar />
      <main className="flex-grow w-full pt-28 sm:pt-32 pb-16 sm:pb-20 bg-wpestate-light min-h-screen">
        <div className="site-container">
          <div className="text-center mb-16">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">Our Blog</h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              News, updates, and tutorials from the WPEstate team to help you succeed in real estate online.
            </p>
          </div>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6 sm:gap-8"
          >
            {blogPosts.map((post, index) => (
              <motion.article
                key={index}
                variants={itemVariants}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="relative h-48 w-full">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-wpestate-blue text-white text-xs font-bold px-3 py-1 rounded">
                    {post.category}
                  </div>
                </div>
                <div className="p-6">
                  <div className="text-sm text-gray-500 mb-2">{post.date}</div>
                  <h2 className="text-xl font-bold mb-3 hover:text-wpestate-blue transition-colors">
                    <Link href="#">{post.title}</Link>
                  </h2>
                  <p className="text-gray-600 mb-4 line-clamp-3">
                    {post.excerpt}
                  </p>
                  <Link href="#" className="font-semibold text-wpestate-blue hover:text-black transition-colors">
                    Read More &rarr;
                  </Link>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </main>
      <Footer />
    </>
  );
}
