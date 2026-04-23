import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { HiX } from 'react-icons/hi'; // High-quality thin Close icon
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import Newsletter from '../Components/Newsletter';
import { toast } from 'react-toastify';
import { Link } from 'react-router-dom';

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

  const CartContent = () => {
    const [items, setItems] = useState([]);

    useEffect(() => {
      try {
        const raw = localStorage.getItem('cart');
        const arr = raw ? JSON.parse(raw) : [];
        setItems(Array.isArray(arr) ? arr : []);
      } catch (err) {
        setItems([]);
      }

      const onCartUpdated = () => {
        try {
          const raw = localStorage.getItem('cart');
          const arr = raw ? JSON.parse(raw) : [];
          setItems(Array.isArray(arr) ? arr : []);
        } catch (err) {
          setItems([]);
        }
      };
      window.addEventListener('cartUpdated', onCartUpdated);
      return () => window.removeEventListener('cartUpdated', onCartUpdated);
    }, []);

    const removeItem = (id) => {
      const next = items.filter(i => i.id !== id);
      setItems(next);
      try { localStorage.setItem('cart', JSON.stringify(next)); } catch (e) {}
      try { window.dispatchEvent(new Event('cartUpdated')); } catch (e) {}
      toast.success('Removed from cart');
    };

    const total = items.reduce((s, it) => s + (it.price || 0) * (it.quantity || 1), 0);

    if (!items || items.length === 0) {
      return (
        <motion.div variants={itemVariants} className="text-center">
          <motion.h1 className="text-[28px] md:text-[32px] font-bold text-[#111111] mb-8 tracking-tight">Your cart is empty</motion.h1>
          <Link to="/shop" className="inline-block bg-[#D23F57] text-white px-10 py-4 text-sm font-bold uppercase tracking-[0.15em] hover:bg-black transition-all duration-500">Continue Shopping</Link>
        </motion.div>
      );
    }

    return (
      <div className="space-y-6">
        <h2 className="text-2xl font-bold">Shopping Cart</h2>
        <div className="space-y-4">
          {items.map(item => (
            <div key={item.id} className="flex items-center gap-4 border p-4 rounded">
              <img src={item.image} alt={item.title} className="w-20 h-20 object-cover" />
              <div className="flex-1">
                <div className="font-semibold">{item.title}</div>
                <div className="text-sm text-gray-500">Qty: {item.quantity}</div>
                <div className="text-rose-600 font-bold">${((item.price || 0) * (item.quantity || 1)).toFixed(2)}</div>
              </div>
              <button onClick={() => removeItem(item.id)} className="p-2 text-gray-500 hover:text-red-600"><HiX size={20} /></button>
            </div>
          ))}
        </div>

        <div className="flex justify-end items-center gap-4">
          <div className="text-lg font-semibold">Total: ${total.toFixed(2)}</div>
          <Link to="/checkout" className="bg-black text-white px-6 py-3 text-sm font-bold uppercase">Checkout</Link>
        </div>
      </div>
    );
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
        className="w-full max-w-4xl px-6 py-12"
      >
        {/* Cart content will render here via state */}
        <CartContent />
      </motion.div>
    </div>
    
    

    {/* Newsletter and Footer */}
    <Newsletter/>



    <Footer/>
    
    
    
    
    </>
  );
};

export default ShoppingCartEmpty;