import React, { useState, useEffect } from 'react';
import { Calendar, Menu, X, Coffee, Sparkles, Sun, Moon, Flame, LogIn, LogOut, ChevronDown, User } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  onOpenBookings: () => void;
  bookingsCount: number;
  theme: 'light' | 'dark' | 'summer';
  onThemeChange: (newTheme: 'light' | 'dark' | 'summer') => void;
  currentPage: string;
  onPageChange: (page: string) => void;
  user: { name: string; email: string } | null;
  onOpenAuth: () => void;
  onLogOut: () => void;
}

export default function Header({
  onOpenBookings,
  bookingsCount,
  theme,
  onThemeChange,
  currentPage,
  onPageChange,
  user,
  onOpenAuth,
  onLogOut
}: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', id: 'home' },
    { name: 'Showcase Menu', id: 'menu' },
    { name: 'Reserve Seat', id: 'reserve' },
    { name: 'Aura Gallery', id: 'gallery' },
    { name: 'Guest Reviews', id: 'reviews' },
    { name: 'Contact Us', id: 'contact' }
  ];

  // Dynamic Theme-based styling
  const isLight = theme === 'light';
  const isSummer = theme === 'summer';

  const headerBg = isScrolled
    ? isLight
      ? 'bg-[#faf9f6]/95 backdrop-blur-md shadow-md border-b border-[#e6e2da] py-3'
      : isSummer
      ? 'bg-[#fffdec]/95 backdrop-blur-md shadow-md border-b border-[#fde68a] py-3'
      : 'bg-stone-950/95 backdrop-blur-md shadow-md border-b border-stone-850 py-3'
    : isLight
    ? 'bg-gradient-to-b from-stone-100/40 via-[#faf9f6]/20 to-transparent py-5'
    : isSummer
    ? 'bg-gradient-to-b from-amber-100/40 via-[#fffdec]/20 to-transparent py-5'
    : 'bg-gradient-to-b from-stone-950/80 to-transparent py-5';

  const logoTitleColor = isLight 
    ? 'text-[#1c1917]' 
    : isSummer 
    ? 'text-[#431407]' 
    : 'text-white';

  const logoSubtitleColor = isLight 
    ? 'text-stone-500' 
    : isSummer 
    ? 'text-amber-800' 
    : 'text-stone-400';

  const linkColor = (id: string) => {
    const active = currentPage === id;
    if (active) {
      return isLight ? 'text-[#b45309]' : isSummer ? 'text-[#ea580c]' : 'text-amber-400';
    }
    return isLight 
      ? 'text-[#57534e] hover:text-[#b45309]' 
      : isSummer 
      ? 'text-[#78350f] hover:text-[#ea580c]' 
      : 'text-stone-300 hover:text-amber-400';
  };

  const activeIndicatorColor = isLight 
    ? 'bg-[#b45309]' 
    : isSummer 
    ? 'bg-[#ea580c]' 
    : 'bg-amber-400';

  return (
    <header id="main-header" className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${headerBg}`}>
      <div className="max-w-[1700px] mx-auto px-4 sm:px-8 md:px-12 lg:px-16 flex items-center justify-between">
        
        {/* LOGO */}
        <div
          onClick={() => onPageChange('home')}
          className="flex items-center space-x-2 cursor-pointer group"
          id="header-logo"
        >
          <div className={`w-11 h-11 rounded-full flex items-center justify-center shadow-md transition-transform duration-300 group-hover:scale-105 ${
            isLight 
              ? 'bg-[#b45309] shadow-amber-950/10' 
              : isSummer 
              ? 'bg-[#ea580c] shadow-orange-500/10' 
              : 'bg-gradient-to-tr from-amber-500 to-orange-400 shadow-orange-500/20'
          }`}>
            <Coffee className={`w-5 h-5 ${isLight || isSummer ? 'text-white' : 'text-stone-950'} stroke-[2.5]`} />
          </div>
          <div>
            <h1 className={`text-2xl font-black tracking-tight font-sans transition-colors ${logoTitleColor} flex items-center space-x-1`}>
              <span>Wavelength</span>
              <span className={`font-serif font-normal italic ${isLight ? 'text-[#b45309]' : isSummer ? 'text-[#ea580c]' : 'text-amber-500'}`}>Cafe</span>
            </h1>
            <p className={`text-[10px] tracking-widest uppercase -mt-1 font-mono transition-colors ${logoSubtitleColor}`}>Kitchen & Brews</p>
          </div>
        </div>

        {/* VISUAL NAVIGATION BAR (DESKTOP) */}
        <nav className="hidden lg:flex items-center space-x-8" id="desktop-nav">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => onPageChange(link.id)}
              className={`text-[13px] font-bold tracking-wider uppercase transition-colors duration-250 cursor-pointer relative py-2 px-1 group ${linkColor(link.id)}`}
              id={`nav-tab-${link.id}`}
            >
              {link.name}
              {currentPage === link.id ? (
                <motion.span
                  layoutId="activeNavIndicator"
                  className={`absolute bottom-0 left-0 right-0 h-0.5 rounded-full ${activeIndicatorColor}`}
                />
              ) : (
                <span className={`absolute bottom-0 left-0 w-0 h-0.5 rounded-full transition-all duration-300 group-hover:w-full ${activeIndicatorColor}`}></span>
              )}
            </button>
          ))}
        </nav>

        {/* CONTROLS (THEMES, BOOKINGS, LOGIN/SIGN-UP) */}
        <div className="flex items-center space-x-3 md:space-x-4" id="header-actions">
          
          {/* THREE-WAY THEME SELECTOR CONTAINER (HIDDEN ON MOBILE, DETAILED IN DRAWER) */}
          <div className={`hidden md:flex items-center p-1 rounded-xl border ${
            isLight 
              ? 'bg-[#f3f1ed] border-[#ded9ce]' 
              : isSummer 
              ? 'bg-[#fef3c7]/60 border-[#fde68a]' 
              : 'bg-stone-900 border-stone-800'
          }`} id="theme-selectors-rack">
            {/* LIGHT MODE */}
            <button
              type="button"
              onClick={() => onThemeChange('light')}
              className={`p-1.5 rounded-lg transition-all cursor-pointer ${
                theme === 'light'
                  ? 'bg-white text-amber-600 shadow-sm scale-105'
                  : 'text-stone-400 hover:text-stone-600'
              }`}
              title="Light Mode"
              id="theme-selector-light"
            >
              <Sun className="w-4 h-4" />
            </button>

            {/* DARK MODE */}
            <button
              type="button"
              onClick={() => onThemeChange('dark')}
              className={`p-1.5 rounded-lg transition-all cursor-pointer ${
                theme === 'dark'
                  ? 'bg-stone-800 text-amber-400 shadow-sm scale-105'
                  : 'text-stone-500 hover:text-stone-400'
              }`}
              title="Dark Mode"
              id="theme-selector-dark"
            >
              <Moon className="w-4 h-4" />
            </button>

            {/* SUMMER MODE */}
            <button
              type="button"
              onClick={() => onThemeChange('summer')}
              className={`p-1.5 rounded-lg transition-all cursor-pointer ${
                theme === 'summer'
                  ? 'bg-[#f97316] text-white shadow-sm scale-105'
                  : 'text-stone-400 hover:text-orange-500'
              }`}
              title="Summer Mode"
              id="theme-selector-summer"
            >
              <Flame className="w-4 h-4" />
            </button>
          </div>

          {/* BOOKINGS BUTTON (RESERVATIONS DISPLAY) (HIDDEN ON MOBILE TOP BAR) */}
          <button
            onClick={onOpenBookings}
            className={`hidden sm:flex p-2.5 rounded-xl border transition-all cursor-pointer items-center space-x-1.5 ${
              isLight 
                ? 'bg-white border-[#ded9ce] text-[#57534e] hover:text-[#b45309]' 
                : isSummer 
                ? 'bg-white border-[#fde68a] text-[#78350f] hover:text-[#ea580c]' 
                : 'bg-stone-900 border-stone-800 text-stone-300 hover:text-amber-400'
            }`}
            title="My Table Reservations"
            id="header-btn-bookings-secondary"
          >
            <Calendar className="w-5 h-5" />
            <span className="text-xs font-bold hidden md:inline">Reservations</span>
            {bookingsCount > 0 && (
              <span className={`text-[10px] font-black px-1.5 py-0.5 rounded-lg shadow-sm ${
                isLight 
                  ? 'bg-[#b45309] text-white' 
                  : isSummer 
                  ? 'bg-[#ea580c] text-white' 
                  : 'bg-amber-500 text-stone-950'
              }`}>
                {bookingsCount}
              </span>
            )}
          </button>

          {/* LOGIN AND SIGN-UP SECTION (HIDDEN ON MOBILE TOP BAR) */}
          <div className="relative hidden sm:block">
            {user ? (
              /* LOGGED-IN CUSTOMER PROFILE */
              <div className="flex items-center space-x-1.5">
                <button
                  onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                  className={`flex items-center space-x-1.5 p-1.5 rounded-xl border transition-all cursor-pointer font-sans text-xs ${
                    isLight 
                      ? 'bg-white border-[#ded9ce] hover:bg-[#f3f1ed] text-[#1c1917]' 
                      : isSummer 
                      ? 'bg-[#fffdec] border-[#fde68a] hover:bg-[#fef3c7]/30 text-[#431407]' 
                      : 'bg-stone-900 border-stone-800 hover:bg-stone-850 text-white'
                  }`}
                  id="profile-dropdown-trigger"
                >
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center font-extrabold text-xs ${
                    isLight 
                      ? 'bg-[#b45309] text-white' 
                      : isSummer 
                      ? 'bg-[#ea580c] text-white' 
                      : 'bg-gradient-to-r from-amber-500 to-orange-500 text-stone-950'
                  }`}>
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <span className="font-extrabold hidden md:inline truncate max-w-[90px]">
                    {user.name.split(' ')[0]}
                  </span>
                  <ChevronDown className="w-4 h-4 opacity-60 shrink-0" />
                </button>

                {/* Profile Dropdown Menu */}
                <AnimatePresence>
                  {profileDropdownOpen && (
                    <>
                      <div className="fixed inset-0 z-40" onClick={() => setProfileDropdownOpen(false)}></div>
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.95 }}
                        className={`absolute right-0 mt-2.5 w-52 rounded-2xl border shadow-2xl z-50 p-2.5 space-y-1.5 ${
                          isLight 
                            ? 'bg-white border-[#ded9ce] text-[#1c1917]' 
                            : isSummer 
                            ? 'bg-[#fffdec] border-[#fde68a] text-[#431407]' 
                            : 'bg-stone-900 border-stone-800 text-white'
                        }`}
                        style={{ top: '100%' }}
                        id="profile-dropdown-menu"
                      >
                        <div className="px-2.5 py-1.5 border-b border-stone-800/10 dark:border-stone-800 pb-2">
                          <p className="text-[10px] uppercase font-bold tracking-wider text-stone-500 font-mono">Guwahati VIP Guest</p>
                          <p className="text-xs font-black truncate">{user.name}</p>
                          <p className="text-[10px] text-stone-400 truncate mt-0.5">{user.email}</p>
                        </div>

                        <button
                          onClick={() => {
                            setProfileDropdownOpen(false);
                            onOpenBookings();
                          }}
                          className={`w-full text-left px-2.5 py-2 rounded-xl text-xs font-bold flex items-center space-x-2 transition-colors cursor-pointer ${
                            isLight ? 'hover:bg-[#f3f1ed]' : isSummer ? 'hover:bg-[#fef3c7]/40' : 'hover:bg-stone-800'
                          }`}
                        >
                          <Calendar className="w-4 h-4 text-amber-500" />
                          <span>Bookings ({bookingsCount})</span>
                        </button>

                        <button
                          onClick={() => {
                            setProfileDropdownOpen(false);
                            onLogOut();
                          }}
                          className={`w-full text-left px-2.5 py-2 rounded-xl text-xs font-bold flex items-center space-x-2 text-red-500 transition-colors cursor-pointer ${
                            isLight ? 'hover:bg-[#f3f1ed]' : isSummer ? 'hover:bg-[#fef3c7]/40' : 'hover:bg-stone-800'
                          }`}
                        >
                          <LogOut className="w-4 h-4" />
                          <span>Log Out</span>
                        </button>
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              /* SIGN IN BUTTON */
              <button
                onClick={onOpenAuth}
                className={`px-3 py-2 sm:px-4 text-xs font-black tracking-wider uppercase rounded-xl transition-all cursor-pointer flex items-center space-x-1.5 ${
                  isLight
                    ? 'bg-[#b45309] hover:bg-[#d97706] text-white shadow-sm shadow-amber-950/15'
                    : isSummer
                    ? 'bg-[#ea580c] hover:bg-[#f97316] text-white shadow-sm shadow-orange-500/15'
                    : 'bg-gradient-to-r from-amber-500 to-amber-600 text-stone-950 hover:from-amber-400 hover:to-amber-500'
                }`}
                id="auth-login-btn-header"
              >
                <LogIn className="w-4 h-4 shrink-0 stroke-[2.5]" />
                <span className="hidden sm:inline">Sign In</span>
              </button>
            )}
          </div>

          {/* MOBILE MENU TOGGLE (Animated vector Hamburger lines with standard Tailwind classes) */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`lg:hidden p-3 rounded-xl border cursor-pointer transition-colors ${
              isLight
                ? 'bg-white border-[#ded9ce] text-stone-800 hover:bg-[#f3f1ed]'
                : isSummer
                ? 'bg-white border-[#fde68a] text-[#78350f] hover:bg-[#fef3c7]/40'
                : 'bg-stone-900 border-stone-800 text-stone-300 hover:bg-stone-800'
            }`}
            title={mobileMenuOpen ? "Close Menu" : "Open Menu"}
            id="mobile-menu-toggle"
          >
            <div className="w-5 h-3.5 flex flex-col justify-between items-center relative">
              <span className={`w-5 h-[2px] rounded-full transition-all duration-300 transform origin-center ${
                mobileMenuOpen ? 'rotate-45 translate-y-[6px]' : ''
              } ${isLight || isSummer ? 'bg-stone-900' : 'bg-white'}`} />
              <span className={`w-5 h-[2px] rounded-full transition-all duration-300 ${
                mobileMenuOpen ? 'opacity-0' : 'opacity-100'
              } ${isLight || isSummer ? 'bg-stone-900' : 'bg-white'}`} />
              <span className={`w-5 h-[2px] rounded-full transition-all duration-300 transform origin-center ${
                mobileMenuOpen ? '-rotate-45 -translate-y-[6px]' : ''
              } ${isLight || isSummer ? 'bg-stone-900' : 'bg-white'}`} />
            </div>
          </button>
        </div>
      </div>

      {/* MOBILE NAV OVERLAY */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black z-40 lg:hidden"
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: -20, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              exit={{ opacity: 0, y: -20, height: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
              className={`absolute top-full left-0 w-full border-b z-50 px-4 py-6 shadow-2xl lg:hidden ${
                isLight
                  ? 'bg-[#faf9f6]/98 border-[#ded9ce]'
                  : isSummer
                  ? 'bg-[#fffdec]/98 border-[#fde68a]'
                  : 'bg-stone-950/98 border-stone-850'
              }`}
              id="mobile-nav-panel"
            >
              <div className="max-w-md mx-auto flex flex-col space-y-3.5">
                {navLinks.map((link) => (
                  <button
                    key={link.id}
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onPageChange(link.id);
                    }}
                    className={`text-sm font-extrabold tracking-wider uppercase py-3 px-4 rounded-xl text-left transition-all flex items-center justify-between cursor-pointer ${
                      currentPage === link.id
                        ? isLight
                          ? 'bg-[#b45309]/5 text-[#b45309]'
                          : isSummer
                          ? 'bg-[#ea580c]/5 text-[#ea580c]'
                          : 'bg-amber-500/10 text-amber-400 font-black'
                        : isLight
                        ? 'text-[#57534e] hover:bg-[#f3f1ed]'
                        : isSummer
                        ? 'text-[#78350f] hover:bg-[#fef3c7]/30'
                        : 'text-stone-300 hover:bg-stone-900'
                    }`}
                    id={`mobile-nav-${link.id}`}
                  >
                    <span>{link.name}</span>
                    <span className="text-[10px] opacity-40 font-mono">→</span>
                  </button>
                ))}

                <div className="border-t border-stone-800/10 dark:border-stone-800/50 pt-4 flex flex-col space-y-3">
                  {/* MOBILE INTERACTIVE THEME SELECTOR */}
                  <div className={`p-4 rounded-2xl border flex flex-col space-y-3 ${
                    isLight 
                      ? 'bg-white border-[#ded9ce] shadow-sm' 
                      : isSummer 
                      ? 'bg-[#fffdec] border-[#fde68a] shadow-sm' 
                      : 'bg-stone-900 border-stone-850 shadow-lg'
                  }`}>
                    <div className="flex items-center justify-between">
                      <span className={`text-xs font-black tracking-widest uppercase font-mono ${
                        isLight ? 'text-stone-600' : isSummer ? 'text-[#78350f]' : 'text-stone-400'
                      }`}>
                        Ambience Theme:
                      </span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase font-mono ${
                        isLight ? 'bg-amber-100 text-[#b45309]' : isSummer ? 'bg-[#fde68a] text-[#ea580c]' : 'bg-stone-800 text-amber-400'
                      }`}>
                        {theme} active
                      </span>
                    </div>

                    <div className={`grid grid-cols-3 gap-2 p-1 rounded-xl border ${
                      isLight 
                        ? 'bg-[#f3f1ed] border-[#ded9ce]' 
                        : isSummer 
                        ? 'bg-[#fef3c7]/60 border-[#fde68a]' 
                        : 'bg-stone-950/60 border-stone-800'
                    }`} id="mobile-theme-selectors-rack">
                      {/* LIGHT MODE */}
                      <button
                        type="button"
                        onClick={() => onThemeChange('light')}
                        className={`px-3 py-2.5 rounded-lg text-xs font-extrabold uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center space-x-1.5 ${
                          theme === 'light'
                            ? 'bg-[#b45309] text-white shadow-md scale-[1.02]'
                            : isLight
                            ? 'text-[#57534e] hover:bg-stone-200/50'
                            : isSummer
                            ? 'text-[#78350f] hover:bg-[#fde68a]/50'
                            : 'text-stone-400 hover:text-white hover:bg-stone-800/50'
                        }`}
                        id="mobile-theme-selector-light"
                      >
                        <Sun className="w-4 h-4 shrink-0" />
                        <span>Light</span>
                      </button>

                      {/* DARK MODE */}
                      <button
                        type="button"
                        onClick={() => onThemeChange('dark')}
                        className={`px-3 py-2.5 rounded-lg text-xs font-extrabold uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center space-x-1.5 ${
                          theme === 'dark'
                            ? 'bg-stone-800 text-amber-400 border border-stone-700/50 shadow-md scale-[1.02]'
                            : isLight
                            ? 'text-[#57534e] hover:bg-stone-200/50'
                            : isSummer
                            ? 'text-[#78350f] hover:bg-[#fde68a]/50'
                            : 'text-stone-400 hover:text-white hover:bg-stone-800/50'
                        }`}
                        id="mobile-theme-selector-dark"
                      >
                        <Moon className="w-4 h-4 shrink-0" />
                        <span>Dark</span>
                      </button>

                      {/* SUMMER MODE */}
                      <button
                        type="button"
                        onClick={() => onThemeChange('summer')}
                        className={`px-3 py-2.5 rounded-lg text-xs font-extrabold uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center space-x-1.5 ${
                          theme === 'summer'
                            ? 'bg-[#ea580c] text-white shadow-md scale-[1.02]'
                            : isLight
                            ? 'text-[#57534e] hover:bg-stone-200/50'
                            : isSummer
                            ? 'text-[#78350f] hover:bg-[#fde68a]/50'
                            : 'text-stone-400 hover:text-white hover:bg-stone-800/50'
                        }`}
                        id="mobile-theme-selector-summer"
                      >
                        <Flame className="w-4 h-4 shrink-0" />
                        <span>Summer</span>
                      </button>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      onOpenBookings();
                    }}
                    className={`flex items-center justify-center space-x-2 w-full py-3 rounded-xl font-bold text-xs uppercase tracking-wider text-center border cursor-pointer ${
                      isLight
                        ? 'bg-[#f3f1ed] border-[#ded9ce] text-[#57534e]'
                        : isSummer
                        ? 'bg-[#fef3c7]/40 border-[#fde68a] text-[#78350f]'
                        : 'bg-stone-900 border-stone-800 text-amber-400'
                    }`}
                  >
                    <Calendar className="w-4 h-4 text-amber-500" />
                    <span>View Reservations ({bookingsCount})</span>
                  </button>

                  {user ? (
                    <div className={`p-4 rounded-xl border flex items-center justify-between ${
                      isLight 
                        ? 'bg-white border-[#ded9ce]' 
                        : isSummer 
                        ? 'bg-[#fffdec] border-[#fde68a]' 
                        : 'bg-stone-900 border-stone-850'
                    }`}>
                      <div className="flex items-center space-x-2.5">
                        <div className="w-8 h-8 rounded-full bg-amber-500 flex items-center justify-center font-extrabold text-xs text-stone-950">
                          {user.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <p className="text-xs font-black leading-tight">{user.name}</p>
                          <p className="text-[10px] text-stone-500 leading-none mt-0.5">{user.email}</p>
                        </div>
                      </div>
                      <button
                        onClick={() => {
                          setMobileMenuOpen(false);
                          onLogOut();
                        }}
                        className="p-2 rounded-xl text-red-500 hover:bg-red-500/10 cursor-pointer flex items-center justify-center border border-red-500/10"
                        title="Log Out"
                      >
                        <LogOut className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => {
                        setMobileMenuOpen(false);
                        onOpenAuth();
                      }}
                      className={`w-full py-3 rounded-xl font-black text-xs uppercase tracking-wider text-center flex items-center justify-center space-x-2 cursor-pointer ${
                        isLight
                          ? 'bg-[#b45309] text-white'
                          : isSummer
                          ? 'bg-[#ea580c] text-white'
                          : 'bg-gradient-to-r from-amber-500 to-amber-600 text-stone-950'
                      }`}
                    >
                      <User className="w-4 h-4" />
                      <span>Sign In / Register</span>
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
