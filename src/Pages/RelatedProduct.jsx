import React, { useState, useEffect } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import { Heart, RefreshCw, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const defaultRelatedProducts = [
  {
    id: 1,
    brand: 'PUMA',
    name: 'Lizoleor Slip On Block Sandal Women Pointed Toe',
    price: 12.00,
    oldPrice: 14.00,
    discount: '-14%',
    image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=500&q=80',
    rating: 0,
  },
  {
    id: 2,
    brand: 'WRANGLER',
    name: 'NOTWILD Beanies for Boys and Girls Double Layer for Winter...',
    price: 34.00,
    oldPrice: null,
    image: 'https://images.unsplash.com/photo-1576871337622-98d48d390e49?w=500&q=80',
    rating: 0,
  },
  {
    id: 3,
    brand: 'LIVERPOOL',
    name: "Emporio Armani Men's Grey Box Multi Logo Sweatshirt",
    price: 89.00,
    oldPrice: null,
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500&q=80',
    rating: 0,
  },
  {
    id: 4,
    brand: "LEVI'S",
    name: "LookbookStore Women's Distressed Jeans Ripped Denim Shorts, Sodali...",
    price: 25.00,
    oldPrice: null,
    image: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=500&q=80',
    rating: 0,
  },
  {
    id: 5,
    brand: 'PUMA',
    name: 'Classic Leather Handbag - Limited Edition',
    price: 45.00,
    oldPrice: 60.00,
    discount: '-25%',
    image: 'https://images.unsplash.com/photo-1584917033904-493bb3ce3fe1?w=500&q=80',
    rating: 0,
  }
];

const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const handleAddToCart = (e) => {
    e.stopPropagation();
    try {
      const existing = JSON.parse(localStorage.getItem('cart') || '[]');
      const found = existing.find(i => i.id === product.id);
      if (found) {
        found.quantity = (found.quantity || 1) + 1;
      } else {
        existing.push({
          id: product.id,
          title: product.name,
          price: product.price,
          image: product.image || '',
          quantity: 1
        });
      }
      localStorage.setItem('cart', JSON.stringify(existing));
      try { window.dispatchEvent(new Event('cartUpdated')); } catch (e) {}
      try { toast.success('Added to cart'); } catch (e) {}
      navigate('/cart');
    } catch (err) {
      try { toast.error('Failed to add to cart'); } catch (e) {}
    }
  };

  return (
    <div className="group relative flex flex-col bg-white p-2">
      {/* Image Container */}
      <div className="relative aspect-square bg-[#f6f6f6] overflow-hidden">
        {/* Discount Badge */}
        {product.discount && (
          <span className="absolute top-3 left-3 z-10 bg-[#D1344B] text-white text-[10px] font-bold w-9 h-9 flex items-center justify-center rounded-full">
            {product.discount}
          </span>
        )}

        {/* Hover Actions (Icons) */}
        <div className="absolute top-3 right-3 z-20 flex flex-col gap-2 opacity-0 group-hover:opacity-100 translate-x-4 group-hover:translate-x-0 transition-all duration-300">
          <button className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm hover:bg-[#D1344B] hover:text-white transition-colors">
            <Heart size={16} />
          </button>
          <button className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-sm hover:bg-[#D1344B] hover:text-white transition-colors">
            <RefreshCw size={14} />
          </button>
        </div>

        {/* Main Product Image */}
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500"
        />

        {/* Slide-up Add to Cart Button */}
        <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-30">
          <button onClick={handleAddToCart} className="w-full bg-[#D1344B] text-white py-3 text-[11px] font-bold uppercase tracking-widest">
            Add to Cart
          </button>
        </div>
      </div>

      {/* Product Details */}
      <div className="mt-4 flex flex-col">
        <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest mb-1">
          {product.brand}
        </span>
        <h3 className="text-[13px] font-medium text-[#222] leading-snug h-10 line-clamp-2 hover:text-[#D1344B] transition-colors cursor-pointer">
          {product.name}
        </h3>
        
        {/* Rating Stars */}
        <div className="flex items-center gap-0.5 my-2">
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={12} className="text-gray-200 fill-gray-200" />
          ))}
        </div>

        {/* Pricing */}
        <div className="flex items-center gap-2">
          {product.oldPrice && (
            <span className="text-gray-400 line-through text-[13px]">
              ${product.oldPrice.toFixed(2)}
            </span>
          )}
          <span className={`font-bold text-[13px] ${product.oldPrice ? 'text-[#D1344B]' : 'text-[#D1344B]'}`}>
            ${product.price.toFixed(2)}
          </span>
        </div>
      </div>
    </div>
  );
};

const RelatedProducts = () => {
  const [products, setProducts] = useState(defaultRelatedProducts);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    fetch('https://dummyjson.com/products')
      .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then(data => {
        if (cancelled) return;
        const mapped = (data.products || []).slice(0, 12).map(p => ({
          id: p.id,
          brand: p.brand || '',
          name: p.title || '',
          price: Number(p.price) || 0,
          oldPrice: p.discountPercentage ? Number((p.price / (1 - p.discountPercentage / 100)).toFixed(2)) : null,
          discount: p.discountPercentage ? `-${Math.round(p.discountPercentage)}%` : null,
          image: p.thumbnail || (p.images && p.images[0]) || '',
          rating: p.rating || 0,
        }));
        setProducts(mapped.length ? mapped : defaultRelatedProducts);
      })
      .catch(err => {
        if (cancelled) return;
        console.error('Failed to load related products:', err);
        setError(err.message || 'Failed to load related products');
      })
      .finally(() => { if (!cancelled) setLoading(false); });

    return () => { cancelled = true; };
  }, []);

  return (
    <section className="py-16 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <h2 className="text-center text-2xl md:text-3xl font-medium text-[#222] mb-12">
          You May Also Like
        </h2>

        {/* Loading / Error */}
        {loading && (
          <div className="text-center mb-6 text-gray-500">Loading related products...</div>
        )}
        {error && (
          <div className="text-center mb-6 text-red-500">{error}</div>
        )}

        {/* Swiper Slider */}
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={20}
          slidesPerView={1}
          autoplay={{ delay: 3000, disableOnInteraction: false }}
          breakpoints={{
            // Android/iOS Small
            320: {
              slidesPerView: 1.2,
              spaceBetween: 15,
            },
            // Tablets
            640: {
              slidesPerView: 2.2,
              spaceBetween: 20,
            },
            // Laptops
            1024: {
              slidesPerView: 4,
              spaceBetween: 25,
            },
          }}
          className="pb-12"
        >
          {products.map((product) => (
            <SwiperSlide key={product.id}>
              <ProductCard product={product} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default RelatedProducts;