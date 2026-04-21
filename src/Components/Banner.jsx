import React, { useState, useEffect } from "react";
import { HiOutlineArrowNarrowLeft, HiOutlineArrowNarrowRight } from "react-icons/hi";
import { motion, AnimatePresence } from "framer-motion";

const slides = [
  {
    id: 1,
    title: "The Fall Collection Of Women Dresses",
    subtitle: "Holiday Deals On Fashion Festive 2025",
    image: "https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2", // Replace with your image
    btnText: "SHOP NOW",
  },
  {
    id: 2,
    title: "New Luxury Watches For Men & Women",
    subtitle: "Exclusive Anniversary Discounts Available",
    image: "https://images.pexels.com/photos/953266/pexels-photo-953266.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2",
    btnText: "EXPLORE",
  },
];

const Banner = () => {
  const [current, setCurrent] = useState(0);

  const nextSlide = () => {
    setCurrent((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  // Auto-slide every 8 seconds
  useEffect(() => {
    const timer = setInterval(nextSlide, 8000);
    return () => clearInterval(timer);
  }, [current]);

  return (
    <section className="relative w-full h-[500px] md:h-[600px] lg:h-[85vh] bg-[#F3F3F3] overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="relative w-full h-full flex flex-col md:flex-row items-center"
        >
          {/* --- LEFT SIDE: TEXT CONTENT --- */}
          <div className="w-full md:w-1/2 flex flex-col justify-center px-10 md:px-20 lg:px-32 z-10 text-center md:text-left pt-10 md:pt-0">
            <motion.h1
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-3xl md:text-5xl lg:text-6xl font-semibold text-[#1a1a1a] leading-tight mb-4"
            >
              {slides[current].title}
            </motion.h1>
            
            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="text-gray-500 text-sm md:text-base lg:text-lg mb-8 tracking-wide"
            >
              {slides[current].subtitle}
            </motion.p>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.7, duration: 0.6 }}
            >
              <button className="bg-[#C63B4C] text-white px-8 py-3 text-sm font-bold uppercase tracking-widest hover:bg-black transition-all duration-300 transform hover:-translate-y-1 shadow-lg">
                {slides[current].btnText}
              </button>
            </motion.div>
          </div>

          {/* --- RIGHT SIDE: IMAGE --- */}
          <div className="w-full md:w-1/2 h-full relative">
            <motion.img
              initial={{ scale: 1.1, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.2 }}
              src={slides[current].image}
              alt="Banner"
              className="w-full h-full object-cover object-top md:object-center"
            />
          </div>
        </motion.div>
      </AnimatePresence>

      {/* --- NAVIGATION ARROWS --- */}
      
      {/* Left Arrow (Red) */}
      <button
        onClick={prevSlide}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 bg-[#C63B4C] text-white rounded-full flex items-center justify-center hover:bg-black transition-colors z-20 shadow-md group"
      >
        <HiOutlineArrowNarrowLeft size={24} className="group-hover:-translate-x-1 transition-transform" />
      </button>

      {/* Right Arrow (White) */}
      <button
        onClick={nextSlide}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 bg-white text-black rounded-full flex items-center justify-center hover:bg-[#C63B4C] hover:text-white transition-all z-20 shadow-md group"
      >
        <HiOutlineArrowNarrowRight size={24} className="group-hover:translate-x-1 transition-transform" />
      </button>

      {/* --- DOT INDICATORS --- */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`h-1 transition-all duration-300 ${
              current === index ? "w-8 bg-[#C63B4C]" : "w-4 bg-gray-400"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default Banner;