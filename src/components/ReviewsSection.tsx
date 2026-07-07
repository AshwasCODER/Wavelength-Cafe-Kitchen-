import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, MessageSquare, Quote, PenTool, Check, Sparkles, Search, X, Filter, ThumbsUp, RotateCcw } from 'lucide-react';
import { Review } from '../types';

interface ReviewsSectionProps {
  reviews: Review[];
  onAddReview: (review: Omit<Review, 'id' | 'date'>) => void;
  theme: 'light' | 'dark' | 'summer';
  user: { name: string; email: string } | null;
}

const AVATAR_PRESETS = [
  'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80', // Male 1
  'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=150&q=80', // Female 1
  'https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=150&q=80', // Male 2
  'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80'  // Female 2
];

const TAG_PRESETS = [
  'Loved Hazelnut Frappe',
  'Amazing White Pasta',
  'Juicy Crispy Burger',
  'Steaming Hot Momos',
  'Cozy Inner Lounge',
  'Outstanding Service'
];

export default function ReviewsSection({ reviews, onAddReview, theme, user }: ReviewsSectionProps) {
  const [formOpen, setFormOpen] = useState(false);
  const [author, setAuthor] = useState('');
  const [text, setText] = useState('');
  const [rating, setRating] = useState(5);
  const [selectedTag, setSelectedTag] = useState(TAG_PRESETS[0]);
  const [selectedAvatar, setSelectedAvatar] = useState(AVATAR_PRESETS[0]);
  
  const [hoverRating, setHoverRating] = useState<number | null>(null);
  const [formError, setFormError] = useState('');

  // Search and filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStar, setSelectedStar] = useState<number | null>(null);
  const [selectedFilterTag, setSelectedFilterTag] = useState<string | null>(null);
  const [likedReviews, setLikedReviews] = useState<Record<string, boolean>>({});
  const [likesCount, setLikesCount] = useState<Record<string, number>>(() => {
    const initialLikes: Record<string, number> = {};
    reviews.forEach((r, idx) => {
      initialLikes[r.id] = ((idx * 3 + 7) % 15) + 2;
    });
    return initialLikes;
  });

  const getLikes = (id: string) => {
    if (likesCount[id] !== undefined) return likesCount[id];
    return 0;
  };

  const handleLike = (id: string) => {
    if (likedReviews[id]) return;
    setLikedReviews(prev => ({ ...prev, [id]: true }));
    setLikesCount(prev => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  };

  const filteredReviews = reviews.filter((rev) => {
    const matchesSearch = searchQuery.trim() === '' || 
      rev.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rev.text.toLowerCase().includes(searchQuery.toLowerCase());
      
    const matchesStar = selectedStar === null || rev.rating === selectedStar;
    const matchesTag = selectedFilterTag === null || rev.tag === selectedFilterTag;
    
    return matchesSearch && matchesStar && matchesTag;
  });

  // Auto-fill reviewer name if logged in
  React.useEffect(() => {
    if (user) {
      setAuthor(user.name);
    }
  }, [user]);

  // Calculate review aggregation metrics
  const totalReviews = reviews.length;
  const averageRating = totalReviews > 0
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / totalReviews).toFixed(1)
    : '5.0';

  const ratingCounts = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  reviews.forEach((r) => {
    const star = Math.round(r.rating) as 1 | 2 | 3 | 4 | 5;
    if (ratingCounts[star] !== undefined) ratingCounts[star]++;
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !text.trim()) {
      setFormError('Name and review content are required.');
      return;
    }

    onAddReview({
      author: author.trim(),
      text: text.trim(),
      rating,
      avatar: selectedAvatar,
      tag: selectedTag
    });

    // Reset forms
    if (!user) {
      setAuthor('');
    }
    setText('');
    setRating(5);
    setFormOpen(false);
    setFormError('');
  };

  // Theme states
  const isLight = theme === 'light';
  const isSummer = theme === 'summer';

  const sectionBg = isLight 
    ? 'bg-[#faf9f6]' 
    : isSummer 
    ? 'bg-[#fffdec]' 
    : 'bg-stone-900/10';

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

  const cardBg = isLight 
    ? 'bg-white border-[#e6e2da] shadow-sm' 
    : isSummer 
    ? 'bg-white border-[#fde68a] shadow-sm' 
    : 'bg-stone-900/60 border-stone-800 shadow-xl';

  const inputBg = isLight 
    ? 'bg-[#f3f1ed] border-[#ded9ce] text-[#1c1917] focus:ring-[#b45309] focus:border-[#b45309]' 
    : isSummer 
    ? 'bg-[#fef3c7]/60 border-[#fde68a] text-[#431407] focus:ring-[#ea580c] focus:border-[#ea580c]' 
    : 'bg-stone-950 border-stone-800 text-stone-200 focus:ring-amber-500 focus:border-amber-500';

  const trackBg = isLight 
    ? 'bg-[#f3f1ed] border-stone-100' 
    : isSummer 
    ? 'bg-[#fef3c7]/50 border-orange-50' 
    : 'bg-stone-950 border border-stone-900/50';

  const writeBtnClass = isLight 
    ? 'bg-[#f3f1ed] hover:bg-white text-[#b45309] border-[#ded9ce] hover:border-[#b45309]' 
    : isSummer 
    ? 'bg-[#fef3c7]/40 hover:bg-white text-[#ea580c] border-[#fde68a] hover:border-[#ea580c]' 
    : 'bg-stone-800 hover:bg-stone-750 text-amber-400 border border-stone-700';

  const submitBtnClass = isLight 
    ? 'bg-[#b45309] hover:bg-[#d97706] text-white shadow-sm shadow-amber-950/15' 
    : isSummer 
    ? 'bg-[#ea580c] hover:bg-[#f97316] text-white shadow-sm shadow-orange-500/15' 
    : 'bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-bold';

  return (
    <section id="reviews" className={`py-20 sm:py-28 relative transition-colors duration-300 ${sectionBg}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* SECTION HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14 space-y-2.5" id="reviews-header">
          <div className={`inline-flex items-center space-x-1.5 px-3.5 py-1 rounded-full border ${
            isLight 
              ? 'bg-amber-100/50 border-amber-200' 
              : isSummer 
              ? 'bg-orange-100/60 border-orange-200' 
              : 'bg-amber-500/10 border-amber-500/20'
          }`}>
            <span className={`text-[10px] font-extrabold tracking-widest uppercase font-mono ${subtitleColor}`}>Our Guest Frequency</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight font-sans ${titleColor}`}>
            Wavelength <span className={`font-serif font-normal italic ${subtitleColor}`}>Reviews Hub</span>
          </h2>
          <p className={`text-xs sm:text-sm font-light leading-relaxed ${textColor}`}>
            We are incredibly proud to serve our community at Six Mile, GS Road. Check out live feedback from our dining guests or post your own gastronomic frequencies below!
          </p>
        </div>

        {/* REVIEWS MAIN PORTION - METRICS DASHBOARD & LIST */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start" id="reviews-dashboard-grid">
          
          {/* LEFT: AGGREGATE STATS CARD */}
          <div className={`lg:col-span-4 p-6 rounded-3xl border space-y-6 ${cardBg}`} id="reviews-stats-card">
            <div className="text-center space-y-1.5">
              <span className={`text-4xl sm:text-5xl font-black font-sans ${titleColor}`}>{averageRating}</span>
              <div className="flex justify-center items-center space-x-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`w-5 h-5 ${
                      star <= Math.round(Number(averageRating))
                        ? 'fill-amber-500 text-amber-500'
                        : 'text-stone-300 dark:text-stone-700'
                    }`}
                  />
                ))}
              </div>
              <p className={`text-[10px] font-mono tracking-wider ${textColor}`}>Based on {totalReviews} guest ratings</p>
            </div>

            {/* RATINGS DISTRIBUTION BARS */}
            <div className="space-y-2.5 text-[11px] font-mono font-semibold" id="ratings-distribution-bars">
              <div className="flex justify-between items-center pb-1">
                <span className={`text-[10px] font-bold uppercase tracking-wider ${textColor}`}>Filter by Star Rating:</span>
                {selectedStar !== null && (
                  <button
                    onClick={() => setSelectedStar(null)}
                    className="text-[10px] font-bold text-red-500 hover:underline cursor-pointer"
                  >
                    Clear Filter
                  </button>
                )}
              </div>
              {[5, 4, 3, 2, 1].map((stars) => {
                const count = ratingCounts[stars as 1 | 2 | 3 | 4 | 5] || 0;
                const percentage = totalReviews > 0 ? (count / totalReviews) * 100 : 0;
                const isFilterActive = selectedStar === stars;
                
                return (
                  <button
                    key={stars}
                    type="button"
                    onClick={() => setSelectedStar(isFilterActive ? null : stars)}
                    className={`w-full flex items-center space-x-3 group text-left cursor-pointer transition-all p-1.5 rounded-xl ${
                      isFilterActive 
                        ? isLight 
                          ? 'bg-amber-50 ring-1 ring-amber-200' 
                          : isSummer 
                          ? 'bg-orange-50 ring-1 ring-orange-200' 
                          : 'bg-stone-800/80 ring-1 ring-stone-750'
                        : 'hover:bg-stone-100/50 dark:hover:bg-stone-850/50'
                    }`}
                    title={`Filter by ${stars} stars`}
                  >
                    <span className={`w-4 font-bold font-mono text-xs ${titleColor} flex items-center`}>
                      {stars}
                    </span>
                    <div className={`flex-1 h-2 rounded-full overflow-hidden relative ${trackBg}`}>
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          isFilterActive
                            ? isLight 
                              ? 'bg-amber-600' 
                              : isSummer 
                              ? 'bg-orange-600' 
                              : 'bg-gradient-to-r from-amber-400 to-amber-500 shadow-md'
                            : isLight 
                            ? 'bg-[#b45309]' 
                            : isSummer 
                            ? 'bg-[#ea580c]' 
                            : 'bg-gradient-to-r from-amber-500 to-stone-700'
                        }`}
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                    <span className="w-10 text-right font-mono text-xs font-bold text-stone-400 group-hover:text-stone-600 dark:group-hover:text-stone-250 transition-colors">
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* ACTION FOR LEAVING REVIEW */}
            <div className="border-t border-stone-800/10 dark:border-stone-800/80 pt-5 text-center">
              <p className={`text-xs font-light leading-relaxed mb-4 ${textColor}`}>
                Recently enjoyed a coffee brew or artisanal pizza at GS Road? Share your thoughts!
              </p>
              
              <button
                onClick={() => setFormOpen(!formOpen)}
                className={`w-full font-bold py-2.5 rounded-xl transition-all cursor-pointer text-xs uppercase tracking-wider flex items-center justify-center space-x-2 border ${writeBtnClass}`}
                id="reviews-write-review-btn"
              >
                <PenTool className="w-4 h-4" />
                <span>Write A Guest Review</span>
              </button>
            </div>
          </div>

          {/* RIGHT: REVIEWS LIST AND DYNAMIC REVIEW WRITER */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* SEARCH AND FILTER BAR */}
            <div className={`p-4 sm:p-5 rounded-3xl border ${cardBg} space-y-4`} id="reviews-filters-bar">
              <div className="flex flex-col sm:flex-row gap-3">
                {/* Search input */}
                <div className="relative flex-1">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search reviews by name or keyword..."
                    className={`w-full text-xs sm:text-sm pl-10 pr-4 py-2.5 rounded-xl focus:outline-none focus:ring-1 transition-all border ${inputBg}`}
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-0.5 rounded-full hover:bg-stone-200 dark:hover:bg-stone-800 text-stone-400 hover:text-stone-600 transition-colors cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {/* Reset Filters Trigger */}
                {(selectedStar !== null || selectedFilterTag !== null || searchQuery !== '') && (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedStar(null);
                      setSelectedFilterTag(null);
                      setSearchQuery('');
                    }}
                    className="px-4 py-2.5 rounded-xl text-xs font-bold font-sans tracking-wide uppercase transition-all flex items-center justify-center space-x-1.5 border border-red-500/25 text-red-500 hover:bg-red-500/5 cursor-pointer shrink-0"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset Filters</span>
                  </button>
                )}
              </div>

              {/* Specialty Tag presets */}
              <div className="space-y-1.5">
                <p className={`text-[10px] font-bold uppercase tracking-wider font-mono flex items-center space-x-1.5 ${textColor}`}>
                  <Filter className="w-3 h-3" />
                  <span>Filter by Specialty:</span>
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  <button
                    type="button"
                    onClick={() => setSelectedFilterTag(null)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                      selectedFilterTag === null
                        ? isLight
                          ? 'bg-[#b45309] text-white border-transparent shadow-sm'
                          : isSummer
                          ? 'bg-[#ea580c] text-white border-transparent shadow-sm'
                          : 'bg-amber-500 text-stone-950 border-transparent font-extrabold shadow-sm'
                        : isLight
                        ? 'bg-[#f3f1ed]/60 hover:bg-[#f3f1ed] text-[#57534e] border-[#ded9ce]'
                        : isSummer
                        ? 'bg-[#fef3c7]/30 hover:bg-[#fef3c7]/60 text-[#78350f] border-[#fde68a]'
                        : 'bg-stone-900/50 hover:bg-stone-850 text-stone-400 border-stone-800'
                    }`}
                  >
                    All Specialties
                  </button>
                  {TAG_PRESETS.map((tag) => {
                    const isSelected = selectedFilterTag === tag;
                    return (
                      <button
                        type="button"
                        key={tag}
                        onClick={() => setSelectedFilterTag(isSelected ? null : tag)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer border ${
                          isSelected
                            ? isLight
                              ? 'bg-[#b45309] text-white border-transparent shadow-sm'
                              : isSummer
                              ? 'bg-[#ea580c] text-white border-transparent shadow-sm'
                              : 'bg-amber-500 text-stone-950 border-transparent font-extrabold shadow-sm'
                            : isLight
                            ? 'bg-[#f3f1ed]/60 hover:bg-[#f3f1ed] text-[#57534e] border-[#ded9ce]'
                            : isSummer
                            ? 'bg-[#fef3c7]/30 hover:bg-[#fef3c7]/60 text-[#78350f] border-[#fde68a]'
                            : 'bg-stone-900/50 hover:bg-stone-850 text-stone-400 border-stone-800'
                        }`}
                      >
                        {tag}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* ACTIVE FILTER STATUS PILLS */}
              {(selectedStar !== null || selectedFilterTag !== null || searchQuery !== '') && (
                <div className="flex flex-wrap gap-2 pt-3 items-center border-t border-stone-800/10 dark:border-stone-800/50">
                  <span className="text-[10px] font-mono font-bold text-stone-400 uppercase">Active:</span>
                  
                  {searchQuery && (
                    <span className={`inline-flex items-center space-x-1 px-2 py-0.5 rounded-lg text-xs font-medium border ${
                      isLight 
                        ? 'bg-stone-100 border-stone-200 text-[#57534e]' 
                        : isSummer 
                        ? 'bg-amber-100/60 border-amber-250 text-[#78350f]' 
                        : 'bg-stone-850 border-stone-800 text-stone-300'
                    }`}>
                      <span>"{searchQuery}"</span>
                      <button type="button" onClick={() => setSearchQuery('')} className="cursor-pointer"><X className="w-3 h-3 hover:text-red-500" /></button>
                    </span>
                  )}

                  {selectedStar !== null && (
                    <span className={`inline-flex items-center space-x-1 px-2 py-0.5 rounded-lg text-xs font-medium border ${
                      isLight 
                        ? 'bg-amber-50 border-amber-200 text-[#b45309]' 
                        : isSummer 
                        ? 'bg-orange-50 border-orange-200 text-[#ea580c]' 
                        : 'bg-amber-500/10 border-amber-500/20 text-amber-400'
                    }`}>
                      <span>{selectedStar}★ Only</span>
                      <button type="button" onClick={() => setSelectedStar(null)} className="cursor-pointer"><X className="w-3 h-3 hover:text-red-500" /></button>
                    </span>
                  )}

                  {selectedFilterTag !== null && (
                    <span className={`inline-flex items-center space-x-1 px-2 py-0.5 rounded-lg text-xs font-medium border ${
                      isLight 
                        ? 'bg-amber-50 border-amber-200 text-[#b45309]' 
                        : isSummer 
                        ? 'bg-orange-50 border-orange-200 text-[#ea580c]' 
                        : 'bg-amber-500/10 border-amber-500/20 text-amber-400'
                    }`}>
                      <span>Tag: {selectedFilterTag}</span>
                      <button type="button" onClick={() => setSelectedFilterTag(null)} className="cursor-pointer"><X className="w-3 h-3 hover:text-red-500" /></button>
                    </span>
                  )}
                </div>
              )}
            </div>

            {/* EXPANDABLE REVIEW FORM */}
            <AnimatePresence>
              {formOpen && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3 }}
                  className={`p-5 rounded-3xl border relative overflow-hidden ${cardBg}`}
                  id="reviews-form-panel"
                >
                  <div className={`absolute top-0 left-0 bottom-0 w-1.5 ${
                    isLight ? 'bg-[#b45309]' : isSummer ? 'bg-[#ea580c]' : 'bg-amber-500'
                  }`}></div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="flex justify-between items-center pb-2 border-b border-stone-800/10 dark:border-stone-800/60">
                      <h3 className={`text-xs sm:text-sm font-bold font-sans flex items-center space-x-1.5 ${titleColor}`}>
                        <Sparkles className={`w-4 h-4 ${subtitleColor}`} />
                        <span>How was your Wavelength experience?</span>
                      </h3>
                      <button
                        type="button"
                        onClick={() => setFormOpen(false)}
                        className="text-stone-400 hover:text-red-500 text-xs underline cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>

                    {formError && <p className="text-xs text-red-500 font-mono">{formError}</p>}

                    {/* Left/Right layout for writer details */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      
                      {/* Name input */}
                      <div className="space-y-1">
                        <label className={`text-[11px] font-semibold ${textColor}`}>Your Name / Handle</label>
                        <input
                          type="text"
                          value={author}
                          onChange={(e) => setAuthor(e.target.value)}
                          placeholder="e.g. Rahul Borah"
                          className={`w-full text-xs sm:text-sm p-3 rounded-xl focus:outline-none focus:ring-1 transition-all font-sans border ${inputBg}`}
                        />
                      </div>

                      {/* Highlight Tag Dropdown */}
                      <div className="space-y-1">
                        <label className={`text-[11px] font-semibold ${textColor}`}>Highlight Specialty Tag</label>
                        <select
                          value={selectedTag}
                          onChange={(e) => setSelectedTag(e.target.value)}
                          className={`w-full text-xs sm:text-sm p-3 rounded-xl focus:outline-none transition-all font-sans cursor-pointer border ${inputBg}`}
                        >
                          {TAG_PRESETS.map((tag) => (
                            <option key={tag} value={tag} className={isLight ? 'bg-white text-stone-900' : isSummer ? 'bg-[#fffdec]' : 'bg-stone-950 text-white'}>{tag}</option>
                          ))}
                        </select>
                      </div>

                    </div>

                    {/* STAR RATING INTERACTIVE SELECTOR */}
                    <div className={`p-3 rounded-xl border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 ${trackBg}`}>
                      <span className={`text-[11px] font-semibold ${textColor}`}>Select Stars Rating:</span>
                      
                      <div className="flex items-center space-x-1.5">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            key={star}
                            type="button"
                            onClick={() => setRating(star)}
                            onMouseEnter={() => setHoverRating(star)}
                            onMouseLeave={() => setHoverRating(null)}
                            className="p-1 text-stone-300 dark:text-stone-700 hover:text-amber-400 transition-colors cursor-pointer"
                          >
                            <Star
                              className={`w-6 h-6 transition-all ${
                                star <= (hoverRating ?? rating)
                                  ? 'fill-amber-500 text-amber-500 scale-110'
                                  : 'text-stone-300 dark:text-stone-700'
                              }`}
                            />
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* AVATAR SELECTOR PRESET ROW */}
                    <div className="space-y-1.5">
                      <label className={`text-[11px] font-semibold block ${textColor}`}>Choose Guest Avatar Portrait</label>
                      <div className="flex items-center gap-3">
                        {AVATAR_PRESETS.map((avatarUrl, idx) => {
                          const isSelected = selectedAvatar === avatarUrl;
                          return (
                            <button
                              type="button"
                              key={idx}
                              onClick={() => setSelectedAvatar(avatarUrl)}
                              className={`relative w-11 h-11 rounded-full overflow-hidden border-2 cursor-pointer transition-all shrink-0 ${
                                isSelected 
                                  ? isLight 
                                    ? 'border-[#b45309] scale-105 shadow-md shadow-amber-950/10' 
                                    : isSummer 
                                    ? 'border-[#ea580c] scale-105 shadow-md' 
                                    : 'border-amber-500 scale-105' 
                                  : 'border-stone-200 dark:border-stone-800'
                              }`}
                              id={`avatar-choice-${idx}`}
                            >
                              <img src={avatarUrl} alt="Avatar" className="w-full h-full object-cover" />
                              {isSelected && (
                                <div className="absolute inset-0 bg-amber-500/25 flex items-center justify-center">
                                  <Check className="w-5 h-5 text-white stroke-[3.5]" />
                                </div>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Review text */}
                    <div className="space-y-1">
                      <label className={`text-[11px] font-semibold ${textColor}`}>Review Content</label>
                      <textarea
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        placeholder="Write details of your experience... how was the hand-poured coffee, sourdough pizza, service hospitality, ambient lounge beats?"
                        className={`w-full h-24 text-xs sm:text-sm rounded-xl p-3 focus:outline-none transition-all font-sans resize-none border ${inputBg}`}
                      />
                    </div>

                    <button
                      type="submit"
                      className={`w-full py-3 rounded-xl transition-all font-extrabold text-xs uppercase tracking-wider cursor-pointer ${submitBtnClass}`}
                    >
                      Post Customer Review
                    </button>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>

            {/* CUSTOMER REVIEWS DYNAMIC LIST */}
            {filteredReviews.length === 0 ? (
              <div className={`p-10 text-center rounded-3xl border space-y-4 ${cardBg}`} id="reviews-empty-state">
                <div className={`w-14 h-14 rounded-full flex items-center justify-center border mx-auto shadow-inner ${
                  isLight 
                    ? 'bg-[#f3f1ed] border-[#ded9ce] text-stone-400' 
                    : isSummer 
                    ? 'bg-[#fef3c7]/40 border-[#fde68a] text-[#ea580c]' 
                    : 'bg-stone-900 border-stone-800 text-stone-500'
                }`}>
                  <MessageSquare className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <h3 className={`text-sm sm:text-base font-extrabold font-sans ${titleColor}`}>No guest reviews found</h3>
                  <p className={`text-xs sm:text-sm font-light max-w-sm mx-auto ${textColor}`}>
                    We couldn't find any reviews matching your search filter. Try resetting filters to display all reviews.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedStar(null);
                    setSelectedFilterTag(null);
                    setSearchQuery('');
                  }}
                  className={`font-extrabold text-xs uppercase tracking-wider px-5 py-2.5 rounded-xl shadow-md cursor-pointer inline-flex items-center space-x-1.5 ${submitBtnClass}`}
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset All Filters</span>
                </button>
              </div>
            ) : (
              <div className="space-y-4" id="reviews-list-container">
                {filteredReviews.map((rev) => (
                  <div
                    key={rev.id}
                    className={`p-4 sm:p-5 rounded-3xl flex flex-col sm:flex-row gap-4 items-start relative overflow-hidden group hover:shadow-md transition-all border ${cardBg}`}
                    id={`review-row-${rev.id}`}
                  >
                    {/* QUOTE ICON CORNER */}
                    <Quote className="absolute right-4 top-4 w-10 h-10 text-stone-300/20 dark:text-stone-800/35 shrink-0 select-none group-hover:scale-105 transition-transform duration-300" />

                    {/* Author avatar */}
                    <img
                      src={rev.avatar}
                      alt={rev.author}
                      className="w-12 h-12 rounded-full object-cover bg-stone-950 border border-stone-800 shrink-0"
                      referrerPolicy="no-referrer"
                    />

                    {/* details, stars, and description */}
                    <div className="space-y-2 flex-1 w-full">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5">
                        <div>
                          <h4 className={`text-sm font-extrabold font-sans ${titleColor}`}>{rev.author}</h4>
                          <p className={`text-[10px] font-mono mt-0.5 ${textColor}`}>{rev.date}</p>
                        </div>
                        
                        {/* Rating details and optional highlight tag */}
                        <div className="flex flex-wrap items-center gap-2">
                          {rev.tag && (
                            <span className={`text-[9px] font-black uppercase font-mono tracking-wider px-2 py-0.5 rounded-md border shrink-0 ${
                              isLight 
                                ? 'bg-amber-50 border-amber-200 text-[#b45309]' 
                                : isSummer 
                                ? 'bg-orange-50 border-orange-200 text-[#ea580c]' 
                                : 'bg-amber-500/10 border-amber-500/10 text-amber-400'
                            }`}>
                              {rev.tag}
                            </span>
                          )}
                          <div className="flex items-center space-x-0.5">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star
                                key={star}
                                className={`w-3.5 h-3.5 ${
                                  star <= rev.rating ? 'fill-amber-500 text-amber-500' : 'text-stone-200 dark:text-stone-700'
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                      </div>

                      <p className={`text-xs sm:text-sm font-light leading-relaxed font-sans pr-4 ${isLight || isSummer ? 'text-[#3c3a36]' : 'text-stone-300'}`}>
                        "{rev.text}"
                      </p>

                      {/* Helpful votes upvote element */}
                      <div className="pt-3 flex items-center justify-between border-t border-stone-800/5 dark:border-stone-800/30">
                        <button
                          type="button"
                          onClick={() => handleLike(rev.id)}
                          disabled={likedReviews[rev.id]}
                          className={`inline-flex items-center space-x-1.5 text-[11px] font-bold font-mono py-1 px-2.5 rounded-lg transition-all cursor-pointer ${
                            likedReviews[rev.id]
                              ? 'text-emerald-500 bg-emerald-500/10 border border-emerald-500/20 cursor-default font-black'
                              : isLight
                              ? 'bg-[#f3f1ed]/50 hover:bg-[#f3f1ed] text-[#57534e] hover:text-stone-700 border border-[#ded9ce]'
                              : isSummer
                              ? 'bg-[#fef3c7]/20 hover:bg-[#fef3c7]/40 text-[#78350f] hover:text-[#431407] border border-[#fde68a]'
                              : 'bg-stone-950 hover:bg-stone-850 text-stone-400 hover:text-stone-200 border border-stone-800'
                          }`}
                        >
                          <ThumbsUp className={`w-3.5 h-3.5 ${likedReviews[rev.id] ? 'fill-emerald-500' : ''}`} />
                          <span>{likedReviews[rev.id] ? 'Helpful!' : 'Was this helpful?'}</span>
                          <span className="opacity-60">•</span>
                          <span>{getLikes(rev.id)}</span>
                        </button>
                        
                        <span className={`text-[10px] font-mono font-medium text-stone-400 italic`}>Verified Dine-in</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
