import Link from "next/link";
import { Globe, Mail, Phone, MapPin, ArrowRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#1a1a1a] text-gray-300 pt-16 sm:pt-20 pb-10 w-full">
      <div className="site-container">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Info */}
          <div className="col-span-1 lg:col-span-1">
            <Link href="/" className="text-3xl font-serif font-bold text-white mb-6 block">
              WPEstate
            </Link>
            <p className="text-gray-400 mb-8 leading-relaxed">
              Premium WordPress products for the real estate industry. Empowering agencies and agents to create stunning digital experiences since 2012.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-wpestate-blue hover:text-white transition-colors">
                <Globe size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-wpestate-blue hover:text-white transition-colors">
                <Mail size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-wpestate-blue hover:text-white transition-colors">
                <Phone size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-wpestate-blue hover:text-white transition-colors">
                <MapPin size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6 uppercase tracking-wider text-sm">Discover</h4>
            <ul className="space-y-4">
              <li><Link href="/properties" className="hover:text-white hover:translate-x-1 inline-block transition-transform">Properties List</Link></li>
              <li><Link href="/agents" className="hover:text-white hover:translate-x-1 inline-block transition-transform">Our Agents</Link></li>
              <li><Link href="/about" className="hover:text-white hover:translate-x-1 inline-block transition-transform">About Us</Link></li>
              <li><Link href="/blog" className="hover:text-white hover:translate-x-1 inline-block transition-transform">Real Estate Blog</Link></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6 uppercase tracking-wider text-sm">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin className="text-wpestate-blue mr-3 mt-1 flex-shrink-0" size={18} />
                <span>3755 Commercial St SE Salem,<br />Corner with Sunny Road</span>
              </li>
              <li className="flex items-center">
                <Phone className="text-wpestate-blue mr-3 flex-shrink-0" size={18} />
                <span>+1 (555) 800-4321</span>
              </li>
              <li className="flex items-center">
                <Mail className="text-wpestate-blue mr-3 flex-shrink-0" size={18} />
                <span>contact@wpestate.org</span>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-lg font-bold text-white mb-6 uppercase tracking-wider text-sm">Newsletter</h4>
            <p className="text-gray-400 mb-4">Subscribe to our newsletter and get the latest updates on premium properties.</p>
            <form className="flex flex-col sm:flex-row gap-2 sm:gap-0 mt-2">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="bg-white/10 text-white px-4 py-3 rounded-lg sm:rounded-l-lg sm:rounded-r-none w-full focus:outline-none focus:ring-1 focus:ring-wpestate-blue"
              />
              <button className="bg-wpestate-blue hover:bg-blue-600 px-4 py-3 rounded-lg sm:rounded-l-none sm:rounded-r-lg transition-colors shrink-0">
                <ArrowRight size={20} className="text-white" />
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p className="mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} WPEstate. All rights reserved. Built with Next.js & Tailwind.
          </p>
          <div className="flex space-x-6">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
