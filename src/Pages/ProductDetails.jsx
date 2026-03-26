import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiHeart, FiChevronDown, FiChevronUp, FiTwitter, FiFacebook, FiInstagram } from 'react-icons/fi';
import { BsAirplane, BsBoxSeam, BsShieldCheck } from 'react-icons/bs';
import { BiWrench } from 'react-icons/bi';

const ProductPage = () => {
  const product = {
    id: 101,
    title: 'Sweet Cakes',
    price: 42.0,
    oldPrice: 60.0,
    description:
      'Handmade sweet cakes — moist, flavorful, and crafted with care. Perfect for every celebration and gifting.',
    images: [
      'https://images.unsplash.com/photo-1569864358642-9d1684040f43?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?auto=format&fit=crop&q=80&w=1000',
    ],
    stock: 36,
  };

  // State
  const [mainImage, setMainImage] = useState(product.images[0]);
  const [selectedSize, setSelectedSize] = useState('M');
  const [selectedColor, setSelectedColor] = useState('#C28A6D');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('DESCRIPTION');
  const [visitors, setVisitors] = useState(() => 20 + Math.floor(Math.random() * 40));

  useEffect(() => {
    const t = setInterval(() => {
      setVisitors((v) => Math.max(1, v + (Math.random() > 0.6 ? 1 : -1)));
    }, 3500);
    return () => clearInterval(t);
  }, []);

  const colors = ['#C28A6D', '#8B4513', '#D2691E', '#F4A460'];
  const sizes = [
    { id: 'S', label: 'Small' },
    { id: 'M', label: 'Medium' },
    { id: 'L', label: 'Large' },
  ];

  const changeQuantity = (type) => {
    setQuantity((q) => {
      if (type === 'inc') return q + 1;
      return q > 1 ? q - 1 : 1;
    });
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 font-sans py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb + visitors */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center text-xs text-gray-500 mb-6 uppercase tracking-wider">
          <div className="flex items-center gap-2 mb-2 sm:mb-0">
            <span>Home</span>
            <span>&gt;</span>
            <span className="text-orange-700 font-medium">{product.title}</span>
          </div>
          <div className="text-xs text-gray-500">Real time <span className="text-orange-700 font-bold">{visitors}</span> visitors</div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* LEFT: Image Gallery */}
          <div>
            <div className="bg-gray-50 rounded-lg overflow-hidden shadow-sm">
              <motion.img
                key={mainImage}
                src={mainImage}
                alt={product.title}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.35 }}
                className="w-full h-[480px] object-contain bg-white p-8"
              />
            </div>

            <div className="mt-4 flex gap-3 overflow-x-auto">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setMainImage(img)}
                  className={`flex-shrink-0 w-20 h-20 rounded-md p-1 bg-white shadow-sm border ${mainImage === img ? 'ring-2 ring-orange-300' : 'border-transparent'} transition`}
                >
                  <img src={img} alt={`thumb-${idx}`} className="w-full h-full object-cover rounded" />
                </button>
              ))}
            </div>
          </div>

          {/* RIGHT: Info & Actions */}
          <div className="flex flex-col">
            <div className="flex items-start justify-between">
              <h1 className="text-2xl md:text-3xl font-serif font-semibold">{product.title}</h1>
              <button className="p-2 rounded-full border border-gray-200 hover:bg-gray-100 transition">
                <FiHeart className="text-gray-600" />
              </button>
            </div>

            <div className="mt-4">
              <div className="text-gray-400 line-through">${product.oldPrice.toFixed(2)} USD</div>
              <div className="text-2xl font-bold text-orange-700">${product.price.toFixed(2)} USD</div>
            </div>

            <p className="text-sm text-gray-600 mt-4">{product.description}</p>

            {/* Offers */}
            <div className="border border-green-100 bg-white mt-6 p-4 rounded-md shadow-sm">
              <div className="text-sm font-semibold text-green-700 mb-2">Special Offers</div>
              <ul className="text-xs text-green-600 space-y-1">
                <li>• Free Delivery over $50</li>
                <li>• Use code <span className="font-bold">DEAL30</span> for 30% off</li>
                <li>• In Stock — ships in 1-2 business days</li>
              </ul>
            </div>

            {/* Size */}
            <div className="mt-6">
              <div className="text-xs font-bold uppercase text-gray-500 mb-2">Size</div>
              <div className="flex gap-3">
                {sizes.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setSelectedSize(s.id)}
                    className={`px-4 py-2 rounded-md border ${selectedSize === s.id ? 'bg-orange-700 text-white border-orange-700' : 'bg-white text-gray-700 border-gray-200'} transition`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Color */}
            <div className="mt-4">
              <div className="text-xs font-bold uppercase text-gray-500 mb-2">Color</div>
              <div className="flex items-center gap-3">
                {colors.map((c) => (
                  <button
                    key={c}
                    onClick={() => setSelectedColor(c)}
                    className={`w-8 h-8 rounded-full flex items-center justify-center transition-shadow ${selectedColor === c ? 'ring-2 ring-offset-1 ring-orange-300' : ''}`}
                    style={{ backgroundColor: c }}
                    aria-label={`color-${c}`}
                  />
                ))}
              </div>
            </div>

            {/* Stock + Progress */}
            <div className="mt-6">
              <div className="flex items-center justify-between">
                <div className="text-sm font-semibold">Stock status</div>
                <div className="text-sm text-gray-500">Only {product.stock} left</div>
              </div>
              <div className="w-full bg-gray-200 h-2 rounded-full mt-2 overflow-hidden">
                <div className="bg-red-500 h-full" style={{ width: `${Math.min(100, (product.stock / 50) * 100)}%` }} />
              </div>
            </div>

            {/* Quantity & Actions */}
            <div className="mt-6 flex flex-col sm:flex-row gap-4 items-start sm:items-center">
              <div className="flex items-center border border-gray-200 rounded-md overflow-hidden">
                <button onClick={() => changeQuantity('dec')} className="px-3 py-2 text-gray-600 hover:bg-gray-100">
                  <FiChevronDown />
                </button>
                <input type="text" readOnly value={quantity} className="w-12 text-center outline-none text-gray-800 bg-white" />
                <button onClick={() => changeQuantity('inc')} className="px-3 py-2 text-gray-600 hover:bg-gray-100">
                  <FiChevronUp />
                </button>
              </div>

              <button className="flex-1 bg-orange-700 hover:bg-orange-600 text-white font-bold py-3 px-6 rounded-md shadow transition">Add to Cart</button>
              <button className="w-full sm:w-auto bg-black hover:bg-gray-800 text-white font-bold py-3 px-6 rounded-md transition">Buy It Now</button>
            </div>

            {/* Extra links */}
            <div className="mt-6 flex gap-6 text-xs font-bold uppercase tracking-widest text-gray-500">
              <button className="hover:text-orange-700" onClick={() => setActiveTab('SIZE GUIDE')}>Size Guide</button>
              <button className="hover:text-orange-700" onClick={() => setActiveTab('DELIVERY')}>Delivery & Return</button>
              <button className="hover:text-orange-700" onClick={() => setActiveTab('QUESTION')}>Ask a Question</button>
            </div>
          </div>
        </div>

        {/* Footer features */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mt-12">
          <FeatureCard icon={<BsAirplane className="text-orange-600 text-2xl" />} title="Worldwide Shipping" />
          <FeatureCard icon={<BsBoxSeam className="text-orange-600 text-2xl" />} title="Free 60-Day Returns" />
          <FeatureCard icon={<BiWrench className="text-orange-600 text-2xl" />} title="24 Month Warranty" />
          <FeatureCard icon={<BsShieldCheck className="text-orange-600 text-2xl" />} title="Secure Checkout" />
        </div>
      </div>
    </div>
  );

  // helpers (defined here to use state above)
};

const FeatureCard = ({ icon, title }) => (
  <div className="flex items-center gap-4 p-4 bg-white border border-gray-100 rounded shadow-sm">
    <div className="w-12 h-12 flex items-center justify-center bg-gray-50 rounded">{icon}</div>
    <div className="text-xs font-bold">{title}</div>
  </div>
);

// (colors and sizes are defined inside the component)

export default ProductPage;
