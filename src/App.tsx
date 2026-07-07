import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Compass, Clock, MapPin, Mail, Phone, Calendar, ArrowRight, Sparkles, Send, Coffee, Globe, ShieldCheck, Map } from 'lucide-react';
import Header from './components/Header';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import ReservationSection from './components/ReservationSection';
import GallerySection from './components/GallerySection';
import ReviewsSection from './components/ReviewsSection';
import Footer from './components/Footer';
import MyBookingsPanel from './components/MyBookingsPanel';
import AuthModal from './components/AuthModal';
import { Reservation, Review } from './types';
import { INITIAL_REVIEWS } from './data';

export default function App() {
  // --- GLOBAL STATES ---
  const [theme, setTheme] = useState<'light' | 'dark' | 'summer'>(() => {
    const saved = localStorage.getItem('wavelength_theme');
    return (saved as 'light' | 'dark' | 'summer') || 'dark';
  });

  const [currentPage, setCurrentPage] = useState<string>(() => {
    const saved = localStorage.getItem('wavelength_page');
    return saved || 'home';
  });

  const [user, setUser] = useState<{ name: string; email: string } | null>(() => {
    const saved = localStorage.getItem('wavelength_user');
    return saved ? JSON.parse(saved) : null;
  });

  // --- PERSISTENT DATA STATE MANAGERS ---
  const [reservations, setReservations] = useState<Reservation[]>(() => {
    const saved = localStorage.getItem('wavelength_bookings');
    return saved ? JSON.parse(saved) : [];
  });

  const [reviews, setReviews] = useState<Review[]>(() => {
    const saved = localStorage.getItem('wavelength_reviews');
    return saved ? JSON.parse(saved) : INITIAL_REVIEWS;
  });

  // Drawer & Modal Triggers
  const [bookingsOpen, setBookingsOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);

  // Contact page form states
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [contactSent, setContactSent] = useState(false);

  // --- PERSISTENCE SYNCHRONIZERS ---
  useEffect(() => {
    localStorage.setItem('wavelength_theme', theme);
    const root = window.document.documentElement;
    root.classList.remove('light', 'dark', 'summer');
    root.classList.add(theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('wavelength_page', currentPage);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [currentPage]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('wavelength_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('wavelength_user');
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem('wavelength_bookings', JSON.stringify(reservations));
  }, [reservations]);

  useEffect(() => {
    localStorage.setItem('wavelength_reviews', JSON.stringify(reviews));
  }, [reviews]);

  // --- RESERVATIONS ---
  const handleAddReservation = (bookingDetails: Omit<Reservation, 'id' | 'createdAt' | 'status'>) => {
    const newReservation: Reservation = {
      ...bookingDetails,
      id: 'WAV-RES-' + Math.floor(1000 + Math.random() * 9000),
      createdAt: new Date().toISOString(),
      status: 'confirmed'
    };
    setReservations((prev) => [newReservation, ...prev]);
    setBookingsOpen(true);
  };

  const handleCancelReservation = (id: string) => {
    setReservations((prev) => prev.filter((r) => r.id !== id));
  };

  // --- REVIEWS ---
  const handleAddReview = (reviewDetails: Omit<Review, 'id' | 'date'>) => {
    const newReview: Review = {
      ...reviewDetails,
      id: 'WAV-REV-' + Math.floor(1000 + Math.random() * 9000),
      date: new Date().toISOString().split('T')[0]
    };
    setReviews((prev) => [newReview, ...prev]);
  };

  // --- USER AUTHENTICATION ---
  const handleLoginSuccess = (userData: { name: string; email: string }) => {
    setUser(userData);
  };

  const handleLogOut = () => {
    setUser(null);
  };

  // --- CONTACT FORM SUBMISSION ---
  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (contactName.trim() && contactEmail.trim() && contactMessage.trim()) {
      setContactSent(true);
      setTimeout(() => {
        setContactName('');
        setContactEmail('');
        setContactMessage('');
        setContactSent(false);
      }, 3500);
    }
  };

  const pageTransition = {
    initial: { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
    exit: { opacity: 0, y: -12 },
    transition: { duration: 0.35, ease: 'easeInOut' }
  };

  // Theme support background classes
  const isLight = theme === 'light';
  const isSummer = theme === 'summer';

  const bodyBg = isLight 
    ? 'bg-[#faf9f6] text-[#1c1917]' 
    : isSummer 
    ? 'bg-[#fffdec] text-[#431407]' 
    : 'bg-stone-950 text-stone-200';

  const selectionColor = isLight 
    ? 'selection:bg-[#b45309] selection:text-white' 
    : isSummer 
    ? 'selection:bg-[#ea580c] selection:text-white' 
    : 'selection:bg-amber-500 selection:text-stone-950';

  const titleColor = isLight 
    ? 'text-[#1c1917]' 
    : isSummer 
    ? 'text-[#431407]' 
    : 'text-white';

  const subtitleColor = isLight 
    ? 'text-[#b45309]' 
    : isSummer 
    ? 'text-[#ea580c]' 
    : 'text-amber-500';

  const textColor = isLight 
    ? 'text-stone-700' 
    : isSummer 
    ? 'text-[#78350f]' 
    : 'text-stone-300';

  const secondaryBg = isLight 
    ? 'bg-white border-y border-[#e6e2da]' 
    : isSummer 
    ? 'bg-[#fffdf2] border-y border-[#fde68a]' 
    : 'bg-stone-900 border-y border-stone-850';

  const cardBg = isLight 
    ? 'bg-white border border-[#e6e2da] shadow-sm' 
    : isSummer 
    ? 'bg-[#fffcf0] border border-[#fde68a] shadow-sm' 
    : 'bg-stone-900/50 border border-stone-850';

  const inputBg = isLight 
    ? 'bg-[#f3f1ed] border-[#ded9ce] text-[#1c1917] focus:ring-[#b45309] focus:border-[#b45309]' 
    : isSummer 
    ? 'bg-[#fef3c7]/60 border-[#fde68a] text-[#431407] focus:ring-[#ea580c] focus:border-[#ea580c]' 
    : 'bg-stone-950 border border-stone-850 text-white focus:ring-amber-500 focus:border-amber-500';

  const btnClass = isLight 
    ? 'bg-[#b45309] hover:bg-[#d97706] text-white shadow-md' 
    : isSummer 
    ? 'bg-[#ea580c] hover:bg-[#f97316] text-white shadow-md' 
    : 'bg-gradient-to-r from-amber-500 to-amber-600 text-stone-950 hover:from-amber-400 hover:to-amber-500 font-bold';

  return (
    <div className={`min-h-screen font-sans flex flex-col justify-between transition-colors duration-300 ${bodyBg} ${selectionColor}`}>
      
      {/* GLOBAL PROFESSIONAL HEADER */}
      <Header
        onOpenBookings={() => setBookingsOpen(true)}
        bookingsCount={reservations.length}
        theme={theme}
        onThemeChange={setTheme}
        currentPage={currentPage}
        onPageChange={setCurrentPage}
        user={user}
        onOpenAuth={() => setAuthOpen(true)}
        onLogOut={handleLogOut}
      />

      {/* RENDER MASTER NAVIGATION VIEW WITH SMOOTH COMPONENT MOUNT TRANSITIONS */}
      <main className="flex-grow pt-20">
        <AnimatePresence mode="wait">
          {currentPage === 'home' && (
            <motion.div key="home-page" {...pageTransition} id="page-home-view">
              <Hero 
                onScrollToMenu={() => setCurrentPage('menu')} 
                onScrollToReserve={() => setCurrentPage('reserve')} 
                theme={theme}
              />
              
              {/* BRAND HIGHLIGHTS TEASER SECTION (WIDESCREEN EXPANSIVE GRID WITH SCROLL REVEALS) */}
              <div className={`py-16 md:py-24 ${secondaryBg}`} id="brand-teaser-highlights">
                <div className="max-w-[1700px] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 text-center space-y-12">
                  
                  {/* ANIMATED HEADER ON SCROLL */}
                  <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="space-y-3.5 max-w-2xl mx-auto"
                  >
                    <span className={`text-xs font-bold tracking-widest uppercase font-mono ${subtitleColor}`}>The Wavelength Experience</span>
                    <h3 className={`text-3xl sm:text-4xl font-black font-sans tracking-tight ${titleColor}`}>Crafting Vibes & Flavors in Guwahati</h3>
                    <p className={`text-sm leading-relaxed font-light ${textColor}`}>
                      Wavelength is more than just a kitchen — it is a vibrant sensory hub designed for premium hospitality, deep conversations, and memories.
                    </p>
                  </motion.div>

                  {/* GRID OF CARDS STAGGERED REVEALS */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 lg:gap-10 text-left">
                    {/* Highlight 1 */}
                    <motion.div 
                      initial={{ opacity: 0, y: 40 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-40px" }}
                      transition={{ type: 'spring', stiffness: 90, damping: 15, delay: 0.1 }}
                      whileHover={{ y: -8 }}
                      className={`p-6 sm:p-8 rounded-3xl ${cardBg} space-y-5 shadow-sm hover:shadow-xl transition-shadow duration-300 cursor-default`}
                    >
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${isLight ? 'bg-amber-100 shadow-sm' : isSummer ? 'bg-orange-100 shadow-sm' : 'bg-stone-850'}`}>
                        <Coffee className={`w-6 h-6 ${isLight ? 'text-[#b45309]' : isSummer ? 'text-[#ea580c]' : 'text-amber-500'}`} />
                      </div>
                      <h4 className={`text-lg sm:text-xl font-black font-sans ${titleColor}`}>Artisanal Brews</h4>
                      <p className={`text-xs sm:text-sm leading-relaxed ${textColor} font-light`}>
                        Experience hand-roasted Arabica beans sourced from Northeast India, meticulously hand-poured by our master baristas at Six Mile.
                      </p>
                    </motion.div>

                    {/* Highlight 2 */}
                    <motion.div 
                      initial={{ opacity: 0, y: 40 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-40px" }}
                      transition={{ type: 'spring', stiffness: 90, damping: 15, delay: 0.22 }}
                      whileHover={{ y: -8 }}
                      className={`p-6 sm:p-8 rounded-3xl ${cardBg} space-y-5 shadow-sm hover:shadow-xl transition-shadow duration-300 cursor-default`}
                    >
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${isLight ? 'bg-amber-100 shadow-sm' : isSummer ? 'bg-orange-100 shadow-sm' : 'bg-stone-850'}`}>
                        <Sparkles className={`w-6 h-6 ${isLight ? 'text-[#b45309]' : isSummer ? 'text-[#ea580c]' : 'text-amber-500'}`} />
                      </div>
                      <h4 className={`text-lg sm:text-xl font-black font-sans ${titleColor}`}>Premium Ambience</h4>
                      <p className={`text-xs sm:text-sm leading-relaxed ${textColor} font-light`}>
                        Acoustically treated lounges, high-speed fiber internet, and lush indoor planters make it the prime destination for co-working or dating.
                      </p>
                    </motion.div>

                    {/* Highlight 3 */}
                    <motion.div 
                      initial={{ opacity: 0, y: 40 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-40px" }}
                      transition={{ type: 'spring', stiffness: 90, damping: 15, delay: 0.34 }}
                      whileHover={{ y: -8 }}
                      className={`p-6 sm:p-8 rounded-3xl ${cardBg} space-y-5 shadow-sm hover:shadow-xl transition-shadow duration-300 cursor-default`}
                    >
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${isLight ? 'bg-amber-100 shadow-sm' : isSummer ? 'bg-orange-100 shadow-sm' : 'bg-stone-850'}`}>
                        <Compass className={`w-6 h-6 ${isLight ? 'text-[#b45309]' : isSummer ? 'text-[#ea580c]' : 'text-amber-500'}`} />
                      </div>
                      <h4 className={`text-lg sm:text-xl font-black font-sans ${titleColor}`}>Epicurean Standard</h4>
                      <p className={`text-xs sm:text-sm leading-relaxed ${textColor} font-light`}>
                        From gourmet double-patty brioche burgers to hand-rolled woodfire sourdough pizzas, our chefs prioritize gastronomic excellence.
                      </p>
                    </motion.div>
                  </div>

                  {/* BOTTOM REVEAL CALL TO ACTION */}
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4 }}
                    className="pt-4"
                  >
                    <button
                      onClick={() => setCurrentPage('menu')}
                      className={`px-8 py-3.5 rounded-xl transition-all font-extrabold text-xs uppercase tracking-wider flex items-center space-x-2.5 mx-auto cursor-pointer ${btnClass}`}
                    >
                      <span>Explore Our Gourmet Menu</span>
                      <ArrowRight className="w-4 h-4 shrink-0" />
                    </button>
                  </motion.div>
                </div>
              </div>
            </motion.div>
          )}

          {currentPage === 'menu' && (
            <motion.div key="menu-page" {...pageTransition} id="page-menu-view">
              <MenuSection theme={theme} />
            </motion.div>
          )}

          {currentPage === 'reserve' && (
            <motion.div key="reserve-page" {...pageTransition} id="page-reserve-view">
              <ReservationSection
                onAddReservation={handleAddReservation}
                existingReservations={reservations}
                theme={theme}
                user={user}
              />
            </motion.div>
          )}

          {currentPage === 'gallery' && (
            <motion.div key="gallery-page" {...pageTransition} id="page-gallery-view">
              <GallerySection theme={theme} />
            </motion.div>
          )}

          {currentPage === 'reviews' && (
            <motion.div key="reviews-page" {...pageTransition} id="page-reviews-view">
              <ReviewsSection 
                reviews={reviews} 
                onAddReview={handleAddReview} 
                theme={theme}
                user={user}
              />
            </motion.div>
          )}

          {currentPage === 'contact' && (
            <motion.div key="contact-page" {...pageTransition} id="page-contact-view" className="py-12 sm:py-20">
              <div className="max-w-[1700px] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 space-y-12">
                
                {/* CONTACT HEADER */}
                <div className="text-center space-y-2.5 max-w-2xl mx-auto">
                  <div className={`inline-flex items-center space-x-1.5 px-3.5 py-1 rounded-full border ${
                    isLight 
                      ? 'bg-amber-100/50 border-amber-200' 
                      : isSummer 
                      ? 'bg-orange-100/60 border-orange-200' 
                      : 'bg-amber-500/10 border-amber-500/20'
                  }`}>
                    <span className={`text-[10px] font-extrabold tracking-widest uppercase font-mono ${subtitleColor}`}>Guwahati coordinates</span>
                  </div>
                  <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-black font-sans tracking-tight ${titleColor}`}>Wavelength Hub</h2>
                  <p className={`text-xs sm:text-sm leading-relaxed ${textColor} font-light`}>
                    Drop by to grab a pour-over or connect with our customer team regarding private catering, events, and VIP reservations.
                  </p>
                </div>

                {/* MAIN GRID */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                  
                  {/* LEFT COLUMN: Coordinates, operating hours and interactive GIS Map */}
                  <div className="lg:col-span-5 space-y-6">
                    <div className={`p-6 sm:p-8 rounded-3xl ${cardBg} space-y-6`}>
                      <h3 className={`text-lg sm:text-xl font-black font-sans ${titleColor}`}>Physical Location</h3>

                      {/* Geographic details */}
                      <div className="space-y-5 text-xs sm:text-sm font-bold text-stone-500 font-mono">
                        <div className="flex items-start space-x-3.5">
                          <MapPin className={`w-5 h-5 shrink-0 ${subtitleColor} mt-0.5`} />
                          <div>
                            <p className={isLight || isSummer ? 'text-stone-850' : 'text-stone-200'}>Wavelength Cafe & Kitchen</p>
                            <p className="text-[11px] text-stone-400 mt-1 font-sans font-light">Six Mile, Opp High School Road, GS Road, Guwahati, Assam 781022</p>
                          </div>
                        </div>

                        <div className="flex items-start space-x-3.5">
                          <Clock className={`w-5 h-5 shrink-0 ${subtitleColor} mt-0.5`} />
                          <div>
                            <p className={isLight || isSummer ? 'text-stone-850' : 'text-stone-200'}>Operating Hours</p>
                            <p className="text-[11px] text-stone-400 mt-1 font-sans font-light">11:00 AM - 11:00 PM (Everyday, Monday to Sunday)</p>
                          </div>
                        </div>

                        <div className="flex items-start space-x-3.5">
                          <Phone className={`w-5 h-5 shrink-0 ${subtitleColor} mt-0.5`} />
                          <div>
                            <p className={isLight || isSummer ? 'text-stone-850' : 'text-stone-200'}>Direct Line</p>
                            <p className="text-[11px] text-stone-400 mt-1 font-sans font-light">+91 98765 43210</p>
                          </div>
                        </div>

                        <div className="flex items-start space-x-3.5">
                          <Mail className={`w-5 h-5 shrink-0 ${subtitleColor} mt-0.5`} />
                          <div>
                            <p className={isLight || isSummer ? 'text-stone-850' : 'text-stone-200'}>Corporate Correspondence</p>
                            <p className="text-[11px] text-stone-400 mt-1 font-sans font-light">contact@wavelengthguwahati.com</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* PROFESSIONAL INTERACTIVE GOOGLE MAP CARD */}
                    <div className={`rounded-3xl border overflow-hidden relative group h-[300px] flex flex-col justify-between shadow-lg ${
                      isLight 
                        ? 'bg-white border-[#ded9ce]' 
                        : isSummer 
                        ? 'bg-[#fffdec] border-[#fde68a]' 
                        : 'bg-stone-900 border-stone-850'
                    }`} id="wavelength-interactive-map-card">
                      <div className="absolute inset-0 w-full h-full">
                        <iframe
                          title="Wavelength Cafe & Kitchen Guwahati Location Map"
                          src="https://maps.google.com/maps?q=Wavelength%20Cafe%20Six%20Mile%20Guwahati&t=&z=16&ie=UTF8&iwloc=&output=embed"
                          className={`w-full h-full border-0 transition-all duration-300 ${
                            isLight || isSummer 
                              ? 'opacity-95' 
                              : 'grayscale opacity-80 contrast-125 hover:grayscale-0 hover:opacity-100'
                          }`}
                          allowFullScreen
                          loading="lazy"
                          referrerPolicy="no-referrer"
                        ></iframe>
                      </div>

                      {/* Top Floating Badge */}
                      <div className="absolute top-3 left-3 z-10 flex items-center space-x-1.5 bg-stone-950/80 backdrop-blur-md text-amber-400 font-mono text-[9px] font-black uppercase px-2.5 py-1 rounded-lg border border-stone-800/60 shadow-sm">
                        <Globe className="w-3.5 h-3.5 animate-spin text-amber-400" style={{ animationDuration: '8s' }} />
                        <span>Interactive Navigation</span>
                      </div>

                      {/* Bottom Floating Card */}
                      <div className="absolute bottom-3 inset-x-3 z-10 bg-white/90 dark:bg-stone-950/90 backdrop-blur-md p-3.5 rounded-2xl border border-stone-200/50 dark:border-stone-800/80 shadow-md flex items-center justify-between">
                        <div>
                          <p className="text-xs font-black text-stone-900 dark:text-white flex items-center space-x-1">
                            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                            <span>Wavelength Six Mile</span>
                          </p>
                          <p className="text-[10px] text-stone-500 dark:text-stone-400 font-medium mt-0.5">Opp. High School Road, G.S. Road</p>
                        </div>
                        <a 
                          href="https://maps.google.com/?q=Wavelength+Cafe+Six+Mile+Guwahati" 
                          target="_blank" 
                          rel="noreferrer"
                          className={`text-[10px] font-extrabold uppercase tracking-widest flex items-center space-x-1.5 px-3 py-2 rounded-xl shadow-sm border transition-all ${
                            isLight || isSummer
                              ? 'bg-[#b45309] border-[#b45309] text-white hover:bg-[#92400e]'
                              : 'bg-amber-500 border-amber-500 text-stone-950 hover:bg-amber-400 font-black'
                          }`}
                        >
                          <Map className="w-3.5 h-3.5 shrink-0" />
                          <span>Directions</span>
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* RIGHT COLUMN: Query submission form */}
                  <div className="lg:col-span-7">
                    <form onSubmit={handleContactSubmit} className={`p-6 sm:p-8 rounded-3xl ${cardBg} space-y-6`} id="wavelength-contact-form">
                      <div className="space-y-1">
                        <h3 className={`text-lg sm:text-xl font-black font-sans ${titleColor}`}>Direct Message Portal</h3>
                        <p className={`text-xs ${textColor} font-light`}>Fill out the parameters below to establish immediate correspondence with our Guwahati relations desk.</p>
                      </div>
                      
                      {contactSent ? (
                        <div className="p-8 text-center space-y-4 py-16">
                          <div className="w-14 h-14 bg-emerald-500/15 border border-emerald-500/20 rounded-full flex items-center justify-center mx-auto text-emerald-500">
                            <Send className="w-6 h-6" />
                          </div>
                          <div>
                            <h4 className={`text-lg font-black ${titleColor}`}>Message Transmitted!</h4>
                            <p className={`text-xs mt-1.5 max-w-xs mx-auto leading-relaxed ${textColor} font-light`}>
                              Thank you for connecting with Wavelength. Our hospitality coordinator will reply via email or mobile call within 2 hours.
                            </p>
                          </div>
                        </div>
                      ) : (
                        <>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <div className="space-y-1.5">
                              <label className={`text-xs font-bold tracking-wide font-mono uppercase ${textColor}`}>Guest Name</label>
                              <input
                                type="text"
                                required
                                value={contactName}
                                onChange={(e) => setContactName(e.target.value)}
                                placeholder="E.g., Swapnil Pandey"
                                className={`w-full text-xs sm:text-sm p-3.5 rounded-xl focus:outline-none focus:ring-1 border transition-all ${inputBg}`}
                              />
                            </div>
                            <div className="space-y-1.5">
                              <label className={`text-xs font-bold tracking-wide font-mono uppercase ${textColor}`}>Electronic Email</label>
                              <input
                                type="email"
                                required
                                value={contactEmail}
                                onChange={(e) => setContactEmail(e.target.value)}
                                placeholder="you@domain.com"
                                className={`w-full text-xs sm:text-sm p-3.5 rounded-xl focus:outline-none focus:ring-1 border transition-all ${inputBg}`}
                              />
                            </div>
                          </div>

                          <div className="space-y-1.5">
                            <label className={`text-xs font-bold tracking-wide font-mono uppercase ${textColor}`}>Message Details</label>
                            <textarea
                              required
                              rows={5}
                              value={contactMessage}
                              onChange={(e) => setContactMessage(e.target.value)}
                              placeholder="Describe your queries, corporate catering requirements, or feedback details..."
                              className={`w-full text-xs sm:text-sm p-3.5 rounded-xl focus:outline-none focus:ring-1 border transition-all resize-none ${inputBg}`}
                            />
                          </div>

                          <button
                            type="submit"
                            className={`w-full py-4 rounded-xl text-xs uppercase tracking-wider font-extrabold flex items-center justify-center space-x-2.5 cursor-pointer ${btnClass}`}
                          >
                            <span>Transmit Message</span>
                            <Send className="w-4 h-4" />
                          </button>
                        </>
                      )}
                    </form>
                  </div>
                </div>

                {/* CORPORATE AND PRIVATE SEAT DETAILS BLOCKS */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4">
                  <div className={`p-6 sm:p-8 rounded-3xl ${cardBg} space-y-4`}>
                    <span className={`text-[9px] font-bold tracking-widest font-mono uppercase ${subtitleColor}`}>Guwahati Events</span>
                    <h4 className={`text-lg font-black font-sans ${titleColor}`}>Private Parties & Screenings</h4>
                    <p className={`text-xs leading-relaxed ${textColor} font-light`}>
                      Book the entirety of Wavelength for live matches, book club gatherings, corporate mixers, or acoustic music sessions. We offer custom catering layouts and full acoustic coordination.
                    </p>
                  </div>

                  <div className={`p-6 sm:p-8 rounded-3xl ${cardBg} space-y-4`}>
                    <span className={`text-[9px] font-bold tracking-widest font-mono uppercase ${subtitleColor}`}>Catering Standard</span>
                    <h4 className={`text-lg font-black font-sans ${titleColor}`}>Premium Workspaces & Outings</h4>
                    <p className={`text-xs leading-relaxed ${textColor} font-light`}>
                      Get custom coffee blends, pan-fried momos, and signature sourdough boxes delivered directly to your office or private event. Reach out to our hotline for detailed gourmet packages.
                    </p>
                  </div>
                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* GLOBAL PROFESSIONAL FOOTER */}
      <Footer theme={theme} />

      {/* MY BOOKINGS PANEL OVERLAY */}
      <MyBookingsPanel
        isOpen={bookingsOpen}
        onClose={() => setBookingsOpen(false)}
        reservations={reservations}
        onCancelReservation={handleCancelReservation}
        theme={theme}
      />

      {/* CUSTOMER AUTHENTICATION LOGIN/SIGNUP DIALOG */}
      <AuthModal
        isOpen={authOpen}
        onClose={() => setAuthOpen(false)}
        theme={theme}
        onLoginSuccess={handleLoginSuccess}
      />

    </div>
  );
}
