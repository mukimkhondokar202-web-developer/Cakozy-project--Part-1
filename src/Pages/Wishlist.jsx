import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  FiX, 
  FiCheck, 
  FiShoppingCart,
  FiFacebook,
  FiTwitter,
  FiInstagram,
  FiMail
} from "react-icons/fi";

import { getWishlist, removeFromWishlist } from '../utils/wishlist'

// --- Components ---

const SocialShare = () => (
  <div className="flex items-center gap-4 mt-10 justify-center md:justify-start">
    <span className="text-xs font-bold uppercase tracking-widest text-gray-500">Share on:</span>
    <div className="flex gap-4 text-gray-400">
      <a href="#" className="hover:text-black transition-colors"><FiFacebook size={16} /></a>
      <a href="#" className="hover:text-black transition-colors"><FiTwitter size={16} /></a>
      <a href="#" className="hover:text-black transition-colors"><FiInstagram size={16} /></a>
      <a href="#" className="hover:text-black transition-colors"><FiMail size={16} /></a>
    </div>
  </div>
);

// --- Main Page Component ---
const WishlistPage = () => {
  const [items, setItems] = useState([]);

  useEffect(() => {
    setItems(getWishlist())
  }, [])

  const removeItem = (id) => {
    const next = removeFromWishlist(id)
    setItems(next)
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans selection:bg-orange-100">
      
      {/* Page Header */}
      <div className="bg-gray-50 py-16 mb-12">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-4xl font-bold tracking-tight mb-2"
          >
            Wishlist
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-gray-500 text-sm"
          >
            Home / Wishlist
          </motion.p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pb-20">
        
        {items.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-xl text-gray-500 mb-6">Your wishlist is currently empty.</p>
            <a href="/" className="inline-block border-2 border-black px-8 py-3 text-xs font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-all duration-300">
              Return to Shop
            </a>
          </div>
        ) : (
          <>
            {/* Desktop Table View (Hidden on Mobile) */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-gray-200 text-xs uppercase tracking-widest text-gray-500">
                    <th className="py-4 font-bold w-12"></th> {/* Remove Icon */}
                    <th className="py-4 font-bold w-24"></th> {/* Image */}
                    <th className="py-4 font-bold">Product Name</th>
                    <th className="py-4 font-bold">Unit Price</th>
                    <th className="py-4 font-bold">Stock Status</th>
                    <th className="py-4 font-bold"></th> {/* Add to Cart */}
                  </tr>
                </thead>
                <tbody>
                  <AnimatePresence>
                    {items.map((item) => (
                      <motion.tr
                        key={item.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="border-b border-gray-100 group hover:bg-gray-50/50 transition-colors"
                      >
                        {/* Remove Button */}
                        <td className="py-6">
                          <button 
                            onClick={() => removeItem(item.id)}
                            className="text-gray-400 hover:text-red-500 transition-colors"
                          >
                            <FiX size={18} />
                          </button>
                        </td>

                        {/* Image */}
                        <td className="py-6 pr-6">
                          <div className="w-20 h-20 bg-gray-100 flex items-center justify-center overflow-hidden">
                            <img 
                              src={item.image} 
                              alt={item.name} 
                              className="w-full h-full object-cover mix-blend-multiply"
                            />
                          </div>
                        </td>

                        {/* Name & Date */}
                        <td className="py-6">
                          <h3 className="text-sm font-semibold text-gray-900">{item.name}</h3>
                          <span className="text-xs text-gray-400">Added on: {item.dateAdded}</span>
                        </td>

                        {/* Price */}
                        <td className="py-6">
                          <span className="text-sm font-bold text-[#c08b60]">
                            ${item.price.toFixed(2)}
                          </span>
                        </td>

                        {/* Stock Status */}
                        <td className="py-6">
                          <span className={`text-xs font-bold uppercase tracking-wider ${item.stockStatus === 'In Stock' ? 'text-green-600' : 'text-red-500'}`}>
                            {item.stockStatus}
                          </span>
                        </td>

                        {/* Add to Cart Button */}
                        <td className="py-6 text-right">
                          {item.stockStatus === 'In Stock' ? (
                            <button className="border border-black bg-black text-white px-6 py-2.5 text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all duration-300 whitespace-nowrap">
                              Add to Cart
                            </button>
                          ) : (
                            <button disabled className="bg-gray-100 text-gray-400 border border-gray-100 px-6 py-2.5 text-xs font-bold uppercase tracking-widest cursor-not-allowed whitespace-nowrap">
                              Contact Us
                            </button>
                          )}
                        </td>
                      </motion.tr>
                    ))}
                  </AnimatePresence>
                </tbody>
              </table>
            </div>

            {/* Mobile Card View (Hidden on Desktop) */}
            <div className="md:hidden space-y-6">
              <AnimatePresence>
                {items.map((item) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="border border-gray-100 p-4 relative flex gap-4"
                  >
                    {/* Remove Icon Absolute */}
                    <button 
                      onClick={() => removeItem(item.id)}
                      className="absolute top-2 right-2 text-gray-300 hover:text-red-500 p-2"
                    >
                      <FiX size={16} />
                    </button>

                    {/* Image */}
                    <div className="w-24 h-24 bg-gray-50 flex-shrink-0">
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className="w-full h-full object-cover mix-blend-multiply" 
                      />
                    </div>

                    {/* Details */}
                    <div className="flex flex-col justify-between flex-grow pr-6">
                      <div>
                        <h3 className="text-sm font-semibold text-gray-900 mb-1">{item.name}</h3>
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-sm font-bold text-[#c08b60]">${item.price.toFixed(2)}</span>
                          <span className="text-xs text-gray-300">|</span>
                          <span className={`text-[10px] font-bold uppercase ${item.stockStatus === 'In Stock' ? 'text-green-600' : 'text-red-500'}`}>
                            {item.stockStatus}
                          </span>
                        </div>
                      </div>
                      
                      {item.stockStatus === 'In Stock' ? (
                         <button className="flex items-center justify-center gap-2 w-full border border-black py-2 text-[10px] font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-all">
                           <FiShoppingCart /> Add to Cart
                         </button>
                      ) : (
                        <button disabled className="w-full bg-gray-100 text-gray-400 py-2 text-[10px] font-bold uppercase tracking-widest cursor-not-allowed">
                           Out of Stock
                         </button>
                      )}
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Social Share Section */}
            <SocialShare />
          </>
        )}
      </div>
    </div>
  );
};

export default WishlistPage;