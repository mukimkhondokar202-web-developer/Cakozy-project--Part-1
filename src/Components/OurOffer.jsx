import React from "react";
import { FaMapMarkerAlt } from "react-icons/fa";

// Data array for clean development and scalability
const offerData = [
  {
    id: 1,
    title: "Pumpkin Seed",
    description:
      "Whole grain cereal has all the taste and nutrition with the added benefits.",
    // Replace these URLs with your actual transparent PNG image paths
    image: "https://i.ibb.co/3s0Dbc3/pumpkin-seeds.png", 
  },
  {
    id: 2,
    title: "Spelt Flakes",
    description:
      "Grains have increased digestibility as sprouting down starches in grains.",
    image: "https://i.ibb.co/MhZYf5r/spelt-flakes.png",
  },
  {
    id: 3,
    title: "Sunflower Seed",
    description:
      "Sunflower also breaks down enzyme, so your body it's easier to absorb way.",
    image: "https://i.ibb.co/Ttxq9Xm/sunflower-seeds.png",
  },
  {
    id: 4,
    title: "Linen Seed",
    description:
      "We mix and sprout these choice grains in our own special way and recipes.",
    image: "https://i.ibb.co/Jqf1Zjz/linen-seeds.png",
  },
];

const DeliciousOffer = () => {
  return (
    <section className="w-full bg-white py-16 md:py-24 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="text-center mb-16 md:mb-20">
          <h2 className="text-3xl md:text-4xl font-extrabold uppercase tracking-[0.15em] text-black mb-6">
            Our Delicious Offer
          </h2>
          <p className="text-gray-800 text-base md:text-lg max-w-3xl mx-auto leading-relaxed">
            I am hoping to see you at the Savor Seattle show in November! If you
            want to visit my booth, please <br className="hidden md:block" />
            <a 
              href="#address" 
              className="inline-flex items-center gap-1 cursor-pointer hover:text-black transition-colors group"
            >
              click here for the address.
              {/* Added React Icon to fulfill your request in a subtle, clean way */}
              <FaMapMarkerAlt className="text-gray-400 group-hover:text-black transition-colors text-sm" />
            </a>
          </p>
        </div>

        {/* Grid Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
          {offerData.map((item) => (
            <div
              key={item.id}
              className="flex flex-col items-center text-center group"
            >
              {/* Image Container */}
              <div className="w-40 h-40 mb-6 flex items-center justify-center transition-transform duration-300 group-hover:-translate-y-2">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-contain"
                  // Using object-contain ensures the irregular seed shapes fit perfectly
                />
              </div>

              {/* Text Content */}
              <h3 className="text-xl font-bold text-black mb-3">
                {item.title}
              </h3>
              <p className="text-[#888888] text-sm leading-relaxed px-2">
                {item.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default DeliciousOffer;