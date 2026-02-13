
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
  <nav className="fixed top-0 left-0 w-full z-[100] px-6 py-6 md:px-12 flex justify-between items-center">
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="flex items-center gap-2"
    >
      <span className="font-['Bebas_Neue'] text-3xl md:text-4xl tracking-tighter text-white mix-blend-difference">THE DROP</span>
    </motion.div>
    <div className="flex items-center gap-6 md:gap-12">
      <motion.div 
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="hidden md:flex gap-8 font-['JetBrains_Mono'] text-[10px] uppercase tracking-[0.3em]"
      >
        <a href="#collection" className="hover:text-[#39FF14] transition-colors mix-blend-difference">Archives</a>
        <a href="#about" className="hover:text-[#39FF14] transition-colors mix-blend-difference">Culture</a>
        <a href="#contact" className="hover:text-[#39FF14] transition-colors mix-blend-difference">Connect</a>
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
  const containerRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date().toLocaleTimeString()), 1000);
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 40,
        y: (e.clientY / window.innerHeight - 0.5) * 40,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      clearInterval(timer);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <section ref={containerRef} className="relative h-screen flex items-center justify-center overflow-hidden bg-[#0B0B0E]">
      {/* Background Kinetic Typography */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none opacity-10">
        {/* Merged duplicate style attributes into one to fix JSX element error */}
        <motion.h1 
          style={{ 
            x: mousePos.x * -1.5, 
            y: mousePos.y * -1.5,
            WebkitTextStroke: '1px rgba(255,255,255,0.2)' 
          }}
          className="font-['Bebas_Neue'] text-[40vw] leading-none text-transparent border-white stroke-white stroke-1"
        >
          DROP
        </motion.h1>
      </div>

      {/* Side Info Bars */}
      <div className="absolute left-6 md:left-12 bottom-12 hidden lg:block z-20">
        <div className="flex flex-col gap-1 font-['JetBrains_Mono'] text-[10px] text-zinc-500 uppercase tracking-widest">
          <p className="text-[#39FF14]">Status: Verified</p>
          <p>Location: 48.8566° N, 2.3522° E</p>
          <p>Local Time: {time}</p>
        </div>
      </div>

      <div className="absolute right-6 md:right-12 bottom-12 hidden lg:block z-20 text-right">
        <div className="flex flex-col gap-1 font-['JetBrains_Mono'] text-[10px] text-zinc-500 uppercase tracking-widest">
          <p>Season: SS/24</p>
          <p>Edition: Limited Showroom</p>
          <p className="text-white">Scroll to explore</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-7xl px-6 flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="text-left flex-1">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h2 className="font-['JetBrains_Mono'] text-[#39FF14] text-sm uppercase tracking-[0.6em] mb-4 flex items-center gap-3">
              <span className="w-8 h-[1px] bg-[#39FF14]"></span> The Underground Curation
            </h2>
            <h1 className="font-['Bebas_Neue'] text-7xl md:text-[9rem] leading-[0.85] uppercase mb-8">
              UNCOVER <br/>
              <span className="text-transparent" style={{ WebkitTextStroke: '2px white' }}>STREET</span> <br/>
              LEGENDS
            </h1>
            <div className="flex flex-col sm:flex-row gap-6 items-start sm:items-center">
              <motion.a 
                href="#collection"
                whileHover={{ scale: 1.05, backgroundColor: '#39FF14', color: '#000' }}
                whileTap={{ scale: 0.95 }}
                className="px-10 py-5 border border-white/20 rounded-full font-bold uppercase tracking-widest text-xs flex items-center gap-4 group"
              >
                ENTER SHOWROOM <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </motion.a>
              <div className="flex -space-x-4">
                {[1, 2, 3].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-[#0B0B0E] overflow-hidden bg-zinc-800">
                    <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="user" />
                  </div>
                ))}
                <div className="pl-6 flex flex-col justify-center">
                   <p className="text-[10px] font-['JetBrains_Mono'] uppercase tracking-widest text-zinc-400">
                     <span className="text-white font-bold">+1.2k</span> active hypes
                   </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Floating Product Hero */}
        <motion.div 
          className="flex-1 relative"
          initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
          style={{ x: mousePos.x * 0.5, y: mousePos.y * 0.5 }}
        >
          <div className="relative group">
            <div className="absolute inset-0 bg-[#39FF14]/10 blur-[120px] rounded-full animate-pulse"></div>
            <img 
              src="https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=1200&auto=format&fit=crop" 
              alt="Hero Sneaker" 
              className="relative w-full h-auto drop-shadow-[0_35px_60px_rgba(0,0,0,0.8)] rotate-[-12deg] group-hover:rotate-0 transition-transform duration-700 pointer-events-none"
            />
            <div className="absolute -bottom-4 -right-4 bg-white text-black p-4 rounded-2xl flex flex-col items-center">
               <span className="font-['Bebas_Neue'] text-3xl">DROP #001</span>
               <span className="font-['JetBrains_Mono'] text-[9px] uppercase tracking-widest font-bold">Limited Deadstock</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Visual Accents */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-[#39FF14]/5 to-transparent pointer-events-none"></div>
      
      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
      >
        <div className="w-[1px] h-12 bg-gradient-to-b from-transparent via-white/50 to-transparent relative overflow-hidden">
          <motion.div 
            animate={{ y: [0, 48] }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="absolute top-0 left-0 w-full h-4 bg-[#39FF14]"
          />
        </div>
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
    <div className="aspect-[4/5] overflow-hidden bg-[#141418] rounded-2xl border border-white/5 group-hover:border-[#39FF14]/30 transition-all relative">
      <img 
        src={sneaker.image} 
        alt={sneaker.name} 
        className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
      />
      
      {/* Category Badge */}
      <div className="absolute top-4 left-4 bg-black/80 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 flex items-center gap-2">
        <Zap size={10} className="text-[#39FF14]" />
        <span className="font-['JetBrains_Mono'] text-[9px] uppercase tracking-widest font-bold">
          {sneaker.category}
        </span>
      </div>

      {/* Hover Info Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
        <div className="flex justify-between items-end">
          <div>
            <p className="font-['JetBrains_Mono'] text-[10px] text-[#39FF14] mb-1">{sneaker.sku}</p>
            <button className="bg-[#39FF14] text-black px-4 py-2 rounded-full font-bold text-[10px] uppercase">
              Quick View
            </button>
          </div>
          <p className="font-['JetBrains_Mono'] text-lg font-bold">${sneaker.price}</p>
        </div>
      </div>
    </div>
    <div className="mt-4 px-2">
      <p className="font-['Inter'] text-[11px] text-zinc-500 uppercase tracking-widest mb-1">{sneaker.brand}</p>
      <h3 className="font-['Bebas_Neue'] text-2xl group-hover:text-[#39FF14] transition-colors tracking-wide">{sneaker.name}</h3>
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
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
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
            className="relative w-full max-w-4xl bg-[#141418] rounded-3xl overflow-hidden border border-white/10 grid md:grid-cols-2 shadow-[0_0_50px_rgba(0,0,0,0.5)]"
          >
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 z-10 p-2 bg-black/50 hover:bg-black rounded-full border border-white/10"
            >
              <X size={20} />
            </button>

            <div className="h-full aspect-square md:aspect-auto overflow-hidden bg-black">
              <img src={sneaker.image} alt={sneaker.name} className="w-full h-full object-cover" />
            </div>

            <div className="p-8 md:p-12 flex flex-col justify-center">
              <div className="mb-6">
                <p className="font-['JetBrains_Mono'] text-[#39FF14] text-[10px] uppercase tracking-[0.3em] mb-2">
                  {sneaker.brand} • {sneaker.category}
                </p>
                <h2 className="font-['Bebas_Neue'] text-5xl md:text-6xl mb-2 leading-tight">{sneaker.name}</h2>
                <div className="flex items-center gap-4">
                   <p className="font-['JetBrains_Mono'] text-2xl font-bold">${sneaker.price}</p>
                   <div className="px-3 py-1 bg-zinc-800 rounded-md border border-white/5">
                      <p className="font-['JetBrains_Mono'] text-[10px] text-zinc-400">SKU: {sneaker.sku}</p>
                   </div>
                </div>
              </div>

              <p className="text-zinc-400 text-sm leading-relaxed mb-8 font-['Inter']">
                {sneaker.description} Authentic sourcing, global standard.
              </p>

              <div className="mb-8">
                <p className="font-['JetBrains_Mono'] text-[10px] uppercase tracking-widest mb-4 text-zinc-500">Select Size (EU)</p>
                <div className="flex flex-wrap gap-2">
                  {sneaker.sizes.map(size => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`w-12 h-12 flex items-center justify-center rounded-xl border transition-all font-['JetBrains_Mono'] text-sm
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
                className={`w-full py-5 rounded-2xl font-bold uppercase tracking-[0.2em] text-sm transition-all flex items-center justify-center gap-3
                  ${selectedSize 
                    ? 'bg-white text-black hover:bg-[#39FF14] hover:shadow-[0_0_30px_rgba(255,255,255,0.2)]' 
                    : 'bg-zinc-800 text-zinc-500 cursor-not-allowed'}`}
              >
                Add to Drop <ShoppingBag size={18} />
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
    const message = `Hello THE DROP! I want to order:\n\n` + 
      items.map(item => `- ${item.name} (Size: ${item.selectedSize}) x${item.quantity} - $${item.price}`).join('\n') + 
      `\n\nTotal: $${totalPrice}\n\nPlease confirm availability!`;
    
    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/1234567890?text=${encoded}`, '_blank');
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
            className="fixed top-0 right-0 h-full w-full max-w-md bg-[#0B0B0E] border-l border-white/10 z-[260] flex flex-col shadow-2xl"
          >
            <div className="p-8 border-b border-white/10 flex justify-between items-center">
              <div>
                <h2 className="font-['Bebas_Neue'] text-3xl tracking-wide">Your Drop</h2>
                <p className="font-['JetBrains_Mono'] text-[10px] text-zinc-500 uppercase tracking-widest">{items.length} items in selection</p>
              </div>
              <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full transition-colors">
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-8 space-y-8">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center opacity-50">
                  <ShoppingBag size={48} className="mb-4 text-zinc-600" />
                  <p className="font-['JetBrains_Mono'] text-xs uppercase tracking-widest">Selection is empty</p>
                  <button 
                    onClick={onClose}
                    className="mt-6 text-[#39FF14] text-xs font-bold underline underline-offset-4"
                  >
                    Go back to shop
                  </button>
                </div>
              ) : (
                items.map((item) => (
                  <div key={`${item.id}-${item.selectedSize}`} className="flex gap-6 group">
                    <div className="w-24 h-24 bg-[#141418] rounded-xl overflow-hidden border border-white/10 shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-['Bebas_Neue'] text-xl leading-none truncate pr-2">{item.name}</h4>
                        <button onClick={() => onRemove(item.id, item.selectedSize)} className="text-zinc-600 hover:text-white transition-colors">
                          <Trash2 size={16} />
                        </button>
                      </div>
                      <div className="flex items-center gap-2 mb-4">
                        <span className="font-['JetBrains_Mono'] text-[10px] px-2 py-0.5 bg-zinc-800 rounded uppercase">Size {item.selectedSize}</span>
                        <span className="font-['JetBrains_Mono'] text-[10px] text-zinc-500">${item.price} each</span>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-3 bg-white/5 rounded-lg border border-white/10 px-2 py-1">
                          <button onClick={() => onUpdateQty(item.id, item.selectedSize, -1)} className="hover:text-[#39FF14]"><Minus size={14} /></button>
                          <span className="font-['JetBrains_Mono'] text-sm w-4 text-center">{item.quantity}</span>
                          <button onClick={() => onUpdateQty(item.id, item.selectedSize, 1)} className="hover:text-[#39FF14]"><Plus size={14} /></button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="p-8 bg-[#141418] border-t border-white/10">
              <div className="flex justify-between items-end mb-8">
                <div>
                  <p className="font-['JetBrains_Mono'] text-[10px] text-zinc-500 uppercase tracking-widest mb-1">Estimated Total</p>
                  <p className="font-['JetBrains_Mono'] text-3xl font-bold text-white">${totalPrice}</p>
                </div>
                <div className="text-right">
                   <p className="font-['JetBrains_Mono'] text-[10px] text-[#39FF14] uppercase tracking-widest">No Hidden Fees</p>
                </div>
              </div>

              <button
                disabled={items.length === 0}
                onClick={handleWhatsApp}
                className="w-full py-5 bg-[#39FF14] text-black font-bold uppercase tracking-[0.2em] text-sm rounded-2xl hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-3 shadow-[0_10px_30px_rgba(57,255,20,0.2)] disabled:grayscale disabled:opacity-50"
              >
                Send Selection to WhatsApp <ExternalLink size={18} />
              </button>
              <p className="mt-4 text-[10px] text-center text-zinc-500 font-['Inter'] uppercase tracking-widest leading-relaxed">
                Prices exclude shipping. Stock is verified manually by the vendor.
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
      <section id="collection" className="py-32 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div>
            <h2 className="font-['JetBrains_Mono'] text-[#39FF14] text-xs uppercase tracking-[0.5em] mb-4">Current Drops</h2>
            <h3 className="font-['Bebas_Neue'] text-6xl md:text-8xl tracking-tight leading-none uppercase">The <span className="text-zinc-800">Archives</span></h3>
          </div>
          
          <div className="flex gap-2 p-1 bg-white/5 rounded-xl border border-white/10 backdrop-blur-md">
            {(['All', 'Lifestyle', 'Basketball', 'Limited'] as const).map(filter => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-6 py-2 rounded-lg font-['JetBrains_Mono'] text-[10px] uppercase tracking-widest transition-all
                  ${activeFilter === filter ? 'bg-white text-black' : 'hover:bg-white/5 text-zinc-400'}`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
          {filteredSneakers.map(sneaker => (
            <ProductCard key={sneaker.id} sneaker={sneaker} onOpen={setSelectedSneaker} />
          ))}
        </div>
      </section>

      {/* Brand Mission Section */}
      <section id="about" className="py-32 bg-[#141418] border-y border-white/5 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">
          <div className="relative group">
            <div className="aspect-[4/5] bg-black rounded-3xl overflow-hidden border border-white/10">
              <img 
                src="https://images.unsplash.com/photo-1549197722-71405a44844c?q=80&w=1000&auto=format&fit=crop" 
                className="w-full h-full object-cover opacity-60 grayscale group-hover:grayscale-0 transition-all duration-1000"
                alt="Culture"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 w-64 p-6 bg-[#39FF14] text-black rounded-2xl rotate-3 shadow-2xl">
              <p className="font-['Bebas_Neue'] text-3xl mb-2">Verified Sourcing</p>
              <p className="font-['Inter'] text-[10px] uppercase font-bold tracking-widest leading-relaxed">
                Legit check on every single pair. No fakes. No games.
              </p>
            </div>
          </div>

          <div>
             <h4 className="font-['JetBrains_Mono'] text-[#39FF14] text-xs uppercase tracking-[0.5em] mb-6">Our DNA</h4>
             <h2 className="font-['Bebas_Neue'] text-5xl md:text-7xl mb-8 leading-tight">Beyond a Store, <br/>A Cultural Bridge.</h2>
             <p className="text-zinc-400 text-lg leading-relaxed mb-10 font-light">
               THE DROP isn't just about selling shoes. It's about the connection between New York's asphalt and Abidjan's energy. We curate pieces that carry stories, from limited editions to everyday icons.
             </p>
             <div className="grid grid-cols-2 gap-8">
               <div className="p-6 bg-white/5 rounded-2xl border border-white/5">
                 <Globe size={24} className="text-[#39FF14] mb-4" />
                 <h5 className="font-['Bebas_Neue'] text-2xl mb-2">Global Street</h5>
                 <p className="text-xs text-zinc-500 font-['Inter'] uppercase tracking-widest leading-relaxed">Sourced from worldwide drops.</p>
               </div>
               <div className="p-6 bg-white/5 rounded-2xl border border-white/5">
                 <Star size={24} className="text-[#39FF14] mb-4" />
                 <h5 className="font-['Bebas_Neue'] text-2xl mb-2">Hand Picked</h5>
                 <p className="text-xs text-zinc-500 font-['Inter'] uppercase tracking-widest leading-relaxed">Curated for the collectors.</p>
               </div>
             </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="py-20 px-6 border-t border-white/10 bg-[#0B0B0E]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-20">
          <div className="max-w-sm">
            <h2 className="font-['Bebas_Neue'] text-4xl tracking-widest mb-6 text-[#39FF14]">THE DROP</h2>
            <p className="text-zinc-500 font-['Inter'] text-sm uppercase tracking-widest leading-relaxed mb-8">
              Premium Streetwear Showroom. Worldwide shipping. Dedicated to the culture since day one.
            </p>
            <div className="flex gap-4">
               <a href="#" className="p-3 bg-white/5 rounded-full hover:bg-[#39FF14] hover:text-black transition-all">
                 <Instagram size={20} />
               </a>
               <a href="#" className="p-3 bg-white/5 rounded-full hover:bg-[#39FF14] hover:text-black transition-all">
                 <Search size={20} />
               </a>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-20">
            <div>
              <h5 className="font-['JetBrains_Mono'] text-[#39FF14] text-[10px] uppercase tracking-widest mb-6">Explore</h5>
              <ul className="space-y-4 font-['Inter'] text-xs text-zinc-500 uppercase tracking-widest">
                <li><a href="#" className="hover:text-white transition-colors">Lifestyle</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Basketball</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Limited Drops</a></li>
              </ul>
            </div>
            <div>
              <h5 className="font-['JetBrains_Mono'] text-[#39FF14] text-[10px] uppercase tracking-widest mb-6">Service</h5>
              <ul className="space-y-4 font-['Inter'] text-xs text-zinc-500 uppercase tracking-widest">
                <li><a href="#" className="hover:text-white transition-colors">Shipping Info</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Authentication</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            <div className="col-span-2 md:col-span-1">
              <h5 className="font-['JetBrains_Mono'] text-[#39FF14] text-[10px] uppercase tracking-widest mb-6">Newsletter</h5>
              <div className="flex border-b border-white/20 pb-2">
                <input 
                  type="email" 
                  placeholder="Drop your email..." 
                  className="bg-transparent w-full text-xs font-['Inter'] uppercase tracking-widest outline-none"
                />
                <button className="text-white hover:text-[#39FF14] transition-colors"><ChevronRight size={18} /></button>
              </div>
            </div>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto pt-20 mt-20 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 opacity-30">
          <p className="font-['JetBrains_Mono'] text-[9px] uppercase tracking-widest">© 2024 THE DROP SHOWROOM. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-8 font-['JetBrains_Mono'] text-[9px] uppercase tracking-widest">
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
