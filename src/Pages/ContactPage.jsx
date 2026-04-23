import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaPhoneAlt, FaRegEnvelope } from 'react-icons/fa';
import { HiOutlineLocationMarker, HiOutlineInformationCircle } from 'react-icons/hi';
import { IoCloseOutline } from 'react-icons/io5';
import Newsletter from '../Components/Newsletter';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';

const ContactPage = () => {
  const [showToast, setShowToast] = useState(false);

  // Simulate the "Someone Purchased" notification
  useEffect(() => {
    const timer = setTimeout(() => setShowToast(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
    <Navbar/>
    
        <div className="min-h-screen bg-white font-sans text-[#444444] relative">
      
      {/* 1. Header & Breadcrumbs */}
      <section className="bg-[#f7f7f7] py-16 text-center border-b border-gray-100">
        <h1 className="text-3xl font-medium text-black">Contact</h1>
        <div className="flex justify-center items-center gap-2 mt-2 text-sm text-gray-500">
          <span className="hover:text-[#d23f57] cursor-pointer transition-colors">Home</span>
          <span>/</span>
          <span>Contact</span>
        </div>
      </section>

      {/* 2. Main Content Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT: Contact Form (Spans 8 columns on large screens) */}
          <div className="lg:col-span-8 border border-gray-200 p-6 md:p-10 bg-white">
            <h2 className="text-xl font-semibold text-black mb-8">Do You Have Any Questions?</h2>
            
            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input 
                  type="text" 
                  placeholder="Name" 
                  className="w-full border border-gray-200 px-4 py-3 text-sm focus:border-[#d23f57] outline-none transition-colors"
                />
                <input 
                  type="email" 
                  placeholder="Email *" 
                  required
                  className="w-full border border-gray-200 px-4 py-3 text-sm focus:border-[#d23f57] outline-none transition-colors"
                />
              </div>
              <input 
                type="text" 
                placeholder="Phone number" 
                className="w-full border border-gray-200 px-4 py-3 text-sm focus:border-[#d23f57] outline-none transition-colors"
              />
              <textarea 
                rows="5" 
                placeholder="Comment" 
                className="w-full border border-gray-200 px-4 py-3 text-sm focus:border-[#d23f57] outline-none transition-colors"
              ></textarea>
              
              <motion.button
                whileHover={{ backgroundColor: "#000" }}
                whileTap={{ scale: 0.98 }}
                className="bg-[#d23f57] text-white px-10 py-3 uppercase text-xs font-bold tracking-widest transition-colors"
              >
                Send
              </motion.button>
            </form>
          </div>

          {/* RIGHT: Contact Info (Spans 4 columns on large screens) */}
          <div className="lg:col-span-4 border border-gray-200 p-6 md:p-10 bg-white">
            <h2 className="text-xl font-semibold text-black mb-8">Get In Touch With Us</h2>
            
            <div className="space-y-8">
              {/* Address */}
              <div className="flex gap-4">
                <HiOutlineLocationMarker className="text-black shrink-0 mt-1" size={20} />
                <div className="text-sm leading-relaxed">
                  <span className="font-bold text-black block mb-1">Address:</span>
                  33 New Montgomery St.<br />
                  Ste 750 San Francisco,<br />
                  CA, USA 94105
                </div>
              </div>

              {/* Phone */}
              <div className="flex gap-4">
                <FaPhoneAlt className="text-black shrink-0 mt-1" size={16} />
                <div className="text-sm">
                  <span className="font-bold text-black block mb-1">Contact No.:</span>
                  (+91) 9876-543-210
                </div>
              </div>

              {/* Email */}
              <div className="flex gap-4">
                <FaRegEnvelope className="text-black shrink-0 mt-1" size={16} />
                <div className="text-sm">
                  <span className="font-bold text-black block mb-1">Email:</span>
                  modista@example.com
                </div>
              </div>

              {/* Info */}
              <div className="flex gap-4">
                <HiOutlineInformationCircle className="text-black shrink-0 mt-1" size={20} />
                <div className="text-sm">
                  <span className="font-bold text-black block mb-1">Store Info:</span>
                  Monday – Friday 10 AM – 8 PM
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Map Section */}
        <div className="mt-12 w-full h-[450px] overflow-hidden border border-gray-200">
          <iframe 
            title="Google Map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.119424754316!2d-122.4011421235339!3d37.788447811210815!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x808580621379a071%3A0x639648942b005084!2s33%20New%20Montgomery%20St%20%23750%2C%20San%20Francisco%2C%20CA%2094105%2C%20USA!5e0!3m2!1sen!2sin!4v1709123456789!5m2!1sen!2sin" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen="" 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            className="grayscale hover:grayscale-0 transition-all duration-500"
          ></iframe>
        </div>
      </div>

        {/* 4. Toast Notification */}

      <Newsletter/>
      
    </div>
    
    
    
    <Footer/>
    
    
    
    
    
    </>

  );
};

export default ContactPage;