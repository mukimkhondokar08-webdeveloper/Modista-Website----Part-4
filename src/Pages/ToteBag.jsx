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
import Newsletter from '../Components/Newsletter';
import Footer from '../Components/Footer';
import { useNavigate } from 'react-router-dom';

// Products will be fetched from the dummyjson search API inside the component

const FilterSection = ({ title, children }) => {
  const [isOpen, setIsOpen] = useState(true);
  return (
    <div className="border-b border-gray-100 py-5">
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
            <div className="pt-4 space-y-3">{children}</div>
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
      className={`group ${isList ? 'flex flex-col md:flex-row gap-8 border-b pb-8' : 'flex flex-col'}`}
    >
      {/* Image Wrapper */}
      <div className={`relative bg-[#f7f7f7] overflow-hidden ${isList ? 'w-full md:w-[300px] shrink-0' : 'w-full aspect-[3/4]'}`}>
        {product.discount && (
          <span className="absolute top-3 left-3 z-10 bg-[#D1344B] text-white text-[10px] font-bold px-2 py-1 rounded-full">
            {product.discount}
          </span>
        )}

        {/* Hover Icons */}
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
          className="w-full h-full object-cover mix-blend-multiply group-hover:scale-110 transition-transform duration-700" 
        />

        {/* Action Button - Only for Grid (matches image) */}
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
        <h3 className="text-[14px] font-medium text-[#222] mb-2 leading-snug hover:text-[#D1344B] cursor-pointer transition-colors">
          {product.name}
        </h3>
        
        <div className="flex items-center gap-0.5 mb-2">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={12} className="text-gray-200 fill-gray-200" />
          ))}
        </div>

        {isList && (
          <p className="text-sm text-gray-500 mb-6 line-clamp-3 leading-relaxed">
            A t-shirt is a garment which amalgamates contemporary fashion with your unique style statement. This t-shirt has been designed keeping in mind the latest trends in casual fashion...
          </p>
        )}

        <div className="flex items-center gap-2">
          {product.oldPrice && (
            <span className="text-gray-400 line-through text-[14px]">${product.oldPrice.toFixed(2)}</span>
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

const ToteBag = () => {
  const [viewMode, setViewMode] = useState('grid');
  const [mobileSidebar, setMobileSidebar] = useState(false);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const res = await fetch('https://dummyjson.com/products/search?q=bag');
        if (!res.ok) throw new Error('Network response was not ok');
        const data = await res.json();
        if (!mounted) return;
        const mapped = (data.products || []).map(p => ({
          id: p.id,
          brand: p.brand || 'Brand',
          name: p.title || p.name,
          price: Number(p.price) || 0,
          oldPrice: null,
          image: p.thumbnail || (p.images && p.images[0]) || '',
          rating: p.rating || 0,
          discount: p.discountPercentage ? `-${Math.round(p.discountPercentage)}%` : null,
          type: 'ADD TO CART'
        }));
        setProducts(mapped);
      } catch (err) {
        if (!mounted) return;
        setError(err.message || 'Failed to load products');
      } finally {
        if (!mounted) return;
        setLoading(false);
      }
    };

    fetchProducts();
    return () => { mounted = false };
  }, []);

  return (
<>
<Navbar/>

    <div className="bg-white min-h-screen">
      {/* Category Header */}
      <header className="py-12 bg-[#fcfcfc] text-center border-b border-gray-100">
        <h1 className="text-3xl font-medium text-[#222] mb-2">Tote Bags</h1>
        <div className="flex items-center justify-center gap-2 text-[12px] text-gray-400">
          <span className="hover:text-[#D1344B] cursor-pointer">Home</span>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row justify-between items-center mb-10 gap-4 border-b pb-6">
          <div className="flex items-center gap-6">
            <button 
              onClick={() => setMobileSidebar(true)}
              className="lg:hidden flex items-center gap-2 text-xs font-bold uppercase tracking-wider border px-4 py-2 hover:bg-black hover:text-white transition-colors"
            >
              <SlidersHorizontal size={14} /> Filters
            </button>
            <div className="hidden sm:flex items-center gap-2 text-[13px] text-gray-500">
              Sort by:
              <select className="border-none focus:ring-0 text-[#222] font-medium bg-transparent py-0">
                <option>Best selling</option>
                <option>Price: Low to High</option>
                <option>Alphabetically: A-Z</option>
              </select>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <span className="text-[13px] text-gray-400 font-medium">{loading ? 'Loading...' : `${products.length} Products`}</span>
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
          {/* Sidebar - Desktop */}
          <aside className="hidden lg:block w-[260px] shrink-0">
            <h2 className="text-lg font-bold mb-6 text-[#222]">Filter:</h2>
            
            <FilterSection title="Availability">
              <label className="flex items-center gap-3 text-[13px] text-gray-600 cursor-pointer group">
                <input type="checkbox" className="w-4 h-4 border-gray-300 text-[#D1344B] focus:ring-0" />
                <span className="group-hover:text-[#D1344B]">In stock (6)</span>
              </label>
              <label className="flex items-center gap-3 text-[13px] text-gray-400 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 border-gray-100" disabled />
                Out of stock (0)
              </label>
            </FilterSection>

            <FilterSection title="Price">
              <p className="text-[12px] text-gray-400 mb-4 tracking-tight">The highest price is $50.00</p>
              <div className="flex items-center gap-2">
                <div className="relative flex-1">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">$</span>
                  <input type="number" placeholder="From" className="w-full pl-7 pr-2 py-2.5 border border-gray-200 text-sm focus:border-[#D1344B] outline-none transition-colors" />
                </div>
                <div className="relative flex-1">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">$</span>
                  <input type="number" placeholder="To" className="w-full pl-7 pr-2 py-2.5 border border-gray-200 text-sm focus:border-[#D1344B] outline-none transition-colors" />
                </div>
              </div>
            </FilterSection>

            <FilterSection title="Color">
              <div className="flex flex-wrap gap-2.5">
                {['black', '#D1344B', '#90A17D', '#9ED5C5', '#82C3EC', 'white'].map((c, i) => (
                  <button 
                    key={i} 
                    style={{ backgroundColor: c }} 
                    className={`w-6 h-6 rounded-full border ${c === 'white' ? 'border-gray-200' : 'border-transparent'} hover:scale-110 transition-transform`}
                  />
                ))}
              </div>
            </FilterSection>

            <FilterSection title="Size">
              {['Small (2)', 'Medium (1)', 'Large (1)', 'Extra Large (2)'].map((s) => (
                <label key={s} className="flex items-center gap-3 text-[13px] text-gray-600 cursor-pointer group">
                  <input type="checkbox" className="w-4 h-4 border-gray-300 text-[#D1344B] focus:ring-0" />
                  <span className="group-hover:text-[#D1344B]">{s}</span>
                </label>
              ))}
            </FilterSection>
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            {loading ? (
              <div className="py-12 text-center text-gray-500">Loading products...</div>
            ) : error ? (
              <div className="py-12 text-center text-red-500">{error}</div>
            ) : (
              <div className={`grid gap-x-8 gap-y-12 ${viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'}`}>
                {products.map(product => (
                  <ProductCard key={product.id} product={product} viewMode={viewMode} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {mobileSidebar && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setMobileSidebar(false)}
              className="fixed inset-0 bg-black/40 z-[60] lg:hidden"
            />
            <motion.div 
              initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }}
              transition={{ type: 'tween' }}
              className="fixed inset-y-0 left-0 w-[300px] bg-white z-[70] p-6 overflow-y-auto lg:hidden"
            >
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-xl font-bold">Filters</h2>
                <button onClick={() => setMobileSidebar(false)}><X size={24} /></button>
              </div>
              {/* Sidebar Content replicated here for mobile */}
              <div className="pb-20">
                <p className="text-sm text-gray-500 italic">Filter components here...</p>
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

export default ToteBag;