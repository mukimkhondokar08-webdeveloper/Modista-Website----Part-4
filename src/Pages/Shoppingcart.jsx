import React from 'react';
import { motion } from 'framer-motion';
import { HiX } from 'react-icons/hi'; // High-quality thin Close icon
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import Newsletter from '../Components/Newsletter';

const ShoppingCartEmpty = () => {
  // Entrance animation variants
  const contentVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { duration: 0.5, ease: "easeOut", staggerChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <>
    <Navbar/>
    
    <div className="relative min-h-screen w-full bg-white flex flex-col items-center justify-center font-sans">

      {/* Main Content Container */}
      <motion.div 
        variants={contentVariants}
        initial="hidden"
        animate="visible"
        className="text-center w-full max-w-md px-6"
      >
        
        {/* Title */}
        <motion.h1 
          variants={itemVariants}
          className="text-[28px] md:text-[32px] font-bold text-[#111111] mb-8 tracking-tight"
        >
          Your cart is empty
        </motion.h1>

        {/* Continue Shopping Button */}
        <motion.div variants={itemVariants}>
          <button className="w-full md:w-auto bg-[#D23F57] text-white px-10 py-4 text-sm font-bold uppercase tracking-[0.15em] hover:bg-black transition-all duration-500 transform hover:shadow-xl active:scale-95">
            Continue Shopping
          </button>
        </motion.div>
      </motion.div>
    </div>
    
    

    {/* Newsletter and Footer */}
    <Newsletter/>



    <Footer/>
    
    
    
    
    </>
  );
};

export default ShoppingCartEmpty;