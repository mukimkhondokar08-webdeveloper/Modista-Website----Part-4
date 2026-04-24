import React, { useState, useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { FiHeart, FiLayers, FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { FaStar } from "react-icons/fa";
import { motion } from "framer-motion";
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";

const defaultProducts = [];

const CountdownBox = ({ value, label }) => (
  <div className="flex flex-col items-center">
    <div className="bg-[#C63B4C] text-white w-10 h-10 md:w-12 md:h-12 flex items-center justify-center font-bold text-lg rounded-sm">
      {value.toString().padStart(2, "0")}
    </div>
  </div>
);

const HotDeals = () => {
  const [productsList, setProductsList] = useState();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    fetch('https://dummyjson.com/products?limit=10')
      .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then(data => {
        if (cancelled) return;
        const mapped = (data.products || []).map(p => ({
          id: p.id,
          brand: p.brand || '',
          title: p.title || '',
          price: Number(p.price) || 0,
          oldPrice: p.discountPercentage ? Number((p.price / (1 - p.discountPercentage / 100)).toFixed(2)) : null,
          discount: p.discountPercentage ? `-${Math.round(p.discountPercentage)}%` : null,
          image: p.thumbnail || (p.images && p.images[0]) || '',
        }));
        setProductsList(mapped.length ? mapped : defaultProducts);
      })
      .catch(err => {
        if (cancelled) return;
        console.error('Failed to load hot deals:', err);
        setError(err.message || 'Failed to load deals');
      })
      .finally(() => { if (!cancelled) setLoading(false); });

    return () => { cancelled = true; };
  }, []);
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
          {loading && (<div className="text-center mb-6 text-gray-500">Loading deals...</div>)}
          {error && (<div className="text-center mb-6 text-red-500">{error}</div>)}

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
            {(productsList || defaultProducts).map((product) => (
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
                  <a href={`/product/${product.id}`} className="aspect-square w-full overflow-hidden mb-6 flex items-center justify-center bg-[#F9F9F9]">
                    <img
                      onClick={() => {
                        try {
                          toast.info('Opening product details');
                          navigate(`/product/${product.id}`);
                        } catch (err) {
                          console.error(err);
                        }
                      }}
                      src={product.image}
                      alt={product.title}
                      className="w-full h-full object-cover mix-blend-multiply transition-transform duration-500 group-hover/card:scale-105 cursor-pointer"
                    />
                  </a>

                  {/* Add to Cart Button (Slide Up) */}
                  <div className="absolute left-4 right-4 bottom-[140px] opacity-0 translate-y-4 group-hover/card:opacity-100 group-hover/card:translate-y-0 transition-all duration-300 z-20">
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
                              image: product.image || '',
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
                      className="w-full bg-[#C63B4C] text-white py-3 text-xs font-bold uppercase tracking-widest hover:bg-black"
                    >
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