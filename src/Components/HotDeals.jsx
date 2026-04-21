import React, { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { FiHeart, FiLayers, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { FaStar } from "react-icons/fa";
import { motion } from "framer-motion";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";

const products = [
  {
    id: 1,
    brand: "PUMA",
    title: "Reptilian Toe-Ring Slip-On Sandals For Women",
    price: 19.0,
    oldPrice: 25.0,
    discount: "-24%",
    image: "https://images.pexels.com/photos/3353621/pexels-photo-3353621.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: 2,
    brand: "PUMA",
    title: "Safari Select Classic Messenger Bag with Laptop and Tablet Sleeve",
    price: 25.0,
    oldPrice: 29.0,
    discount: "-14%",
    image: "https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: 3,
    brand: "LEVI'S",
    title: "MVMT Leather Boulevard Analog White Dial Women Watch",
    price: 37.0,
    oldPrice: 39.0,
    discount: "-5%",
    image: "https://images.pexels.com/photos/280250/pexels-photo-280250.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: 4,
    brand: "PUMA",
    title: "Lizoleor Slip On Block Sandal Women Pointed Toe",
    price: 12.0,
    oldPrice: 14.0,
    discount: "-14%",
    image: "https://images.pexels.com/photos/13406450/pexels-photo-13406450.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: 5,
    brand: "ADIDAS",
    title: "Urban Training Backpack with Rain Cover",
    price: 45.0,
    oldPrice: 60.0,
    discount: "-25%",
    image: "https://images.pexels.com/photos/2905238/pexels-photo-2905238.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
];

const CountdownBox = ({ value, label }) => (
  <div className="flex flex-col items-center">
    <div className="bg-[#C63B4C] text-white w-10 h-10 md:w-12 md:h-12 flex items-center justify-center font-bold text-lg rounded-sm">
      {value.toString().padStart(2, "0")}
    </div>
  </div>
);

const HotDeals = () => {
  // --- Timer Logic ---
  const [timeLeft, setTimeLeft] = useState({ days: 641, hours: 23, mins: 55, secs: 7 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.secs > 0) return { ...prev, secs: prev.secs - 1 };
        return { ...prev, secs: 59, mins: prev.mins - 1 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-16 bg-white overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 md:px-10">
        
        {/* --- HEADER SECTION --- */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-6">
          <h2 className="text-3xl md:text-4xl font-medium text-[#1a1a1a]">Deal Of The Days</h2>
          
          <div className="flex items-center gap-3">
            <span className="text-sm font-bold text-gray-800 uppercase tracking-tight">Hurry up! Offers end in:</span>
            <div className="flex items-center gap-2">
              <CountdownBox value={timeLeft.days} /> <span className="text-[#C63B4C] font-bold">:</span>
              <CountdownBox value={timeLeft.hours} /> <span className="text-[#C63B4C] font-bold">:</span>
              <CountdownBox value={timeLeft.mins} /> <span className="text-[#C63B4C] font-bold">:</span>
              <CountdownBox value={timeLeft.secs} />
            </div>
          </div>
        </div>

        {/* --- SLIDER SECTION --- */}
        <div className="relative group">
          <Swiper
            modules={[Navigation]}
            spaceBetween={20}
            slidesPerView={1}
            navigation={{
              nextEl: ".button-next",
              prevEl: ".button-prev",
            }}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
              1280: { slidesPerView: 4 },
            }}
            className="pb-10"
          >
            {products.map((product) => (
              <SwiperSlide key={product.id}>
                <div className="bg-white border border-transparent hover:border-gray-100 hover:shadow-xl transition-all duration-300 p-4 relative group/card">
                  
                  {/* Discount Badge */}
                  <div className="absolute top-4 left-4 z-10 bg-[#C63B4C] text-white text-[11px] font-bold w-10 h-10 rounded-full flex items-center justify-center">
                    {product.discount}
                  </div>

                  {/* Action Icons */}
                  <div className="absolute top-4 right-4 z-10 flex flex-col gap-2 opacity-0 group-hover/card:opacity-100 transition-opacity duration-300">
                    <button className="w-9 h-9 bg-white rounded-full shadow-md flex items-center justify-center text-gray-600 hover:bg-[#C63B4C] hover:text-white transition-colors">
                      <FiHeart size={18} />
                    </button>
                    <button className="w-9 h-9 bg-white rounded-full shadow-md flex items-center justify-center text-gray-600 hover:bg-[#C63B4C] hover:text-white transition-colors">
                      <FiLayers size={18} />
                    </button>
                  </div>

                  {/* Image */}
                  <div className="aspect-square w-full overflow-hidden mb-6 flex items-center justify-center bg-[#F9F9F9]">
                    <img 
                      src={product.image} 
                      alt={product.title}
                      className="w-full h-full object-cover mix-blend-multiply transition-transform duration-500 group-hover/card:scale-105"
                    />
                  </div>

                  {/* Add to Cart Button (Slide Up) */}
                  <div className="absolute left-4 right-4 bottom-[140px] opacity-0 translate-y-4 group-hover/card:opacity-100 group-hover/card:translate-y-0 transition-all duration-300 z-20">
                    <button className="w-full bg-[#C63B4C] text-white py-3 text-xs font-bold uppercase tracking-widest hover:bg-black">
                      Add To Cart
                    </button>
                  </div>

                  {/* Product Details */}
                  <div className="space-y-2">
                    <p className="text-[11px] text-gray-400 font-bold uppercase tracking-widest">{product.brand}</p>
                    <h3 className="text-[14px] font-medium text-gray-800 line-clamp-2 leading-snug h-10">
                      {product.title}
                    </h3>
                    <div className="flex gap-1 text-gray-300 py-1">
                      {[...Array(5)].map((_, i) => <FaStar key={i} size={12} />)}
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-gray-400 line-through text-sm">${product.oldPrice.toFixed(2)}</span>
                      <span className="text-[#C63B4C] font-bold text-base">${product.price.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom Navigation Arrows */}
          <button className="button-prev absolute left-[-20px] top-[40%] -translate-y-1/2 w-10 h-10 bg-white shadow-lg border border-gray-100 rounded-full flex items-center justify-center z-30 text-gray-500 hover:bg-[#C63B4C] hover:text-white transition-all">
            <FiChevronLeft size={24} />
          </button>
          <button className="button-next absolute right-[-20px] top-[40%] -translate-y-1/2 w-10 h-10 bg-white shadow-lg border border-gray-100 rounded-full flex items-center justify-center z-30 text-gray-500 hover:bg-[#C63B4C] hover:text-white transition-all">
            <FiChevronRight size={24} />
          </button>
        </div>

      </div>
    </section>
  );
};

export default HotDeals;