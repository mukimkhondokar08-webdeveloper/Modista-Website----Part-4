import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiX, HiOutlineSearch } from 'react-icons/hi'; // Elegant thin-line icons

const SearchbarPage = ({ onClose }) => {
  const [searchTerm, setSearchTerm] = useState("");

  // Animation variants for the overlay content
  const containerVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.4, ease: "easeOut", staggerChildren: 0.1 }
    },
    exit: { opacity: 0, y: -20, transition: { duration: 0.3 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 }
  };

  const overlayRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose?.(); };
    window.addEventListener('keydown', onKey);
    // autofocus input when opened
    setTimeout(() => inputRef.current?.focus(), 80);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const handleBackdrop = (e) => {
    if (e.target === overlayRef.current) onClose?.();
  };

  return (
    <AnimatePresence>
      <motion.div
        ref={overlayRef}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.18 }}
        onClick={handleBackdrop}
        className="fixed inset-0 z-[60] bg-white/95 backdrop-blur-sm flex items-center justify-center px-4"
      >
        <motion.div
          initial={{ y: 20, opacity: 0, scale: 0.98 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 10, opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="w-full max-w-3xl"
        >
          <div className="relative">
            <button
              onClick={onClose}
              aria-label="Close search"
              className="absolute -top-12 right-0 text-gray-600 p-2"
            >
              <HiX size={28} />
            </button>

            <div className="w-full bg-white rounded-lg shadow-lg p-4">
              <div className="flex items-center gap-3">
                <div className="flex-1">
                  <input
                    ref={inputRef}
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    placeholder="Search products, brands or categories"
                    className="w-full h-12 px-4 border border-gray-200 rounded-lg outline-none text-sm focus:ring-2 focus:ring-[#C63B4C] transition"
                  />
                </div>
                <button className="text-white bg-[#C63B4C] px-4 py-2 rounded-md text-sm">
                  <HiOutlineSearch size={20} />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default SearchbarPage;