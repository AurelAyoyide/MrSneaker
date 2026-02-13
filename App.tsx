
import React, { useState, useMemo, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from 'framer-motion';
import { 
  ShoppingBag, 
  Menu, 
  X, 
  Instagram, 
  ChevronRight, 
  Plus, 
  Minus, 
  Trash2, 
  ExternalLink,
  Search,
  Zap,
  Star,
  Globe,
  ArrowDown
} from 'lucide-react';
import { SNEAKERS, COLORS } from './constants';
import { Sneaker, CartItem } from './types';

// --- Helper Components ---

const Navbar: React.FC<{ onCartOpen: () => void, cartCount: number }> = ({ onCartOpen, cartCount }) => (
  <nav className="fixed top-0 left-0 w-full z-[100] px-4 py-4 sm:px-6 sm:py-6 md:px-12 flex justify-between items-center">
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="flex items-center gap-2"
    >
      <span className="font-['Bebas_Neue'] text-2xl sm:text-3xl md:text-4xl tracking-tighter text-white mix-blend-difference">Mr Sneakers</span>
    </motion.div>
    <div className="flex items-center gap-6 md:gap-12">
      <motion.div 
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="hidden md:flex gap-8 font-['JetBrains_Mono'] text-[10px] uppercase tracking-[0.3em]"
      >
        <a href="#collection" className="hover:text-[#39FF14] transition-colors mix-blend-difference">Collection</a>
        <a href="#about" className="hover:text-[#39FF14] transition-colors mix-blend-difference">À Propos</a>
        <a href="#contact" className="hover:text-[#39FF14] transition-colors mix-blend-difference">Contact</a>
      </motion.div>
      <motion.button 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3 }}
        onClick={onCartOpen}
        className="relative group p-3 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 hover:border-[#39FF14]/50 transition-all"
      >
        <ShoppingBag size={20} className="group-hover:text-[#39FF14] transition-colors" />
        {cartCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-[#39FF14] text-black text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full">
            {cartCount}
          </span>
        )}
      </motion.button>
    </div>
  </nav>
);

const Hero = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      setMousePos({
        x: (e.clientX - rect.left) / rect.width,
        y: (e.clientY - rect.top) / rect.height,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section 
      ref={containerRef}
      className="relative w-full min-h-[calc(100vh-80px)] md:min-h-screen overflow-hidden bg-[#0B0B0E] flex items-center justify-center"
    >
      {/* Animated Background Grid */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_24%,rgba(57,255,20,.05)_25%,rgba(57,255,20,.05)_26%,transparent_27%,transparent_74%,rgba(57,255,20,.05)_75%,rgba(57,255,20,.05)_76%,transparent_77%,transparent),linear-gradient(0deg,transparent_24%,rgba(57,255,20,.05)_25%,rgba(57,255,20,.05)_26%,transparent_27%,transparent_74%,rgba(57,255,20,.05)_75%,rgba(57,255,20,.05)_76%,transparent_77%,transparent)] bg-[length:50px_50px]" />
        
        {/* Radial gradient follows cursor */}
        <motion.div
          className="absolute inset-0 pointer-events-none hidden md:block"
          style={{
            background: `radial-gradient(circle at ${mousePos.x * 100}% ${mousePos.y * 100}%, rgba(57, 255, 20, 0.15) 0%, transparent 50%)`
          }}
        />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 w-full max-w-6xl px-4 sm:px-5 md:px-12 py-6 sm:py-10 md:py-0">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-12 items-center">
          
          {/* Left Section - Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex flex-col justify-center order-2 md:order-1"
          >
            {/* Top Label */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mb-3 sm:mb-4 md:mb-8"
            >
              <div className="inline-flex items-center gap-2 md:gap-3 bg-[#39FF14]/10 border border-[#39FF14]/30 backdrop-blur-md rounded-full px-2.5 sm:px-3 md:px-6 py-1.5 sm:py-2 md:py-3 w-fit">
                <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-[#39FF14] rounded-full animate-pulse"></span>
                <span className="font-['JetBrains_Mono'] text-[8px] sm:text-[10px] md:text-sm text-[#39FF14] uppercase tracking-widest">Drops Limités</span>
              </div>
            </motion.div>

            {/* Main Headline */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mb-3 sm:mb-4 md:mb-6"
            >
              <h1 className="font['Bebas_Neue'] text-2xl sm:text-3xl md:text-6xl lg:text-7xl leading-[1] sm:leading-[0.95] md:leading-[0.9] uppercase tracking-tighter">
                <span className="block text-white">Où le Hype</span>
                <motion.span
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  className="block text-transparent bg-clip-text bg-gradient-to-r from-[#39FF14] via-[#00FF88] to-[#39FF14] py-1 md:py-2"
                >
                  Devient Réel
                </motion.span>
              </h1>
            </motion.div>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-[11px] sm:text-sm md:text-base text-zinc-400 leading-relaxed mb-4 sm:mb-6 md:mb-8 max-w-md"
            >
              Découvrez les drops de sneakers les plus recherchés au monde en une seule plateforme. Stocks limités, sorties exclusives, et la culture qui les anime.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-2 sm:gap-3 md:gap-4"
            >
              <motion.a
                href="#collection"
                whileHover={{ scale: 1.05, boxShadow: '0 0 40px rgba(57, 255, 20, 0.6)' }}
                whileTap={{ scale: 0.95 }}
                className="px-5 sm:px-8 py-2.5 sm:py-3 md:py-4 bg-[#39FF14] text-black font-['Bebas_Neue'] text-xs sm:text-sm md:text-base uppercase tracking-widest rounded-lg md:rounded-xl transition-all duration-300 flex items-center justify-center gap-1.5 sm:gap-2 md:gap-3 group"
              >
                <span>Explorer</span>
                <ChevronRight size={14} className="sm:w-4 sm:h-4 md:w-5 md:h-5 group-hover:translate-x-1 transition-transform" />
              </motion.a>
              
              <motion.a
                href="#about"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-5 sm:px-8 py-2.5 sm:py-3 md:py-4 border border-white/20 hover:border-[#39FF14]/50 text-white font-['Bebas_Neue'] text-xs sm:text-sm md:text-base uppercase tracking-widest rounded-lg md:rounded-xl transition-all duration-300 flex items-center justify-center gap-1.5 sm:gap-2 md:gap-3 group backdrop-blur-sm"
              >
                <span>En Savoir Plus</span>
                <ExternalLink size={14} className="sm:w-4 sm:h-4 md:w-5 md:h-5 group-hover:text-[#39FF14] transition-colors" />
              </motion.a>
            </motion.div>

            {/* Social Proof */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-6 sm:mt-8 md:mt-12 pt-4 sm:pt-6 md:pt-8 border-t border-white/10"
            >
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 md:gap-6">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <motion.img
                      key={i}
                      src={`https://i.pravatar.cc/96?img=${i + 20}`}
                      alt="collector"
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ delay: 0.7 + i * 0.1 }}
                      className="w-8 h-8 md:w-10 md:h-10 rounded-full border-2 border-[#0B0B0E] object-cover"
                    />
                  ))}
                </div>
                <div className="flex flex-col">
                  <p className="font-bold text-white text-xs md:text-sm">
                    <span className="text-[#39FF14]">3,847</span> Collectionneurs
                  </p>
                  <p className="text-zinc-500 text-[10px] md:text-xs">cette semaine</p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Section - Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5, rotateY: -30 }}
            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
            className="relative h-[280px] sm:h-[380px] md:h-[600px] flex items-center justify-center order-1 md:order-2 -mx-4 sm:mx-0"
          >
            {/* Animated Glow */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-br from-[#39FF14]/30 via-transparent to-[#00FF88]/20 rounded-full blur-3xl"
              animate={{ scale: [0.8, 1.2, 0.8], opacity: [0.5, 0.8, 0.5] }}
              transition={{ duration: 5, repeat: Infinity }}
            />

            {/* Sneaker Card */}
            <motion.div
              className="relative w-full h-full flex items-center justify-center px-1 sm:px-2"
              animate={{
                y: [0, -8, 0],
              }}
              transition={{ duration: 4, repeat: Infinity }}
            >
              <motion.div
                className="relative w-full h-full flex items-center justify-center"
                whileHover={{ scale: 1.02 }}
              >
                <img
                  src="https://i.imgur.com/eUSnkDg.png"
                  alt="Featured Sneaker"
                  className="w-full h-full object-contain filter drop-shadow-[0_25px_40px_rgba(57,255,20,0.2)] md:drop-shadow-[0_40px_60px_rgba(57,255,20,0.25)]"
                />
              </motion.div>
            </motion.div>

            {/* Info Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="absolute bottom-0 sm:bottom-4 md:bottom-8 left-1/2 -translate-x-1/2 z-20 bg-black/90 backdrop-blur-md border border-[#39FF14]/30 rounded-lg md:rounded-xl px-3 sm:px-6 md:px-8 py-2 sm:py-3 md:py-4 whitespace-nowrap"
            >
              <p className="font-['Bebas_Neue'] text-sm sm:text-base md:text-lg text-[#39FF14] mb-0.5">AIR FORCE SHADOW</p>
              <p className="font-['JetBrains_Mono'] text-[8px] sm:text-[9px] md:text-xs text-zinc-400 uppercase tracking-widest">Releasing in 2 days</p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-2 sm:bottom-4 md:bottom-8 left-1/2 -translate-x-1/2 z-20 hidden sm:flex flex-col items-center"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2"
        >
          <p className="font-['JetBrains_Mono'] text-[9px] md:text-xs uppercase tracking-widest text-zinc-500">Scroll down</p>
          <svg className="w-4 h-4 md:w-5 md:h-5 text-[#39FF14]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  );
};

const ProductCard: React.FC<{ sneaker: Sneaker, onOpen: (s: Sneaker) => void }> = ({ sneaker, onOpen }) => (
  <motion.div 
    layout
    initial={{ opacity: 0, scale: 0.9 }}
    whileInView={{ opacity: 1, scale: 1 }}
    whileHover={{ y: -10 }}
    transition={{ duration: 0.4 }}
    className="relative group cursor-pointer"
    onClick={() => onOpen(sneaker)}
  >
    <div className="aspect-[4/5] overflow-hidden bg-[#141418] rounded-xl sm:rounded-2xl border border-white/5 group-hover:border-[#39FF14]/30 transition-all relative">
      <img 
        src={sneaker.image} 
        alt={sneaker.name} 
        className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
      />
      
      {/* Category Badge */}
      <div className="absolute top-2 left-2 sm:top-4 sm:left-4 bg-black/80 backdrop-blur-md px-2 sm:px-3 py-0.5 sm:py-1 rounded-full border border-white/10 flex items-center gap-1.5 sm:gap-2">
        <Zap size={8} className="sm:w-2.5 sm:h-2.5 text-[#39FF14]" />
        <span className="font-['JetBrains_Mono'] text-[7px] sm:text-[9px] uppercase tracking-widest font-bold">
          {sneaker.category}
        </span>
      </div>

      {/* Hover Info Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3 sm:p-6">
        <div className="flex justify-between items-end">
          <div>
            <p className="font-['JetBrains_Mono'] text-[8px] sm:text-[10px] text-[#39FF14] mb-1">{sneaker.sku}</p>
            <button className="bg-[#39FF14] text-black px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-full font-bold text-[8px] sm:text-[10px] uppercase">
              Aperçu Rapide
            </button>
          </div>
          <p className="font-['JetBrains_Mono'] text-sm sm:text-lg font-bold">{sneaker.price} CFA</p>
        </div>
      </div>
    </div>
    <div className="mt-2 sm:mt-4 px-1 sm:px-2">
      <p className="font-['Inter'] text-[9px] sm:text-[11px] text-zinc-500 uppercase tracking-widest mb-0.5 sm:mb-1">{sneaker.brand}</p>
      <h3 className="font-['Bebas_Neue'] text-lg sm:text-2xl group-hover:text-[#39FF14] transition-colors tracking-wide">{sneaker.name}</h3>
    </div>
  </motion.div>
);

const Modal: React.FC<{ 
  sneaker: Sneaker | null, 
  isOpen: boolean, 
  onClose: () => void,
  onAddToCart: (s: Sneaker, size: string) => void
}> = ({ sneaker, isOpen, onClose, onAddToCart }) => {
  const [selectedSize, setSelectedSize] = useState<string | null>(null);

  if (!sneaker) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-end sm:items-center justify-center p-0 sm:p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/90 backdrop-blur-lg"
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full sm:mx-4 md:mx-0 max-h-[95vh] sm:max-h-[90vh] max-w-4xl bg-[#141418] rounded-t-2xl sm:rounded-2xl md:rounded-3xl overflow-hidden overflow-y-auto border border-white/10 grid grid-cols-1 md:grid-cols-2 shadow-[0_0_50px_rgba(0,0,0,0.5)]"
          >
            <button 
              onClick={onClose}
              className="absolute top-4 sm:top-6 right-4 sm:right-6 z-10 p-2 bg-black/50 hover:bg-black rounded-full border border-white/10"
            >
              <X size={18} className="sm:w-5 sm:h-5" />
            </button>

            <div className="h-48 sm:h-64 md:h-full md:aspect-auto overflow-hidden bg-black">
              <img src={sneaker.image} alt={sneaker.name} className="w-full h-full object-cover" />
            </div>

            <div className="p-4 sm:p-8 md:p-12 flex flex-col justify-center max-h-[60vh] md:max-h-none overflow-y-auto">
              <div className="mb-3 sm:mb-6">
                <p className="font-['JetBrains_Mono'] text-[#39FF14] text-[8px] sm:text-[10px] uppercase tracking-[0.3em] mb-1 sm:mb-2">
                  {sneaker.brand} • {sneaker.category}
                </p>
                <h2 className="font-['Bebas_Neue'] text-2xl sm:text-4xl md:text-5xl lg:text-6xl mb-1.5 sm:mb-2 leading-tight">{sneaker.name}</h2>
                <div className="flex items-center gap-2 sm:gap-4 flex-wrap">
                   <p className="font-['JetBrains_Mono'] text-sm sm:text-lg font-bold">{sneaker.price} CFA</p>
                   <div className="px-2 sm:px-3 py-0.5 sm:py-1 bg-zinc-800 rounded-md border border-white/5">
                      <p className="font-['JetBrains_Mono'] text-[8px] sm:text-[10px] text-zinc-400">SKU: {sneaker.sku}</p>
                   </div>
                </div>
              </div>

              <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed mb-4 sm:mb-8 font-['Inter']">
                {sneaker.description} Provenance authentique, standard mondial.
              </p>

              <div className="mb-4 sm:mb-8">
                <p className="font-['JetBrains_Mono'] text-[8px] sm:text-[10px] uppercase tracking-widest mb-2 sm:mb-4 text-zinc-500">Sélectionner la Taille (EU)</p>
                <div className="flex flex-wrap gap-2">
                  {sneaker.sizes.map(size => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center rounded-lg sm:rounded-xl border transition-all font['JetBrains_Mono'] text-xs sm:text-sm
                        ${selectedSize === size 
                          ? 'bg-[#39FF14] text-black border-[#39FF14] shadow-[0_0_15px_rgba(57,255,20,0.3)]' 
                          : 'border-white/10 hover:border-white/30 text-white'}`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              <button
                disabled={!selectedSize}
                onClick={() => {
                  if (selectedSize) {
                    onAddToCart(sneaker, selectedSize);
                    onClose();
                    setSelectedSize(null);
                  }
                }}
                className={`w-full py-4 sm:py-5 rounded-xl sm:rounded-2xl font-bold uppercase tracking-[0.2em] text-xs sm:text-sm transition-all flex items-center justify-center gap-2 sm:gap-3
                  ${selectedSize 
                    ? 'bg-white text-black hover:bg-[#39FF14] hover:shadow-[0_0_30px_rgba(255,255,255,0.2)]' 
                    : 'bg-zinc-800 text-zinc-500 cursor-not-allowed'}`}
              >
                Ajouter au Panier <ShoppingBag size={16} className="sm:w-4.5 sm:h-4.5" />
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

const CartDrawer: React.FC<{ 
  isOpen: boolean, 
  onClose: () => void,
  items: CartItem[],
  onUpdateQty: (id: string, size: string, delta: number) => void,
  onRemove: (id: string, size: string) => void
}> = ({ 
  isOpen, 
  onClose, 
  items, 
  onUpdateQty, 
  onRemove 
}) => {
  const totalPrice = useMemo(() => items.reduce((acc, item) => acc + (item.price * item.quantity), 0), [items]);

  const handleWhatsApp = () => {
    const message = `Bonjour Mr Sneakers! Je veux commander:\n\n` + 
      items.map(item => `- ${item.name} (Taille: ${item.selectedSize}) x${item.quantity} - ${item.price} CFA`).join('\n') + 
      `\n\nTotal: ${totalPrice} CFA\n\nVeuillez confirmer la disponibilité!`;
    
    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/+22953222089?text=${encoded}`, '_blank');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-[250]"
          />
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full sm:max-w-md bg-[#0B0B0E] border-l border-white/10 z-[260] flex flex-col shadow-2xl"
          >
            <div className="p-4 sm:p-8 border-b border-white/10 flex justify-between items-center">
              <div>
                <h2 className="font-['Bebas_Neue'] text-xl sm:text-3xl tracking-wide">Mon Panier</h2>
                <p className="font-['JetBrains_Mono'] text-[9px] sm:text-[10px] text-zinc-500 uppercase tracking-widest">{items.length} articles</p>
              </div>
              <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full transition-colors">
                <X size={20} className="sm:w-6 sm:h-6" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 sm:p-8 space-y-4 sm:space-y-8">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center opacity-50">
                  <ShoppingBag size={40} className="sm:w-12 sm:h-12 mb-4 text-zinc-600" />
                  <p className="font-['JetBrains_Mono'] text-[10px] sm:text-xs uppercase tracking-widest">Panier vide</p>
                  <button 
                    onClick={onClose}
                    className="mt-6 text-[#39FF14] text-[10px] sm:text-xs font-bold underline underline-offset-4"
                  >
                    Retour
                  </button>
                </div>
              ) : (
                items.map((item) => (
                  <div key={`${item.id}-${item.selectedSize}`} className="flex gap-3 sm:gap-6 group">
                    <div className="w-16 sm:w-24 h-16 sm:h-24 bg-[#141418] rounded-lg sm:rounded-xl overflow-hidden border border-white/10 shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start mb-1 sm:mb-2">
                        <h4 className="font-['Bebas_Neue'] text-base sm:text-xl leading-tight truncate pr-2">{item.name}</h4>
                        <button onClick={() => onRemove(item.id, item.selectedSize)} className="text-zinc-600 hover:text-white transition-colors flex-shrink-0 ml-1">
                          <Trash2 size={14} className="sm:w-4 sm:h-4" />
                        </button>
                      </div>
                      <div className="flex items-center gap-1.5 sm:gap-2 mb-3 sm:mb-4 flex-wrap">
                        <span className="font-['JetBrains_Mono'] text-[8px] sm:text-[10px] px-1.5 sm:px-2 py-0.5 bg-zinc-800 rounded uppercase">T{item.selectedSize}</span>
                        <span className="font-['JetBrains_Mono'] text-[8px] sm:text-[10px] text-zinc-500">{item.price} CFA</span>
                      </div>
                      <div className="flex items-center gap-2 sm:gap-4">
                        <div className="flex items-center gap-2 bg-white/5 rounded-lg border border-white/10 px-1.5 sm:px-2 py-1">
                          <button onClick={() => onUpdateQty(item.id, item.selectedSize, -1)} className="hover:text-[#39FF14]"><Minus size={12} className="sm:w-3.5 sm:h-3.5" /></button>
                          <span className="font-['JetBrains_Mono'] text-xs text-center w-3">{item.quantity}</span>
                          <button onClick={() => onUpdateQty(item.id, item.selectedSize, 1)} className="hover:text-[#39FF14]"><Plus size={12} className="sm:w-3.5 sm:h-3.5" /></button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="p-4 sm:p-6 md:p-8 bg-[#141418] border-t border-white/10">
              <div className="flex justify-between items-end mb-4 sm:mb-6 md:mb-8">
                <div>
                  <p className="font-['JetBrains_Mono'] text-[8px] sm:text-[10px] text-zinc-500 uppercase tracking-widest mb-0.5 sm:mb-1">Total estimé</p>
                  <p className="font-['JetBrains_Mono'] text-xl sm:text-2xl md:text-3xl font-bold text-white">{totalPrice} CFA</p>
                </div>
                <div className="text-right">
                   <p className="font-['JetBrains_Mono'] text-[8px] sm:text-[10px] text-[#39FF14] uppercase tracking-widest">Sans frais cachés</p>
                </div>
              </div>

              <button
                disabled={items.length === 0}
                onClick={handleWhatsApp}
                className="w-full py-3 sm:py-4 md:py-5 bg-[#39FF14] text-black font-bold uppercase tracking-[0.15em] sm:tracking-[0.2em] text-xs sm:text-sm rounded-xl sm:rounded-2xl hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 sm:gap-3 shadow-[0_10px_30px_rgba(57,255,20,0.2)] disabled:grayscale disabled:opacity-50"
              >
                WhatsApp <ExternalLink size={16} className="sm:w-[18px] sm:h-[18px]" />
              </button>
              <p className="mt-2 sm:mt-4 text-[8px] sm:text-[10px] text-center text-zinc-500 font-['Inter'] uppercase tracking-widest leading-relaxed">
                Livraison non incluse. Stock vérifié.
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedSneaker, setSelectedSneaker] = useState<Sneaker | null>(null);
  const [activeFilter, setActiveFilter] = useState<'All' | 'Lifestyle' | 'Basketball' | 'Limited'>('All');

  const filteredSneakers = useMemo(() => {
    if (activeFilter === 'All') return SNEAKERS;
    return SNEAKERS.filter(s => s.category === activeFilter);
  }, [activeFilter]);

  const addToCart = (sneaker: Sneaker, size: string) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === sneaker.id && item.selectedSize === size);
      if (existing) {
        return prev.map(item => 
          item.id === sneaker.id && item.selectedSize === size 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      }
      return [...prev, { ...sneaker, selectedSize: size, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQty = (id: string, size: string, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id && item.selectedSize === size) {
        return { ...item, quantity: Math.max(1, item.quantity + delta) };
      }
      return item;
    }));
  };

  const removeItem = (id: string, size: string) => {
    setCartItems(prev => prev.filter(item => !(item.id === id && item.selectedSize === size)));
  };

  return (
    <div className="min-h-screen font-['Inter'] text-white">
      <Navbar onCartOpen={() => setIsCartOpen(true)} cartCount={cartItems.reduce((a, b) => a + b.quantity, 0)} />
      
      <Hero />

      {/* Collection Section */}
      <section id="collection" className="py-16 sm:py-24 md:py-32 px-4 sm:px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 sm:mb-12 md:mb-20 gap-4 sm:gap-6 md:gap-8">
          <div>
            <h2 className="font-['JetBrains_Mono'] text-[#39FF14] text-[10px] sm:text-xs uppercase tracking-[0.3em] sm:tracking-[0.5em] mb-2 sm:mb-4">Drops Actuels</h2>
            <h3 className="font-['Bebas_Neue'] text-3xl sm:text-5xl md:text-6xl lg:text-8xl tracking-tight leading-none uppercase">Nos <span className="text-zinc-800">Collections</span></h3>
          </div>
          
          <div className="flex gap-1 sm:gap-2 p-1 bg-white/5 rounded-lg sm:rounded-xl border border-white/10 backdrop-blur-md w-full sm:w-auto overflow-x-auto scrollbar-hide">
            {(['All', 'Lifestyle', 'Basketball', 'Limited'] as const).map(filter => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-3 sm:px-4 md:px-6 py-1.5 sm:py-2 rounded-md sm:rounded-lg font-['JetBrains_Mono'] text-[8px] sm:text-[10px] uppercase tracking-wider sm:tracking-widest transition-all whitespace-nowrap flex-shrink-0
                  ${activeFilter === filter ? 'bg-white text-black' : 'hover:bg-white/5 text-zinc-400'}`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6 md:gap-12">
          {filteredSneakers.map(sneaker => (
            <ProductCard key={sneaker.id} sneaker={sneaker} onOpen={setSelectedSneaker} />
          ))}
        </div>
      </section>

      {/* Brand Mission Section */}
      <section id="about" className="py-16 sm:py-24 md:py-32 bg-[#141418] border-y border-white/5 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid md:grid-cols-2 gap-8 sm:gap-12 md:gap-20 items-center">
          <div className="relative group">
            <div className="aspect-[4/5] bg-black rounded-2xl sm:rounded-3xl overflow-hidden border border-white/10">
              <img 
                src="https://images.unsplash.com/photo-1552346154-21d32810aba3?q=80&w=1000&auto=format&fit=crop" 
                className="w-full h-full object-cover opacity-60 grayscale group-hover:grayscale-0 transition-all duration-1000"
                alt="Culture"
              />
            </div>
            <div className="absolute -bottom-4 sm:-bottom-8 md:-bottom-10 right-2 sm:-right-4 md:-right-10 w-40 sm:w-52 md:w-64 p-3 sm:p-4 md:p-6 bg-[#39FF14] text-black rounded-lg sm:rounded-xl md:rounded-2xl rotate-3 shadow-2xl">
              <p className="font-['Bebas_Neue'] text-base sm:text-xl md:text-3xl mb-1 sm:mb-2">Verified Sourcing</p>
              <p className="font-['Inter'] text-[7px] sm:text-[9px] md:text-[10px] uppercase font-bold tracking-wider sm:tracking-widest leading-relaxed">
                Legit check on every single pair. No fakes. No games.
              </p>
            </div>
          </div>

          <div>
             <h4 className="font-['JetBrains_Mono'] text-[#39FF14] text-[10px] sm:text-xs uppercase tracking-[0.3em] sm:tracking-[0.5em] mb-3 sm:mb-6">Our DNA</h4>
             <h2 className="font-['Bebas_Neue'] text-2xl sm:text-4xl md:text-5xl lg:text-7xl mb-4 sm:mb-8 leading-tight">Beyond a Store, <br/>A Cultural Bridge.</h2>
             <p className="text-zinc-400 text-xs sm:text-sm md:text-base lg:text-lg leading-relaxed mb-6 sm:mb-10 font-light">
               Mr Sneakers n'est pas juste une boutique de chaussures. C'est la connexion entre l'asphalte de New York et l'énergie de Cotonou. Nous currons des pièces qui portent des histoires, des éditions limitées aux icônes du quotidien.
             </p>
             <div className="grid grid-cols-2 gap-3 sm:gap-6 md:gap-8">
               <div className="p-3 sm:p-5 md:p-6 bg-white/5 rounded-xl sm:rounded-2xl border border-white/5">
                 <Globe size={18} className="sm:w-5 sm:h-5 md:w-6 md:h-6 text-[#39FF14] mb-2 sm:mb-4" />
                 <h5 className="font-['Bebas_Neue'] text-base sm:text-xl md:text-2xl mb-1 sm:mb-2">Global Street</h5>
                 <p className="text-[8px] sm:text-[10px] md:text-xs text-zinc-500 font-['Inter'] uppercase tracking-wider sm:tracking-widest leading-relaxed">Sourced from worldwide drops.</p>
               </div>
               <div className="p-3 sm:p-5 md:p-6 bg-white/5 rounded-xl sm:rounded-2xl border border-white/5">
                 <Star size={18} className="sm:w-5 sm:h-5 md:w-6 md:h-6 text-[#39FF14] mb-2 sm:mb-4" />
                 <h5 className="font-['Bebas_Neue'] text-base sm:text-xl md:text-2xl mb-1 sm:mb-2">Hand Picked</h5>
                 <p className="text-[8px] sm:text-[10px] md:text-xs text-zinc-500 font-['Inter'] uppercase tracking-wider sm:tracking-widest leading-relaxed">Curated for the collectors.</p>
               </div>
             </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="py-12 sm:py-16 md:py-20 px-4 sm:px-6 border-t border-white/10 bg-[#0B0B0E]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-10 sm:gap-12 md:gap-20">
          <div className="max-w-sm w-full sm:w-auto">
            <h2 className="font['Bebas_Neue'] text-2xl sm:text-3xl md:text-4xl tracking-widest mb-4 sm:mb-6 text-[#39FF14]">Mr Sneakers</h2>
            <p className="text-zinc-500 font['Inter'] text-[11px] sm:text-sm uppercase tracking-widest leading-relaxed mb-6 sm:mb-8">
              Premium Streetwear Showroom. Worldwide shipping. Dedicated to the culture since day one.
            </p>
            <div className="flex gap-3 sm:gap-4">
               <a href="#" className="p-2 sm:p-3 bg-white/5 rounded-full hover:bg-[#39FF14] hover:text-black transition-all">
                 <Instagram size={18} className="sm:w-5 sm:h-5" />
               </a>
               <a href="#" className="p-2 sm:p-3 bg-white/5 rounded-full hover:bg-[#39FF14] hover:text-black transition-all">
                 <Search size={18} className="sm:w-5 sm:h-5" />
               </a>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 sm:gap-12 md:gap-20 w-full sm:w-auto">
            <div>
              <h5 className="font-['JetBrains_Mono'] text-[#39FF14] text-[10px] uppercase tracking-widest mb-6">Explorer</h5>
              <ul className="space-y-4 font-['Inter'] text-xs text-zinc-500 uppercase tracking-widest">
                <li><a href="#" className="hover:text-white transition-colors">Mode de vie</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Basketball</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Drops Limités</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-['JetBrains_Mono'] text-[#39FF14] text-[10px] uppercase tracking-widest mb-6">Service</h5>
              <ul className="space-y-4 font-['Inter'] text-xs text-zinc-500 uppercase tracking-widest">
                <li><a href="#" className="hover:text-white transition-colors">Infos Livraison</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Authentification</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            <div className="col-span-2 md:col-span-1">
              <h5 className="font-['JetBrains_Mono'] text-[#39FF14] text-[10px] uppercase tracking-widest mb-6">Infolettre</h5>
              <div className="flex border-b border-white/20 pb-2">
                <input 
                  type="email" 
                  placeholder="Entrez votre email..." 
                  className="bg-transparent w-full text-xs font-['Inter'] uppercase tracking-widest outline-none"
                />
                <button className="text-white hover:text-[#39FF14] transition-colors"><ChevronRight size={18} /></button>
              </div>
            </div>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto pt-10 sm:pt-12 md:pt-20 mt-10 sm:mt-12 md:mt-20 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 sm:gap-6 opacity-30">
          <p className="font['JetBrains_Mono'] text-[8px] sm:text-[9px] uppercase tracking-widest text-center sm:text-left">© 2024 Mr Sneakers SHOWROOM. TOUS DROITS RÉSERVÉS.</p>
          <div className="flex gap-6 sm:gap-8 font['JetBrains_Mono'] text-[8px] sm:text-[9px] uppercase tracking-widest">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </footer>

      {/* Overlays */}
      <Modal 
        sneaker={selectedSneaker} 
        isOpen={!!selectedSneaker} 
        onClose={() => setSelectedSneaker(null)}
        onAddToCart={addToCart}
      />
      <CartDrawer 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cartItems}
        onUpdateQty={updateQty}
        onRemove={removeItem}
      />
    </div>
  );
}
