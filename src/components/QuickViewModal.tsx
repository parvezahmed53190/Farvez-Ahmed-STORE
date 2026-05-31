import { X, ShoppingCart, Star, ShieldCheck, Truck, RefreshCw, Heart, Crown, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useCart } from '../hooks/useCart';
import { useState } from 'react';

interface QuickViewModalProps {
  product: any;
  isOpen: boolean;
  onClose: () => void;
}

export function QuickViewModal({ product, isOpen, onClose }: QuickViewModalProps) {
  const { addToCart } = useCart();
  const [selectedSize, setSelectedSize] = useState('M');

  if (!product) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-0 md:p-10">
          {/* Ultra Dark Cinematic Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#050505]/95 backdrop-blur-2xl"
          />

          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            transition={{ type: "spring", damping: 30, stiffness: 200 }}
            className="relative w-full max-w-6xl h-full md:h-auto md:max-h-[85vh] bg-[#0a0a0a] border border-white/5 shadow-[0_0_100px_rgba(0,0,0,1)] flex flex-col md:flex-row overflow-hidden"
          >
            
            {/* Elite Badge */}
            <div className="absolute top-8 left-8 z-20 flex items-center space-x-2 bg-black/40 backdrop-blur-md px-4 py-2 border border-gold/30 rounded-full">
              <Crown size={12} className="text-gold animate-pulse" />
              <span className="text-[9px] text-gold tracking-[0.3em] font-bold uppercase">Heritage Selection</span>
            </div>

            {/* Close Button - Minimalist Ultra */}
            <button 
              onClick={onClose}
              className="absolute top-8 right-8 z-30 group"
            >
              <div className="relative flex items-center justify-center">
                <X size={30} strokeWidth={1} className="text-white/20 group-hover:text-gold group-hover:rotate-90 transition-all duration-500" />
                <div className="absolute inset-0 scale-0 group-hover:scale-150 border border-gold/20 rounded-full transition-transform duration-500" />
              </div>
            </button>

            {/* Section 1: The Visual (Left) */}
            <div className="w-full md:w-1/2 h-[50vh] md:h-auto relative overflow-hidden group">
              <motion.div 
                whileHover={{ scale: 1.08 }}
                transition={{ duration: 1.5, ease: [0.33, 1, 0.68, 1] }}
                className="w-full h-full"
              >
                <img 
                  src={product.images?.[0] || 'https://picsum.photos/1200/1600'} 
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </motion.div>
              {/* Image Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/20 via-transparent to-[#0a0a0a]/40" />
            </div>

            {/* Section 2: The Details (Right) */}
            <div className="w-full md:w-1/2 p-10 md:p-20 overflow-y-auto flex flex-col justify-center">
              <div className="space-y-10">
                
                {/* Header Section */}
                <div className="space-y-4">
                  <motion.h2 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-4xl md:text-6xl font-serif text-white leading-[1.1] tracking-tight"
                  >
                    {product.name}
                  </motion.h2>
                  
                  <div className="flex items-center space-x-6">
                    <span className="text-3xl font-light text-gold/90 tracking-tighter">
                      ${product.discount_price || product.price}.00
                    </span>
                    {product.discount_price && (
                      <span className="text-white/20 line-through text-xl font-light">${product.price}</span>
                    )}
                  </div>
                </div>

                {/* Narrative Section */}
                <div className="space-y-4 border-l-2 border-gold/20 pl-6">
                  <p className="text-white/50 text-sm leading-relaxed italic font-light">
                    "Crafted for the modern icon. This piece represents the intersection of timeless tradition and avant-garde luxury."
                  </p>
                </div>

                {/* Size Selection - VIP Style */}
                <div className="space-y-4">
                  <span className="text-[10px] text-white/40 uppercase tracking-[0.3em] font-bold">Select Dimension</span>
                  <div className="flex space-x-3">
                    {['S', 'M', 'L', 'XL'].map((size) => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`w-12 h-12 flex items-center justify-center text-[10px] transition-all duration-300 border ${
                          selectedSize === size ? 'bg-gold border-gold text-black' : 'border-white/10 text-white hover:border-white/40'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Action Button - The "Couture" Button */}
                <div className="pt-6">
                  <button 
                    onClick={() => {
                      addToCart(product);
                      onClose();
                    }}
                    className="group relative w-full h-16 overflow-hidden bg-white"
                  >
                    <div className="absolute inset-0 w-0 bg-gold transition-all duration-[600px] ease-out group-hover:w-full" />
                    <div className="relative flex items-center justify-center space-x-4 text-black group-hover:text-black">
                      <span className="text-[11px] font-black uppercase tracking-[0.5em]">Express Interest</span>
                      <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform duration-300" />
                    </div>
                  </button>
                  
                  <p className="text-center mt-6 text-[9px] text-white/20 uppercase tracking-[0.2em]">
                    Exclusive Concierge Service Included
                  </p>
                </div>

              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}