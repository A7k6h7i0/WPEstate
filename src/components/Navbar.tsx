"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, User, PlusCircle } from "lucide-react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Properties", href: "/properties" },
  { name: "Agents", href: "/agents" },
  { name: "About", href: "/about" },
  { name: "Blog", href: "/blog" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed w-full top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/95 backdrop-blur-md shadow-md py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="site-container">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className={`text-xl sm:text-2xl font-serif font-bold transition-colors ${scrolled ? "text-wpestate-blue" : "text-white"}`}>
              WPEstate
            </Link>
          </div>

          {/* Desktop Menu */}
          <nav className="hidden lg:flex space-x-1 xl:space-x-6 items-center">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`font-medium transition-colors hover:text-blue-500 ${
                  scrolled ? "text-foreground" : "text-white/90 hover:text-white"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="hidden lg:flex items-center space-x-3 xl:space-x-4">
            <button className={`flex items-center space-x-1 font-medium transition-colors hover:text-blue-500 ${scrolled ? "text-foreground" : "text-white"}`}>
              <User size={18} />
              <span>Login</span>
            </button>
            <Link
              href="#"
              className={`flex items-center space-x-2 px-4 xl:px-5 py-2.5 rounded-full font-medium transition-all ${
                scrolled
                  ? "bg-wpestate-blue text-white hover:bg-black"
                  : "bg-white/20 text-white hover:bg-white hover:text-wpestate-blue backdrop-blur-md"
              }`}
            >
              <PlusCircle size={18} />
              <span className="hidden xl:inline">Submit Property</span>
              <span className="xl:hidden">Submit</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`focus:outline-none transition-colors ${scrolled ? "text-foreground" : "text-white"}`}
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-white shadow-xl lg:hidden border-t"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-3 rounded-md text-base font-medium text-foreground hover:bg-gray-50 hover:text-wpestate-blue transition-colors"
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-4 mt-2 border-t border-gray-100 flex flex-col space-y-3">
                <button className="flex items-center space-x-2 px-3 py-2 text-foreground font-medium w-full text-left">
                  <User size={18} />
                  <span>Login / Register</span>
                </button>
                <button className="flex items-center justify-center space-x-2 px-4 py-3 bg-wpestate-blue text-white rounded-lg font-medium w-full">
                  <PlusCircle size={18} />
                  <span>Submit Property</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
