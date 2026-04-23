import React, { useState, useEffect } from 'react';
import { 
  Search, 
  HelpCircle, 
  Lock, 
  ChevronDown, 
  Info,
  CreditCard
} from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';

const CheckoutInput = ({ label, placeholder, type = "text", icon: Icon, className = "" }) => (
  <div className={`relative w-full ${className}`}>
    <input
      type={type}
      placeholder={placeholder}
      className="w-full px-3 pt-4 pb-1 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none transition-all text-sm peer placeholder-transparent"
    />
    <label className="absolute left-3 top-1 text-[10px] text-gray-500 uppercase font-semibold transition-all peer-placeholder-shown:text-sm peer-placeholder-shown:top-3 peer-focus:top-1 peer-focus:text-[10px]">
      {label}
    </label>
    {Icon && <Icon size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />}
  </div>
);

const BuyNowPage = () => {
  const [saveInfo, setSaveInfo] = useState(false);
  const [buynowItem, setBuynowItem] = useState(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem('buynowItem');
      if (raw) {
        const parsed = JSON.parse(raw);
        setBuynowItem(parsed);
      }
    } catch (err) {
      console.error('Failed to load buynow item', err);
    }
  }, []);

  return (
    <div className="min-h-screen bg-white font-sans text-[#333]">
      <div className="max-w-[1100px] mx-auto flex flex-col lg:flex-row">
        
        {/* Left Side: Form Information */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex-1 p-6 lg:p-12 lg:border-r border-gray-200"
        >
          {/* Contact Section */}
          <section className="mb-8">
            <div className="flex justify-between items-center mb-3">
              <h2 className="text-lg font-semibold">Contact</h2>
              <button className="text-blue-600 text-sm hover:underline">Sign in</button>
            </div>
            <div className="relative">
              <input
                type="text"
                placeholder="Email or mobile phone number"
                className="w-full p-3 border-2 border-blue-600 rounded-lg outline-none text-sm"
              />
            </div>
          </section>

          {/* Delivery Section */}
          <section className="mb-8">
            <h2 className="text-lg font-semibold mb-3">Delivery</h2>
            <div className="space-y-3">
              <div className="relative">
                <select className="w-full p-3 pt-5 pb-2 border border-gray-300 rounded-md appearance-none text-sm outline-none">
                  <option>United States</option>
                </select>
                <label className="absolute left-3 top-1 text-[10px] text-gray-500 font-bold">Country/Region</label>
                <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <CheckoutInput label="First name (optional)" placeholder="First name (optional)" />
                <CheckoutInput label="Last name" placeholder="Last name" />
              </div>

              <CheckoutInput label="Address" placeholder="Address" icon={Search} />
              
              <CheckoutInput label="Apartment, suite, etc. (optional)" placeholder="Apartment, suite, etc. (optional)" />

              <div className="grid grid-cols-3 gap-3">
                <CheckoutInput label="City" placeholder="City" />
                <div className="relative">
                  <select className="w-full p-3 pt-5 pb-2 border border-gray-300 rounded-md appearance-none text-sm outline-none">
                    <option>State</option>
                  </select>
                  <label className="absolute left-3 top-1 text-[10px] text-gray-500 font-bold">State</label>
                  <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
                </div>
                <CheckoutInput label="ZIP code" placeholder="ZIP code" />
              </div>

              <label className="flex items-center gap-2 cursor-pointer mt-4">
                <input 
                  type="checkbox" 
                  checked={saveInfo}
                  onChange={() => setSaveInfo(!saveInfo)}
                  className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-0" 
                />
                <span className="text-sm">Save this information for next time</span>
              </label>
            </div>
          </section>

          {/* Shipping Method Section */}
          <section className="mb-8">
            <h2 className="text-lg font-semibold mb-3">Shipping method</h2>
            <div className="p-4 bg-gray-50 border border-gray-200 rounded-md text-sm text-gray-500">
              Enter your shipping address to view available shipping methods.
            </div>
          </section>

          {/* Payment Section */}
          <section className="mb-8">
            <h2 className="text-lg font-semibold">Payment</h2>
            <p className="text-sm text-gray-500 mb-4">All transactions are secure and encrypted.</p>
            
            <div className="border border-blue-600 rounded-lg overflow-hidden">
              <div className="p-4 bg-blue-50 flex justify-between items-center border-b border-blue-200">
                <span className="text-sm font-medium">Credit card</span>
                <div className="flex gap-1">
                  <div className="w-8 h-5 bg-orange-400 rounded-sm flex items-center justify-center text-[10px] text-white font-bold">B</div>
                </div>
              </div>

              <div className="p-4 space-y-3 bg-gray-50">
                <CheckoutInput label="Card number" placeholder="Card number" icon={Lock} />
                <div className="grid grid-cols-2 gap-3">
                  <CheckoutInput label="Expiration date (MM / YY)" placeholder="Expiration date (MM / YY)" />
                  <CheckoutInput label="Security code" placeholder="Security code" icon={HelpCircle} />
                </div>
                <CheckoutInput label="Name on card" placeholder="Name on card" />
                
                <label className="flex items-center gap-2 cursor-pointer pt-2">
                  <input type="checkbox" defaultChecked className="w-4 h-4 rounded border-gray-300 text-blue-600" />
                  <span className="text-sm">Use shipping address as billing address</span>
                </label>
              </div>
            </div>
          </section>

          {/* Pay Button */}
          <motion.button 
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            className="w-full bg-[#005bd3] text-white py-4 rounded-md font-semibold hover:bg-blue-700 transition-colors"
          >
            Pay now
          </motion.button>

          {/* Footer Links */}
          <footer className="mt-12 pt-6 border-t border-gray-200 flex flex-wrap gap-4 text-xs text-blue-600 underline">
            <a href="#">Refund policy</a>
            <a href="#">Shipping</a>
            <a href="#">Privacy policy</a>
            <a href="#">Terms of service</a>
          </footer>
        </motion.div>

        {/* Right Side: Order Summary */}
        <aside className="w-full lg:w-[420px] bg-gray-50 p-6 lg:p-12">
          <div className="sticky top-12 space-y-6">
            
            {/* Product Item */}
            {buynowItem ? (
              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className="w-16 h-16 bg-white border border-gray-200 rounded-lg overflow-hidden flex items-center justify-center">
                    <img 
                      src={buynowItem.image || 'https://via.placeholder.com/80'} 
                      className="w-12 h-12 object-cover rounded" 
                      alt={buynowItem.title || 'product'}
                    />
                  </div>
                  <span className="absolute -top-2 -right-2 w-5 h-5 bg-gray-600 text-white text-[10px] flex items-center justify-center rounded-full font-bold">{buynowItem.quantity || 1}</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-xs font-medium text-gray-800 leading-tight">
                    {buynowItem.title}
                  </h3>
                </div>
                <span className="text-sm font-medium">${(Number(buynowItem.price) || 0).toFixed(2)}</span>
              </div>
            ) : (
              <div className="flex items-center gap-4">
                <div className="relative">
                  <div className="w-16 h-16 bg-white border border-gray-200 rounded-lg overflow-hidden flex items-center justify-center">
                    <img 
                      src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?w=200&q=80" 
                      className="w-12 h-12 object-cover rounded" 
                      alt="product"
                    />
                  </div>
                  <span className="absolute -top-2 -right-2 w-5 h-5 bg-gray-600 text-white text-[10px] flex items-center justify-center rounded-full font-bold">1</span>
                </div>
                <div className="flex-1">
                  <h3 className="text-xs font-medium text-gray-800 leading-tight">
                    Bubbleroom KNOT L/S Viscose Shirt - Button-Down Blouse - Light Blue
                  </h3>
                </div>
                <span className="text-sm font-medium">$25.00</span>
              </div>
            )}

            {/* Calculations */}
            <div className="space-y-2 pt-6 border-t border-gray-200">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-medium">${buynowItem ? ((Number(buynowItem.price) || 0) * (buynowItem.quantity || 1)).toFixed(2) : '25.00'}</span>
              </div>
              <div className="flex justify-between text-sm items-center">
                <div className="flex items-center gap-1">
                  <span className="text-gray-600">Shipping</span>
                  <HelpCircle size={14} className="text-gray-400" />
                </div>
                <span className="text-gray-500 text-xs">Enter shipping address</span>
              </div>
              
              <div className="flex justify-between items-center pt-4">
                <span className="text-lg font-bold">Total</span>
                <div className="flex items-baseline gap-2">
                  <span className="text-xs text-gray-500">USD</span>
                  <span className="text-xl font-bold font-sans">${buynowItem ? ((Number(buynowItem.price) || 0) * (buynowItem.quantity || 1)).toFixed(2) : '25.00'}</span>
                </div>
              </div>
            </div>

          </div>
        </aside>

      </div>
    </div>
  );
};

export default BuyNowPage;