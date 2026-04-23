import React, { useState, useEffect } from "react";
import { useNavigate } from 'react-router-dom';
import { FiArrowUp } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";

const categories = [
  {
    id: 1,
    title: "Womens Clothes",
    image: "https://images.pexels.com/photos/1036623/pexels-photo-1036623.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: 2,
    title: "Sneakers Shoes",
    image: "https://images.pexels.com/photos/1450108/pexels-photo-1450108.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: 3,
    title: "Bridal Watch",
    image: "https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: 4,
    title: "Casual Backpack",
    image: "https://images.pexels.com/photos/2905238/pexels-photo-2905238.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
];

const CategoryItems = () => {
  const [showScroll, setShowScroll] = useState(false);
  const navigate = useNavigate();

  // Handle Scroll to Top Visibility
  useEffect(() => {
    const checkScroll = () => {
      if (!showScroll && window.pageYOffset > 400) {
        setShowScroll(true);
      } else if (showScroll && window.pageYOffset <= 400) {
        setShowScroll(false);
      }
    };
    window.addEventListener("scroll", checkScroll);
    return () => window.removeEventListener("scroll", checkScroll);
  }, [showScroll]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="w-full bg-white pb-20 relative">
      <div className="max-w-[1440px] mx-auto px-4 md:px-10">
        
        {/* --- CATEGORY GRID --- */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 py-12">
          {categories.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative group overflow-hidden cursor-pointer"
            >
              {/* Image Container */}
              <div className="aspect-[3/4] overflow-hidden">
                <img
                  onClick={() => item.title === 'Sneakers Shoes' ? navigate('/shoes') : item.title === 'Casual Backpack' ? navigate('/bag') : item.title === 'Bridal Watch' ? navigate('/watch') : navigate('/women')}
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>

              {/* White Label Button */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[80%] bg-white py-3 shadow-md text-center transition-all duration-300 group-hover:bg-[#C63B4C] group-hover:text-white">
                <span className="text-[15px] font-semibold tracking-wide uppercase">
                  {item.title}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* --- PROMO BANNERS --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
          {/* Banner 1 */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="bg-[#F9F1F2] py-12 px-6 text-center rounded-sm transition-shadow hover:shadow-lg cursor-default"
          >
            <h3 className="text-xl md:text-2xl font-bold text-[#1a1a1a] mb-2 uppercase tracking-tight">
              Free Shipping Over $99.00
            </h3>
            <p className="text-gray-500 text-sm md:text-base">
              Two-day delivery on thousands of items
            </p>
          </motion.div>

          {/* Banner 2 */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="bg-[#F9F1F2] py-12 px-6 text-center rounded-sm transition-shadow hover:shadow-lg cursor-default"
          >
            <h3 className="text-xl md:text-2xl font-bold text-[#1a1a1a] mb-2 uppercase tracking-tight">
              Amazing Value Everyday
            </h3>
            <p className="text-gray-500 text-sm md:text-base">
              Items you love at prices that fit your budget
            </p>
          </motion.div>
        </div>
      </div>

      {/* --- SCROLL TO TOP BUTTON --- */}
      <AnimatePresence>
        {showScroll && (
          <motion.button
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            onClick={scrollToTop}
            className="fixed bottom-10 right-6 md:right-10 w-12 h-12 bg-[#C63B4C] text-white rounded-full flex items-center justify-center shadow-2xl z-50 hover:bg-black transition-colors"
          >
            <FiArrowUp size={24} />
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
};

export default CategoryItems;