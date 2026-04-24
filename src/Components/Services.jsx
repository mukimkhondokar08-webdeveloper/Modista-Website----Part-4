import React from "react";
import { LiaTruckSolid, LiaPiggyBankSolid, LiaHeadsetSolid } from "react-icons/lia";
import { motion } from "framer-motion";

const serviceData = [
  {
    id: 1,
    icon: <LiaTruckSolid />,
    title: "Free Shipping for orders $130",
    desc: "Free shipping on all orders over $130. No minimum purchase required. Shop now and enjoy fast, reliable delivery straight to your doorstep.",
  },
  {
    id: 2,
    icon: <LiaPiggyBankSolid />,
    title: "Money Back Guarantee",
    desc: "Not satisfied with your purchase? We offer a 30-day money-back guarantee. No questions asked.",
  },
  {
    id: 3,
    icon: <LiaHeadsetSolid />,
    title: "24/7 Support Services",
    desc: "Our dedicated support team is available around the clock to assist you with any questions or concerns. Contact us anytime for prompt and helpful assistance.",
  },
];

const Services = () => {
  // Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 },
  };

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {serviceData.map((service) => (
            <motion.div
              key={service.id}
              variants={itemVariants}
              className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-5 group cursor-default"
            >
              {/* --- ICON CIRCLE --- */}
              <div className="flex-shrink-0 w-24 h-24 rounded-full bg-[#F7F7F7] flex items-center justify-center text-[#C63B4C] text-5xl transition-all duration-500 group-hover:bg-[#C63B4C] group-hover:text-white group-hover:rotate-[360deg]">
                {service.icon}
              </div>

              {/* --- TEXT CONTENT --- */}
              <div className="flex flex-col justify-center h-full sm:pt-2">
                <h3 className="text-[#1a1a1a] font-bold text-lg md:text-xl mb-2 tracking-tight">
                  {service.title}
                </h3>
                <p className="text-gray-500 text-sm md:text-[15px] leading-relaxed max-w-[280px]">
                  {service.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;