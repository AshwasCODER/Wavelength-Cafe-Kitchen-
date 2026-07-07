import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Eye, X, Heart, Sparkles, Image as ImageIcon } from 'lucide-react';

interface GalleryItem {
  id: string;
  title: string;
  category: 'Brews' | 'Food' | 'Ambiance';
  url: string;
  ratio: string; // for bento design
}

interface GallerySectionProps {
  theme: 'light' | 'dark' | 'summer';
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Cozy Dining Booths',
    category: 'Ambiance',
    url: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1000&q=80',
    ratio: 'col-span-1 md:col-span-2 row-span-2'
  },
  {
    id: 'g2',
    title: 'Gourmet Crispy Chicken Burger',
    category: 'Food',
    url: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80',
    ratio: 'col-span-1 row-span-1'
  },
  {
    id: 'g3',
    title: 'Artisanal Double Shot Latte',
    category: 'Brews',
    url: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80',
    ratio: 'col-span-1 row-span-1'
  },
  {
    id: 'g4',
    title: 'Pan-Fried Scallion Dumplings',
    category: 'Food',
    url: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=800&q=80',
    ratio: 'col-span-1 row-span-2'
  },
  {
    id: 'g5',
    title: 'Single-Origin Pour Over Coffee',
    category: 'Brews',
    url: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=80',
    ratio: 'col-span-1 row-span-1'
  },
  {
    id: 'g6',
    title: 'Sunlit Balcony Seating Area',
    category: 'Ambiance',
    url: 'https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1000&q=80',
    ratio: 'col-span-1 md:col-span-2 row-span-1'
  },
  {
    id: 'g7',
    title: 'Sizzling Fudge Brownie with Gelato',
    category: 'Food',
    url: 'https://images.unsplash.com/photo-1564355808539-22fda35bed7e?auto=format&fit=crop&w=800&q=80',
    ratio: 'col-span-1 row-span-1'
  },
  {
    id: 'g8',
    title: 'Hand-Stretched Woodfire Pizza',
    category: 'Food',
    url: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=800&q=80',
    ratio: 'col-span-1 row-span-1'
  }
];

export default function GallerySection({ theme }: GallerySectionProps) {
  const [activePhoto, setActivePhoto] = useState<GalleryItem | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Brews' | 'Food' | 'Ambiance'>('All');
  const [likes, setLikes] = useState<Record<string, number>>({ g1: 84, g2: 120, g3: 95, g4: 112, g5: 64, g6: 78, g7: 156, g8: 138 });
  const [userLiked, setUserLiked] = useState<Record<string, boolean>>({});

  const toggleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation(); // prevent lightbox trigger
    const hasLiked = userLiked[id];
    setUserLiked({ ...userLiked, [id]: !hasLiked });
    setLikes({ ...likes, [id]: hasLiked ? likes[id] - 1 : likes[id] + 1 });
  };

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  // Theme states
  const isLight = theme === 'light';
  const isSummer = theme === 'summer';

  const sectionBg = isLight 
    ? 'bg-[#faf9f6]' 
    : isSummer 
    ? 'bg-[#fffdec]' 
    : 'bg-stone-950/20';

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

  const galleryCategories: ('All' | 'Brews' | 'Food' | 'Ambiance')[] = ['All', 'Brews', 'Food', 'Ambiance'];

  return (
    <section id="gallery" className={`py-20 sm:py-28 relative transition-colors duration-300 ${sectionBg}`}>
      <div className="max-w-[1700px] mx-auto px-4 sm:px-8 md:px-12 lg:px-16">
        
        {/* SECTION HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14 space-y-2.5" id="gallery-header">
          <div className={`inline-flex items-center space-x-1.5 px-3.5 py-1 rounded-full border ${
            isLight 
              ? 'bg-amber-100/50 border-amber-200' 
              : isSummer 
              ? 'bg-orange-100/60 border-orange-200' 
              : 'bg-amber-500/10 border-amber-500/20'
          }`}>
            <span className={`text-[10px] font-extrabold tracking-widest uppercase font-mono ${subtitleColor}`}>Aura Exhibition</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight font-sans ${titleColor}`}>
            Capturing the <span className={`font-serif font-normal italic ${subtitleColor}`}>Wavelength Vibe</span>
          </h2>
          <p className={`text-xs sm:text-sm font-light leading-relaxed ${textColor}`}>
            A high-fidelity photo gallery of our artisan-brewed coffee specialties, handcrafted sourdough crusts, and warm sunlit interior zones at Guwahati.
          </p>

          {/* GALLERY FILTERS */}
          <div className="flex items-center justify-center gap-2 pt-6 overflow-x-auto pb-1 scrollbar-none" id="gallery-filters">
            {galleryCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? isLight 
                      ? 'bg-[#b45309] text-white shadow-sm' 
                      : isSummer 
                      ? 'bg-[#ea580c] text-white shadow-sm' 
                      : 'bg-amber-500 text-stone-950 shadow-md scale-105'
                    : isLight 
                    ? 'bg-[#f3f1ed] text-[#57534e] hover:text-[#b45309] border border-[#ded9ce]' 
                    : isSummer 
                    ? 'bg-[#fef3c7]/40 text-[#78350f] hover:text-[#ea580c] border border-[#fde68a]' 
                    : 'bg-stone-950/40 text-stone-400 hover:text-white border border-stone-850'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* COMPREHENSIVE RESPONSIVE BENTO GRID */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 auto-rows-[240px]"
          id="gallery-bento-grid"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.35 }}
                onClick={() => setActivePhoto(item)}
                className={`relative rounded-3xl overflow-hidden cursor-pointer group shadow-md border border-transparent ${
                  isLight 
                    ? 'border-[#e6e2da] hover:border-[#b45309]/30' 
                    : isSummer 
                    ? 'border-[#fde68a] hover:border-[#ea580c]/30' 
                    : 'bg-stone-900 border-stone-850 hover:border-stone-700'
                } ${
                  /* Apply bento layout spans on wide layouts, render beautifully on mobile */
                  `md:${item.ratio.split(' ')[0]} md:${item.ratio.split(' ')[1]}`
                }`}
                id={`gallery-tile-${item.id}`}
              >
                {/* IMAGE ELEMENT */}
                <img
                  src={item.url}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-750 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
                
                {/* GRADIENT SCRIM COVER */}
                <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/10 to-transparent opacity-75 group-hover:opacity-90 transition-opacity duration-300"></div>

                {/* OVERLAY CORNER TAGS */}
                <div className="absolute top-4 left-4 z-10">
                  <span className={`text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full border ${
                    isLight 
                      ? 'bg-white border-[#ded9ce] text-[#b45309]' 
                      : isSummer 
                      ? 'bg-[#fffdec] border-[#fde68a] text-[#ea580c]' 
                      : 'bg-stone-950/80 border-stone-800 text-amber-400'
                  }`}>
                    {item.category}
                  </span>
                </div>

                {/* LIKE HEART ICON */}
                <button
                  type="button"
                  onClick={(e) => toggleLike(item.id, e)}
                  className={`absolute top-4 right-4 z-10 p-2 rounded-full border transition-all cursor-pointer ${
                    userLiked[item.id]
                      ? 'bg-red-500/20 text-red-500 border-red-500/40'
                      : isLight 
                      ? 'bg-white/90 text-stone-500 border-stone-200 hover:text-red-500' 
                      : isSummer 
                      ? 'bg-[#fffdec]/90 text-stone-600 border-[#fde68a] hover:text-red-500' 
                      : 'bg-stone-950/60 text-stone-400 border-stone-800 hover:text-white'
                  }`}
                  id={`gallery-like-btn-${item.id}`}
                >
                  <Heart className={`w-3.5 h-3.5 ${userLiked[item.id] ? 'fill-red-500 animate-pulse' : ''}`} />
                </button>

                {/* BOTTOM INFORMATION COMPACT */}
                <div className="absolute bottom-4 left-4 right-4 z-10 flex items-end justify-between">
                  <div className="max-w-[72%]">
                    <h4 className="text-white font-extrabold text-sm leading-tight line-clamp-1 font-sans">{item.title}</h4>
                    <p className="text-stone-300 text-[9px] mt-0.5 flex items-center space-x-1 font-mono font-semibold">
                      <Sparkles className="w-3 h-3 text-amber-400 shrink-0 animate-pulse" />
                      <span>Six Mile, Guwahati</span>
                    </p>
                  </div>
                  
                  <div className="flex items-center space-x-1.5 text-[10px] text-stone-200 font-mono font-bold">
                    <Eye className="w-3.5 h-3.5 text-stone-400" />
                    <span>{likes[item.id]} Likes</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* LIGHTBOX MODAL */}
        <AnimatePresence>
          {activePhoto && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md flex flex-col items-center justify-center p-4"
              id="gallery-lightbox"
            >
              {/* CLOSE BUTTON */}
              <button
                onClick={() => setActivePhoto(null)}
                className="absolute top-6 right-6 p-2 rounded-full bg-stone-900 border border-stone-800 text-stone-400 hover:text-white cursor-pointer z-50 shadow-md"
                id="lightbox-close"
              >
                <X className="w-6 h-6" />
              </button>

              {/* PICTURE BLOCK */}
              <motion.div
                initial={{ scale: 0.95, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 20 }}
                transition={{ duration: 0.3 }}
                className="relative max-w-4xl max-h-[75vh] rounded-3xl overflow-hidden bg-stone-950 border border-stone-800 shadow-2xl flex items-center justify-center"
              >
                <img
                  src={activePhoto.url}
                  alt={activePhoto.title}
                  className="max-w-full max-h-[75vh] object-contain"
                  referrerPolicy="no-referrer"
                />
              </motion.div>

              {/* LIGHTBOX DETAILS */}
              <div className="text-center mt-6 space-y-1.5 max-w-xl">
                <span className={`text-[10px] font-extrabold uppercase tracking-widest font-mono ${subtitleColor}`}>
                  {activePhoto.category} • Wavelength Cafe
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-white font-sans">{activePhoto.title}</h3>
                <p className="text-stone-400 text-xs sm:text-sm font-light leading-relaxed">
                  Gourmet dishes and high-fidelity atmospheres crafted with detail inside Wavelength Cafe & Kitchen at Six Mile, GS Road.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
