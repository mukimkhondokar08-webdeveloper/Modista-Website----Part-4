import React from 'react';
import { motion } from 'framer-motion';
import { HiOutlineArrowNarrowRight } from 'react-icons/hi';
import Newsletter from '../Components/Newsletter';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
// Mock Data for the 6 Blog Posts
const BLOG_POSTS = [
  {
    id: 1,
    date: "JULY 7, 2025",
    title: "Quick Tips For Dressing Up Basic Outfits",
    excerpt: "Fashion is not merely about clothing; it is an embodiment of elegance, sophistication, and self-...",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 2,
    date: "JULY 7, 2025",
    title: "How To Dress For Any Season Without...",
    excerpt: "Trends are patterns or shifts in behavior, preferences, or ideas that gain popularity within a specific industry or...",
    image: "https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 3,
    date: "JULY 7, 2025",
    title: "5 Ways To Stop Closet Clutter And Find...",
    excerpt: "Technology has become an integral part of our lives, revolutionizing the way we work and communicate...",
    image: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 4,
    date: "JULY 7, 2025",
    title: "Why Comfort Matters: Choosing Fashion...",
    excerpt: "Welcome to the ultimate shopping event that you've been waiting for our upcoming shopping sale with bi...",
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 5,
    date: "JULY 7, 2025",
    title: "The Best Fashion Hacks For Busy Parents",
    excerpt: "Welcome to the digital world, where technology is constantly evolving and shaping the way we live, work,...",
    image: "https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 6,
    date: "JULY 7, 2025",
    title: "Secrets To Building A Timeless Capsule...",
    excerpt: "In a world where information is abundant and time is precious, our blog is your sanctuary of meaningful...",
    image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=800&auto=format&fit=crop"
  }
];

const BlogCard = ({ post, index }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group cursor-pointer"
    >
      {/* Image Container */}
      <div className="relative overflow-hidden aspect-[3/2] mb-5">
        <img 
          src={post.image} 
          alt={post.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {/* Subtle Overlay on Hover */}
        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Content */}
      <div className="space-y-3">
        <span className="text-[#D23F57] text-[12px] font-bold tracking-widest uppercase">
          {post.date}
        </span>
        
        <h3 className="text-[#111111] text-lg font-bold leading-tight group-hover:text-[#D23F57] transition-colors duration-300 line-clamp-2">
          {post.title}
        </h3>
        
        <p className="text-[#666666] text-sm leading-relaxed line-clamp-3">
          {post.excerpt}
        </p>

        <div className="pt-2">
          <button className="relative text-[12px] font-bold uppercase tracking-widest text-[#111111] overflow-hidden group/link">
            READ MORE
            <span className="block h-[1px] w-full bg-[#111111] mt-0.5 transform origin-left transition-transform duration-300 group-hover/link:scale-x-0" />
            <span className="block h-[1px] w-full bg-[#D23F57] absolute bottom-0 left-0 transform scale-x-0 origin-left transition-transform duration-300 group-hover/link:scale-x-100" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

const BlogPage = () => {
  return (
    <>
    <Navbar/>

      <div className="bg-white min-h-screen font-sans">
      
      {/* Breadcrumb Header Section */}
      <header className="bg-[#F8F8F8] py-16 px-4 border-b border-gray-100">
        <div className="max-w-7xl mx-auto text-center">
          <motion.h1 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-4xl font-bold text-[#111111] mb-3"
          >
            Blog
          </motion.h1>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="flex items-center justify-center space-x-2 text-[13px] text-gray-500"
          >
            <span className="hover:text-[#D23F57] cursor-pointer transition-colors">Home</span>
            <span>/</span>
            <span className="hover:text-[#D23F57] cursor-pointer transition-colors">Blog</span>
            <span>/</span>
            <span className="text-gray-400">Blog</span>
          </motion.div>
        </div>
      </header>

      {/* Blog Grid Section */}
      <main className="max-w-7xl mx-auto px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {BLOG_POSTS.map((post, index) => (
            <BlogCard key={post.id} post={post} index={index} />
          ))}
        </div>

        {/* Pagination (Optional but adds to UI) */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="mt-20 flex justify-center items-center gap-2"
        >
          <button className="w-10 h-10 flex items-center justify-center bg-[#D23F57] text-white text-sm font-bold rounded">1</button>
          <button className="w-10 h-10 flex items-center justify-center border border-gray-200 text-gray-600 hover:border-[#D23F57] hover:text-[#D23F57] transition-all text-sm font-bold rounded">2</button>
          <button className="w-10 h-10 flex items-center justify-center border border-gray-200 text-gray-600 hover:border-[#D23F57] hover:text-[#D23F57] transition-all text-sm font-bold rounded">
            <HiOutlineArrowNarrowRight size={18} />
          </button>
        </motion.div>
      </main>
    </div>
    
    {/* Newsletter Signup Section */}
    <Newsletter />
    
    
    <Footer/>
    
    
    
    
    
    
    </>
  );
};

export default BlogPage;