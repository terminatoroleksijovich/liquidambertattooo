/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform, AnimatePresence } from "motion/react";
import { Menu, X, Search, ArrowRight, Instagram, Facebook, MapPin, Mail, ShieldCheck, ChevronDown, Phone, Users, PenTool } from "lucide-react";
import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["Home", "Tattoos", "Piercing", "F.A.Q.", "About", "Store", "Art Gallery", "Events", "Contact"];

const ARTISTS = [
  "Justina Kervel", "Milo Marcelo", "Diana Lin", "Adrian Cier", 
  "Ashley Horncastle", "Miranda Boire", "Robin Van Gorn", "Clara Ryu", "Tomek Glinski"
];

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showAllArtists, setShowAllArtists] = useState(false);
  
  // Parallax refs
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Global scroll for hero parallax
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 1000], [0, 300]);
  const heroOpacity = useTransform(scrollY, [0, 600], [1, 0]);

  // Section specific parallax
  const aboutY1 = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const aboutY2 = useTransform(scrollYProgress, [0, 1], [0, 150]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMobileMenuOpen]);

  return (
    <div ref={containerRef} className="min-h-screen bg-[#050505] text-[#f5f5f5] selection:bg-[#D97706] selection:text-white">
      
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'bg-[#050505]/80 backdrop-blur-lg py-4 border-b border-white/5' : 'bg-transparent py-8'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <a href="#" className="font-display text-2xl md:text-3xl tracking-widest text-white font-bold">
            LIQUID <span className="text-[#D97706] italic font-normal">AMBER</span>
          </a>
          
          <div className="hidden lg:flex space-x-8 items-center">
            {NAV_LINKS.map(link => (
              <a key={link} href="#" className="text-xs font-medium uppercase tracking-[0.2em] hover:text-[#D97706] transition-colors relative group">
                {link}
                <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-[#D97706] transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </div>

          <button className="lg:hidden text-white hover:text-[#D97706] transition-colors" onClick={() => setIsMobileMenuOpen(true)}>
            <Menu size={32} strokeWidth={1.5} />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, clipPath: "circle(0% at 100% 0)" }}
            animate={{ opacity: 1, clipPath: "circle(150% at 100% 0)" }}
            exit={{ opacity: 0, clipPath: "circle(0% at 100% 0)" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[100] bg-[#0a0a0a] flex flex-col"
          >
            <div className="p-6 flex justify-between items-center border-b border-white/5">
              <span className="font-display text-2xl tracking-widest text-white">LIQUID <span className="text-[#D97706] italic">AMBER</span></span>
              <button className="text-white hover:text-[#D97706] transition-colors" onClick={() => setIsMobileMenuOpen(false)}>
                <X size={32} strokeWidth={1.5} />
              </button>
            </div>
            <div className="flex-1 flex flex-col justify-center px-8 space-y-6 overflow-y-auto py-12">
              {NAV_LINKS.map((link, i) => (
                <motion.a 
                  key={link} 
                  href="#" 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 + 0.2 }}
                  className="font-display text-4xl md:text-5xl uppercase tracking-widest text-gray-400 hover:text-white hover:italic transition-all duration-300"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section with Video Background */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div style={{ y: heroY, opacity: heroOpacity }} className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/80 via-[#050505]/40 to-[#050505] z-10" />
          <img 
            src="https://images.unsplash.com/photo-1562962230-16e4623d36e6?q=80&w=2000&auto=format&fit=crop" 
            alt="Tattoo Artist" 
            className="w-full h-full object-cover grayscale-[0.5] opacity-60"
            referrerPolicy="no-referrer"
          />
        </motion.div>

        <div className="relative z-10 text-center px-6 max-w-6xl mx-auto mt-20 flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          >
            <h1 className="font-display text-6xl sm:text-8xl md:text-9xl lg:text-[11rem] leading-[0.9] text-white mb-4 tracking-tighter">
              LIQUID <span className="italic text-[#D97706] font-light pr-4">AMBER</span>
            </h1>
            <p className="font-display text-xl sm:text-2xl md:text-3xl tracking-[0.3em] text-gray-300 uppercase mt-4">
              Tattoo & Art Collective
            </p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-16"
          >
            <button className="group relative inline-flex items-center justify-center px-10 py-5 font-medium text-white uppercase tracking-[0.2em] text-sm overflow-hidden border border-white/20 hover:border-[#D97706] transition-colors duration-500">
              <span className="absolute inset-0 bg-[#D97706] translate-y-[100%] group-hover:translate-y-0 transition-transform duration-500 ease-in-out"></span>
              <span className="relative flex items-center gap-4 z-10 group-hover:text-black transition-colors duration-500">
                View Portfolios
                <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform duration-300" />
              </span>
            </button>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-gray-400"
        >
          <span className="text-xs uppercase tracking-[0.3em]">Scroll</span>
          <motion.div 
            animate={{ y: [0, 10, 0] }} 
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          >
            <ChevronDown size={20} className="text-[#D97706]" />
          </motion.div>
        </motion.div>
      </section>
      
      {/* About Section - Asymmetrical Parallax */}
      <section className="py-32 md:py-48 px-6 max-w-7xl mx-auto relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Text Block */}
          <motion.div
            style={{ y: aboutY2 }}
            className="lg:col-span-5 lg:col-start-1 z-10"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-[1px] bg-[#D97706]"></div>
              <span className="text-[#D97706] uppercase tracking-[0.3em] text-xs font-bold">Est. 2001</span>
            </div>
            <h2 className="font-display text-5xl md:text-7xl mb-8 leading-[1.1]">
              Crafting <br/>
              <span className="italic text-gray-400 font-light">Masterpieces</span> <br/>
              on Skin.
            </h2>
            <p className="text-gray-400 text-base md:text-lg leading-relaxed mb-10 font-light max-w-md">
              Liquid Amber Tattoo & Art Collective has been providing quality custom and cosmetic tattoos, alongside a curated art gallery dedicated to showcasing local artists for over two decades.
            </p>
            
            <div className="flex items-start gap-6 p-8 border border-white/5 bg-white/[0.02] backdrop-blur-sm relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-r from-[#D97706]/10 to-transparent translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-700 ease-out" />
              <ShieldCheck className="w-8 h-8 text-[#D97706] shrink-0 relative z-10" strokeWidth={1.5} />
              <div className="relative z-10">
                <h3 className="font-display text-2xl tracking-wide mb-3">Health Board Approved</h3>
                <p className="text-sm text-gray-400 leading-relaxed font-light">Adhering to the highest level of cleanliness and professionalism to ensure a safe, welcoming environment.</p>
              </div>
            </div>
          </motion.div>

          {/* Right Image Block with Parallax */}
          <div className="lg:col-span-6 lg:col-start-7 relative h-[600px] md:h-[800px] w-full">
            <motion.div
              style={{ y: aboutY1 }}
              className="absolute inset-0"
            >
              <img 
                src="https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?q=80&w=1200&auto=format&fit=crop" 
                alt="Studio Interior" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                referrerPolicy="no-referrer"
              />
              {/* Decorative Frame */}
              <div className="absolute -inset-4 border border-white/10 pointer-events-none hidden md:block" />
            </motion.div>
            
            {/* Floating Badge */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="absolute -bottom-10 -left-10 md:-bottom-16 md:-left-16 w-48 h-48 md:w-56 md:h-56 bg-[#D97706] rounded-full flex flex-col items-center justify-center text-black shadow-2xl z-20"
            >
              {/* Circular Text SVG */}
              <div className="absolute inset-2 animate-[spin_20s_linear_infinite]">
                <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
                  <path id="circlePath" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" fill="transparent" />
                  <text className="text-[11px] font-bold uppercase tracking-[0.2em] fill-black">
                    <textPath href="#circlePath" startOffset="0%">
                      • Vancouver Tattoo Studio • Art Gallery
                    </textPath>
                  </text>
                </svg>
              </div>
              <span className="font-display text-5xl md:text-6xl leading-none relative z-10">20+</span>
              <span className="font-bold uppercase tracking-widest text-[10px] md:text-xs mt-2 relative z-10 text-center">Years of<br/>Excellence</span>
            </motion.div>
          </div>

        </div>
      </section>
      
      {/* Why Trust Us Section */}
      <section className="py-24 md:py-32 bg-[#050505] relative z-20 border-t border-white/5 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl mb-6">Beyond the <span className="italic text-[#D97706]">Ink</span></h2>
            <p className="text-gray-400 max-w-2xl mx-auto font-light text-lg">More than just a tattoo studio. We are a collective dedicated to transforming your ideas into lifelong art.</p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative p-10 border border-white/10 bg-[#0a0a0a] hover:border-[#D97706]/50 transition-all duration-500 overflow-hidden flex flex-col h-full"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#D97706] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute -bottom-10 -right-10 text-9xl font-display text-white/[0.02] group-hover:text-[#D97706]/[0.05] transition-colors duration-500 pointer-events-none">01</div>
              
              <div className="mb-8 text-[#D97706] opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500">
                <Users size={40} strokeWidth={1} />
              </div>
              
              <h3 className="font-display text-2xl mb-4 text-white group-hover:text-[#D97706] transition-colors duration-300">Who We Are</h3>
              <p className="text-gray-400 font-light leading-relaxed relative z-10">We are a diverse collective of award-winning artists, visionaries, and creators. Since 2001, Liquid Amber has been a cornerstone of Vancouver's creative community, blending fine art with premium tattooing.</p>
            </motion.div>

            {/* Card 2 */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.3 }}
              whileHover={{ y: -10 }}
              className="group relative p-10 border border-white/10 bg-[#0a0a0a] hover:border-[#D97706]/50 transition-all duration-500 overflow-hidden flex flex-col h-full"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#D97706] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute -bottom-10 -right-10 text-9xl font-display text-white/[0.02] group-hover:text-[#D97706]/[0.05] transition-colors duration-500 pointer-events-none">02</div>
              
              <div className="mb-8 text-[#D97706] opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500">
                <ShieldCheck size={40} strokeWidth={1} />
              </div>
              
              <h3 className="font-display text-2xl mb-4 text-white group-hover:text-[#D97706] transition-colors duration-300">Why Trust Us</h3>
              <p className="text-gray-400 font-light leading-relaxed relative z-10">Your safety and comfort are our highest priorities. We are fully Health Board approved, maintaining rigorous sterilization standards. Our transparent process ensures you are informed and comfortable every step of the way.</p>
            </motion.div>

            {/* Card 3 */}
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.5 }}
              whileHover={{ y: -10 }}
              className="group relative p-10 border border-white/10 bg-[#0a0a0a] hover:border-[#D97706]/50 transition-all duration-500 overflow-hidden flex flex-col h-full"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#D97706] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute -bottom-10 -right-10 text-9xl font-display text-white/[0.02] group-hover:text-[#D97706]/[0.05] transition-colors duration-500 pointer-events-none">03</div>
              
              <div className="mb-8 text-[#D97706] opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500">
                <PenTool size={40} strokeWidth={1} />
              </div>
              
              <h3 className="font-display text-2xl mb-4 text-white group-hover:text-[#D97706] transition-colors duration-300">What We Solve</h3>
              <p className="text-gray-400 font-light leading-relaxed relative z-10">Struggling with a bad tattoo or an incomplete concept? We specialize in complex cover-ups, scar camouflage, and collaborative custom designs, turning your creative blocks into stunning, wearable masterpieces.</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Artists Interactive Grid */}
      <section className="py-32 bg-[#0a0a0a] relative z-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8 border-b border-white/10 pb-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="font-display text-5xl md:text-7xl mb-4">
                Resident <span className="italic text-[#D97706] font-light">Artists</span>
              </h2>
              <p className="text-gray-400 max-w-lg font-light leading-relaxed">
                Home to a diverse group of 9 talented resident artists, each bringing their unique style, vision, and mastery to the collective.
              </p>
            </motion.div>
            <motion.a 
              href="#" 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] hover:text-[#D97706] transition-colors group pb-2"
            >
              Explore All <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform duration-300" />
            </motion.a>
          </div>

          {/* Masonry-style Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
            {(showAllArtists ? ARTISTS : ARTISTS.slice(0, 3)).map((artist, index) => (
              <motion.div 
                key={artist}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: (index % 3) * 0.15 }}
                className={`group cursor-pointer ${index % 3 === 1 ? 'md:mt-16' : ''} ${index % 3 === 2 ? 'lg:mt-32' : ''}`}
              >
                <div className="relative aspect-[3/4] overflow-hidden mb-6">
                  <img 
                    src={`https://picsum.photos/seed/${artist.replace(' ', '')}/800/1000`} 
                    alt={artist} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000"
                    referrerPolicy="no-referrer"
                  />
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full border border-white/50 flex items-center justify-center backdrop-blur-sm scale-50 group-hover:scale-100 transition-transform duration-500 delay-100">
                      <ArrowRight size={24} className="text-white" />
                    </div>
                  </div>
                </div>
                <div className="flex justify-between items-center border-t border-white/10 pt-4">
                  <h3 className="font-display text-2xl tracking-wide group-hover:text-[#D97706] transition-colors duration-300">{artist}</h3>
                  <span className="text-xs text-gray-500 uppercase tracking-widest">Portfolio</span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Show More Button */}
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-20 flex justify-center"
          >
            <button 
              onClick={() => setShowAllArtists(!showAllArtists)}
              className="px-10 py-4 font-medium text-white uppercase tracking-[0.2em] text-sm border border-white/20 hover:border-[#D97706] hover:bg-[#D97706] hover:text-black transition-all duration-300"
            >
              {showAllArtists ? "Show Less" : "View All Artists"}
            </button>
          </motion.div>
        </div>
      </section>
      
      {/* Search & Newsletter - Split Layout */}
      <section className="relative z-20 border-y border-white/10">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          
          {/* Search Section */}
          <div className="p-12 md:p-24 lg:p-32 flex flex-col justify-center bg-[#050505] border-b lg:border-b-0 lg:border-r border-white/10">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="font-display text-4xl md:text-5xl mb-6">Find Your <span className="italic text-[#D97706]">Style</span></h2>
              <p className="text-gray-400 mb-12 text-base font-light leading-relaxed max-w-md">
                Looking for a certain tattoo style or image? Enter your query below to explore our artists' portfolios.
              </p>
              <div className="relative group">
                <input 
                  type="text" 
                  placeholder="e.g. Traditional, Realism, Floral..." 
                  className="w-full bg-transparent border-b border-white/30 py-4 pl-0 pr-12 text-lg text-white placeholder:text-gray-600 focus:outline-none focus:border-[#D97706] transition-colors font-light"
                />
                <button className="absolute right-0 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#D97706] hover:text-[#D97706] transition-colors">
                  <Search size={24} strokeWidth={1.5} />
                </button>
              </div>
            </motion.div>
          </div>

          {/* Newsletter Section */}
          <div className="p-12 md:p-24 lg:p-32 flex flex-col justify-center bg-[#0a0a0a] relative overflow-hidden">
            {/* Abstract Background Glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#D97706]/10 rounded-full blur-[100px] pointer-events-none" />
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative z-10"
            >
              <h2 className="font-display text-4xl md:text-5xl mb-6">Stay in the <span className="italic text-[#D97706]">Loop</span></h2>
              <p className="text-gray-400 mb-12 text-base font-light leading-relaxed max-w-md">
                Sign up with your email address to receive news, updates, and exclusive guest artist announcements.
              </p>
              <form className="flex flex-col sm:flex-row gap-4" onSubmit={(e) => e.preventDefault()}>
                <input 
                  type="email" 
                  placeholder="Email Address" 
                  className="flex-1 bg-transparent border border-white/20 px-6 py-4 text-white placeholder:text-gray-600 focus:outline-none focus:border-[#D97706] transition-colors font-light"
                  required
                />
                <button 
                  type="submit"
                  className="px-8 py-4 font-medium text-black uppercase tracking-[0.2em] text-sm bg-[#D97706] hover:bg-white transition-colors whitespace-nowrap"
                >
                  Subscribe
                </button>
              </form>
            </motion.div>
          </div>

        </div>
      </section>
      
      {/* Booking & Contact Section */}
      <section className="py-24 md:py-32 bg-[#0a0a0a] relative z-20 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-display text-5xl md:text-6xl mb-6">Ready to <span className="italic text-[#D97706]">Begin?</span></h2>
              <p className="text-gray-400 text-lg font-light leading-relaxed mb-10 max-w-md">
                Whether you have a fully realized concept or just a spark of an idea, our artists are ready to bring it to life. Book a free consultation call today.
              </p>
              <div className="space-y-6 mb-10">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-[#D97706]">
                    <Phone size={20} strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Call Us</p>
                    <p className="text-lg text-white font-light">+1 (604) 555-0199</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-[#D97706]">
                    <Mail size={20} strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">Email Us</p>
                    <p className="text-lg text-white font-light">info@liquidambertattoo.com</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-[#050505] p-8 md:p-12 border border-white/10 relative">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#D97706]/10 rounded-full blur-3xl" />
              <h3 className="font-display text-3xl mb-8 relative z-10">Request a Callback</h3>
              <form className="space-y-6 relative z-10" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <input type="text" placeholder="Your Name" className="w-full bg-transparent border-b border-white/20 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-[#D97706] transition-colors font-light" required />
                  <input type="tel" placeholder="Phone Number" className="w-full bg-transparent border-b border-white/20 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-[#D97706] transition-colors font-light" required />
                </div>
                <input type="email" placeholder="Email Address" className="w-full bg-transparent border-b border-white/20 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-[#D97706] transition-colors font-light" required />
                <textarea placeholder="Tell us about your idea..." rows={3} className="w-full bg-transparent border-b border-white/20 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-[#D97706] transition-colors font-light resize-none" required></textarea>
                <button type="submit" className="w-full py-4 font-medium text-black uppercase tracking-[0.2em] text-sm bg-[#D97706] hover:bg-white transition-colors mt-4">
                  Book Consultation
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="bg-[#050505] pt-24 pb-12 relative z-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16 mb-20">
            
            <div className="lg:col-span-5">
              <h2 className="font-display text-3xl mb-8 tracking-widest">LIQUID <span className="italic text-[#D97706]">AMBER</span></h2>
              <p className="text-gray-400 max-w-sm mb-10 leading-relaxed font-light">
                Vancouver tattoo studio & art gallery, featuring resident and guest tattoo artists from all over the world in a creative and welcoming space.
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-[#D97706] hover:border-[#D97706] hover:text-black transition-all duration-300">
                  <Instagram size={18} strokeWidth={1.5} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-[#D97706] hover:border-[#D97706] hover:text-black transition-all duration-300">
                  <Facebook size={18} strokeWidth={1.5} />
                </a>
                <a href="#" className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-[#D97706] hover:border-[#D97706] hover:text-black transition-all duration-300">
                  <Mail size={18} strokeWidth={1.5} />
                </a>
              </div>
            </div>
            
            <div className="lg:col-span-3 lg:col-start-7">
              <h3 className="font-display text-xl mb-8 tracking-wide text-white">Explore</h3>
              <ul className="space-y-4">
                {["Tattoos", "Piercing", "Art Gallery", "Store", "Events"].map(link => (
                  <li key={link}>
                    <a href="#" className="text-gray-400 hover:text-[#D97706] transition-colors uppercase text-xs tracking-[0.2em] font-medium">{link}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-3">
              <h3 className="font-display text-xl mb-8 tracking-wide text-white">Visit Us</h3>
              <ul className="space-y-6 text-gray-400 font-light">
                <li className="flex items-start gap-4">
                  <MapPin size={20} className="shrink-0 text-[#D97706] mt-1" strokeWidth={1.5} />
                  <span className="leading-relaxed">Commercial Drive<br/>Vancouver, BC</span>
                </li>
                <li>
                  <a href="#" className="text-[#D97706] hover:text-white transition-colors uppercase text-xs tracking-[0.2em] font-medium flex items-center gap-2 group">
                    Get Directions
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10 text-xs text-gray-500 uppercase tracking-widest font-medium">
            <p>© {new Date().getFullYear()} Liquid Amber Tattoo & Art Collective.</p>
            <div className="flex gap-8 mt-6 md:mt-0">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}