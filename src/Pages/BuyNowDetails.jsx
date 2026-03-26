import React, { useState } from 'react';
import { CiSearch } from "react-icons/ci";
import { IoIosArrowDown } from "react-icons/io";
import { RiErrorWarningLine } from "react-icons/ri";
import { BsCreditCard2Back } from "react-icons/bs";

const CheckoutPage = () => {
  // Form State Management
  const [formData, setFormData] = useState({
    email: '',
    newsOffers: false,
    country: 'United States',
    firstName: '',
    lastName: '',
    address: '',
    apartment: '',
    city: '',
    state: '',
    zip: '',
    saveInfo: false
  });

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row font-sans text-gray-800">
      
      {/* LEFT COLUMN - FORM SECTION */}
      <div className="w-full lg:w-[58%] bg-white px-4 py-8 lg:px-12 lg:pt-14 order-2 lg:order-1 border-r border-gray-200">
        <div className="max-w-xl mx-auto lg:mr-0 lg:ml-auto">
          
          {/* Contact Section */}
          <section className="mb-8">
            <div className="flex justify-between items-center mb-3">
              <h2 className="text-xl font-medium text-black">Contact</h2>
              {/* Login link could go here */}
            </div>
            
            <div className="space-y-3">
              <input 
                type="text" 
                name="email"
                placeholder="Email or mobile phone number"
                className="w-full border border-gray-300 rounded-md px-3 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-shadow placeholder-gray-500 text-sm"
                value={formData.email}
                onChange={handleInputChange}
              />
              
              <div className="flex items-center space-x-2">
                <input 
                  type="checkbox" 
                  id="newsOffers"
                  name="newsOffers"
                  className="w-4 h-4 border-gray-300 rounded text-blue-600 focus:ring-blue-500"
                  checked={formData.newsOffers}
                  onChange={handleInputChange}
                />
                <label htmlFor="newsOffers" className="text-sm text-gray-600 select-none">
                  Email me with news and offers
                </label>
              </div>
            </div>
          </section>

          {/* Delivery Section */}
          <section className="mb-8">
            <h2 className="text-xl font-medium text-black mb-4">Delivery</h2>
            
            <div className="space-y-3">
              {/* Country Select */}
              <div className="relative">
                <label className="absolute text-[11px] text-gray-500 top-2 left-3">Country/Region</label>
                <select 
                  name="country"
                  className="w-full border border-gray-300 rounded-md px-3 pt-5 pb-2 appearance-none bg-transparent focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  value={formData.country}
                  onChange={handleInputChange}
                >
                  <option value="United States">United States</option>
                  <option value="Canada">Canada</option>
                  <option value="United Kingdom">United Kingdom</option>
                </select>
                <IoIosArrowDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
              </div>

              {/* Name Fields */}
              <div className="flex flex-col sm:flex-row gap-3">
                <input 
                  type="text" 
                  name="firstName"
                  placeholder="First name (optional)"
                  className="w-full border border-gray-300 rounded-md px-3 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm placeholder-gray-500"
                  value={formData.firstName}
                  onChange={handleInputChange}
                />
                <input 
                  type="text" 
                  name="lastName"
                  placeholder="Last name"
                  className="w-full border border-gray-300 rounded-md px-3 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm placeholder-gray-500"
                  value={formData.lastName}
                  onChange={handleInputChange}
                />
              </div>

              {/* Address Field with Icon */}
              <div className="relative">
                <input 
                  type="text" 
                  name="address"
                  placeholder="Address"
                  className="w-full border border-gray-300 rounded-md px-3 py-3 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm placeholder-gray-500"
                  value={formData.address}
                  onChange={handleInputChange}
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 bg-white pl-2">
                    <CiSearch className="text-gray-500 text-lg" />
                </div>
              </div>

              {/* Apartment */}
              <input 
                type="text" 
                name="apartment"
                placeholder="Apartment, suite, etc. (optional)"
                className="w-full border border-gray-300 rounded-md px-3 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm placeholder-gray-500"
                value={formData.apartment}
                onChange={handleInputChange}
              />

              {/* City, State, Zip */}
              <div className="flex flex-col sm:flex-row gap-3">
                <input 
                  type="text" 
                  name="city"
                  placeholder="City"
                  className="w-full sm:w-1/3 border border-gray-300 rounded-md px-3 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm placeholder-gray-500"
                  value={formData.city}
                  onChange={handleInputChange}
                />
                <div className="w-full sm:w-1/3 relative">
                    <select 
                      name="state"
                      className="w-full border border-gray-300 rounded-md px-3 py-3 appearance-none bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm text-gray-500"
                      value={formData.state}
                      onChange={handleInputChange}
                    >
                        <option value="">State</option>
                        <option value="NY">New York</option>
                        <option value="CA">California</option>
                        <option value="TX">Texas</option>
                    </select>
                    <IoIosArrowDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
                </div>
                <input 
                  type="text" 
                  name="zip"
                  placeholder="ZIP code"
                  className="w-full sm:w-1/3 border border-gray-300 rounded-md px-3 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm placeholder-gray-500"
                  value={formData.zip}
                  onChange={handleInputChange}
                />
              </div>

              {/* Save Info Checkbox */}
              <div className="flex items-center space-x-2 pt-1">
                <input 
                  type="checkbox" 
                  id="saveInfo"
                  name="saveInfo"
                  className="w-4 h-4 border-gray-300 rounded text-blue-600 focus:ring-blue-500"
                  checked={formData.saveInfo}
                  onChange={handleInputChange}
                />
                <label htmlFor="saveInfo" className="text-sm text-gray-600 select-none">
                  Save this information for next time
                </label>
              </div>
            </div>
          </section>

          {/* Shipping Method */}
          <section className="mb-8">
            <h2 className="text-xl font-medium text-black mb-4">Shipping method</h2>
            <div className="bg-gray-100 rounded-md p-4 text-sm text-gray-600 flex items-center justify-between">
                <span>Enter your shipping address to view available shipping methods.</span>
            </div>
          </section>

          {/* Payment */}
          <section className="mb-8">
            <h2 className="text-xl font-medium text-black mb-1">Payment</h2>
            <p className="text-sm text-gray-500 mb-4">All transactions are secure and encrypted.</p>
            
            <div className="bg-gray-50 border border-gray-200 rounded-md p-8 flex flex-col items-center justify-center text-center">
                <div className="relative mb-2">
                   <BsCreditCard2Back className="text-5xl text-gray-300" />
                   <RiErrorWarningLine className="text-xl text-gray-400 absolute -top-1 -right-1 bg-gray-50 rounded-full" />
                </div>
                <p className="text-sm text-gray-500">This store can't accept payments right now.</p>
            </div>
          </section>

          {/* Pay Now Button */}
          <button 
            type="button"
            className="w-full bg-gray-100 text-gray-400 font-medium py-4 rounded-md cursor-not-allowed transition-colors duration-200 hover:bg-gray-200"
            disabled
          >
            Pay now
          </button>
          
          <div className="mt-6 border-t pt-4 lg:hidden">
             {/* Mobile footer links could go here */}
          </div>

        </div>
      </div>

      {/* RIGHT COLUMN - SUMMARY SECTION */}
      <div className="w-full lg:w-[42%] bg-[#fafafa] border-l border-gray-200 px-4 py-8 lg:px-10 lg:pt-14 order-1 lg:order-2">
        <div className="max-w-md mx-auto lg:ml-0 lg:mr-auto">
            
            {/* Product Item */}
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-4">
                    <div className="relative border border-gray-200 rounded-lg bg-white w-16 h-16 flex items-center justify-center overflow-visible">
                         {/* Product Image Placeholder */}
                         <img 
                            src="https://img.icons8.com/color/96/cupcake.png" 
                            alt="Sweet Cakes" 
                            className="w-12 h-12 object-contain"
                         />
                         {/* Quantity Badge */}
                         <span className="absolute -top-2 -right-2 bg-gray-500 text-white text-xs font-medium w-5 h-5 flex items-center justify-center rounded-full z-10">
                            1
                         </span>
                    </div>
                    <div>
                        <h3 className="font-medium text-gray-800 text-sm">Sweet Cakes</h3>
                        <p className="text-xs text-gray-500 mt-1">Small / LightCoral</p>
                    </div>
                </div>
                <div className="text-sm font-medium text-gray-800">$15.00</div>
            </div>

            {/* Separator */}
            <hr className="border-gray-200 my-5" />

            {/* Cost Breakdown */}
            <div className="space-y-3">
                <div className="flex justify-between text-sm text-gray-600">
                    <span>Subtotal</span>
                    <span className="font-medium text-gray-800">$15.00</span>
                </div>
                <div className="flex justify-between text-sm text-gray-600">
                    <span>Shipping</span>
                    <span className="text-xs text-gray-500 pt-1">Enter shipping address</span>
                </div>
            </div>

            {/* Separator */}
            <hr className="border-gray-200 my-5" />

            {/* Total */}
            <div className="flex justify-between items-center">
                <span className="text-lg font-medium text-gray-800">Total</span>
                <div className="flex items-baseline gap-2">
                    <span className="text-xs text-gray-500">USD</span>
                    <span className="text-2xl font-semibold text-gray-800">$15.00</span>
                </div>
            </div>
        </div>
      </div>

    </div>
  );
};

export default CheckoutPage;