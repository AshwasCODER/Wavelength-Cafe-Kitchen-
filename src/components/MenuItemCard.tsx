import React from 'react';
import { motion } from 'motion/react';
import { Star, Flame, Award, Heart, Sparkles, ChefHat } from 'lucide-react';
import { MenuItem } from '../types';

interface MenuItemCardProps {
  item: MenuItem;
  theme?: 'light' | 'dark' | 'summer';
}

export default function MenuItemCard({ item, theme = 'dark' }: MenuItemCardProps) {
  const isLight = theme === 'light';
  const isSummer = theme === 'summer';

  // Theme-specific styles
  const cardBg = isLight 
    ? 'bg-white border-[#e6e2da] shadow-sm hover:shadow-md hover:border-[#b45309]/40' 
    : isSummer 
    ? 'bg-white border-[#fde68a] shadow-sm hover:shadow-md hover:border-[#ea580c]/40' 
    : 'bg-stone-900 border-stone-850 hover:border-stone-700 hover:shadow-xl hover:shadow-black/40';

  const titleColor = isLight 
    ? 'text-[#1c1917] group-hover:text-[#b45309]' 
    : isSummer 
    ? 'text-[#431407] group-hover:text-[#ea580c]' 
    : 'text-white group-hover:text-amber-400';

  const priceColor = isLight 
    ? 'text-[#b45309]' 
    : isSummer 
    ? 'text-[#ea580c]' 
    : 'text-amber-400';

  const descColor = isLight 
    ? 'text-[#57534e]' 
    : isSummer 
    ? 'text-[#78350f]' 
    : 'text-stone-400';

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4 }}
      className={`relative flex flex-col justify-between rounded-3xl overflow-hidden group transition-all duration-300 h-full border ${cardBg}`}
      id={`menu-card-${item.id}`}
    >
      <div>
        {/* DISH IMAGE FRAME */}
        <div className="relative aspect-video w-full overflow-hidden bg-stone-950">
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
          {/* Subtle bottom shadow overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-transparent"></div>

          {/* DYNAMIC BADGES */}
          <div className="absolute top-3.5 left-3.5 flex flex-col gap-1.5 z-10">
            {item.isPopular && (
              <span className={`inline-flex items-center space-x-1 font-extrabold text-[9px] uppercase tracking-wider px-2.5 py-1 rounded-full shadow-md ${
                isLight ? 'bg-[#b45309] text-white' : isSummer ? 'bg-[#ea580c] text-white' : 'bg-amber-500 text-stone-950'
              }`}>
                <Award className="w-3 h-3 stroke-[2.5]" />
                <span>Chef's Choice</span>
              </span>
            )}
            {item.isSpicy && (
              <span className="inline-flex items-center space-x-1 bg-red-600 text-white font-extrabold text-[9px] uppercase tracking-wider px-2.5 py-1 rounded-full shadow-md">
                <Flame className="w-3 h-3 fill-white" />
                <span>Spicy</span>
              </span>
            )}
          </div>

          {/* DIETARY INDICATOR (Indian food safety logo) */}
          <div className={`absolute top-3.5 right-3.5 p-1.5 rounded-xl border z-10 ${
            isLight || isSummer ? 'bg-white/90 border-stone-200' : 'bg-[#0c0c0e]/85 border-stone-800'
          }`}>
            {item.isVeg ? (
              <div className="w-4 h-4 border-2 border-emerald-600 flex items-center justify-center bg-white rounded-sm" title="Vegetarian">
                <div className="w-2 h-2 rounded-full bg-emerald-600"></div>
              </div>
            ) : (
              <div className="w-4 h-4 border-2 border-red-600 flex items-center justify-center bg-white rounded-sm" title="Non-Vegetarian">
                <div className="w-2 h-2 rounded-full bg-red-600"></div>
              </div>
            )}
          </div>
        </div>

        {/* DETAILS SECTION */}
        <div className="p-5 sm:p-6 space-y-3.5">
          {/* RATING & REVIEWS */}
          <div className={`flex items-center space-x-2 text-[11px] font-mono font-bold ${isLight || isSummer ? 'text-stone-500' : 'text-stone-400'}`}>
            <span className="flex items-center space-x-0.5">
              <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
              <span className={`font-black ${isLight || isSummer ? 'text-[#1c1917]' : 'text-white'}`}>{item.rating}</span>
            </span>
            <span>•</span>
            <span>{item.reviewsCount} reviews</span>
          </div>

          {/* TITLE & PRICE */}
          <div className="flex justify-between items-start gap-3">
            <h3 className={`text-base sm:text-lg font-black transition-colors font-sans leading-snug ${titleColor}`}>
              {item.name}
            </h3>
            <span className={`font-black text-base sm:text-lg whitespace-nowrap font-mono ${priceColor}`}>
              ₹{item.price}
            </span>
          </div>

          {/* DESCRIPTION */}
          <p className={`text-xs font-light leading-relaxed line-clamp-3 ${descColor}`}>
            {item.description}
          </p>
        </div>
      </div>

      {/* METADATA ACCENTS (Static professional info replacing cart action) */}
      <div className={`p-5 pt-0 mt-auto flex items-center justify-between border-t ${
        isLight || isSummer ? 'border-stone-100' : 'border-stone-850/60'
      }`}>
        <span className="text-stone-500 text-[10px] font-mono font-bold flex items-center space-x-1">
          <ChefHat className="w-3.5 h-3.5 text-stone-400 shrink-0" />
          <span>Freshly Prepared</span>
        </span>
        <span className={`text-[9px] font-mono tracking-widest uppercase font-extrabold ${
          isLight ? 'text-[#b45309]/80' : isSummer ? 'text-[#ea580c]/80' : 'text-amber-500/80'
        }`}>
          Dine-In Exclusive
        </span>
      </div>
    </motion.div>
  );
}
