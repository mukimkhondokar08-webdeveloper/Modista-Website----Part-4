import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';

const slides = [
  {
    id: 1,
    heading: "Fashion For Everyday\nFor Women Style",
    subtext: "The 12 Biggest Spring/Summer 2025 Trends",
    buttonText: "SHOP NOW",
    image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1200",
    bgColor: "#EFEFEF",
  },
  {
    id: 2,
    heading: "New Arrivals\nSummer Collection",
    subtext: "Discover the latest trends for the season",
    buttonText: "SHOP NOW",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200",
    bgColor: "#F5F0EB",
  },
  {
    id: 3,
    heading: "Elegant Styles\nFor Every Occasion",
    subtext: "Up to 40% off on selected items",
    buttonText: "SHOP NOW",
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1200",
    bgColor: "#EDE8E3",
  },
];

const textVariants = {
  enter: (direction) => ({
    y: direction > 0 ? 60 : -60,
    opacity: 0,
  }),
  center: {
    y: 0,
    opacity: 1,
  },
  exit: (direction) => ({
    y: direction > 0 ? -60 : 60,
    opacity: 0,
  }),
};

const imageVariants = {
  enter: (direction) => ({
    x: direction > 0 ? 300 : -300,
    opacity: 0,
    scale: 1.1,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (direction) => ({
    x: direction > 0 ? -300 : 300,
    opacity: 0,
    scale: 0.95,
  }),
};

const Banner = () => {
  const [[currentIndex, direction], setCurrentIndex] = useState([0, 0]);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  const paginate = useCallback(
    (newDirection) => {
      setCurrentIndex((prev) => {
        const nextIndex =
          (prev[0] + newDirection + slides.length) % slides.length;
        return [nextIndex, newDirection];
      });
    },
    []
  );

  // Auto-play
  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      paginate(1);
    }, 5000);
    return () => clearInterval(interval);
  }, [isAutoPlaying, paginate]);

  const currentSlide = slides[currentIndex];

  return (
    <div
      className="relative w-full overflow-hidden"
      onMouseEnter={() => {
        setIsAutoPlaying(false);
        setIsHovered(true);
      }}
      onMouseLeave={() => {
        setIsAutoPlaying(true);
        setIsHovered(false);
      }}
    >
      {/* Background Color Transition */}
      <motion.div
        key={currentSlide.id + '-bg'}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="absolute inset-0"
        style={{ backgroundColor: currentSlide.bgColor }}
      />

      {/* Main Container */}
      <div className="relative max-w-[1536px] mx-auto h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px] xl:h-[700px]">
        <div className="flex h-full items-center">
          {/* Left Content */}
          <div className="relative z-20 w-full lg:w-1/2 px-8 sm:px-12 md:px-16 lg:px-20 xl:px-28">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentSlide.id + '-text'}
                custom={direction}
                variants={textVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.5, ease: 'easeOut' }}
              >
                {/* Heading */}
                <motion.h1
                  className="text-3xl sm:text-4xl md:text-5xl lg:text-[3.2rem] xl:text-[3.5rem] font-serif font-medium text-gray-900 leading-tight whitespace-pre-line"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1, duration: 0.6 }}
                >
                  {currentSlide.heading}
                </motion.h1>

                {/* Subtext */}
                <motion.p
                  className="mt-4 md:mt-6 text-sm sm:text-base text-gray-500 font-light tracking-wide"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                >
                  {currentSlide.subtext}
                </motion.p>

                {/* Button */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.5 }}
                  className="mt-6 md:mt-8"
                >
                  <motion.button
                    whileHover={{ scale: 1.05, boxShadow: '0 10px 30px rgba(210, 63, 87, 0.3)' }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-[#D23F57] hover:bg-[#b8354a] text-white text-xs sm:text-sm font-bold tracking-[0.15em] px-7 py-3.5 sm:px-8 sm:py-4 transition-colors duration-300"
                  >
                    {currentSlide.buttonText}
                  </motion.button>
                </motion.div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right Image */}
          <div className="absolute right-0 top-0 h-full w-full lg:w-[55%] xl:w-[55%]">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentSlide.id + '-image'}
                custom={direction}
                variants={imageVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
                className="absolute inset-0"
              >
                {/* Gradient overlay for text readability on mobile */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#EFEFEF] via-[#EFEFEF]/70 to-transparent z-10 lg:from-transparent lg:via-transparent" />
                
                <img
                  src={currentSlide.image}
                  alt="Fashion Banner"
                  className="w-full h-full object-cover object-top"
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Navigation Arrows */}
        {/* Left Arrow */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: isHovered ? 1 : 0.6, x: 0 }}
          whileHover={{ scale: 1.1, backgroundColor: '#D23F57', color: '#fff' }}
          whileTap={{ scale: 0.9 }}
          onClick={() => paginate(-1)}
          className="absolute left-3 sm:left-5 md:left-8 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-full flex items-center justify-center shadow-lg text-gray-800 transition-all duration-300 hover:shadow-xl"
        >
          <FiArrowLeft size={18} />
        </motion.button>

        {/* Right Arrow */}
        <motion.button
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: isHovered ? 1 : 0.6, x: 0 }}
          whileHover={{ scale: 1.1, backgroundColor: '#D23F57', color: '#fff' }}
          whileTap={{ scale: 0.9 }}
          onClick={() => paginate(1)}
          className="absolute right-3 sm:right-5 md:right-8 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-full flex items-center justify-center shadow-lg text-gray-800 transition-all duration-300 hover:shadow-xl"
        >
          <FiArrowRight size={18} />
        </motion.button>

        {/* Bottom Progress / Dots */}
        <div className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 z-30 flex items-center gap-3">
          {slides.map((slide, index) => (
            <motion.button
              key={slide.id}
              onClick={() => setCurrentIndex([index, index > currentIndex ? 1 : -1])}
              className="relative"
              whileHover={{ scale: 1.2 }}
            >
              <div
                className={`h-2.5 rounded-full transition-all duration-500 ${
                  index === currentIndex
                    ? 'w-8 bg-[#D23F57]'
                    : 'w-2.5 bg-gray-400/50 hover:bg-gray-500'
                }`}
              />
              {index === currentIndex && (
                <motion.div
                  layoutId="activeDot"
                  className="absolute inset-0 h-2.5 w-8 rounded-full bg-[#D23F57]"
                  transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                />
              )}
            </motion.button>
          ))}
        </div>

        {/* Progress Bar at Bottom */}
        <div className="absolute bottom-0 left-0 w-full h-1 bg-gray-200/50 z-30">
          <motion.div
            key={currentIndex}
            initial={{ width: '0%' }}
            animate={{ width: isAutoPlaying ? '100%' : '0%' }}
            transition={{ duration: 5, ease: 'linear' }}
            className="h-full bg-[#D23F57]"
          />
        </div>
      </div>
    </div>
  );
};

export default Banner;








