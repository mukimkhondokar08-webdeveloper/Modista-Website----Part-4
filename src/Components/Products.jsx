import React, { useState } from "react";
import { FiHeart, FiLayers } from "react-icons/fi";
import { FaStar } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

const productsData = [
  { id: 1, brand: "PUMA", title: "Lizoleor Slip On Block Sandal Women Pointed Toe", price: 12.00, oldPrice: 14.00, image: "https://images.pexels.com/photos/13406450/pexels-photo-13406450.jpeg?auto=compress&cs=tinysrgb&w=600", discount: null },
  { id: 2, brand: "WRANGLER", title: "NOTWILD Beanies for Boys and Girls Double Layer for Winter...", price: 34.00, oldPrice: null, image: "https://images.pexels.com/photos/1484807/pexels-photo-1484807.jpeg?auto=compress&cs=tinysrgb&w=600", discount: null },
  { id: 3, brand: "LIVERPOOL", title: "Emporio Armani Men's Grey Box Multi Logo Sweatshirt", price: 89.00, oldPrice: null, image: "https://images.pexels.com/photos/634785/pexels-photo-634785.jpeg?auto=compress&cs=tinysrgb&w=600", discount: null },
  { id: 4, brand: "LEVI'S", title: "LookbookStore Women's Distressed Jeans Ripped Denim Shorts, Sodali...", price: 25.00, oldPrice: null, image: "https://images.pexels.com/photos/1598507/pexels-photo-1598507.jpeg?auto=compress&cs=tinysrgb&w=600", discount: null },
  { id: 5, brand: "LIVERPOOL", title: "Buy Grey Handbags For Women By Bric's", price: 44.00, oldPrice: 55.00, image: "https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=600", discount: "-20%" },
  { id: 6, brand: "ALLEN SOLLY", title: "Buy Latest Women's Buttoned Shirt with Spread Collar", price: 20.00, oldPrice: null, image: "https://images.pexels.com/photos/7622416/pexels-photo-7622416.jpeg?auto=compress&cs=tinysrgb&w=600", discount: null },
  { id: 7, brand: "PUMA", title: "DL Woman Regular Fit Solid Cut Away Collar Casual Shirt", price: 50.00, oldPrice: 60.00, image: "https://images.pexels.com/photos/7622415/pexels-photo-7622415.jpeg?auto=compress&cs=tinysrgb&w=600", discount: "-17%" },
  { id: 8, brand: "PUMA", title: "Bubbleroom KNOT L/S Viscose Shirt - Button-Down Blouse - Light Blue", price: 25.00, oldPrice: null, image: "https://images.pexels.com/photos/1036623/pexels-photo-1036623.jpeg?auto=compress&cs=tinysrgb&w=600", discount: null },
];

const TrendingProducts = () => {
  const [activeTab, setActiveTab] = useState("NEW ARRIVAL");
  const tabs = ["NEW ARRIVAL", "FEATURED", "BEST SELLING"];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-[1440px] mx-auto px-4 md:px-10">
        
        {/* --- SECTION HEADER --- */}
        <div className="flex flex-col items-center mb-12">
          <h2 className="text-3xl md:text-4xl font-medium text-[#1a1a1a] mb-6">Trending Products</h2>
          
          {/* Tabs Navigation */}
          <div className="flex gap-8 border-b border-gray-100 w-full justify-center">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-2 text-sm font-bold tracking-widest transition-all duration-300 relative ${
                  activeTab === tab ? "text-[#C63B4C]" : "text-gray-500 hover:text-black"
                }`}
              >
                {tab}
                {activeTab === tab && (
                  <motion.div 
                    layoutId="activeTab"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#C63B4C]"
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* --- PRODUCT GRID --- */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10"
        >
          <AnimatePresence mode="popLayout">
            {productsData.map((product) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="group relative"
              >
                {/* Image Container */}
                <div className="relative aspect-[4/5] bg-[#F9F9F9] overflow-hidden mb-4">
                  {/* Discount Badge */}
                  {product.discount && (
                    <div className="absolute top-3 left-3 z-10 bg-[#C63B4C] text-white text-[10px] font-bold w-9 h-9 rounded-full flex items-center justify-center">
                      {product.discount}
                    </div>
                  )}

                  {/* Hover Icons */}
                  <div className="absolute top-3 right-3 z-10 flex flex-col gap-2 translate-x-10 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300">
                    <button className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md text-gray-600 hover:bg-[#C63B4C] hover:text-white transition-colors">
                      <FiHeart size={16} />
                    </button>
                    <button className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md text-gray-600 hover:bg-[#C63B4C] hover:text-white transition-colors">
                      <FiLayers size={16} />
                    </button>
                  </div>

                  <img 
                    src={product.image} 
                    alt={product.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />

                  {/* Add To Cart Button Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-20">
                    <button className="w-full bg-[#C63B4C] text-white py-3 text-xs font-bold uppercase tracking-widest hover:bg-black transition-colors">
                      Add To Cart
                    </button>
                  </div>
                </div>

                {/* Product Info */}
                <div className="space-y-1">
                  <p className="text-[11px] text-gray-400 font-bold uppercase tracking-widest">
                    {product.brand}
                  </p>
                  <h3 className="text-[14px] text-gray-800 font-medium line-clamp-2 h-10 leading-snug cursor-pointer hover:text-[#C63B4C]">
                    {product.title}
                  </h3>
                  
                  {/* Stars */}
                  <div className="flex gap-1 text-gray-300 pt-1">
                    {[...Array(5)].map((_, i) => (
                      <FaStar key={i} size={12} />
                    ))}
                  </div>

                  {/* Price */}
                  <div className="flex items-center gap-2 pt-1">
                    {product.oldPrice && (
                      <span className="text-gray-400 line-through text-sm">
                        ${product.oldPrice.toFixed(2)}
                      </span>
                    )}
                    <span className="text-[#C63B4C] font-bold text-sm">
                      ${product.price.toFixed(2)}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* --- VIEW ALL BUTTON --- */}
        <div className="mt-16 flex justify-center">
          <button className="bg-[#C63B4C] text-white px-10 py-3 text-xs font-bold uppercase tracking-[2px] hover:bg-black transition-all duration-300 rounded-sm">
            View All Products
          </button>
        </div>

      </div>
    </section>
  );
};

export default TrendingProducts;