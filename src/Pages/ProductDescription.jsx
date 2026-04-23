import React from 'react';
import { motion } from 'framer-motion';
import { FiInfo, FiLayers, FiMaximize, FiTarget } from 'react-icons/fi';

const ProductDescription = () => {
  // Animation Variants
  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    animate: { transition: { staggerChildren: 0.1 } }
  };

  return (
    <div className="bg-white h-full font-sans text-[#111] antialiased">
      {/* 1. Top Navigation Tab */}
      <div className="border-b border-gray-200">
        <div className="max-w-7xl mx-auto flex justify-center">
          <div className="relative py-4 px-6 text-xs md:text-sm font-bold tracking-widest uppercase cursor-pointer">
            Description
            <motion.div 
              layoutId="underline"
              className="absolute bottom-0 left-0 w-full h-[3px] bg-red-600"
            />
          </div>
        </div>
      </div>
      
      {/* New Hero Banner Section */}
      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8"
      >
        <div className="relative rounded-lg overflow-hidden">
          <img
            src="https://images.pexels.com/photos/7081111/pexels-photo-7081111.jpeg?_gl=1*1eunqg8*_ga*MzE0MjQ3OTYxLjE3NzY4NjM0MTc.*_ga_8JE65Q40S6*czE3NzY5NzMwNDQkbzIkZzEkdDE3NzY5NzMyNDckajEyJGwwJGgw"
            alt="Hero banner"
            className="w-full h-64 md:h-96 object-cover"
          />
          <div className="absolute inset-0 bg-black/40 flex items-center">
            <div className="max-w-3xl mx-auto text-center text-white px-4">
              <h2 className="text-2xl md:text-4xl font-bold mb-2">New Arrival — Premium Collection</h2>
              <p className="mb-4 text-sm md:text-lg">Discover the latest styles crafted for comfort and elegance.</p>
              <button className="bg-red-600 hover:bg-red-700 px-6 py-2 rounded text-sm font-semibold">Shop Now</button>
            </div>
          </div>
        </div>
      </motion.section>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* 2. Heading Section */}
        <motion.h2 
          {...fadeInUp}
          className="text-2xl md:text-3xl font-medium mb-8 text-gray-900"
        >
          About this item
        </motion.h2>

        {/* 3. Hero Banner Image */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative w-full rounded-sm overflow-hidden mb-12 group"
        >
    
          {/* Subtle Hover Overlay */}
          <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
        </motion.div>

        {/* 4. Text Content Sections */}
        <motion.div 
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="space-y-10"
        >
          {/* Main Title Description */}
          <motion.section variants={fadeInUp}>
            <h3 className="text-xl md:text-2xl font-semibold mb-4 flex items-center gap-2">
              <FiInfo className="text-gray-400 text-lg" />
              Men's Cotton Half Sleeve Striped Regular Fit T-Shirt
            </h3>
            <p className="text-gray-600 leading-relaxed text-sm md:text-base text-justify">
              We make sure our apparels are crafted under our watchful eyes, with premium quality. The fabric is breathable. 
              The stitches are seamed in a way that will contour your physique and accentuates your style quotient. 
              No harmful chemicals are used in manufacturing our dyes. We ensure that our colors don't run off and stay the 
              same for a very long time. No harmful chemicals are used in manufacturing our dyes. We ensure that our colors 
              don't run off and stay the same for a very long time.
            </p>
          </motion.section>

          {/* Feature 1 */}
          <motion.section variants={fadeInUp} className="group">
            <h3 className="text-xl md:text-2xl font-semibold mb-3 flex items-center gap-2 transition-colors group-hover:text-red-600">
              <FiLayers className="text-gray-400 text-lg group-hover:text-red-500" />
              Striped Pattern
            </h3>
            <p className="text-gray-600 leading-relaxed text-sm md:text-base">
              Designed with modern design look stunningly looks beautiful in this lovely half sleeve round neck with striped t-shirt. 
              This half sleeve t-shirt can be wear in every season.
            </p>
          </motion.section>

          {/* Feature 2 */}
          <motion.section variants={fadeInUp} className="group">
            <h3 className="text-xl md:text-2xl font-semibold mb-3 flex items-center gap-2 transition-colors group-hover:text-red-600">
              <FiMaximize className="text-gray-400 text-lg group-hover:text-red-500" />
              Flattering Fit
            </h3>
            <p className="text-gray-600 leading-relaxed text-sm md:text-base">
              This slim fit shirt is designed to be close-fitting in the chest and arms but roomy enough at the waist. 
              Cotton fabric allows the shirt to hug your body in all the right places, while still being comfortable 
              and easy to move in.
            </p>
          </motion.section>

          {/* Feature 3 */}
          <motion.section variants={fadeInUp} className="group pb-10">
            <h3 className="text-xl md:text-2xl font-semibold mb-3 flex items-center gap-2 transition-colors group-hover:text-red-600">
              <FiTarget className="text-gray-400 text-lg group-hover:text-red-500" />
              All-Purpose
            </h3>
            <p className="text-gray-600 leading-relaxed text-sm md:text-base">
              Whether you dress it up with a blazer and trousers or dress it down with jeans, this versatile shirt 
              will quickly become a staple in your wardrobe. Available in 6 trendy colors, you'll find the perfect 
              shade to suit your style.
            </p>
          </motion.section>
        </motion.div>
      </div>
    </div>
  );
};

export default ProductDescription;