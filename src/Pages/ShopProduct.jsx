import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FiFilter, 
  FiGrid, 
  FiChevronDown, 
  FiHeart, 
  FiShoppingBag, 
  FiSearch 
} from "react-icons/fi";
import { Link, useNavigate } from 'react-router-dom';
import { addToWishlist } from '../utils/wishlist'
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

// --- Mock Data Configuration ---
const products = [
  {
    id: 1,
    name: "Black Forest Cake",
    price: 45.00,
    oldPrice: 60.00,
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: 2,
    name: "Cereal Donut",
    price: 8.00,
    image: "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: 3,
    name: "Cherry Cake",
    price: 34.00,
    image: "https://images.unsplash.com/photo-1626263567882-9694c9b9b009?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: 4,
    name: "Circular Saws", // Product name from image (likely a cupcake)
    price: 19.00,
    image: "https://images.unsplash.com/photo-1614707267537-b85aaf00c4b7?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: 5,
    name: "Cupcake Queen",
    price: 27.00,
    image: "https://images.unsplash.com/photo-1601051515220-3b85f67a68e8?auto=format&fit=crop&q=80&w=600",
    variants: [
      "https://images.unsplash.com/photo-1587668178277-295251f900ce?auto=format&fit=crop&w=50",
      "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=50",
      "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=50"
    ]
  },
  {
    id: 6,
    name: "Custard Bun",
    price: 26.00,
    image: "https://images.unsplash.com/photo-1623334044303-241021148842?auto=format&fit=crop&q=80&w=600",
    variants: [
      "https://images.unsplash.com/photo-1623334044303-241021148842?auto=format&fit=crop&w=50",
      "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=50",
      "https://images.unsplash.com/photo-1601051515220-3b85f67a68e8?auto=format&fit=crop&w=50",
      "https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=50"
    ]
  },
  {
    id: 7,
    name: "Ergonomic Granite Chair", // Name from image
    price: 18.00,
    oldPrice: 30.00,
    image: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&q=80&w=600",
    specialLabel: "Expired"
  },
  {
    id: 8,
    name: "Happy Birthday Cake",
    price: 55.00,
    image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: 9,
    name: "Incredible Copper Pants", // Name from image
    price: 9.00,
    oldPrice: 20.00,
    image: "https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: 10,
    name: "Incredible Cotton",
    price: 42.00,
    image: "https://images.unsplash.com/photo-1548848221-0c2e497ed557?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: 11,
    name: "Macarons",
    price: 31.00,
    image: "https://images.unsplash.com/photo-1558326432-05c400262116?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: 12,
    name: "Party Cupcake",
    price: 19.00,
    image: "https://images.unsplash.com/photo-1576618148400-054d5bcce8c9?auto=format&fit=crop&q=80&w=600",
  },
];

// --- Sub-Components ---

const FloatingActionButton = ({ icon: Icon, delay, onClick }) => (
  <motion.button
    initial={{ opacity: 0, x: 20 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: 20 }}
    transition={{ duration: 0.2, delay: delay }}
    onClick={onClick}
    className="bg-white text-gray-800 p-3 rounded-full shadow-lg hover:bg-black hover:text-white transition-colors duration-300 flex items-center justify-center mb-2"
  >
    <Icon size={18} />
  </motion.button>
);

const ProductCard = ({ product }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="flex flex-col group">
      {/* Image Container */}
      <div 
        className="relative w-full aspect-square bg-[#FAFAFA] overflow-hidden flex items-center justify-center"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Product Image */}
        <motion.img
          src={product.image}
          alt={product.name}
          className="w-3/4 h-3/4 object-contain mix-blend-multiply"
          animate={{ scale: isHovered ? 1.05 : 1 }}
          transition={{ duration: 0.4 }}
        />

        {/* Floating Actions Overlay */}
        <div className="absolute top-4 right-4 z-10 flex flex-col items-end">
          <AnimatePresence>
            {isHovered && (
              <>
                <FloatingActionButton
                  icon={FiHeart}
                  delay={0.0}
                  onClick={() => {
                    addToWishlist(product)
                    navigate('/wishlist')
                  }}
                />
                <FloatingActionButton icon={FiShoppingBag} delay={0.1} />
                <FloatingActionButton icon={FiSearch} delay={0.2} />
              </>
            )}
          </AnimatePresence>
        </div>

        {/* Special Label (e.g. Expired) */}
        {product.specialLabel && (
          <div className="absolute bottom-4 left-0 right-0 text-center">
            <span className="text-gray-500 text-sm font-medium">{product.specialLabel}</span>
          </div>
        )}
      </div>

      {/* Product Details */}
      <div className="pt-5 pb-8">
        <h3 className="text-[15px] font-medium text-gray-900 font-sans tracking-tight mb-1">
          {product.name}
        </h3>
        
        <div className="flex items-center gap-2">
          <span className="text-sm font-bold text-[#c08b60]">
            ${product.price.toFixed(2)}
          </span>
          {product.oldPrice && (
            <span className="text-sm text-gray-400 line-through decoration-gray-400">
              ${product.oldPrice.toFixed(2)}
            </span>
          )}
        </div>

        {/* Variant Thumbnails */}
        {product.variants && (
          <div className="flex items-center gap-2 mt-3">
            {product.variants.map((img, idx) => (
              <div 
                key={idx} 
                className={`w-6 h-6 rounded-full border border-gray-200 p-0.5 cursor-pointer hover:border-gray-400 transition-colors ${idx === 0 ? 'border-gray-400' : ''}`}
              >
                <img 
                  src={img} 
                  alt="variant" 
                  className="w-full h-full rounded-full object-cover" 
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// --- Main Page ---

const ShopPage = () => {
  return (
    <>
    <Navbar/>

      <div className="min-h-screen bg-white text-gray-900 font-sans antialiased selection:bg-orange-100">
      
      {/* Header Section */}
      <header className="max-w-[1400px] mx-auto px-6 py-10 flex flex-col sm:flex-row justify-between items-center gap-4">
        {/* Left: Filter Button */}
        <button className="flex items-center gap-3 border border-black px-8 py-2.5 text-xs font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-all duration-300">
          <FiFilter className="text-base" />
          Filter
        </button>

        {/* Right: Sorting & Grid */}
        <div className="flex items-center gap-6">
            {/* Grid Icon (Hidden on mobile usually, but standard on desktop) */}
            <button className="hidden sm:flex items-center justify-center w-8 h-8 rounded-full border border-gray-300 text-gray-600 hover:border-black hover:text-black transition-colors">
                <FiGrid size={16} />
            </button>
            
            <div className="flex items-center gap-2 cursor-pointer group">
                <span className="text-xs text-gray-500 font-medium group-hover:text-black transition-colors">Default sorting</span>
                <FiChevronDown className="text-gray-400 text-xs group-hover:text-black transition-colors" />
            </div>
        </div>
      </header>

      {/* Product Grid */}
      <main className="max-w-[1400px] mx-auto px-6 pb-20">
        <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-2"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
        >
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </motion.div>

        {/* Load More Button */}
        <div className="flex justify-center mt-16 mb-12">
            <button className="border-2 border-black px-12 py-3.5 text-xs font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-all duration-300">
                Load More
            </button>
        </div>
      </main>

    </div>

     <Footer/>     
    </>
  );
}

export default ShopPage;