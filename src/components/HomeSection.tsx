import React from 'react';
import { motion } from 'motion/react';
import { Calendar, Compass, ArrowRight, Star, Heart, Coffee, ShieldCheck, Flame, UtensilsCrossed, Sparkles } from 'lucide-react';
import { MenuItem } from '../types';

interface HomeSectionProps {
  theme: 'light' | 'dark' | 'summer';
  onNavigate: (page: string) => void;
  onAddToCart: (item: MenuItem) => void;
  featuredItems: MenuItem[];
}

export default function HomeSection({ theme, onNavigate, onAddToCart, featuredItems }: HomeSectionProps) {
  const isLight = theme === 'light';
  const isSummer = theme === 'summer';

  // Theme-specific colors
  const bgClass = isLight 
    ? 'bg-[#faf9f6]' 
    : isSummer 
    ? 'bg-[#fffdec]' 
    : 'bg-stone-950';

  const titleColor = isLight 
    ? 'text-[#1c1917]' 
    : isSummer 
    ? 'text-[#431407]' 
    : 'text-white';

  const textColor = isLight 
    ? 'text-[#57534e]' 
    : isSummer 
    ? 'text-[#78350f]' 
    : 'text-stone-300';

  const cardBg = isLight 
    ? 'bg-white border-[#e6e2da] shadow-sm hover:shadow-md' 
    : isSummer 
    ? 'bg-white border-[#fde68a] shadow-sm hover:shadow-md' 
    : 'bg-stone-900/60 border-stone-850 shadow-xl';

  const subtitleColor = isLight 
    ? 'text-[#b45309]' 
    : isSummer 
    ? 'text-[#ea580c]' 
    : 'text-amber-500';

  const accentColor = isLight 
    ? 'text-[#b45309]' 
    : isSummer 
    ? 'text-[#ea580c]' 
    : 'text-amber-400';

  const primaryBtn = isLight 
    ? 'bg-[#b45309] hover:bg-[#d97706] text-white shadow-md shadow-amber-950/10' 
    : isSummer 
    ? 'bg-[#ea580c] hover:bg-[#f97316] text-white shadow-md shadow-orange-500/10' 
    : 'bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-bold';

  const secondaryBtn = isLight 
    ? 'bg-white hover:bg-[#f3f1ed] text-[#1c1917] border-[#ded9ce]' 
    : isSummer 
    ? 'bg-[#fffcf0] hover:bg-[#fef3c7]/60 text-[#431407] border-[#fde68a]' 
    : 'bg-stone-900 hover:bg-stone-800 text-white border-stone-800';

  const statsBorder = isLight 
    ? 'border-[#e6e2da]' 
    : isSummer 
    ? 'border-[#fde68a]' 
    : 'border-stone-800/80';

  // Hero Background Image based on mode
  const heroImage = isSummer
    ? "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=1920&q=80" // Mojito, bright drinks
    : "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1920&q=80"; // Moody lounge interior

  const heroOverlay = isLight
    ? 'from-[#faf9f6]/95 via-[#faf9f6]/80 to-transparent'
    : isSummer
    ? 'from-[#fffdec]/90 via-[#fffdec]/75 to-transparent'
    : 'from-stone-950/95 via-stone-950/70 to-transparent';

  const heroOverlayBottom = isLight
    ? 'from-[#faf9f6] via-transparent to-[#faf9f6]/50'
    : isSummer
    ? 'from-[#fffdec] via-transparent to-[#fffdec]/50'
    : 'from-stone-950 via-transparent to-stone-950/50';

  return (
    <div className={`min-h-screen ${bgClass} transition-colors duration-300 pb-16`}>
      {/* 1. HERO BANNER */}
      <section className="relative min-h-[90vh] flex items-center justify-center pt-20 overflow-hidden">
        {/* BACKGROUND IMAGE WITH INTENTIONAL OVERLAY */}
        <div className="absolute inset-0 z-0">
          <img
            src={heroImage}
            alt="Wavelength Cafe Experience"
            className={`w-full h-full object-cover scale-105 filter transition-all duration-700 ${
              isLight ? 'brightness-[0.9] contrast-[0.95]' : isSummer ? 'brightness-[0.85]' : 'brightness-[0.35]'
            }`}
            referrerPolicy="no-referrer"
          />
          <div className={`absolute inset-0 bg-gradient-to-r ${heroOverlay}`}></div>
          <div className={`absolute inset-0 bg-gradient-to-t ${heroOverlayBottom}`}></div>
          
          {/* Theme elements */}
          {isSummer && (
            <div className="absolute -bottom-20 -left-20 w-[500px] h-[500px] rounded-full bg-orange-400/20 blur-[120px] animate-pulse"></div>
          )}
        </div>

        {/* HERO CONTENT */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 text-left w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* LEFT TEXT CONTAINER */}
            <div className="lg:col-span-8 space-y-6 sm:space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className={`inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full border ${
                  isLight 
                    ? 'bg-amber-100/50 border-amber-200' 
                    : isSummer 
                    ? 'bg-orange-100/60 border-orange-200' 
                    : 'bg-amber-500/10 border-amber-500/30'
                }`}
              >
                <span className={`w-2 h-2 rounded-full animate-ping ${isLight ? 'bg-amber-600' : isSummer ? 'bg-orange-600' : 'bg-amber-400'}`}></span>
                <span className={`text-xs font-bold tracking-wider uppercase font-mono ${
                  isLight ? 'text-amber-800' : isSummer ? 'text-orange-800' : 'text-amber-400'
                }`}>
                  Now open in Six Mile, Guwahati
                </span>
              </motion.div>

              <div className="space-y-3 sm:space-y-4">
                <motion.h2
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  className={`text-4xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight leading-[1.15] font-sans ${titleColor}`}
                >
                  Where Culinary <br />
                  <span className={`text-transparent bg-clip-text font-serif font-normal italic pr-2 ${
                    isLight 
                      ? 'bg-gradient-to-r from-amber-700 to-orange-600' 
                      : isSummer 
                      ? 'bg-gradient-to-r from-[#ea580c] to-[#e11d48]' 
                      : 'bg-gradient-to-r from-amber-400 via-orange-400 to-amber-500'
                  }`}>
                    Craft Meets Vibes
                  </span>
                </motion.h2>
                
                <motion.p
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className={`text-sm sm:text-base lg:text-lg max-w-2xl font-light leading-relaxed ${textColor}`}
                >
                  Step onto the perfect wavelength. A luxurious aesthetic escape where hand-brewed coffees, stone-baked sourdough pizzas, double-patty gourmet burgers, and crispy pan-fried momos are treated as pure acoustic and visual craft.
                </motion.p>
              </div>

              {/* STATS DECK */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className={`grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-3xl border-t pt-6 sm:pt-8 ${statsBorder}`}
              >
                <div>
                  <p className={`text-xl sm:text-2xl font-black font-sans ${accentColor}`}>4.8 ★</p>
                  <p className={`text-[10px] uppercase font-mono tracking-wider mt-1 ${textColor}`}>840+ Local Reviews</p>
                </div>
                <div>
                  <p className={`text-xl sm:text-2xl font-black font-sans ${titleColor}`}>100%</p>
                  <p className={`text-[10px] uppercase font-mono tracking-wider mt-1 ${textColor}`}>Artisanal & Fresh</p>
                </div>
                <div>
                  <p className={`text-xl sm:text-2xl font-black font-sans ${titleColor}`}>11:00 AM</p>
                  <p className={`text-[10px] uppercase font-mono tracking-wider mt-1 ${textColor}`}>Until 11 PM Daily</p>
                </div>
                <div>
                  <p className={`text-xl sm:text-2xl font-black font-sans ${titleColor}`}>Cozy</p>
                  <p className={`text-[10px] uppercase font-mono tracking-wider mt-1 ${textColor}`}>Indoor & Deck Areas</p>
                </div>
              </motion.div>

              {/* CTAS */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="flex flex-col sm:flex-row gap-4 pt-2"
              >
                <button
                  onClick={() => onNavigate('menu')}
                  className={`px-8 py-3.5 rounded-xl transition-all cursor-pointer flex items-center justify-center space-x-2.5 group text-sm font-extrabold uppercase tracking-wider ${primaryBtn}`}
                  id="hero-browse-menu"
                >
                  <span>Explore Digital Menu</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1.5" />
                </button>
                
                <button
                  onClick={() => onNavigate('reserve')}
                  className={`px-8 py-3.5 rounded-xl transition-all cursor-pointer flex items-center justify-center space-x-2 text-sm font-bold border ${secondaryBtn}`}
                  id="hero-reserve-seat"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Reserve Table Placement</span>
                </button>
              </motion.div>
            </div>

            {/* RIGHT SPOTLIGHT HERO CARD */}
            <div className="lg:col-span-4 hidden lg:block">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.35 }}
                className={`p-4 rounded-3xl border group relative ${cardBg}`}
              >
                <div className="relative aspect-square overflow-hidden rounded-2xl bg-stone-950">
                  <img
                    src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=500&q=80"
                    alt="Famous Hazelnut Frappe"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 to-transparent"></div>
                  <span className={`absolute top-3 right-3 text-[9px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider shadow-md ${
                    isLight ? 'bg-[#b45309] text-white' : isSummer ? 'bg-[#ea580c] text-white' : 'bg-amber-500 text-stone-950'
                  }`}>
                    Local Favorite
                  </span>
                </div>

                <div className="mt-4 px-1.5 pb-1">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className={`text-base font-extrabold font-sans group-hover:text-amber-500 transition-colors ${titleColor}`}>
                        Signature Hazelnut Frappe
                      </h3>
                      <p className={`text-xs font-light mt-1 ${textColor}`}>Customer-voted top cold brew blend.</p>
                    </div>
                    <span className={`font-mono font-extrabold text-sm ${accentColor}`}>₹180</span>
                  </div>
                  
                  <div className="flex items-center space-x-4 mt-3 pt-3 border-t border-stone-800/10 dark:border-stone-800/60 text-[10px] text-stone-400 font-mono">
                    <span className="flex items-center space-x-1">
                      <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                      <span className={`${titleColor} font-bold`}>4.8</span>
                    </span>
                    <span>•</span>
                    <span className={textColor}>Whipped Cream & Cocoa</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CHEF'S CURATED FEATURED SECTION */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-12 gap-4">
          <div className="space-y-2">
            <span className={`text-[10px] font-extrabold tracking-widest uppercase font-mono ${subtitleColor}`}>Chef's Masterpieces</span>
            <h3 className={`text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight font-sans ${titleColor}`}>
              Our Gourmet <span className={`font-serif italic font-normal ${subtitleColor}`}>Signature Plates</span>
            </h3>
            <p className={`text-xs sm:text-sm font-light max-w-xl ${textColor}`}>
              A premium, hand-picked preview of our highest-rated culinary accomplishments, available for immediate table dining or fast counter pick-up.
            </p>
          </div>

          <button
            onClick={() => onNavigate('menu')}
            className={`text-xs font-extrabold uppercase tracking-wider flex items-center space-x-1.5 border-b pb-1 cursor-pointer transition-colors ${linkColorClass(theme)}`}
          >
            <span>View Full Menu ({featuredItems.length + 8} items)</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* FEATURED CARDS GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8" id="featured-gourmet-deck">
          {featuredItems.slice(0, 3).map((item) => (
            <motion.div
              whileHover={{ y: -6 }}
              key={item.id}
              className={`p-4 rounded-3xl border flex flex-col justify-between ${cardBg}`}
              id={`featured-card-${item.id}`}
            >
              <div className="space-y-4">
                {/* Image panel */}
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-stone-900">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  {item.isPopular && (
                    <span className="absolute top-3 left-3 bg-red-500 text-white font-extrabold text-[9px] px-2 py-0.5 rounded-md uppercase tracking-wider">
                      Popular
                    </span>
                  )}
                  {item.isVeg ? (
                    <span className="absolute bottom-3 right-3 bg-emerald-500/90 border border-emerald-400 text-white rounded px-2 py-0.5 text-[8px] font-bold font-mono">
                      VEG
                    </span>
                  ) : (
                    <span className="absolute bottom-3 right-3 bg-red-500/90 border border-red-400 text-white rounded px-2 py-0.5 text-[8px] font-bold font-mono">
                      NON-VEG
                    </span>
                  )}
                </div>

                {/* Info */}
                <div className="space-y-1">
                  <div className="flex justify-between items-center">
                    <h4 className={`text-base font-extrabold truncate ${titleColor}`}>{item.name}</h4>
                    <span className={`font-mono font-black text-sm shrink-0 ${accentColor}`}>₹{item.price}</span>
                  </div>
                  <p className={`text-xs font-light line-clamp-2 leading-relaxed ${textColor}`}>{item.description}</p>
                </div>
              </div>

              {/* Add to cart trigger */}
              <div className="mt-4 pt-3 border-t border-stone-850/10 dark:border-stone-850/60 flex items-center justify-between">
                <div className="flex items-center space-x-1 text-[11px] font-mono text-stone-400">
                  <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                  <span className={`${titleColor} font-bold`}>{item.rating}</span>
                  <span>({item.reviewsCount} votes)</span>
                </div>

                <button
                  onClick={() => onAddToCart(item)}
                  className={`px-3.5 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-wider cursor-pointer border transition-all ${
                    isLight 
                      ? 'bg-amber-50 hover:bg-[#b45309] text-[#b45309] hover:text-white border-[#b45309]/30' 
                      : isSummer 
                      ? 'bg-orange-50 hover:bg-[#ea580c] text-[#ea580c] hover:text-white border-[#ea580c]/30' 
                      : 'bg-stone-850 hover:bg-amber-500 text-stone-200 hover:text-stone-950 border-stone-800'
                  }`}
                >
                  + Add to plate
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 3. PHYSICAL DINING ZONES DISCOVERY */}
      <section className={`py-20 border-t border-b ${
        isLight ? 'bg-[#f3f1ed]/40 border-[#e6e2da]' : isSummer ? 'bg-[#fef3c7]/20 border-[#fde68a]' : 'bg-stone-900/10 border-stone-900'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16 space-y-2">
            <span className={`text-[10px] font-extrabold tracking-widest uppercase font-mono ${subtitleColor}`}>Spatial Harmonies</span>
            <h3 className={`text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight font-sans ${titleColor}`}>
              Choose Your <span className={`font-serif italic font-normal ${subtitleColor}`}>Perfect Coordinates</span>
            </h3>
            <p className={`text-xs sm:text-sm font-light ${textColor}`}>
              Wavelength Guwahati is split into four beautiful spatial structures. Tap any coordinate zone to book it inside our interactive spatial map!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" id="dining-zones-cards">
            {/* ZONE 1 */}
            <div className={`p-5 rounded-3xl border flex flex-col justify-between space-y-4 ${cardBg}`}>
              <div className="space-y-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  isLight ? 'bg-amber-50' : isSummer ? 'bg-orange-50' : 'bg-stone-950'
                }`}>
                  <Coffee className={`w-5 h-5 ${accentColor}`} />
                </div>
                <h4 className={`text-base font-extrabold font-sans ${titleColor}`}>Cozy Inner Lounge</h4>
                <p className={`text-xs font-light leading-relaxed ${textColor}`}>
                  Deep-leather booths set in isolated wooden cubbies with warm lighting and soft acoustic beats. Ideal for long talks or coding.
                </p>
              </div>
              <button
                onClick={() => onNavigate('reserve')}
                className={`text-xs font-bold underline cursor-pointer text-left ${accentColor}`}
              >
                Book Booth →
              </button>
            </div>

            {/* ZONE 2 */}
            <div className={`p-5 rounded-3xl border flex flex-col justify-between space-y-4 ${cardBg}`}>
              <div className="space-y-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  isLight ? 'bg-amber-50' : isSummer ? 'bg-orange-50' : 'bg-stone-950'
                }`}>
                  <Compass className={`w-5 h-5 ${accentColor}`} />
                </div>
                <h4 className={`text-base font-extrabold font-sans ${titleColor}`}>Sunlit Window Balcony</h4>
                <p className={`text-xs font-light leading-relaxed ${textColor}`}>
                  High-top bar tables overlooking the bustling GS Road in Six Mile. Bask in natural sunlight while sipping high-origin pour-overs.
                </p>
              </div>
              <button
                onClick={() => onNavigate('reserve')}
                className={`text-xs font-bold underline cursor-pointer text-left ${accentColor}`}
              >
                Book Balcony Seat →
              </button>
            </div>

            {/* ZONE 3 */}
            <div className={`p-5 rounded-3xl border flex flex-col justify-between space-y-4 ${cardBg}`}>
              <div className="space-y-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  isLight ? 'bg-amber-50' : isSummer ? 'bg-orange-50' : 'bg-stone-950'
                }`}>
                  <Flame className={`w-5 h-5 ${accentColor}`} />
                </div>
                <h4 className={`text-base font-extrabold font-sans ${titleColor}`}>Outdoor Garden Deck</h4>
                <p className={`text-xs font-light leading-relaxed ${textColor}`}>
                  Open-air garden dining surrounded by fresh tropical palms, climbing vines, and beautiful evening lantern chains. Fresh air vibes.
                </p>
              </div>
              <button
                onClick={() => onNavigate('reserve')}
                className={`text-xs font-bold underline cursor-pointer text-left ${accentColor}`}
              >
                Book Garden Deck →
              </button>
            </div>

            {/* ZONE 4 */}
            <div className={`p-5 rounded-3xl border flex flex-col justify-between space-y-4 ${cardBg}`}>
              <div className="space-y-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                  isLight ? 'bg-amber-50' : isSummer ? 'bg-orange-50' : 'bg-stone-950'
                }`}>
                  <Sparkles className={`w-5 h-5 ${accentColor}`} />
                </div>
                <h4 className={`text-base font-extrabold font-sans ${titleColor}`}>VIP Wave Cabins</h4>
                <p className={`text-xs font-light leading-relaxed ${textColor}`}>
                  Sound-isolated private dining structures equipped with custom temperature settings and personal servers. Perfect for corporate dinners.
                </p>
              </div>
              <button
                onClick={() => onNavigate('reserve')}
                className={`text-xs font-bold underline cursor-pointer text-left ${accentColor}`}
              >
                Book VIP Cabin →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. BRAND CORE COMMITMENT NOTES */}
      <section className="py-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <div className={`w-12 h-12 rounded-full mx-auto flex items-center justify-center ${
          isLight ? 'bg-amber-100' : isSummer ? 'bg-orange-100' : 'bg-stone-900'
        }`}>
          <ShieldCheck className={`w-6 h-6 ${accentColor}`} />
        </div>
        <div className="space-y-2">
          <h4 className={`text-xl sm:text-2xl font-extrabold font-sans ${titleColor}`}>The Wavelength Culinary Guarantee</h4>
          <p className={`text-xs sm:text-sm font-light max-w-2xl mx-auto leading-relaxed ${textColor}`}>
            We do not compromise. Every single coffee bean is sourced directly from organic estates in Northeast India. Our sourdough is fermented for 24 hours, and our momos are wrapped by hand every single morning. This is food crafted with high-frequency standards.
          </p>
        </div>
        <div className="flex justify-center items-center gap-6 text-xs text-stone-500 font-mono">
          <span className="flex items-center space-x-1">
            <span>✓ FSSAI Certified</span>
          </span>
          <span>•</span>
          <span className="flex items-center space-x-1">
            <span>✓ GST Registered</span>
          </span>
          <span>•</span>
          <span className="flex items-center space-x-1">
            <span>✓ 100% Sourdough Base</span>
          </span>
        </div>
      </section>
    </div>
  );
}

// Helpers
function linkColorClass(theme: 'light' | 'dark' | 'summer') {
  if (theme === 'light') return 'text-[#b45309] hover:text-[#d97706] border-[#b45309]/30';
  if (theme === 'summer') return 'text-[#ea580c] hover:text-[#f97316] border-[#ea580c]/30';
  return 'text-amber-400 hover:text-amber-300 border-amber-500/20';
}
