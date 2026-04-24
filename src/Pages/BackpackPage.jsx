import React, { useState, useEffect } from 'react';
import { 
  LayoutGrid, 
  List, 
  ChevronDown, 
  ChevronRight, 
  Star, 
  Heart, 
  RefreshCw,
  Menu,
  X,
  SlidersHorizontal
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import Newsletter from '../Components/Newsletter';
import { useNavigate } from 'react-router-dom';

// Products will be fetched from the dummyjson search API
const API_URL = 'https://dummyjson.com/products/search?q=bag';

const FilterSection = ({ title, children }) => {
  const [isOpen, setIsOpen] = useState(true);
  return (
    <div className="border-b border-gray-100 py-4">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full text-[13px] font-bold uppercase tracking-wider text-[#222]"
      >
        {title}
        {isOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="pt-4 space-y-2.5">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const ProductCard = ({ product, viewMode }) => {
  const isList = viewMode === 'list';
  const navigate = useNavigate();
 
  return (
    <motion.div 
      layout
      className={`group ${isList ? 'flex flex-col md:flex-row gap-8 border-b pb-8 mb-8' : 'flex flex-col'}`}
    >
      {/* Image Wrapper */}
      <div className={`relative bg-[#f7f7f7] overflow-hidden ${isList ? 'w-full md:w-[350px] shrink-0' : 'w-full aspect-square'}`}>
        {product.discount && (
          <span className="absolute top-3 left-3 z-10 bg-[#D1344B] text-white text-[10px] font-bold px-2 py-1 rounded-full">
            {product.discount}
          </span>
        )}

        {/* Hover Icons (Heart & Refresh) */}
        <div className="absolute top-3 right-3 z-20 flex flex-col gap-2 translate-x-12 group-hover:translate-x-0 transition-transform duration-300">
          <button className="w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-sm hover:bg-[#D1344B] hover:text-white transition-colors">
            <Heart size={16} />
          </button>
          <button className="w-9 h-9 bg-white rounded-full flex items-center justify-center shadow-sm hover:bg-[#D1344B] hover:text-white transition-colors">
            <RefreshCw size={16} />
          </button>
        </div>

        <img 
          onClick={() => navigate(`/product/${product.id}`)}
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover mix-blend-multiply group-hover:scale-110 transition-transform duration-700 cursor-pointer" 
        />

        {/* Grid View Slide-up Button */}
        {!isList && (
          <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
            <button className="w-full bg-[#D1344B] text-white py-3.5 text-[11px] font-bold uppercase tracking-[2px]">
              {product.type}
            </button>
          </div>
        )}
      </div>

      {/* Content */}
      <div className={`pt-4 ${isList ? 'flex-1 flex flex-col justify-center' : ''}`}>
        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-1">{product.brand}</p>
        <h3 className="text-[14px] font-medium text-[#222] mb-1.5 leading-snug group-hover:text-[#D1344B] cursor-pointer transition-colors">
          {product.name}
        </h3>
        
        <div className="flex items-center gap-0.5 mb-2">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={12} className="text-gray-200 fill-gray-200" />
          ))}
        </div>

        {isList && (
          <p className="text-sm text-gray-500 mb-6 line-clamp-3 leading-relaxed max-w-2xl">
            A t-shirt is a garment which amalgamates contemporary fashion with your unique style statement. This t-shirt has been designed keeping in mind the latest trends in casual fashion...
          </p>
        )}

        <div className="flex items-center gap-2">
          {product.oldPrice && (
            <span className="text-gray-400 line-through text-[14px] font-medium">${product.oldPrice.toFixed(2)}</span>
          )}
          <span className="text-[#D1344B] font-bold text-[14px]">${product.price.toFixed(2)}</span>
        </div>

        {isList && (
          <button className="mt-6 w-max bg-[#D1344B] text-white px-8 py-3 text-[11px] font-bold uppercase tracking-[2px] hover:bg-black transition-colors">
            {product.type}
          </button>
        )}
      </div>
    </motion.div>
  );
};

const BackpackPage = () => {

const [viewMode, setViewMode] = useState('grid');
  const [isMobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    async function fetchProducts() {
      setLoading(true);
      try {
        const res = await fetch(API_URL);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        const mapped = (data.products || []).map(p => ({
          id: p.id,
          brand: p.brand || '',
          name: p.title || p.name || '',
          price: Number(p.price) || 0,
          oldPrice: p.discountPercentage ? Number((p.price / (1 - p.discountPercentage / 100)).toFixed(2)) : null,
          image: p.thumbnail || (p.images && p.images[0]) || '',
          rating: p.rating || 0,
          discount: p.discountPercentage ? `-${Math.round(p.discountPercentage)}%` : null,
          type: 'ADD TO CART'
        }));
        if (!cancelled) setProducts(mapped);
      } catch (err) {
        if (!cancelled) setError(err.message || 'Failed to load');
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    fetchProducts();
    return () => { cancelled = true; };
  }, []);

  return (
    <>
    <Navbar/>
    
    
      <div className="bg-white min-h-screen font-sans">
      {/* Category Header */}
      <header className="py-12 bg-[#f8f8f8] text-center border-b border-gray-100">
        <h1 className="text-2xl md:text-3xl font-medium text-[#222] mb-1">Casual Backpack</h1>
        <p className="text-[12px] text-gray-400">Home</p>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row justify-between items-center mb-10 gap-4 border-b pb-6">
          <div className="flex items-center gap-6">
            <button 
              onClick={() => setMobileFilterOpen(true)}
              className="lg:hidden flex items-center gap-2 text-xs font-bold uppercase border px-4 py-2"
            >
              <SlidersHorizontal size={14} /> Filter
            </button>
            <div className="hidden sm:flex items-center gap-2 text-[13px] text-gray-500">
              Sort by:
              <select className="border-none focus:ring-0 text-[#222] font-medium bg-transparent py-0 cursor-pointer">
                <option>Best selling</option>
                <option>Price: Low to High</option>
                <option>Newest</option>
              </select>
            </div>
          </div>

            <div className="flex items-center gap-6">
            <span className="text-[13px] text-gray-400 font-medium tracking-tight">{loading ? 'Loading...' : `${products.length} Products`}</span>
            <div className="flex items-center border-l pl-6 gap-3">
              <button 
                onClick={() => setViewMode('grid')}
                className={`transition-colors ${viewMode === 'grid' ? 'text-[#D1344B]' : 'text-gray-300'}`}
              >
                <LayoutGrid size={20} />
              </button>
              <button 
                onClick={() => setViewMode('list')}
                className={`transition-colors ${viewMode === 'list' ? 'text-[#D1344B]' : 'text-gray-300'}`}
              >
                <List size={22} />
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          {error && (
            <div className="w-full text-red-500 mb-4">Error: {error}</div>
          )}
          {/* Sidebar - Desktop */}
          <aside className="hidden lg:block w-[260px] shrink-0">
            <h2 className="text-[16px] font-bold mb-6 text-[#222]">Filter:</h2>
            
            <FilterSection title="Availability">
              <label className="flex items-center gap-3 text-[13px] text-gray-600 cursor-pointer hover:text-[#D1344B]">
                <input type="checkbox" className="w-4 h-4 border-gray-300 text-[#D1344B] focus:ring-0 rounded-sm" />
                In stock (6)
              </label>
              <label className="flex items-center gap-3 text-[13px] text-gray-600 cursor-pointer hover:text-[#D1344B]">
                <input type="checkbox" className="w-4 h-4 border-gray-300 text-[#D1344B] focus:ring-0 rounded-sm" />
                Out of stock (1)
              </label>
            </FilterSection>

            <FilterSection title="Price">
              <p className="text-[12px] text-gray-400 mb-4 tracking-tight">The highest price is $89.00</p>
              <div className="flex items-center gap-2">
                <div className="relative flex-1">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs">$</span>
                  <input type="number" placeholder="From" className="w-full pl-7 pr-2 py-2 border border-gray-200 text-sm focus:border-[#D1344B] outline-none" />
                </div>
                <div className="relative flex-1">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xs">$</span>
                  <input type="number" placeholder="To" className="w-full pl-7 pr-2 py-2 border border-gray-200 text-sm focus:border-[#D1344B] outline-none" />
                </div>
              </div>
            </FilterSection>

            <FilterSection title="Color">
              <div className="flex flex-wrap gap-2.5">
                {['black', '#D1344B', 'green'].map((c, i) => (
                  <button 
                    key={i} 
                    style={{ backgroundColor: c }} 
                    className="w-6 h-6 rounded-full border border-gray-100 hover:scale-110 transition-transform shadow-sm"
                  />
                ))}
              </div>
            </FilterSection>

            <FilterSection title="Size">
              {['Small (3)', 'Medium (3)', 'Large (2)', 'Extra Large (1)'].map((s) => (
                <label key={s} className="flex items-center gap-3 text-[13px] text-gray-600 cursor-pointer hover:text-[#D1344B]">
                  <input type="checkbox" className="w-4 h-4 border-gray-300 text-[#D1344B] focus:ring-0 rounded-sm" />
                  {s}
                </label>
              ))}
            </FilterSection>

            <FilterSection title="Brand">
              {['Allen Solly (1)', "Levi's (2)", 'Liverpool (2)', 'Wrangler (1)'].map((b) => (
                <label key={b} className="flex items-center gap-3 text-[13px] text-gray-600 cursor-pointer hover:text-[#D1344B]">
                  <input type="checkbox" className="w-4 h-4 border-gray-300 text-[#D1344B] focus:ring-0 rounded-sm" />
                  {b}
                </label>
              ))}
            </FilterSection>
          </aside>

          {/* Product Feed */}
          <div className="flex-1">
            <div className={`grid gap-x-8 gap-y-12 ${viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'}`}>
              {products.map(product => (
                <ProductCard key={product.id} product={product} viewMode={viewMode} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Sidebar - Drawer Style */}
      <AnimatePresence>
        {isMobileFilterOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setMobileFilterOpen(false)}
              className="fixed inset-0 bg-black/50 z-[100] lg:hidden"
            />
            <motion.div 
              initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }}
              transition={{ type: 'tween' }}
              className="fixed inset-y-0 left-0 w-[280px] bg-white z-[110] p-6 overflow-y-auto lg:hidden"
            >
              <div className="flex justify-between items-center mb-8 pb-4 border-b">
                <h2 className="text-xl font-bold">Filters</h2>
                <button onClick={() => setMobileFilterOpen(false)}><X size={24} /></button>
              </div>
              <div className="space-y-6">
                <p className="text-sm font-bold uppercase tracking-widest text-gray-400">Categories & Filters</p>
                {/* ... filters would be repeated here ... */}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
    
    <Newsletter/>
    
    
    
    <Footer/>
    
    </>
  );
};

export default BackpackPage;