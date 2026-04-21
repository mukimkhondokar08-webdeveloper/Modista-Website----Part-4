import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import { FiChevronLeft, FiChevronRight } from "react-icons/fi";
import { motion } from "framer-motion";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";

const blogs = [
  {
    id: 1,
    date: "JULY 7, 2025",
    title: "Quick Tips For Dressing Up Basic Outfits",
    desc: "Fashion is not merely about clothing; it is an embodiment of elegance, sophistication, and self-...",
    image: "https://images.pexels.com/photos/1036623/pexels-photo-1036623.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: 2,
    date: "JULY 7, 2025",
    title: "How To Dress For Any Season Without...",
    desc: "Trends are patterns or shifts in behavior, preferences, or ideas that gain popularity within a specific industry or...",
    image: "https://images.pexels.com/photos/1152077/pexels-photo-1152077.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: 3,
    date: "JULY 7, 2025",
    title: "5 Ways To Stop Closet Clutter And Find...",
    desc: "Technology has become an integral part of our lives, revolutionizing the way we work and communicate...",
    image: "https://images.pexels.com/photos/1450108/pexels-photo-1450108.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
  {
    id: 4,
    date: "JULY 7, 2025",
    title: "The Ultimate Guide To Luxury Streetwear",
    desc: "Exploring the intersection of comfort and high-end fashion in the modern urban landscape...",
    image: "https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=600",
  },
];

const BlogSection = () => {
  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 md:px-10">
        
        {/* --- SECTION TITLE --- */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-medium text-[#1a1a1a]">Our Latest Blog</h2>
        </div>

        {/* --- SLIDER CONTAINER --- */}
        <div className="relative group px-4 md:px-0">
          <Swiper
            modules={[Navigation]}
            spaceBetween={30}
            slidesPerView={1}
            navigation={{
              nextEl: ".blog-next",
              prevEl: ".blog-prev",
            }}
            breakpoints={{
              640: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
            className="pb-10"
          >
            {blogs.map((blog) => (
              <SwiperSlide key={blog.id}>
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="group cursor-pointer"
                >
                  {/* Image Container */}
                  <div className="relative aspect-[16/10] overflow-hidden mb-6">
                    <img 
                      src={blog.image} 
                      alt={blog.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                  </div>

                  {/* Content */}
                  <div className="space-y-3">
                    <span className="text-[#C63B4C] text-[13px] font-bold tracking-widest uppercase">
                      {blog.date}
                    </span>
                    <h3 className="text-xl font-bold text-[#1a1a1a] leading-snug group-hover:text-[#C63B4C] transition-colors line-clamp-1">
                      {blog.title}
                    </h3>
                    <p className="text-gray-500 text-[15px] leading-relaxed line-clamp-2">
                      {blog.desc}
                    </p>
                    <div className="pt-2">
                      <a 
                        href="#" 
                        className="text-[13px] font-bold uppercase tracking-widest border-b-2 border-black pb-1 hover:text-[#C63B4C] hover:border-[#C63B4C] transition-all"
                      >
                        Read More
                      </a>
                    </div>
                  </div>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* --- CUSTOM NAVIGATION ARROWS --- */}
          <button className="blog-prev absolute left-[-20px] md:left-[-30px] top-[35%] -translate-y-1/2 w-12 h-12 bg-white shadow-lg rounded-full flex items-center justify-center z-30 text-gray-800 hover:bg-[#C63B4C] hover:text-white transition-all opacity-0 group-hover:opacity-100 hidden md:flex border border-gray-100">
            <FiChevronLeft size={24} />
          </button>
          
          <button className="blog-next absolute right-[-20px] md:right-[-30px] top-[35%] -translate-y-1/2 w-12 h-12 bg-white shadow-lg rounded-full flex items-center justify-center z-30 text-gray-800 hover:bg-[#C63B4C] hover:text-white transition-all opacity-0 group-hover:opacity-100 hidden md:flex border border-gray-100">
            <FiChevronRight size={24} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default BlogSection;