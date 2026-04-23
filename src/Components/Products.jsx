import React, { useState, useEffect } from "react";
import { FiHeart, FiLayers } from "react-icons/fi";
import { FaStar } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useNavigate } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { HiEye } from "react-icons/hi";
// Products are now fetched from the API at runtime

const TrendingProducts = () => {
  const [activeTab, setActiveTab] = useState("NEW ARRIVAL");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    fetch('https://dummyjson.com/products')
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products || []);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message || 'Failed to load products');
        setLoading(false);
      });
  }, []);
  const navigate = useNavigate();
  const tabs = ["NEW ARRIVAL", "FEATURED", "BEST SELLING"];

  const addToWishlist = (product) => {
    try {
      const stored = localStorage.getItem('wishlist');
      const list = stored ? JSON.parse(stored) : [];
      if (!list.some((p) => p.id === product.id)) {
        const item = {
          id: product.id,
          brand: product.brand || '',
          name: product.title,
          price: product.price,
          oldPrice: product.oldPrice ?? null,
          image: product.thumbnail || (product.images && product.images[0]) || ''
        };
        list.unshift(item);
        localStorage.setItem('wishlist', JSON.stringify(list));
        try { window.dispatchEvent(new Event('wishlistUpdated')); } catch (e) {}
        try { toast.success('Added to wishlist'); } catch (e) {}
      } else {
        try { toast.info('Already in wishlist'); } catch (e) {}
      }
    } catch (e) {
      // ignore storage errors
    }
  };

  return (
    <section className="py-16 bg-white">
      <ToastContainer position="top-right" autoClose={2000} />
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
        {loading ? (
          <div className="text-center py-8">Loading products...</div>
        ) : error ? (
          <div className="text-center py-8 text-red-500">{error}</div>
        ) : (
          <motion.div 
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10"
          >
            <AnimatePresence mode="popLayout">
              {products.map((product) => (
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
                  {product.discountPercentage && (
                    <div className="absolute top-3 left-3 z-10 bg-[#C63B4C] text-white text-[10px] font-bold w-9 h-9 rounded-full flex items-center justify-center">
                      {Math.round(product.discountPercentage)}%
                    </div>
                  )}

                  {/* Hover Icons */}
                  <div className="absolute top-3 right-3 z-10 flex flex-col gap-2 translate-x-10 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300">
                    <button type="button" onClick={(e) => { e.stopPropagation(); addToWishlist(product); }} className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md text-gray-600 hover:bg-[#C63B4C] hover:text-white transition-colors">
                      <FiHeart size={16} />
                    </button>
                    <button className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-md text-gray-600 hover:bg-[#C63B4C] hover:text-white transition-colors">
                      <HiEye  size={16} />
                    </button>
                  </div>

                  <Link to={`/product/${product.id}`} className="block w-full h-full">
                    <img 
                      src={product.thumbnail || product.image || (product.images && product.images[0])} 
                      alt={product.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </Link>

                  {/* Add To Cart Button Overlay */}
                  <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-20">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        try {
                          const existing = JSON.parse(localStorage.getItem('cart') || '[]');
                          const found = existing.find(i => i.id === product.id);
                          if (found) {
                            found.quantity = (found.quantity || 1) + 1;
                          } else {
                            existing.push({
                              id: product.id,
                              title: product.title,
                              price: product.price,
                              image: product.thumbnail || (product.images && product.images[0]) || '',
                              quantity: 1
                            });
                          }
                          localStorage.setItem('cart', JSON.stringify(existing));
                          try { window.dispatchEvent(new Event('cartUpdated')); } catch (e) {}
                          try { toast.success('Added to cart'); } catch (e) {}
                          navigate('/cart');
                        } catch (err) {
                          try { toast.error('Failed to add to cart'); } catch (e) {}
                        }
                      }}
                      className="w-full bg-[#C63B4C] text-white py-3 text-xs font-bold uppercase tracking-widest hover:bg-black transition-colors"
                    >
                      Add To Cart
                    </button>
                  </div>
                </div>

                {/* Product Info */}
                <div className="space-y-1">
                  <p className="text-[11px] text-gray-400 font-bold uppercase tracking-widest">
                    {product.brand}
                  </p>
                  <h3 className="text-[14px] text-gray-800 font-medium line-clamp-2 h-10 leading-snug cursor-pointer">
                    <Link to={`/product/${product.id}`} className="hover:text-[#C63B4C] block">
                      {product.title}
                    </Link>
                  </h3>
                  
                  {/* Stars */}
                  <div className="flex gap-1 text-gray-300 pt-1">
                    {[...Array(5)].map((_, i) => (
                      <FaStar key={i} size={12} />
                    ))}
                  </div>

                  {/* Price */}
                  <div className="flex items-center gap-2 pt-1">
                    {product.oldPrice ? (
                      <span className="text-gray-400 line-through text-sm">
                        ${product.oldPrice.toFixed(2)}
                      </span>
                    ) : null}
                    <span className="text-[#C63B4C] font-bold text-sm">
                      ${(product.price ?? 0).toFixed(2)}
                    </span>
                  </div>
                </div>
              </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {/* --- VIEW ALL BUTTON --- */}
        <div className="mt-16 flex justify-center">
          <a href={'/shop'} className="bg-[#C63B4C] text-white px-10 py-3 text-xs font-bold uppercase tracking-[2px] hover:bg-black transition-all duration-300 rounded-sm">
            View All Products
          </a>
        </div>

      </div>
    </section>
  );
};

export default TrendingProducts;