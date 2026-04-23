import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  LayoutGrid, 
  List, 
  ChevronDown, 
  ChevronRight, 
  Star, 
  Heart, 
  RefreshCw,
  Search,
  Menu,
  X,
  ChevronLeft
} from 'lucide-react';
import { toast } from 'react-toastify';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '../Components/Navbar';
import Newsletter from '../Components/Newsletter';
import Footer from '../Components/Footer';
import { HiEye } from 'react-icons/hi';

// Products will be loaded from DummyJSON API

const FilterSection = ({ title, children, defaultOpen = true }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-gray-200 py-4">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full text-sm font-bold uppercase tracking-wider mb-2"
      >
        {title}
        {isOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            {children}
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
      className={`group relative flex ${isList ? 'flex-row gap-6 border-b pb-6' : 'flex-col'} mb-4`}
    >
      {/* Image Container */}
      <div className={`relative overflow-hidden bg-gray-100 ${isList ? 'w-1/3' : 'w-full aspect-[3/4]'}`}>
        {product.discount && (
          <span className="absolute top-2 left-2 z-10 bg-rose-500 text-white text-[10px] font-bold px-2 py-1 rounded-full">
            {product.discount}
          </span>
        )}
        
        {/* Hover Actions */}
        <div className="absolute top-2 right-2 z-10 flex flex-col gap-2 translate-x-12 group-hover:translate-x-0 transition-transform duration-300">
          <button
            onClick={(e) => {
              e.stopPropagation();
              let wasAdded = false;
              try {
                const existing = JSON.parse(localStorage.getItem('wishlist') || '[]');
                if (!existing.find(p => p.id === product.id)) {
                  existing.push({
                    id: product.id,
                    brand: product.brand,
                    name: product.name,
                    price: product.price,
                    oldPrice: product.oldPrice,
                    image: product.image
                  });
                  localStorage.setItem('wishlist', JSON.stringify(existing));
                  wasAdded = true;
                }
              } catch (err) {
                localStorage.setItem('wishlist', JSON.stringify([{ id: product.id, brand: product.brand, name: product.name, price: product.price, oldPrice: product.oldPrice, image: product.image }]));
                wasAdded = true;
              }
              try { window.dispatchEvent(new Event('wishlistUpdated')); } catch (e) {}
              if (wasAdded) {
                toast.success('Added to wishlist');
              } else {
                toast.info('Already in wishlist');
              }
              // Delay navigation slightly so the toast is visible before route change
              setTimeout(() => navigate('/wishlist'), 600);
            }}
            className="p-2 bg-white rounded-full shadow-md hover:bg-rose-500 hover:text-white transition-colors"
          >
            <Heart size={16} />
          </button>

          <button
            onClick={(e) => { e.stopPropagation(); navigate(`/product/${product.id}`); }}
            className="p-2 bg-white rounded-full shadow-md hover:bg-rose-500 hover:text-white transition-colors"
          >
            <HiEye size={16} />
          </button>
        </div>

        <img 
          src={product.image} 
          alt={product.name} 
          onClick={() => navigate(`/product/${product.id}`)}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 cursor-pointer"
        />

        {/* Add to Cart Overlay */}
        {!isList && (
          <a href={`/product/${product.id}`} className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
            <button className="w-full bg-rose-600 text-white py-3 text-xs font-bold uppercase tracking-widest hover:bg-black transition-colors">
              Add to Cart
            </button>
          </a>
        )}
      </div>

      {/* Content */}
      <div className={`py-4 ${isList ? 'w-2/3 flex flex-col justify-center' : ''}`}>
        <p className="text-[10px] text-gray-500 font-bold uppercase mb-1">{product.brand}</p>
        <h3 className="text-sm font-medium text-gray-800 mb-2 group-hover:text-rose-600 transition-colors">
          {product.name}
        </h3>
        
        <div className="flex items-center gap-1 mb-2">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={12} fill={i < product.rating ? "#FFC107" : "none"} stroke={i < product.rating ? "#FFC107" : "#CBD5E1"} />
          ))}
        </div>

        {isList && <p className="text-sm text-gray-500 mb-4 line-clamp-2">We make sure our apparels are crafted under our watchful eyes, with premium quality...</p>}

        <div className="flex items-center gap-2">
          <span className="text-rose-600 font-bold">${product.price.toFixed(2)}</span>
          {product.oldPrice && (
            <span className="text-gray-400 line-through text-sm">${product.oldPrice.toFixed(2)}</span>
          )}
        </div>

        {isList && (
          <button className="mt-4 w-max bg-rose-600 text-white px-6 py-2 text-xs font-bold uppercase hover:bg-black transition-colors">
            Add to Cart
          </button>
        )}
      </div>
    </motion.div>
  );
};

const shopPage = () => {
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize] = useState(10);
  const [total, setTotal] = useState(0);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    setError(null);
    const skip = (currentPage - 1) * pageSize;
    // Request only the fields we need to reduce payload
    const select = 'title,price,images,brand,rating,discountPercentage';
    fetch(`https://dummyjson.com/products?limit=${pageSize}&skip=${skip}&select=${select}`)
      .then(res => res.json())
      .then(data => {
        if (!mounted) return;
        const mapped = (data.products || []).map(p => ({
          id: p.id,
          brand: p.brand || '',
          name: p.title || p.name || '',
          price: p.price || 0,
          oldPrice: p.discountPercentage ? Math.round(p.price / (1 - p.discountPercentage / 100)) : null,
          image: (p.images && p.images[0]) || '',
          rating: Math.round(p.rating || 0),
          discount: p.discountPercentage ? `-${Math.round(p.discountPercentage)}%` : null,
        }));
        setProducts(mapped);
        if (typeof data.total === 'number') setTotal(data.total);
        setLoading(false);
      })
      .catch(err => {
        if (!mounted) return;
        setError(err.message || 'Failed to load products');
        setLoading(false);
      });
    return () => { mounted = false; };
  }, [currentPage, pageSize]);

  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  return (
    <>
    <Navbar/>
    

     <div className="bg-[#F8F8F8] py-12 text-center border-b border-gray-100">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Products</h1>
        <div className="flex items-center justify-center text-xs text-gray-500 gap-2">
          <span className="hover:text-[#D23F57] cursor-pointer">Home</span>
          <span>/</span>
          <span className="text-gray-400">Shop</span>
        </div>
      </div>
    
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 font-sans">
      
      {/* Header / Top Bar */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b pb-4 mb-8 gap-4">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setIsSidebarOpen(true)}
            className="lg:hidden flex items-center gap-2 text-sm font-bold border px-4 py-2"
          >
            <Menu size={18} /> FILTERS
          </button>
          <div className="hidden md:flex items-center gap-2 text-sm text-gray-500">
            Sort by: 
            <select className="border-none font-bold text-black focus:ring-0 cursor-pointer">
              <option>Alphabetically, A-Z</option>
              <option>Price, Low to High</option>
              <option>Date, New to Old</option>
            </select>
          </div>
        </div>

          <div className="flex items-center justify-between w-full md:w-auto gap-6">
          {loading ? (
            <span className="text-sm text-gray-500 font-medium">Loading products...</span>
          ) : (
            <span className="text-sm text-gray-500 font-medium">{products.length} Products</span>
          )}
          <div className="flex items-center border-l pl-6 gap-2">
            <button 
              onClick={() => setViewMode('grid')}
              className={`p-1 ${viewMode === 'grid' ? 'text-rose-600' : 'text-gray-400'}`}
            >
              <LayoutGrid size={20} />
            </button>
            <button 
              onClick={() => setViewMode('list')}
              className={`p-1 ${viewMode === 'list' ? 'text-rose-600' : 'text-gray-400'}`}
            >
              <List size={20} />
            </button>
          </div>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        
        {/* Sidebar - Desktop */}
        <aside className="hidden lg:block w-1/4 space-y-2">
          <h2 className="text-xl font-bold mb-6">Filter:</h2>
          
          <FilterSection title="Availability">
            <div className="space-y-2 text-sm">
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" className="rounded border-gray-300 text-rose-600 focus:ring-rose-500" />
                In stock (20)
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" className="rounded border-gray-300 text-rose-600 focus:ring-rose-500" />
                Out of stock (1)
              </label>
            </div>
          </FilterSection>

          <FilterSection title="Brand">
            <div className="space-y-2 text-sm">
              {['Allen Solly (5)', "Levi's (4)", 'Liverpool (4)', 'PUMA (5)', 'Wrangler (2)'].map(brand => (
                <label key={brand} className="flex items-center gap-3 cursor-pointer">
                  <input type="checkbox" className="rounded border-gray-300 text-rose-600 focus:ring-rose-500" />
                  {brand}
                </label>
              ))}
            </div>
          </FilterSection>
        </aside>

        {/* Mobile Sidebar Overlay */}
        <AnimatePresence>
          {isSidebarOpen && (
            <>
              <motion.div 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                onClick={() => setIsSidebarOpen(false)}
                className="fixed inset-0 bg-black/50 z-40 lg:hidden"
              />
              <motion.div 
                initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }}
                className="fixed inset-y-0 left-0 w-80 bg-white z-50 p-6 overflow-y-auto lg:hidden"
              >
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-bold">Filters</h2>
                  <button onClick={() => setIsSidebarOpen(false)}><X /></button>
                </div>
                {/* Same Filter Content as Desktop */}
                <div className="space-y-6">
                  <p className="text-sm font-medium">Filter content goes here...</p>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* Main Product Grid */}
        <main className="flex-1">
          {loading ? (
            <div className="py-12 text-center text-gray-500">Loading products...</div>
          ) : error ? (
            <div className="py-12 text-center text-red-500">{error}</div>
          ) : (
            <div className={`grid gap-x-6 gap-y-8 ${
              viewMode === 'grid' 
                ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' 
                : 'grid-cols-1'
            }`}>
              {products.map(product => (
                <ProductCard key={product.id} product={product} viewMode={viewMode} />
              ))}
            </div>
          )}

          {/* Pagination */}
          <div className="flex justify-center items-center mt-12 gap-2">
            <button
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className={`w-10 h-10 flex items-center justify-center border hover:bg-gray-50 transition-colors ${currentPage === 1 ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              <ChevronLeft size={18} />
            </button>

            {Array.from({ length: totalPages }).map((_, i) => {
              const page = i + 1;
              return (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`w-10 h-10 flex items-center justify-center border transition-colors ${currentPage === page ? 'bg-rose-600 text-white font-bold' : 'hover:bg-gray-50'}`}
                >
                  {page}
                </button>
              );
            })}

            <button
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className={`w-10 h-10 flex items-center justify-center border hover:bg-gray-50 transition-colors ${currentPage === totalPages ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </main>
      </div>
    </div>
    
    <Newsletter/>
    
    
    <Footer/>
    
    
    
    </>
  );
}

export default shopPage;