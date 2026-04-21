import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  AiOutlineHeart, 
  AiOutlineShareAlt 
} from 'react-icons/ai';
import { 
  LiaEyeSolid, 
  LiaBalanceScaleSolid 
} from 'react-icons/lia';
import { 
  FiMinus, 
  FiPlus, 
  FiTruck 
} from 'react-icons/fi';
import { 
  HiOutlineCube, 
  HiOutlineInformationCircle 
} from 'react-icons/hi';
import { BiRuler } from 'react-icons/bi';
import { IoIosArrowDown } from 'react-icons/io';

const ProductPage = () => {
  const [selectedImg, setSelectedImg] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeAccordion, setActiveAccordion] = useState(null);

  const images = [
    "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?q=80&w=600",
    "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=600",
    "https://images.unsplash.com/photo-1550639525-c97d455acf70?q=80&w=600"
  ];

  const toggleAccordion = (index) => {
    setActiveAccordion(activeAccordion === index ? null : index);
  };

  const accordionData = [
    { title: "Shipping & Returns", icon: <FiTruck />, content: "Free shipping on orders over $100. Returns accepted within 30 days." },
    { title: "Materials", icon: <HiOutlineCube />, content: "100% Viscose. Lightweight and breathable fabric perfect for summer." },
    { title: "Size Chart", icon: <BiRuler />, content: "Standard fit. Model is wearing size Small." },
    { title: "Care Instructions", icon: <HiOutlineInformationCircle />, content: "Hand wash cold. Do not bleach. Dry flat." },
  ];

  return (
    <div className="min-h-screen bg-white font-sans text-[#444]">
      {/* Breadcrumb */}
      <nav className="py-4 px-4 border-b border-gray-100 text-center text-xs md:text-sm text-gray-500 bg-[#f9f9f9]">
        Home / Bubbleroom KNOT L/S Viscose Shirt - Button-Down Blouse - Light Blue
      </nav>

      <main className="max-w-7xl mx-auto px-4 py-8 md:py-12">
        <div className="flex flex-col md:flex-row gap-10">
          
          {/* LEFT: Image Gallery */}
          <div className="w-full md:w-[55%] flex flex-col-reverse md:flex-row gap-4">
            {/* Thumbnails */}
            <div className="flex md:flex-col gap-3 overflow-x-auto md:overflow-y-visible">
              {images.map((img, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  onClick={() => setSelectedImg(index)}
                  className={`cursor-pointer border-2 w-20 h-24 md:w-24 md:h-32 flex-shrink-0 transition-all duration-300 ${
                    selectedImg === index ? "border-[#d23f57]" : "border-transparent"
                  }`}
                >
                  <img src={img} alt="thumb" className="w-full h-full object-cover" />
                </motion.div>
              ))}
            </div>
            
            {/* Main Image */}
            <div className="flex-1 bg-[#f3f3f3] overflow-hidden rounded-sm relative group">
              <motion.img
                key={selectedImg}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                src={images[selectedImg]}
                alt="Product"
                className="w-full h-[500px] md:h-[700px] object-cover"
              />
            </div>
          </div>

          {/* RIGHT: Product Info */}
          <div className="w-full md:w-[45%] flex flex-col space-y-5">
            <h1 className="text-2xl md:text-3xl font-medium text-black leading-tight">
              Bubbleroom KNOT L/S Viscose Shirt - Button-Down Blouse - Light Blue
            </h1>

            <div className="text-[#d23f57] text-2xl font-semibold">$25.00</div>

            <p className="text-sm text-gray-500 leading-relaxed">
              We make sure our apparels are crafted under our watchful eyes, with premium quality. 
              The fabric is breathable. The stitches are seamed in a way that will contour your physique...
            </p>

            {/* Live View Counter */}
            <div className="flex items-center gap-2 text-sm">
              <LiaEyeSolid className="text-xl animate-pulse text-gray-600" />
              <span>15 people are viewing this right now</span>
            </div>

            {/* Stock Progress */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                <span>Availability : <span className="text-black font-medium">200 in stock</span></span>
              </div>
              <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                <motion.div 
                   initial={{ width: 0 }}
                   animate={{ width: '70%' }}
                   className="h-full bg-green-500"
                />
              </div>
            </div>

            {/* Quantity and Action Buttons */}
            <div className="pt-4 space-y-4">
              <p className="text-xs font-bold uppercase text-black">Quantity</p>
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex items-center border border-gray-300 w-fit">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-3 hover:text-[#d23f57] transition-colors"><FiMinus /></button>
                  <input 
                    type="number" 
                    value={quantity} 
                    readOnly
                    className="w-12 text-center text-sm focus:outline-none" 
                  />
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-3 hover:text-[#d23f57] transition-colors"><FiPlus /></button>
                </div>
                
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex-1 bg-[#d23f57] text-white py-3 px-8 rounded-sm font-semibold text-sm transition-colors hover:bg-black"
                >
                  ADD TO CART
                </motion.button>
              </div>

              <motion.button
                whileHover={{ scale: 1.01 }}
                className="w-full border-2 border-black py-3 px-8 rounded-sm font-semibold text-sm hover:bg-black hover:text-white transition-all"
              >
                BUY IT NOW
              </motion.button>
            </div>

            {/* Wishlist & Compare */}
            <div className="flex items-center gap-6 py-2 border-b border-gray-100 pb-6">
              <button className="flex items-center gap-2 text-sm hover:text-[#d23f57] transition-colors">
                <AiOutlineHeart className="text-lg" /> Wishlist
              </button>
              <button className="flex items-center gap-2 text-sm hover:text-[#d23f57] transition-colors">
                <LiaBalanceScaleSolid className="text-lg" /> Compare
              </button>
            </div>

            {/* Meta Info */}
            <div className="space-y-1 text-sm pt-2">
              <p><span className="font-semibold text-black">SKU:</span> NHFL5-11</p>
              <p><span className="font-semibold text-black">Vendor:</span> PUMA</p>
              <p><span className="font-semibold text-black">Category:</span> Polo</p>
              <p><span className="font-semibold text-black">Tags:</span> Cotton, Summer, Vintage</p>
            </div>

            {/* Accordions */}
            <div className="pt-6 border-t border-gray-100">
              {accordionData.map((item, idx) => (
                <div key={idx} className="border-b border-gray-100">
                  <button
                    onClick={() => toggleAccordion(idx)}
                    className="w-full flex items-center justify-between py-4 text-sm font-medium text-black hover:text-[#d23f57] transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-lg">{item.icon}</span>
                      {item.title}
                    </div>
                    <motion.div
                      animate={{ rotate: activeAccordion === idx ? 180 : 0 }}
                    >
                      <IoIosArrowDown />
                    </motion.div>
                  </button>
                  <AnimatePresence>
                    {activeAccordion === idx && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="overflow-hidden"
                      >
                        <p className="pb-4 text-xs text-gray-500 leading-relaxed px-8">
                          {item.content}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>

            {/* Share */}
            <button className="flex items-center gap-2 text-sm font-medium pt-4 hover:text-[#d23f57] transition-colors">
              <AiOutlineShareAlt className="text-lg" /> Share
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ProductPage;