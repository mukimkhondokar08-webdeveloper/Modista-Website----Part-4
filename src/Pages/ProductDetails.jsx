import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  AiOutlineHeart, 
  AiOutlineRetweet, 
  AiOutlineMinus, 
  AiOutlinePlus,
  AiOutlineEye,
  AiOutlineShareAlt
} from 'react-icons/ai';
import { HiOutlineShoppingBag } from 'react-icons/hi';
import { IoIosArrowDown } from 'react-icons/io';
import { TbTruckDelivery, TbRulerMeasure } from 'react-icons/tb';
import { PiCoatHangerLight } from 'react-icons/pi';
import { MdOutlineWash } from 'react-icons/md';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const ProductDetails = () => {
  const [quantity, setQuantity] = useState(1);
  const [selectedImg, setSelectedImg] = useState(0);
  const [openAccordion, setOpenAccordion] = useState(null);

  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [cartCount, setCartCount] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProduct = async () => {
      const pid = id || '1';
      setLoading(true);
      try {
        const res = await fetch(`https://dummyjson.com/products/${pid}`);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        setProduct(data);
      } catch (err) {
        setError(err.message || 'Failed to load product');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  // Fetch cart data and compute total quantity
  useEffect(() => {
    let mounted = true;
    fetch('https://dummyjson.com/carts/1')
      .then(res => res.json())
      .then(data => {
        if (!mounted) return;
        console.log('Cart data:', data);
        const products = Array.isArray(data.products) ? data.products : [];
        const totalItems = products.reduce((sum, p) => sum + (p.quantity || 0), 0);
        setCartCount(totalItems);
      })
      .catch(err => {
        if (!mounted) return;
        console.error('Failed to fetch cart:', err);
        setCartCount(0);
      });
    return () => { mounted = false; };
  }, []);

  const toggleAccordion = (id) => {
    setOpenAccordion(openAccordion === id ? null : id);
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center">Loading product...</div>;
  if (error) return <div className="min-h-screen flex items-center justify-center text-red-500">{error}</div>;
  if (!product) return null;

  return (
    <div className="min-h-screen bg-white font-sans text-[#444444] pb-20">
      {/* Breadcrumbs */}
      <nav className="py-8 text-center text-xs md:text-sm text-gray-500 border-b border-gray-100">
        Home / {product.title}
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* LEFT: Image Gallery */}
          <div className="lg:col-span-7 flex flex-col-reverse md:flex-row gap-4">
            {/* Thumbnails */}
            <div className="flex md:flex-col gap-3 w-full md:w-20 overflow-x-auto md:overflow-visible">
              {product.images.map((img, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ scale: 1.05 }}
                  onClick={() => setSelectedImg(idx)}
                  className={`cursor-pointer border-2 min-w-[80px] md:min-w-0 ${
                    selectedImg === idx ? 'border-[#d23f57]' : 'border-transparent'
                  }`}
                >
                  <img src={img} alt="thumb" className="w-full h-24 object-cover" />
                </motion.div>
              ))}
            </div>

            {/* Main Image */}
            <div className="flex-1 bg-[#f9f9f9] relative overflow-hidden group">
              <motion.img
                key={selectedImg}
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4 }}
                src={product.images[selectedImg]}
                alt="Main product"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform"
              />
            </div>
          </div>

          {/* RIGHT: Product Details */}
          <div className="lg:col-span-5 space-y-6">
            <h1 className="text-2xl md:text-3xl font-medium text-black leading-tight">
              {product.title}
            </h1>

            <div className="text-[#d23f57] text-2xl font-bold">
              ${Number(product.price).toFixed(2)}
            </div>

            <p className="text-sm leading-relaxed text-gray-600">
              {product.description}
            </p>

            {/* Live View & Stock */}
            <div className="space-y-3 py-4 border-y border-gray-100">
              <div className="flex items-center gap-2 text-sm italic">
                <AiOutlineEye size={18} />
                <span>15 people are viewing this right now</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <span className="text-gray-500 font-semibold">Availability :</span>
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-green-500"></span>
                  {product.stock ?? '—'} in stock
                </span>
              </div>
            </div>

            {/* Quantity & Actions */}
            <div className="space-y-4">
              <p className="text-xs font-bold uppercase tracking-wider text-black">Quantity</p>
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center border border-gray-300 rounded">
                  <button 
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-3 hover:text-[#d23f57] transition-colors"
                  >
                    <AiOutlineMinus size={14} />
                  </button>
                  <span className="w-12 text-center text-sm font-semibold">{quantity}</span>
                  <button 
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-3 hover:text-[#d23f57] transition-colors"
                  >
                    <AiOutlinePlus size={14} />
                  </button>
                </div>

                <motion.button
                  whileHover={{ backgroundColor: '#000' }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    try {
                      const existing = JSON.parse(localStorage.getItem('cart') || '[]');
                      const found = existing.find(i => i.id === product.id);
                      if (found) {
                        found.quantity = (found.quantity || 1) + quantity;
                      } else {
                        existing.push({
                          id: product.id,
                          title: product.title,
                          price: product.price,
                          image: (product.images && product.images[0]) || '',
                          quantity: quantity
                        });
                      }
                      localStorage.setItem('cart', JSON.stringify(existing));
                      try { window.dispatchEvent(new Event('cartUpdated')); } catch (e) {}
                      toast.success('Added to cart');
                      // navigate to cart page
                      navigate('/cart');
                    } catch (err) {
                      toast.error('Failed to add to cart');
                    }
                  }}
                  className="flex-1 bg-[#d23f57] text-white h-[50px] font-semibold uppercase text-xs tracking-widest transition-colors flex items-center justify-center gap-2"
                >
                  Add to Cart
                </motion.button>
              </div>

              <motion.button
                whileHover={{ backgroundColor: '#d23f57', color: '#fff', borderColor: '#d23f57' }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  try {
                    const item = {
                      id: product.id,
                      title: product.title,
                      price: product.price,
                      image: (product.images && product.images[0]) || '',
                      quantity
                    };
                    localStorage.setItem('buynowItem', JSON.stringify(item));
                    toast.success('Proceeding to checkout');
                    navigate('/buynow');
                  } catch (err) {
                    toast.error('Failed to proceed to checkout');
                  }
                }}
                className="w-full h-[50px] border border-black text-black font-semibold uppercase text-xs tracking-widest transition-all"
              >
                Buy It Now
              </motion.button>
            </div>

            {/* Wishlist & Compare */}
            <div className="flex gap-6 py-2 border-b border-gray-100">
              <button className="flex items-center gap-2 text-sm hover:text-[#d23f57] transition-colors">
                <AiOutlineHeart size={18} /> Wishlist
              </button>
              <button className="flex items-center gap-2 text-sm hover:text-[#d23f57] transition-colors">
                <AiOutlineRetweet size={18} /> Compare
              </button>
            </div>

            {/* Meta Data */}
            <div className="space-y-2 text-sm">
              <p><span className="font-bold text-black uppercase text-[11px]">SKU:</span> {product.id}</p>
              <p><span className="font-bold text-black uppercase text-[11px]">Vendor:</span> {product.brand}</p>
              <p><span className="font-bold text-black uppercase text-[11px]">Category:</span> {product.category}</p>
              <p><span className="font-bold text-black uppercase text-[11px]">Tags:</span> {Array.isArray(product.tags) ? product.tags.join(', ') : (product.tags || '')}</p>
            </div>

            {/* Accordions */}
            <div className="pt-6">
              {[
                { id: 1, title: 'Shipping & Returns', icon: <TbTruckDelivery /> },
                { id: 2, title: 'Materials', icon: <PiCoatHangerLight /> },
                { id: 3, title: 'Size Chart', icon: <TbRulerMeasure /> },
                { id: 4, title: 'Care Instructions', icon: <MdOutlineWash /> }
              ].map((item) => (
                <div key={item.id} className="border-b border-gray-100 overflow-hidden">
                  <button 
                    onClick={() => toggleAccordion(item.id)}
                    className="w-full py-4 flex items-center justify-between text-sm font-semibold text-black hover:text-[#d23f57] transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{item.icon}</span>
                      {item.title}
                    </div>
                    <motion.span animate={{ rotate: openAccordion === item.id ? 180 : 0 }}>
                      <IoIosArrowDown />
                    </motion.span>
                  </button>
                  <AnimatePresence>
                    {openAccordion === item.id && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="pb-4 text-sm text-gray-500 px-8"
                      >
                        Free shipping on orders over $100. Returns available within 30 days.
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>

            {/* Share */}
            <button className="flex items-center gap-2 text-sm font-semibold hover:text-[#d23f57] pt-4">
              <AiOutlineShareAlt size={18} /> Share
            </button>

          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;