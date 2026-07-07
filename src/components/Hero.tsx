import React from 'react';
import { motion } from 'motion/react';
import { Calendar, Compass, ArrowRight, Star, Heart, Flame, ShieldAlert, Sparkles, Coffee } from 'lucide-react';

interface HeroProps {
  onScrollToMenu: () => void;
  onScrollToReserve: () => void;
  theme: 'light' | 'dark' | 'summer';
}

export default function Hero({ onScrollToMenu, onScrollToReserve, theme }: HeroProps) {
  const isLight = theme === 'light';
  const isSummer = theme === 'summer';

  // Dynamic Styles
  const heroSectionBg = isLight 
    ? 'bg-[#faf9f6]' 
    : isSummer 
    ? 'bg-[#fffdec]' 
    : 'bg-stone-950';

  const titleColor = isLight 
    ? 'text-[#1c1917]' 
    : isSummer 
    ? 'text-[#431407]' 
    : 'text-white';

  const descColor = isLight 
    ? 'text-stone-700' 
    : isSummer 
    ? 'text-[#78350f]' 
    : 'text-stone-300';

  const badgeClass = isLight 
    ? 'bg-amber-100/80 border-amber-200 text-[#b45309]' 
    : isSummer 
    ? 'bg-orange-100/80 border-orange-200 text-[#ea580c]' 
    : 'bg-amber-500/10 border-amber-500/30 text-amber-400';

  const badgePingColor = isLight ? 'bg-[#b45309]' : isSummer ? 'bg-[#ea580c]' : 'bg-amber-400';

  const gradientText = isLight 
    ? 'from-[#b45309] via-amber-700 to-[#b45309]' 
    : isSummer 
    ? 'from-[#ea580c] via-orange-600 to-[#ea580c]' 
    : 'from-amber-400 via-orange-400 to-amber-500';

  const statNumberColor = isLight 
    ? 'text-[#b45309]' 
    : isSummer 
    ? 'text-[#ea580c]' 
    : 'text-amber-400';

  const statLabelColor = isLight 
    ? 'text-[#57534e]' 
    : isSummer 
    ? 'text-[#78350f]' 
    : 'text-stone-400';

  const statBorderClass = isLight 
    ? 'border-stone-200' 
    : isSummer 
    ? 'border-amber-200/50' 
    : 'border-stone-800/80';

  const primaryBtnClass = isLight 
    ? 'bg-[#b45309] hover:bg-[#d97706] text-white shadow-lg shadow-amber-950/15' 
    : isSummer 
    ? 'bg-[#ea580c] hover:bg-[#f97316] text-white shadow-lg shadow-orange-500/15' 
    : 'bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-bold shadow-lg shadow-amber-500/10';

  const secondaryBtnClass = isLight 
    ? 'bg-white hover:bg-stone-50 text-stone-800 border border-stone-200 shadow-sm' 
    : isSummer 
    ? 'bg-[#fffcf0] hover:bg-[#fef3c7]/30 text-[#78350f] border border-[#fde68a] shadow-sm' 
    : 'bg-stone-900 hover:bg-stone-800 text-white border border-stone-800 hover:border-stone-700 shadow-inner';

  const dishCardBg = isLight 
    ? 'bg-white/90 border-[#ded9ce]' 
    : isSummer 
    ? 'bg-[#fffcf0]/90 border-[#fde68a]' 
    : 'bg-stone-900/45 border-stone-800/80';

  const dishTitleColor = isLight 
    ? 'text-stone-900 group-hover:text-[#b45309]' 
    : isSummer 
    ? 'text-[#431407] group-hover:text-[#ea580c]' 
    : 'text-white group-hover:text-amber-400';

  const dishBadgeBg = isLight ? 'bg-[#b45309]' : isSummer ? 'bg-[#ea580c]' : 'bg-amber-500';
  const dishBadgeText = isLight || isSummer ? 'text-white' : 'text-stone-950';

  // Choregraphed Spring variants for professional entry animations
  const heroContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
        delayChildren: 0.1,
      }
    }
  };

  const heroItemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 90,
        damping: 14
      }
    }
  };

  const slowFloatVariants = {
    animate: {
      y: [0, -10, 0],
      rotate: [0, 0.4, -0.4, 0],
      transition: {
        duration: 6,
        repeat: Infinity,
        ease: 'easeInOut'
      }
    }
  };

  return (
    <section
      id="home"
      className={`relative min-h-screen flex items-center justify-center pt-20 overflow-hidden transition-colors duration-300 ${heroSectionBg}`}
    >
      {/* BACKGROUND IMAGE WITH PREMIUM OVERLAY */}
      <div className="absolute inset-0 z-0">
        <motion.img
          initial={{ scale: 1.12, opacity: 0 }}
          animate={{ scale: 1.05, opacity: 1 }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1920&q=80"
          alt="Wavelength Cafe Interior"
          className="w-full h-full object-cover filter transition-all duration-300"
          style={{ filter: isLight ? 'brightness(0.88) contrast(0.95)' : isSummer ? 'brightness(0.92) contrast(0.98)' : 'brightness(0.32)' }}
          referrerPolicy="no-referrer"
        />
        
        {/* Dynamic gradient masks to enhance content contrast */}
        {isLight ? (
          <>
            <div className="absolute inset-0 bg-gradient-to-r from-[#faf9f6]/95 via-[#faf9f6]/80 to-transparent"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#faf9f6] via-transparent to-[#faf9f6]/50"></div>
          </>
        ) : isSummer ? (
          <>
            <div className="absolute inset-0 bg-gradient-to-r from-[#fffdec]/95 via-[#fffdec]/80 to-transparent"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-[#fffdec] via-transparent to-[#fffdec]/50"></div>
          </>
        ) : (
          <>
            <div className="absolute inset-0 bg-gradient-to-r from-stone-950/92 via-stone-950/65 to-transparent"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-transparent to-stone-950/50"></div>
          </>
        )}
        
        {/* Abstract animated light rays or wave contours */}
        <div className={`absolute -bottom-40 -left-40 w-[600px] h-[600px] rounded-full blur-[125px] mix-blend-screen animate-pulse ${
          isLight ? 'bg-amber-100/10' : isSummer ? 'bg-orange-200/10' : 'bg-orange-500/5'
        }`}></div>
        <div className={`absolute top-20 right-10 w-[400px] h-[400px] rounded-full blur-[110px] mix-blend-screen animate-pulse delay-700 ${
          isLight ? 'bg-orange-100/10' : isSummer ? 'bg-amber-200/15' : 'bg-amber-500/5'
        }`}></div>
      </div>

      {/* CORE CONTENT */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 text-left w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* LEFT SIDE TEXT & ACTION (STAGGERED CONTAINER) */}
          <motion.div 
            variants={heroContainerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-8 space-y-6 sm:space-y-8" 
            id="hero-text-block"
          >
            {/* AMBIENT BADGE */}
            <motion.div
              variants={heroItemVariants}
              className={`inline-flex items-center space-x-2 border px-3.5 py-1.5 rounded-full ${badgeClass}`}
            >
              <span className={`w-2 h-2 rounded-full animate-ping ${badgePingColor}`}></span>
              <span className="text-[10px] sm:text-xs font-black tracking-widest uppercase font-mono">
                Now open in Six Mile, Guwahati
              </span>
            </motion.div>

            {/* MAIN STATEMENT */}
            <div className="space-y-3 sm:space-y-4">
              <motion.h2
                variants={heroItemVariants}
                className={`text-4xl sm:text-5xl lg:text-7xl font-black tracking-tight leading-[1.1] font-sans ${titleColor}`}
              >
                Where Culinary <br />
                <span className={`text-transparent bg-clip-text bg-gradient-to-r font-serif font-normal italic pr-2 ${gradientText}`}>
                  Craft Meets Vibes
                </span>
              </motion.h2>
              
              <motion.p
                variants={heroItemVariants}
                className={`text-base sm:text-lg lg:text-xl max-w-2xl font-light leading-relaxed ${descColor}`}
              >
                Step onto the perfect wavelength. A cozy, premium visual escape offering 
                Guwahati’s finest hand-brewed coffees, wood-fired artisanal pizzas, double-patty gourmet burgers, and piping hot Himalayan momos.
              </motion.p>
            </div>

            {/* STATS INFOGRAPHIC (STAGGERED ITEM) */}
            <motion.div
              variants={heroItemVariants}
              className={`grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl border-t pt-6 sm:pt-8 ${statBorderClass}`}
            >
              <div className="group cursor-default">
                <p className={`text-xl sm:text-2xl font-black font-sans transition-all duration-300 group-hover:scale-105 ${statNumberColor}`}>4.8 ★</p>
                <p className={`text-xs font-mono font-bold tracking-wide mt-1 ${statLabelColor}`}>840+ Google Reviews</p>
              </div>
              <div className="group cursor-default">
                <p className={`text-xl sm:text-2xl font-black font-sans transition-all duration-300 group-hover:scale-105 ${isLight || isSummer ? 'text-stone-900' : 'text-white'}`}>100%</p>
                <p className={`text-xs font-mono font-bold tracking-wide mt-1 ${statLabelColor}`}>Artisanal & Fresh</p>
              </div>
              <div className="group cursor-default">
                <p className={`text-xl sm:text-2xl font-black font-sans transition-all duration-300 group-hover:scale-105 ${isLight || isSummer ? 'text-stone-900' : 'text-white'}`}>11 AM</p>
                <p className={`text-xs font-mono font-bold tracking-wide mt-1 ${statLabelColor}`}>Until 11 PM Daily</p>
              </div>
              <div className="group cursor-default">
                <p className={`text-xl sm:text-2xl font-black font-sans transition-all duration-300 group-hover:scale-105 ${isLight || isSummer ? 'text-stone-900' : 'text-white'}`}>Cozy</p>
                <p className={`text-xs font-mono font-bold tracking-wide mt-1 ${statLabelColor}`}>Indoor & Deck Areas</p>
              </div>
            </motion.div>

            {/* CTA ACTION BUTTONS */}
            <motion.div
              variants={heroItemVariants}
              className="flex flex-col sm:flex-row gap-3.5 sm:gap-4 pt-2 w-full max-w-md sm:max-w-none"
              id="hero-cta-buttons"
            >
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={onScrollToMenu}
                className={`px-8 py-4 rounded-xl transition-all cursor-pointer flex items-center justify-center space-x-2.5 group text-xs sm:text-sm font-extrabold tracking-wider uppercase ${primaryBtnClass}`}
              >
                <span>Browse Digital Menu</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={onScrollToReserve}
                className={`font-extrabold px-8 py-4 rounded-xl transition-all cursor-pointer flex items-center justify-center space-x-2 text-xs sm:text-sm tracking-wider uppercase ${secondaryBtnClass}`}
              >
                <Calendar className="w-4 h-4 text-amber-500 shrink-0" />
                <span>Reserve Premium Table</span>
              </motion.button>
            </motion.div>
          </motion.div>

          {/* RIGHT SIDE FEATURED DISH CARD (CONTINUOUS FLOAT + HOVER REACTION) */}
          <div className="lg:col-span-4 w-full mt-10 lg:mt-0 flex justify-center" id="hero-featured-spot">
            <motion.div
              variants={slowFloatVariants}
              animate="animate"
              whileHover={{ scale: 1.03, y: -4, rotate: 1 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className={`p-4 rounded-3xl backdrop-blur-md border shadow-2xl w-full max-w-sm group ${dishCardBg}`}
            >
              {/* IMAGE FRAME */}
              <div className="relative aspect-square overflow-hidden rounded-2xl bg-stone-950">
                <img
                  src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=500&q=80"
                  alt="Famous Hazelnut Frappe"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/70 to-transparent"></div>
                <span className={`absolute top-3 right-3 font-black text-[9px] px-2.5 py-1 rounded-full uppercase tracking-widest shadow-md ${dishBadgeBg} ${dishBadgeText}`}>
                  Best Seller
                </span>
              </div>

              {/* CARD FOOTER */}
              <div className="mt-4 px-2 pb-2">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className={`text-base font-extrabold font-sans transition-colors ${dishTitleColor}`}>
                      Hazelnut Frappe
                    </h3>
                    <p className={`text-xs mt-1 leading-normal ${isLight || isSummer ? 'text-stone-500' : 'text-stone-400'}`}>
                      Our customer-voted legendary cold brew blend.
                    </p>
                  </div>
                  <span className={`font-black text-base ${isLight || isSummer ? 'text-[#b45309]' : isSummer ? 'text-[#ea580c]' : 'text-amber-500'}`}>₹180</span>
                </div>
                
                <div className={`flex items-center space-x-4 mt-3 pt-3 border-t text-[10px] font-mono font-bold ${
                  isLight ? 'border-stone-150 text-stone-500' : isSummer ? 'border-amber-100 text-stone-500' : 'border-stone-800/60 text-stone-400'
                }`}>
                  <span className="flex items-center space-x-1">
                    <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500 shrink-0 animate-pulse" />
                    <span className={isLight || isSummer ? 'text-stone-850 font-black' : 'text-white'}>4.8</span>
                  </span>
                  <span>•</span>
                  <span>Creamy Whipped Topping</span>
                </div>
              </div>
            </motion.div>
          </div>
          
        </div>
      </div>
    </section>
  );
}
