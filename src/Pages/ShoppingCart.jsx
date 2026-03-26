import React, { useState, useEffect } from 'react';
import { IoCloseOutline } from "react-icons/io5";

const ShoppingCart = () => {
  // State to manage the open/close status of the cart
  // In a real app, this would likely come from a global context (e.g., Redux, Context API)
  const [isOpen, setIsOpen] = useState(true);
  const [cartCount, setCartCount] = useState(0);

  // Function to handle navigation to shop
  const handleGoToShop = () => {
    console.log("Navigating to shop...");
    // navigate('/shop'); // Uncomment if using react-router
    setIsOpen(false);
  };

  // Prevent background scrolling when cart is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) {
    return (
      <div className="flex items-center justify-center h-screen bg-gray-100">
        <button 
            onClick={() => setIsOpen(true)}
            className="px-6 py-3 bg-black text-white rounded shadow hover:bg-gray-800 transition"
        >
            Open Cart
        </button>
      </div>
    );
  }

  return (
    <div className="relative z-50">
      {/* Backdrop (Dark overlay behind the cart) */}
      <div 
        className="fixed inset-0 bg-black/50 transition-opacity duration-300 backdrop-blur-sm"
        onClick={() => setIsOpen(false)}
      ></div>

      {/* Cart Drawer Container */}
      <div className="fixed inset-y-0 right-0 flex max-w-full pl-0 sm:pl-10">
        <div className="w-screen max-w-md transform transition-transform duration-500 ease-in-out bg-[#f9f9f9] shadow-xl flex flex-col h-full">
          
          {/* HEADER SECTION */}
          {/* Using Grid to ensure the Title is perfectly centered regardless of icon width */}
          <div className="grid grid-cols-3 items-center px-5 py-4 border-b border-gray-200 bg-[#f9f9f9] min-h-[60px]">
            
            {/* Close Button (Left) */}
            <div className="justify-self-start">
              <button 
                type="button" 
                className="text-gray-800 hover:text-gray-600 focus:outline-none transition-colors p-1"
                onClick={() => setIsOpen(false)}
              >
                <IoCloseOutline className="h-7 w-7" />
              </button>
            </div>

            {/* Title (Center) */}
            <div className="justify-self-center text-center">
              <h2 className="text-lg font-medium text-gray-900 tracking-tight">
                Shopping Cart
              </h2>
            </div>

            {/* Cart Count (Right) */}
            <div className="justify-self-end">
              <span className="text-sm font-semibold text-gray-800">
                {cartCount}
              </span>
            </div>
          </div>

          {/* BODY SECTION (Scrollable content area) */}
          <div className="flex-1 overflow-y-auto px-4 py-6 sm:px-6 flex flex-col items-center justify-center">
            
            {/* Empty State Content */}
            <div className="text-center w-full max-w-xs mx-auto">
              <p className="text-xl font-medium text-black mb-8">
                Your shopping bag is empty
              </p>

              <button
                type="button"
                onClick={handleGoToShop}
                className="w-auto bg-[#111] text-white text-[11px] font-bold uppercase tracking-[2px] px-8 py-4 hover:bg-gray-800 transition-colors duration-300"
              >
                Go to the shop
              </button>
            </div>

          </div>

          {/* FOOTER (Optional - usually contains subtotal, but hidden when empty) */}
          {/* You can add logic here: if (cartCount > 0) return <Footer /> */}
          
        </div>
      </div>
    </div>
  );
};

export default ShoppingCart;