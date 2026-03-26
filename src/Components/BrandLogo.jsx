import React from 'react';
import { motion } from 'framer-motion';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import { HiOutlineMailOpen } from 'react-icons/hi';

// --- MOCK DATA (Food/Bakery Images styled to act as logos) ---
const brandLogos = [
  { id: 1, src: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?q=80&w=300&auto=format&fit=crop", alt: "Bakery 1" }, // Cookie
  { id: 2, src: "https://images.unsplash.com/photo-1621303837174-89787a7d4729?q=80&w=300&auto=format&fit=crop", alt: "Bakery 2" }, // Eclair/Cake
  { id: 3, src: "https://images.unsplash.com/photo-1551024601-bec78aea704b?q=80&w=300&auto=format&fit=crop", alt: "Bakery 3" }, // Donut
  { id: 4, src: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?q=80&w=300&auto=format&fit=crop", alt: "Bakery 4" }, // Macaron
  { id: 5, src: "https://images.unsplash.com/photo-1587668178277-295251f900ce?q=80&w=300&auto=format&fit=crop", alt: "Bakery 5" }, // Cupcake
  { id: 6, src: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=300&auto=format&fit=crop", alt: "Bakery 6" }, // Cake slice
];

// --- FRAMER MOTION VARIANTS ---
const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.4, ease: "easeOut" } }
};

const BrandNewsletterSection = () => {
  return (
    <div className="w-full bg-white font-sans py-12">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 flex flex-col lg:flex-row min-h-[400px]">
        
        {/* ========================================== */}
        {/* LEFT SECTION: BRAND LOGO GRID              */}
        {/* ========================================== */}
        <div className="w-full lg:w-[55%] xl:w-[60%] lg:pr-8 flex flex-col mb-10 lg:mb-0">
          
          {/* Header Area */}
          <div className="flex justify-between items-end border-b border-gray-200">
            {/* Tab */}
            <div className="relative bg-[#b47955] text-white px-6 py-2.5 text-xs font-bold tracking-widest uppercase">
              Brand Logo
              {/* Decorative fold/shadow under the tab (matches original design) */}
              <div className="absolute top-full left-0 w-0 h-0 border-t-[6px] border-t-[#8c593b] border-r-[6px] border-r-transparent"></div>
            </div>

            {/* Navigation Arrows */}
            <div className="flex items-center gap-3 text-gray-400 pb-2 text-sm">
              <button className="hover:text-black transition-colors"><FiChevronLeft /></button>
              <span className="text-gray-300">|</span>
              <button className="hover:text-black transition-colors"><FiChevronRight /></button>
            </div>
          </div>

          {/* Logo Grid */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-50px" }}
            className="grid grid-cols-2 sm:grid-cols-3 gap-4 lg:gap-6 mt-8 flex-grow"
          >
            {brandLogos.map((logo) => (
              <motion.div 
                key={logo.id} 
                variants={itemVariants}
                className="border border-gray-200 aspect-[4/3] flex items-center justify-center p-6 cursor-pointer hover:shadow-md hover:border-gray-300 transition-all duration-300 bg-white group"
              >
                {/* 
                  Using mix-blend-multiply ensures that images with slightly 
                  off-white backgrounds blend perfectly into the container. 
                  Grayscale & opacity mimic a "logo" feel for generic food photos.
                */}
                <img 
                  src={logo.src} 
                  alt={logo.alt} 
                  className="w-full h-full object-contain mix-blend-multiply opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                />
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* ========================================== */}
        {/* RIGHT SECTION: NEWSLETTER SIGNUP           */}
        {/* ========================================== */}
        <div className="w-full lg:w-[45%] xl:w-[40%] bg-[#b47955] flex flex-col items-center justify-center p-10 sm:p-14 text-center">
          
          <HiOutlineMailOpen className="text-white text-5xl mb-6 stroke-1" />
          
          <h2 className="text-white text-2xl sm:text-3xl font-semibold mb-3">
            Newsletter Signup
          </h2>
          
          <p className="text-white text-sm mb-8 font-light">
            Join our list and get 15% off your first purchase!
          </p>
          
          <form 
            onSubmit={(e) => e.preventDefault()} 
            className="flex flex-col sm:flex-row w-full max-w-md"
          >
            <input 
              type="email" 
              placeholder="Enter your email address" 
              required
              className="flex-1 bg-transparent border border-white text-white placeholder-white/80 px-4 py-3 text-sm outline-none focus:bg-white/10 transition-colors rounded-none"
            />
            <button 
              type="submit" 
              className="bg-black hover:bg-gray-800 text-white px-8 py-3 text-xs font-bold tracking-widest uppercase transition-colors sm:ml-[-1px] mt-4 sm:mt-0"
            >
              Subscribe
            </button>
          </form>

        </div>

      </div>
    </div>
  );
};

export default BrandNewsletterSection;