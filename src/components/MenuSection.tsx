import React, { useState, useMemo } from 'react';
import { Search, ArrowUpDown, HelpCircle } from 'lucide-react';
import { MenuItem } from '../types';
import { MENU_ITEMS } from '../data';
import MenuItemCard from './MenuItemCard';
import { motion, AnimatePresence } from 'motion/react';

interface MenuSectionProps {
  theme: 'light' | 'dark' | 'summer';
}

type CategoryType = 'all' | 'beverages' | 'pizzas-pastas' | 'burgers-momos' | 'appetizers' | 'desserts';

export default function MenuSection({ theme }: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryType>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [vegOnly, setVegOnly] = useState(false);
  const [sortBy, setSortBy] = useState<'popular' | 'price-low' | 'price-high' | 'rating'>('popular');

  const categories: { label: string; value: CategoryType }[] = [
    { label: 'All Cravings', value: 'all' },
    { label: 'Coffee & Brews', value: 'beverages' },
    { label: 'Wood-fired Pizzas', value: 'pizzas-pastas' },
    { label: 'Gourmet Burgers', value: 'burgers-momos' },
    { label: 'Crispy Appetizers', value: 'appetizers' },
    { label: 'Signature Desserts', value: 'desserts' }
  ];

  // Dynamic Theme Styling
  const isLight = theme === 'light';
  const isSummer = theme === 'summer';

  const sectionBg = isLight 
    ? 'bg-[#faf9f6]' 
    : isSummer 
    ? 'bg-[#fffdec]' 
    : 'bg-stone-950/40';

  const titleColor = isLight 
    ? 'text-[#1c1917]' 
    : isSummer 
    ? 'text-[#431407]' 
    : 'text-white';

  const textColor = isLight 
    ? 'text-[#57534e]' 
    : isSummer 
    ? 'text-[#78350f]' 
    : 'text-stone-400';

  const subtitleColor = isLight 
    ? 'text-[#b45309]' 
    : isSummer 
    ? 'text-[#ea580c]' 
    : 'text-amber-500';

  const controlBg = isLight 
    ? 'bg-white border-[#e6e2da] shadow-sm' 
    : isSummer 
    ? 'bg-white border-[#fde68a] shadow-sm' 
    : 'bg-stone-900/60 border-stone-800 shadow-xl';

  const inputBg = isLight 
    ? 'bg-[#f3f1ed] border-[#ded9ce] text-[#1c1917] placeholder-stone-400 focus:ring-[#b45309] focus:border-[#b45309]' 
    : isSummer 
    ? 'bg-[#fef3c7]/60 border-[#fde68a] text-[#431407] placeholder-[#a16207] focus:ring-[#ea580c] focus:border-[#ea580c]' 
    : 'bg-stone-950 border-stone-800 text-stone-200 placeholder-stone-600 focus:ring-amber-500 focus:border-amber-500';

  const toggleTrack = vegOnly
    ? isLight 
      ? 'bg-[#b45309]' 
      : isSummer 
      ? 'bg-[#ea580c]' 
      : 'bg-emerald-600'
    : isLight 
    ? 'bg-stone-300' 
    : isSummer 
    ? 'bg-[#fde68a]/50' 
    : 'bg-stone-800';

  // Handle core searching, sorting, and filtering
  const filteredItems = useMemo(() => {
    let items = [...MENU_ITEMS];

    // Filter by Category
    if (activeCategory !== 'all') {
      items = items.filter((item) => item.category === activeCategory);
    }

    // Search Query
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      items = items.filter(
        (item) => item.name.toLowerCase().includes(q) || item.description.toLowerCase().includes(q)
      );
    }

    // Vegetarian filter
    if (vegOnly) {
      items = items.filter((item) => item.isVeg);
    }

    // Sorting
    switch (sortBy) {
      case 'price-low':
        items.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        items.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        items.sort((a, b) => b.rating - a.rating);
        break;
      case 'popular':
      default:
        // Prioritize isPopular items, then by reviews count
        items.sort((a, b) => {
          if (a.isPopular && !b.isPopular) return -1;
          if (!a.isPopular && b.isPopular) return 1;
          return b.reviewsCount - a.reviewsCount;
        });
        break;
    }

    return items;
  }, [activeCategory, searchQuery, vegOnly, sortBy]);

  return (
    <section id="menu" className={`py-20 sm:py-28 relative transition-colors duration-300 ${sectionBg}`}>
      <div className="max-w-[1700px] mx-auto px-4 sm:px-8 md:px-12 lg:px-16">
        
        {/* HEADER MOTIF */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14 space-y-2.5" id="menu-header">
          <div className={`inline-flex items-center space-x-1.5 px-3.5 py-1 rounded-full border ${
            isLight 
              ? 'bg-amber-100/50 border-amber-200' 
              : isSummer 
              ? 'bg-orange-100/60 border-orange-200' 
              : 'bg-amber-500/10 border-amber-500/20'
          }`}>
            <span className={`text-[10px] font-extrabold tracking-widest uppercase font-mono ${subtitleColor}`}>Taste our frequency</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight font-sans ${titleColor}`}>
            Explore the <span className={`font-serif font-normal italic ${subtitleColor}`}>Wavelength Menu</span>
          </h2>
          <p className={`text-xs sm:text-sm font-light leading-relaxed ${textColor}`}>
            Each recipe is crafted using premium fresh ingredients and served with ultimate warmth. Browse our curated food and beverage chapters below.
          </p>
        </div>

        {/* SEARCH, SORT, AND FILTER CONTROLS BAR */}
        <div 
          className={`backdrop-blur-md border p-4 sm:p-5 rounded-3xl transition-all ${controlBg}`}
          id="menu-controls-bar"
        >
          {/* TOP LINE: SEARCH BAR & DIET SLIDER & SORT */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            
            {/* Search Input Box */}
            <div className="md:col-span-5 relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search coffee, burgers, pizzas, momos..."
                className={`w-full text-xs sm:text-sm pl-10 pr-4 py-2.5 rounded-xl focus:outline-none focus:ring-1 transition-all font-sans ${inputBg}`}
              />
            </div>

            {/* Veg Only Toggle Switch */}
            <div className={`flex items-center justify-between sm:justify-start sm:space-x-4 p-2 border rounded-xl px-4 md:col-span-3.5 ${
              isLight 
                ? 'bg-[#f3f1ed] border-[#ded9ce]' 
                : isSummer 
                ? 'bg-[#fef3c7]/60 border-[#fde68a]' 
                : 'bg-stone-950/50 border-stone-800/60'
            }`}>
              <span className={`text-xs font-bold font-sans ${isLight ? 'text-stone-700' : isSummer ? 'text-[#431407]' : 'text-stone-300'}`}>Vegetarian Only</span>
              <button
                onClick={() => setVegOnly(!vegOnly)}
                className={`relative w-11 h-6 rounded-full transition-colors cursor-pointer ${toggleTrack}`}
                id="veg-toggle-switch"
              >
                <span
                  className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition-transform ${
                    vegOnly ? 'translate-x-5' : 'translate-x-0'
                  }`}
                ></span>
              </button>
            </div>

            {/* Sorting Dropper */}
            <div className={`flex items-center space-x-2 p-2 border rounded-xl px-4 md:col-span-3.5 ${
              isLight 
                ? 'bg-[#f3f1ed] border-[#ded9ce]' 
                : isSummer 
                ? 'bg-[#fef3c7]/60 border-[#fde68a]' 
                : 'bg-stone-950/50 border-stone-800/60'
            }`}>
              <ArrowUpDown className="w-4 h-4 text-stone-400 shrink-0" />
              <span className={`text-xs font-bold font-sans ${isLight ? 'text-stone-600' : isSummer ? 'text-[#78350f]' : 'text-stone-400'} shrink-0`}>Sort:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className={`bg-transparent text-xs font-bold focus:outline-none cursor-pointer w-full ${isLight ? 'text-[#1c1917]' : isSummer ? 'text-[#431407]' : 'text-white'}`}
                id="menu-sort-selector"
              >
                <option value="popular" className={isLight ? 'bg-white text-stone-900' : isSummer ? 'bg-[#fffdec] text-stone-900' : 'bg-stone-950 text-white'}>Must Try Favorites</option>
                <option value="price-low" className={isLight ? 'bg-white text-stone-900' : isSummer ? 'bg-[#fffdec] text-stone-900' : 'bg-stone-950 text-white'}>Price: Low to High</option>
                <option value="price-high" className={isLight ? 'bg-white text-stone-900' : isSummer ? 'bg-[#fffdec] text-stone-900' : 'bg-stone-950 text-white'}>Price: High to Low</option>
                <option value="rating" className={isLight ? 'bg-white text-stone-900' : isSummer ? 'bg-[#fffdec] text-stone-900' : 'bg-stone-950 text-white'}>Highest Rated</option>
              </select>
            </div>

          </div>

          {/* CATEGORIES HORIZONTAL NAVIGATION WHEEL */}
          <div className="flex items-center overflow-x-auto pb-1 scrollbar-none gap-2 mt-4" id="category-tabs">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setActiveCategory(cat.value)}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  activeCategory === cat.value
                    ? isLight 
                      ? 'bg-[#b45309] text-white shadow-md' 
                      : isSummer 
                      ? 'bg-[#ea580c] text-white shadow-md' 
                      : 'bg-amber-500 text-stone-950 shadow-md scale-105'
                    : isLight 
                    ? 'bg-[#f3f1ed] text-[#57534e] hover:text-[#b45309] border border-[#ded9ce]' 
                    : isSummer 
                    ? 'bg-[#fef3c7]/40 text-[#78350f] hover:text-[#ea580c] border border-[#fde68a]' 
                    : 'bg-stone-950 text-stone-400 hover:text-white hover:bg-stone-800/50 border border-stone-800/60'
                }`}
                id={`category-btn-${cat.value}`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* MENU CARDS GRID DISPLAY */}
        <AnimatePresence mode="popLayout">
          {filteredItems.length > 0 ? (
            <motion.div 
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8 mt-10"
              id="menu-grid"
            >
              {filteredItems.map((item) => (
                <div key={item.id} id={`grid-item-${item.id}`} className="h-full">
                  <MenuItemCard
                    item={item}
                    theme={theme}
                  />
                </div>
              ))}
            </motion.div>
          ) : (
            /* EMPTY FILTER RESULT */
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className={`text-center py-16 border border-dashed rounded-3xl p-8 max-w-lg mx-auto space-y-3 mt-10 ${
                isLight 
                  ? 'bg-white border-[#ded9ce]' 
                  : isSummer 
                  ? 'bg-white border-[#fde68a]' 
                  : 'bg-stone-900/30 border-stone-800'
              }`}
              id="menu-empty-result"
            >
              <HelpCircle className={`w-12 h-12 mx-auto ${subtitleColor}`} />
              <h3 className={`text-lg font-bold font-sans ${titleColor}`}>No culinary matches found</h3>
              <p className={`text-xs sm:text-sm font-light leading-relaxed ${textColor}`}>
                We couldn't find any dishes matching your query or filters. Try adjusting your toggles or look for something else!
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('all');
                  setVegOnly(false);
                }}
                className={`mt-2 font-bold text-xs px-4 py-2 rounded-xl border cursor-pointer transition-all ${
                  isLight 
                    ? 'bg-[#f3f1ed] hover:bg-white text-[#b45309] border-[#ded9ce]' 
                    : isSummer 
                    ? 'bg-[#fef3c7]/40 hover:bg-white text-[#ea580c] border-[#fde68a]' 
                    : 'bg-stone-850 hover:bg-stone-700 text-amber-400 border border-stone-700'
                }`}
              >
                Reset Filters
              </button>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
