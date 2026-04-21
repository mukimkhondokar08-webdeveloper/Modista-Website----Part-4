import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaFacebookF, 
  FaInstagram, 
  FaYoutube, 
  FaCcVisa, 
  FaCcMastercard, 
  FaCcAmex, 
  FaCcPaypal, 
  FaCcDiscover 
} from 'react-icons/fa';
import { FaXTwitter } from "react-icons/fa6";
import { MdOutlineLocationOn, MdOutlineEmail } from 'react-icons/md';
import { IoCallOutline, IoArrowUpOutline } from 'react-icons/io5';
import { SiApplepay } from "react-icons/si";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const footerLinks = {
    yourAccount: ['Search', 'About Us', 'Delivery Information', 'Contact', 'Our Stories', 'FAQs'],
    information: ['Size Chart', 'Shipping', 'Legal Notice', 'Delivery', 'Shipping & Refund', 'Sitemap'],
    quickLinks: ['Privacy Policy', 'Refund Policy', 'Shipping Policy', 'Terms of Service', 'Policy for Buyers', 'Policy for Sellers']
  };

  return (
    <footer className="relative bg-white pt-16 pb-8 border-t border-gray-100 font-sans text-[#444444]">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Column 1: About Information */}
          <div>
            <h3 className="text-black font-semibold text-lg mb-6">About Information</h3>
            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <MdOutlineLocationOn className="text-[#d23f57] mt-1 shrink-0" size={22} />
                <p className="text-sm leading-relaxed">
                  Modista - Fashion Store<br />
                  507-Union Trade Ipsum Doler<br />
                  Centre France
                </p>
              </div>
              <div className="flex items-center gap-4">
                <MdOutlineEmail className="text-[#d23f57] shrink-0" size={20} />
                <a href="mailto:demo@example.com" className="text-sm hover:text-[#d23f57] transition-colors">
                  demo@example.com
                </a>
              </div>
              <div className="flex items-center gap-4">
                <IoCallOutline className="text-[#d23f57] shrink-0" size={20} />
                <a href="tel:+919876543210" className="text-sm hover:text-[#d23f57] transition-colors">
                  (+91) 9876-543-210
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Your Account */}
          <div>
            <h3 className="text-black font-semibold text-lg mb-6">Your Account</h3>
            <ul className="space-y-3">
              {footerLinks.yourAccount.map((link) => (
                <li key={link}>
                  <motion.a
                    href="#"
                    whileHover={{ x: 5 }}
                    className="text-sm hover:text-[#d23f57] transition-all inline-block"
                  >
                    {link}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Information */}
          <div>
            <h3 className="text-black font-semibold text-lg mb-6">Information</h3>
            <ul className="space-y-3">
              {footerLinks.information.map((link) => (
                <li key={link}>
                  <motion.a
                    href="#"
                    whileHover={{ x: 5 }}
                    className="text-sm hover:text-[#d23f57] transition-all inline-block"
                  >
                    {link}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Quick links */}
          <div>
            <h3 className="text-black font-semibold text-lg mb-6">Quick links</h3>
            <ul className="space-y-3">
              {footerLinks.quickLinks.map((link) => (
                <li key={link}>
                  <motion.a
                    href="#"
                    whileHover={{ x: 5 }}
                    className="text-sm hover:text-[#d23f57] transition-all inline-block"
                  >
                    {link}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gray-200 flex flex-col lg:flex-row items-center justify-between gap-6">
          
          {/* Social Icons */}
          <div className="flex items-center gap-3">
            {[
              { icon: <FaFacebookF />, link: "#" },
              { icon: <FaInstagram />, link: "#" },
              { icon: <FaYoutube />, link: "#" },
              { icon: <FaXTwitter />, link: "#" },
            ].map((social, idx) => (
              <motion.a
                key={idx}
                href={social.link}
                whileHover={{ y: -3, backgroundColor: "#d23f57", color: "#fff" }}
                className="w-9 h-9 flex items-center justify-center rounded-full bg-gray-100 text-gray-600 transition-colors"
              >
                {social.icon}
              </motion.a>
            ))}
          </div>

          {/* Copyright Text */}
          <p className="text-sm text-gray-500 text-center order-3 lg:order-2">
            © 2024, Modista - Fashion Store (Password: demo) Powered by Shopify
          </p>

          {/* Payment Methods */}
          <div className="flex items-center gap-2 order-2 lg:order-3">
             <div className="p-1 border rounded bg-white"><FaCcVisa size={28} className="text-[#1a1f71]" /></div>
             <div className="p-1 border rounded bg-white"><FaCcMastercard size={28} className="text-[#eb001b]" /></div>
             <div className="p-1 border rounded bg-white"><FaCcAmex size={28} className="text-[#016fd0]" /></div>
             <div className="p-1 border rounded bg-white"><FaCcPaypal size={28} className="text-[#003087]" /></div>
             <div className="p-1 border rounded bg-white"><SiApplepay size={28} className="text-black" /></div>
             <div className="p-1 border rounded bg-white"><FaCcDiscover size={28} className="text-[#f68121]" /></div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;