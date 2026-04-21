import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { motion } from "framer-motion";

// Import Swiper styles
import "swiper/css";

const brands = [
  { id: 1, name: "natural", sub: "MINERAL WATER" },
  { id: 2, name: "Iconic", sub: "MENSWEAR" },
  { id: 3, name: "natural", sub: "MINERAL WATER" },
  { id: 4, name: "Ray-Ban", sub: "" },
  { id: 5, name: "travel", sub: "" },
  { id: 6, name: "BOSS", sub: "HUGO BOSS" },
  { id: 7, name: "natural", sub: "MINERAL WATER" }, // Repeat for seamless loop
  { id: 8, name: "Iconic", sub: "MENSWEAR" },
];

const BrandSlider = () => {
  return (
    <section className="bg-white py-12">
      {/* --- TOP DIVIDER LINE --- */}
      <div className="max-w-[1440px] mx-auto px-4 md:px-10">
        <div className="border-t border-gray-100 mb-12"></div>
      </div>

      <div className="max-w-[1440px] mx-auto px-4 md:px-10">
        <Swiper
          modules={[Autoplay]}
          spaceBetween={30}
          slidesPerView={2}
          loop={true}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          breakpoints={{
            640: { slidesPerView: 3 },
            1024: { slidesPerView: 5 },
            1280: { slidesPerView: 6 },
          }}
          className="flex items-center"
        >
          {brands.map((brand) => (
            <SwiperSlide key={brand.id}>
              <motion.div 
                whileHover={{ opacity: 1, scale: 1.05 }}
                className="flex flex-col items-center justify-center opacity-40 hover:opacity-100 transition-all duration-300 grayscale hover:grayscale-0 cursor-pointer py-4"
              >
                {/* 
                   Note: In a real project, you would use <img src={logoUrl} />.
                   Here, I'm using styled text to match the branding in your image.
                */}
                <div className="text-center">
                  <h3 className={`text-2xl md:text-3xl font-bold tracking-tighter text-gray-800 
                    ${brand.name === 'Ray-Ban' ? 'italic font-serif' : ''} 
                    ${brand.name === 'travel' ? 'font-serif lowercase italic' : ''}
                  `}>
                    {brand.name}
                  </h3>
                  {brand.sub && (
                    <p className="text-[8px] md:text-[10px] tracking-[0.3em] font-bold text-gray-500 mt-[-4px]">
                      {brand.sub}
                    </p>
                  )}
                </div>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* --- BOTTOM DIVIDER LINE --- */}
      <div className="max-w-[1440px] mx-auto px-4 md:px-10 mt-12">
        <div className="border-t border-gray-100"></div>
      </div>
    </section>
  );
};

export default BrandSlider;