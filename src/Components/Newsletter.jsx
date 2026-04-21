import React from "react";
import { motion } from "framer-motion";

const Newsletter = () => {
  return (
    <section className="relative w-full bg-[#F3F3F3] overflow-hidden py-16 md:py-24">

      <div className="max-w-[1440px] mx-auto px-4 md:px-10 relative z-10">
        <div className="flex flex-col items-center text-center">
          
          {/* --- TEXT CONTENT --- */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-medium text-[#1a1a1a] mb-3">
              Subscribe To Our Newsletter
            </h2>
            <p className="text-gray-500 text-sm md:text-base mb-10 max-w-[600px]">
              Subscribe to our latest newsletter to get news about special discounts & upcoming sales
            </p>
          </motion.div>

          {/* --- SUBSCRIPTION FORM --- */}
          <motion.form
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="w-full max-w-[700px] flex flex-col sm:flex-row gap-0 shadow-sm"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              placeholder="Email"
              required
              className="flex-1 px-6 py-4 bg-white text-gray-800 outline-none border border-transparent focus:border-gray-200 text-sm md:text-base"
            />
            <button
              type="submit"
              className="bg-[#C63B4C] text-white px-10 py-4 text-sm font-bold uppercase tracking-[2px] hover:bg-black transition-all duration-300"
            >
              Subscribe
            </button>
          </motion.form>

        </div>
      </div>
    </section>
  );
};

export default Newsletter;