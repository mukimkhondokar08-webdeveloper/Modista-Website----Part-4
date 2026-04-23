import React, { useState, useEffect } from "react";
import { 
  FiSearch, FiUser, FiHeart, FiShoppingBag, 
  FiChevronDown, FiMenu, FiX 
} from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";
import SearchbarPage from "../Pages/SearchbarPage";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [wishCount, setWishCount] = useState(0);
  const [cartCount, setCartCount] = useState(0);

  // Mega Menu Data
  const shopCategories = [
    {
      title: "Casual",
      items: ["Active Casual", "Easy Shirts", "Casual Jacket", "Casual Shoes", "Tote Bag"],
    },
    {
      title: "Girls Style",
      items: ["Handbag", "Crop Tops", "Dress Skirt", "Outwear", "Shorts"],
    },
    {
      title: "Retro Fashion",
      items: ["Bucket Hat", "Denim Skirt", "Shimmer", "Tie-Dye", "Goggles"],
    },
  ];

  useEffect(() => {
    const readCount = () => {
      try {
        const raw = localStorage.getItem('wishlist');
        const arr = raw ? JSON.parse(raw) : [];
        setWishCount(Array.isArray(arr) ? arr.length : 0);
      } catch (err) {
        setWishCount(0);
      }
    };

    // initial
    readCount();

    // update when other tabs/windows change localStorage
    const onStorage = (e) => {
      if (!e) return readCount();
      if (e.key === 'wishlist') readCount();
    };

    // custom event for same-window updates
    const onWishlistUpdated = () => readCount();

    const readCartCount = () => {
      try {
        const raw = localStorage.getItem('cart');
        const arr = raw ? JSON.parse(raw) : [];
        if (!Array.isArray(arr) || arr.length === 0) return setCartCount(0);
        const total = arr.reduce((s, it) => s + (it.quantity || 0), 0);
        setCartCount(total);
      } catch (err) {
        setCartCount(0);
      }
    };

    window.addEventListener('storage', onStorage);
    window.addEventListener('wishlistUpdated', onWishlistUpdated);
    window.addEventListener('cartUpdated', readCartCount);

    // initial cart read
    readCartCount();

    return () => {
      window.removeEventListener('storage', onStorage);
      window.removeEventListener('wishlistUpdated', onWishlistUpdated);
      window.removeEventListener('cartUpdated', readCartCount);
    };
  }, []);


  return (
    <nav className="w-full font-sans">
      {/* --- TOP BAR --- */}
      <div className="bg-[#C63B4C] text-white text-[11px] md:text-[13px] py-2 px-4 md:px-10 flex justify-between items-center">
        <div className="hidden lg:block w-1/3">
          Call Us Free: (+91) 9876-543-210
        </div>
        <div className="text-center w-full lg:w-1/3 flex justify-center items-center gap-2">
          Free shipping worldwide for all orders over $199 
          <a href="#" className="underline font-bold">SHOP NOW</a>
        </div>
        <div className="hidden lg:flex w-1/3 justify-end items-center gap-4">
          <div className="flex items-center cursor-pointer">USD $ <FiChevronDown className="ml-1" /></div>
          <div className="flex items-center cursor-pointer border-l border-white/30 pl-4">English <FiChevronDown className="ml-1" /></div>
        </div>
      </div>

      {/* --- MAIN NAVBAR --- */}
      <div className="bg-white border-b border-gray-100 relative">
        <div className="max-w-[1440px] mx-auto px-4 md:px-10 h-20 flex justify-between items-center">
          
          {/* Logo */}
          <Link to={'/'} className="text-2xl font-bold tracking-tighter text-black flex-shrink-0 cursor-pointer">
            MODISTA
          </Link>

          {/* Desktop Navigation */}
          <ul className="hidden lg:flex items-center gap-8 text-[14px] font-bold text-gray-900 tracking-wide uppercase">
            
            {/* Mega Menu Trigger */}
            <Link to="/shop" 
              className="group flex items-center gap-1 hover:text-[#C63B4C] cursor-pointer transition-colors h-20"
              onMouseEnter={() => setIsMegaMenuOpen(true)}
              onMouseLeave={() => setIsMegaMenuOpen(false)}
            >
              Shop <FiChevronDown className={`transition-transform duration-300 ${isMegaMenuOpen ? 'rotate-180' : ''}`} />
              
              {/* Mega Menu Dropdown */}
              <AnimatePresence>
                {isMegaMenuOpen && (
                  <motion.div 
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 15 }}
                    className="absolute top-20 left-0 w-full bg-white shadow-xl border-t border-gray-100 z-50 py-10 px-20"
                  >
                    <div className="max-w-4xl mx-auto grid grid-cols-3 gap-8">
                      {shopCategories.map((cat, idx) => (
                        <div key={idx}>
                          <h3 className="text-black font-bold text-base mb-4 capitalize">{cat.title}</h3>
                          <ul className="space-y-3">
                            {cat.items.map((item, i) => (
                              <li key={i} className="text-gray-500 font-normal hover:text-[#C63B4C] transition-colors cursor-pointer normal-case text-[15px]">
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </Link>

            <li className="hover:text-[#C63B4C] cursor-pointer transition-colors">Collections</li>
              <Link to="/" 
              className="group flex items-center gap-1 hover:text-[#C63B4C] cursor-pointer transition-colors h-20"
            >
              Watches
              <FiChevronDown className={`transition-transform duration-300 ${isMegaMenuOpen ? 'rotate-180' : ''}`} />
              
              {/* Mega Menu Dropdown */}
              <AnimatePresence>
                {isMegaMenuOpen && (
                  <motion.div 
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 15 }}
                    className="absolute top-20 left-0 w-full bg-white shadow-xl border-t border-gray-100 z-50 py-10 px-20"
                  >
                    <div className="max-w-4xl mx-auto grid grid-cols-3 gap-8">
                      {shopCategories.map((cat, idx) => (
                        <div key={idx}>
                          <h3 className="text-black font-bold text-base mb-4 capitalize">{cat.title}</h3>
                          <ul className="space-y-3">
                            {cat.items.map((item, i) => (
                              <li key={i} className="text-gray-500 font-normal hover:text-[#C63B4C] transition-colors cursor-pointer normal-case text-[15px]">
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </Link>
            <Link to={'/contact'} className="hover:text-[#C63B4C] cursor-pointer transition-colors">Contact</Link>
            <Link to={'/blog'} className="hover:text-[#C63B4C] cursor-pointer transition-colors">Blog</Link>
          </ul>

          {/* Icons */}
          <div className="flex items-center gap-3 md:gap-5 text-xl text-gray-700">
            <button
              onClick={() => setIsSearchOpen(true)}
              className="cursor-pointer hover:text-[#C63B4C] transition-colors"
              aria-label="Open search"
            >
              <FiSearch />
            </button>
            <FiUser className="cursor-pointer hover:text-[#C63B4C] transition-colors hidden sm:block" />
            
            <Link to={'/wishlist'} className="relative cursor-pointer group">
              <FiHeart className="group-hover:text-[#C63B4C] transition-colors" />
              <span className="absolute -top-2 -right-2 bg-[#C63B4C] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">{wishCount}</span>
            </Link>

            <Link to={'/cart'} className="relative cursor-pointer group">
              <FiShoppingBag className="group-hover:text-[#C63B4C] transition-colors" />
              <span className="absolute -top-2 -right-2 bg-[#C63B4C] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">{cartCount}</span>
            </Link>

            {/* Mobile Toggle */}
            <button 
              className="lg:hidden ml-2 text-2xl"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <FiX /> : <FiMenu />}
            </button>
          </div>
        </div>
      </div>

      {/* --- MOBILE MENU --- */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "tween" }}
            className="fixed inset-0 top-0 left-0 w-full h-screen bg-white z-[60] lg:hidden p-6"
          >
            <div className="flex justify-between items-center mb-10">
              <span className="text-2xl font-bold">MODISTA</span>
              <FiX className="text-3xl cursor-pointer" onClick={() => setIsMobileMenuOpen(false)} />
            </div>
            <ul className="space-y-6 text-lg font-semibold text-center uppercase tracking-wider">
              <li className="border-b-gray-500 pb-2 flex justify-center items-center">Shop <FiChevronDown /></li>
              <li className="border-b-gray-500 pb-2">Collections</li>
              <li className="border-b-gray-500 pb-2">Watches</li>
              <li className="border-b-gray-500 pb-2">Contact</li>
              <li className="border-b-gray-500 pb-2">Blog</li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
      {isSearchOpen && (
        <SearchbarPage onClose={() => setIsSearchOpen(false)} />
      )}
    </nav>
  );
};

export default Navbar;