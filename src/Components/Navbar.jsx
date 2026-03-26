import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FiSearch,
  FiUser,
  FiHeart,
  FiShoppingBag,
  FiMenu,
  FiX,
  FiChevronRight
} from "react-icons/fi";

// --- Components ---

const NavBadge = ({ text }) => (
  <div className="absolute -top-5 left-1/2 transform -translate-x-1/2 flex flex-col items-center z-10">
    <span className="bg-[#1e73be] text-white text-[9px] font-bold px-1.5 py-0.5 rounded-[1px] uppercase tracking-wide leading-none">
      {text}
    </span>
    {/* Triangle / Arrow */}
    <div className="w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-t-[4px] border-t-[#1e73be]"></div>
  </div>
);

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Nav Items Data
  const navLinks = [
    { name: "Home", href: "#" },
    { name: "Shop", href: "#", badge: "Trend" },
    { name: "Featured", href: "#" },
    { name: "Pages", href: "#" },
    { name: "Blogs", href: "#" },
  ];

  // Handle Scroll for sticky effect (optional polish)
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Injecting the font for the logo to match the image exactly */}
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Abril+Fatface&family=Jost:wght@400;500;600&display=swap');
          .font-logo { font-family: 'Abril Fatface', cursive; }
          .font-body { font-family: 'Jost', sans-serif; }
        `}
      </style>

      {/* Main Navbar Container */}
      <nav
        className={`w-full bg-white z-50 transition-all duration-300 font-body ${
          isScrolled ? "fixed top-0 shadow-sm" : "relative border-b border-gray-100"
        }`}
      >
        <div className="max-w-[1400px] mx-auto h-24 flex items-center justify-between px-0 relative">
          
          {/* Left Vertical Divider (Desktop) */}
          <div className="hidden lg:block h-10 w-[1px] bg-gray-300 absolute left-6 top-1/2 -translate-y-1/2"></div>

          {/* --- Section 1: Mobile Hamburger & Logo --- */}
          <div className="flex items-center gap-4 pl-6 lg:pl-20">
            {/* Mobile Menu Button */}
            <button
              className="lg:hidden text-2xl text-gray-800"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <FiMenu />
            </button>

            {/* Logo */}
            <a href="#" className="text-4xl sm:text-5xl text-black font-logo tracking-tight">
              Cakozy
            </a>
          </div>

          {/* --- Section 2: Desktop Navigation Links --- */}
          <div className="hidden lg:flex items-center gap-8 ml-auto mr-16">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="relative group py-2"
              >
                {/* Badge Logic */}
                {link.badge && <NavBadge text={link.badge} />}
                
                <span className="text-[13px] font-bold text-gray-800 uppercase tracking-widest group-hover:text-[#1e73be] transition-colors duration-200">
                  {link.name}
                </span>
                
                {/* Hover Underline Animation */}
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#1e73be] transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </div>

          {/* --- Section 3: Icons & Right Divider --- */}
          <div className="flex items-center pr-6 lg:pr-20 gap-5 sm:gap-7">
            
            {/* Search Icon */}
            <button className="text-gray-900 hover:text-[#1e73be] transition-transform hover:scale-110">
              <FiSearch size={22} strokeWidth={1.5} />
            </button>

            {/* User Icon (Hidden on very small screens) */}
            <button className="hidden sm:block text-gray-900 hover:text-[#1e73be] transition-transform hover:scale-110">
              <FiUser size={22} strokeWidth={1.5} />
            </button>

            {/* Wishlist Icon */}
            <button className="text-gray-900 hover:text-[#1e73be] transition-transform hover:scale-110 relative group">
              <FiHeart size={22} strokeWidth={1.5} />
              {/* Optional Dot for notification */}
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
            </button>

            {/* Cart Icon */}
            <button className="text-gray-900 hover:text-[#1e73be] transition-transform hover:scale-110 relative">
              <FiShoppingBag size={22} strokeWidth={1.5} />
              <span className="absolute -right-1.5 -top-1.5 bg-black text-white text-[9px] w-4 h-4 flex items-center justify-center rounded-full">
                0
              </span>
            </button>

          </div>

          {/* Right Vertical Divider (Desktop) */}
          <div className="hidden lg:block h-10 w-[1px] bg-gray-300 absolute right-6 top-1/2 -translate-y-1/2"></div>
        </div>
      </nav>

      {/* --- Mobile Menu Drawer (Slide in from Left) --- */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black z-50 lg:hidden"
            />
            
            {/* Sidebar */}
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 left-0 h-full w-[80%] max-w-[300px] bg-white z-50 shadow-2xl overflow-y-auto"
            >
              <div className="p-6 flex flex-col h-full">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                  <span className="text-3xl font-logo">Cakozy</span>
                  <button 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-2 bg-gray-100 rounded-full hover:bg-gray-200"
                  >
                    <FiX size={20} />
                  </button>
                </div>

                {/* Mobile Links */}
                <div className="flex flex-col gap-2">
                  {navLinks.map((link) => (
                    <a
                      key={link.name}
                      href={link.href}
                      className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 text-sm font-bold uppercase tracking-widest text-gray-800 border-b border-gray-100"
                    >
                      <span className="flex items-center gap-2">
                         {link.name}
                         {link.badge && (
                           <span className="bg-[#1e73be] text-white text-[8px] px-1.5 py-0.5 rounded-sm">
                             HOT
                           </span>
                         )}
                      </span>
                      <FiChevronRight className="text-gray-400" />
                    </a>
                  ))}
                </div>

                {/* Mobile Bottom Actions */}
                <div className="mt-auto pt-8 border-t border-gray-100">
                    <div className="flex flex-col gap-4">
                        <a href="#" className="flex items-center gap-3 text-sm font-medium text-gray-600 hover:text-black">
                            <FiUser size={18} /> My Account
                        </a>
                        <a href="#" className="flex items-center gap-3 text-sm font-medium text-gray-600 hover:text-black">
                            <FiHeart size={18} /> Wishlist
                        </a>
                    </div>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

export default Navbar;