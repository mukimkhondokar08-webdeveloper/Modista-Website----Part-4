import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Newsletter from '../Components/Newsletter';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

// Mock Data from the image
const initialWishlist = [
  {
    id: 1,
    brand: 'PUMA',
    name: 'Safari Select Classic Messenger Bag with Laptop and Tablet Sleeve',
    price: 25.00,
    oldPrice: 29.00,
    image: 'https://images.unsplash.com/photo-1547949003-9792a18a2601?w=500&q=80'
  },
  {
    id: 2,
    brand: 'PUMA',
    name: 'Reptilian Toe-Ring Slip-On Sandals For Women',
    price: 19.00,
    oldPrice: 25.00,
    image: 'https://images.unsplash.com/photo-1562273003-91bc4ddfc3d2?w=500&q=80'
  },
  {
    id: 3,
    brand: "LEVI'S",
    name: 'MVMT Leather Boulevard Analog White Dial Women Watch',
    price: 37.00,
    oldPrice: 39.00,
    image: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=500&q=80'
  },
  {
    id: 4,
    brand: 'PUMA',
    name: 'Lizoleor Slip On Block Sandal Women Pointed Toe',
    price: 12.00,
    oldPrice: 14.00,
    image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500&q=80'
  }
];

const WishlistPage = () => {
  const [items, setItems] = useState(() => {
    try {
      const stored = localStorage.getItem('wishlist');
      return stored ? JSON.parse(stored) : initialWishlist;
    } catch (err) {
      return initialWishlist;
    }
  });

  const removeItem = (id) => {
    const next = items.filter(item => item.id !== id);
    setItems(next);
    try { localStorage.setItem('wishlist', JSON.stringify(next)); } catch (err) {}
    try { window.dispatchEvent(new Event('wishlistUpdated')); } catch (e) {}
  };

  const navigate = useNavigate();
  const addToCart = (item) => {
    try {
      const existing = JSON.parse(localStorage.getItem('cart') || '[]');
      const found = existing.find(i => i.id === item.id);
      if (found) {
        found.quantity = (found.quantity || 1) + 1;
      } else {
        existing.push({
          id: item.id,
          title: item.name,
          price: item.price,
          image: item.image || '',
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
  };

  useEffect(() => {
    const handler = () => {
      try {
        const stored = localStorage.getItem('wishlist');
        setItems(stored ? JSON.parse(stored) : []);
      } catch (e) {
        // ignore
      }
    };
    window.addEventListener('wishlistUpdated', handler);
    return () => window.removeEventListener('wishlistUpdated', handler);
  }, []);

  return (
    <>
    <Navbar/>
    
    
      <div className="min-h-screen bg-white font-sans text-[#222]">
      {/* Header Section */}
      <header className="py-12 text-center border-b border-gray-100">
        <h1 className="text-3xl md:text-4xl font-medium mb-2">Wishlist</h1>
        <nav className="text-sm text-gray-500">
          <span className="hover:text-[#D1344B] cursor-pointer transition-colors">Home</span>
          <span className="mx-2">/</span>
          <span>Wishlist</span>
        </nav>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {items.length > 0 ? (
          <motion.div 
            layout
            className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-10"
          >
            <AnimatePresence mode='popLayout'>
              {items.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.3 }}
                  className="group relative"
                >
                  {/* Image Container */}
                  <div className="relative aspect-[4/5] bg-[#f6f6f6] overflow-hidden flex items-center justify-center p-8">
                    {/* Remove Button */}
                    <button 
                      onClick={() => removeItem(item.id)}
                      className="absolute top-3 right-3 z-10 w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm hover:bg-[#D1344B] hover:text-white transition-all duration-300"
                    >
                      <X size={16} />
                    </button>

                    <motion.img 
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.5 }}
                      src={item.image} 
                      alt={item.name}
                      className="w-full h-full object-contain mix-blend-multiply"
                    />
                  </div>

                  {/* Product Info */}
                  <div className="mt-4 space-y-1">
                    <p className="text-[10px] font-bold text-gray-400 tracking-widest uppercase">
                      {item.brand}
                    </p>
                    <h3 className="text-[13px] font-medium leading-tight h-10 line-clamp-2 group-hover:text-[#D1344B] transition-colors cursor-pointer">
                      {item.name}
                    </h3>
                    
                    <div className="flex items-center gap-2 pt-1">
                      {item.oldPrice != null && item.oldPrice !== '' ? (
                        <span className="text-gray-400 line-through text-[13px]">
                          ${item.oldPrice.toFixed(2)}
                        </span>
                      ) : null}
                      <span className="text-[#D1344B] font-bold text-[13px]">
                        ${Number(item.price).toFixed(2)}
                      </span>
                    </div>

                    {/* Add to Cart Button */}
                    <motion.button 
                      whileHover={{ backgroundColor: '#000' }}
                      onClick={() => addToCart(item)}
                      className="mt-4 w-full sm:w-auto bg-[#D1344B] text-white text-[11px] font-bold tracking-widest px-6 py-3 uppercase transition-colors duration-300"
                    >
                      Add to Cart
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <p className="text-gray-500 mb-6">Your wishlist is currently empty.</p>
            <Link to="/shop" className="bg-black text-white px-8 py-3 uppercase text-xs font-bold tracking-widest hover:bg-[#D1344B] transition-colors">
              Continue Shopping
            </Link>
          </motion.div>
        )}
      </main>
    </div>
    
    <Newsletter/>

    <Footer/>
    
    
    
    
    
    
    
    </>
  );
};

export default WishlistPage;