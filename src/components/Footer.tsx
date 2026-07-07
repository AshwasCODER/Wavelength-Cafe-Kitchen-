import React from 'react';
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  ShieldCheck, 
  Heart, 
  Coffee, 
  Instagram, 
  Facebook, 
  Globe, 
  ChevronRight,
  Sparkles
} from 'lucide-react';

interface FooterProps {
  theme: 'light' | 'dark' | 'summer';
}

export default function Footer({ theme }: FooterProps) {
  const isLight = theme === 'light';
  const isSummer = theme === 'summer';

  // Theme support classes
  const footerBg = isLight 
    ? 'bg-[#fcfbf9] text-[#57534e] border-t border-[#ded9ce]' 
    : isSummer 
    ? 'bg-[#fffdf2] text-[#78350f] border-t border-[#fde68a]' 
    : 'bg-stone-950 text-stone-400 border-t border-stone-900';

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

  const textMuted = isLight 
    ? 'text-[#878070]' 
    : isSummer 
    ? 'text-[#a16207]' 
    : 'text-stone-500';

  const mapBorder = isLight 
    ? 'border-[#e6e2da] bg-white' 
    : isSummer 
    ? 'border-[#fde68a] bg-[#fffdec]' 
    : 'border-stone-850 bg-stone-900';

  return (
    <footer id="contact" className={`pt-20 pb-12 relative overflow-hidden transition-all duration-300 ${footerBg}`}>
      
      {/* BACKGROUND DECORATIVE EFFECTS */}
      {!isLight && !isSummer && (
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-amber-500/5 blur-[120px] select-none pointer-events-none"></div>
      )}
      {isSummer && (
        <div className="absolute bottom-0 right-0 w-[300px] h-[300px] rounded-full bg-[#fde68a]/10 blur-[80px] select-none pointer-events-none"></div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* MAIN FOUR-COLUMN FOOTER GRID */}
        <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 items-start pb-16 border-b ${
          isLight ? 'border-stone-200' : isSummer ? 'border-amber-200' : 'border-stone-900'
        }`}>
          
          {/* COLUMN 1: BRAND IDENTITY & SOCIALS (span 4) */}
          <div className="lg:col-span-4 space-y-6" id="footer-brand-column">
            <div className="flex items-center space-x-3">
              <div className={`w-11 h-11 rounded-full flex items-center justify-center shadow-md ${
                isLight ? 'bg-[#b45309]' : isSummer ? 'bg-[#ea580c]' : 'bg-gradient-to-tr from-amber-500 to-orange-400'
              }`}>
                <Coffee className={`w-5.5 h-5.5 ${isLight || isSummer ? 'text-white' : 'text-stone-950'} stroke-[2.5]`} />
              </div>
              <div>
                <h3 className={`text-2xl font-black tracking-tight font-sans flex items-center space-x-1 ${titleColor}`}>
                  <span>Wavelength</span>
                  <span className={`font-serif font-normal italic ${subtitleColor}`}>Cafe</span>
                </h3>
                <p className={`text-[10px] font-extrabold tracking-widest uppercase -mt-0.5 font-mono ${textMuted}`}>Guwahati Culinary Hub</p>
              </div>
            </div>

            <p className="text-xs sm:text-sm font-light leading-relaxed max-w-sm">
              An elegant gastronomy destination in Guwahati, meticulously engineered to fuse comfort cuisine, third-wave single-origin brews, artisan platters, and serene auditory acoustics.
            </p>

            {/* Premium Social Connect Grid */}
            <div className="space-y-3 pt-2">
              <h5 className={`text-[10px] font-black uppercase tracking-widest font-mono ${textMuted}`}>Digital Waves</h5>
              <div className="flex items-center space-x-3">
                <a 
                  href="https://instagram.com/wavelengthguwahati" 
                  target="_blank" 
                  rel="noreferrer"
                  className={`w-9 h-9 rounded-xl flex items-center justify-center border transition-all ${
                    isLight 
                      ? 'border-stone-200 bg-white hover:border-[#b45309] text-stone-600 hover:text-[#b45309] shadow-sm' 
                      : isSummer 
                      ? 'border-amber-200 bg-[#fffdec] hover:border-[#ea580c] text-[#78350f] hover:text-[#ea580c] shadow-sm' 
                      : 'border-stone-850 bg-stone-900 hover:border-amber-500 text-stone-400 hover:text-white'
                  }`}
                  aria-label="Instagram Account"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a 
                  href="https://facebook.com/wavelengthguwahati" 
                  target="_blank" 
                  rel="noreferrer"
                  className={`w-9 h-9 rounded-xl flex items-center justify-center border transition-all ${
                    isLight 
                      ? 'border-stone-200 bg-white hover:border-[#b45309] text-stone-600 hover:text-[#b45309] shadow-sm' 
                      : isSummer 
                      ? 'border-amber-200 bg-[#fffdec] hover:border-[#ea580c] text-[#78350f] hover:text-[#ea580c] shadow-sm' 
                      : 'border-stone-850 bg-stone-900 hover:border-amber-500 text-stone-400 hover:text-white'
                  }`}
                  aria-label="Facebook Page"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a 
                  href="https://wavelengthguwahati.com" 
                  target="_blank" 
                  rel="noreferrer"
                  className={`w-9 h-9 rounded-xl flex items-center justify-center border transition-all ${
                    isLight 
                      ? 'border-stone-200 bg-white hover:border-[#b45309] text-stone-600 hover:text-[#b45309] shadow-sm' 
                      : isSummer 
                      ? 'border-amber-200 bg-[#fffdec] hover:border-[#ea580c] text-[#78350f] hover:text-[#ea580c] shadow-sm' 
                      : 'border-stone-850 bg-stone-900 hover:border-amber-500 text-stone-400 hover:text-white'
                  }`}
                  aria-label="Official Website"
                >
                  <Globe className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* COLUMN 2: QUICK EXPLORATION LINKS (span 2) */}
          <div className="lg:col-span-2 space-y-4" id="footer-explore-column">
            <h4 className={`text-xs font-black uppercase tracking-widest font-mono border-b pb-2 ${titleColor} ${
              isLight ? 'border-stone-200' : isSummer ? 'border-amber-200' : 'border-stone-900'
            }`}>Explore</h4>
            
            <ul className="space-y-2.5 text-xs">
              {[
                { label: 'Home Experience', id: '#brand-teaser-highlights' },
                { label: 'Digital Menu', id: '#menu' },
                { label: 'Reserve Table', id: '#reserve' },
                { label: 'Ambient Gallery', id: '#gallery' },
                { label: 'Guest Reviews', id: '#reviews' },
              ].map((link, idx) => (
                <li key={idx}>
                  <a 
                    href={link.id}
                    className={`flex items-center space-x-1.5 transition-all group font-medium ${
                      isLight 
                        ? 'text-stone-500 hover:text-[#b45309]' 
                        : isSummer 
                        ? 'text-[#78350f]/80 hover:text-[#ea580c]' 
                        : 'text-stone-400 hover:text-amber-400'
                    }`}
                  >
                    <ChevronRight className="w-3.5 h-3.5 opacity-0 -ml-1.5 group-hover:opacity-100 transition-all shrink-0" />
                    <span>{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* COLUMN 3: CONTACT COORDINATES & OPERATIONAL HOURS (span 3) */}
          <div className="lg:col-span-3 space-y-4" id="footer-contact-column">
            <h4 className={`text-xs font-black uppercase tracking-widest font-mono border-b pb-2 ${titleColor} ${
              isLight ? 'border-stone-200' : isSummer ? 'border-amber-200' : 'border-stone-900'
            }`}>Hours & Contact</h4>
            
            <div className="space-y-4 text-xs leading-relaxed">
              <div className="flex items-start space-x-3">
                <Clock className={`w-4 h-4 mt-0.5 shrink-0 ${subtitleColor}`} />
                <div>
                  <p className={`font-extrabold ${titleColor}`}>Operational Hours</p>
                  <p className="font-light mt-0.5">Everyday: 11:00 AM – 11:00 PM</p>
                  <p className={`text-[10px] font-mono font-bold mt-0.5 ${subtitleColor}`}>Last Order: 10:30 PM</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <MapPin className={`w-4 h-4 mt-0.5 shrink-0 ${subtitleColor}`} />
                <div>
                  <p className={`font-extrabold ${titleColor}`}>Physical Headquarters</p>
                  <p className="font-light mt-0.5">
                    Six Mile, G.S. Road, Opp. High School Road, Guwahati, Assam 781022
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Phone className={`w-4 h-4 mt-0.5 shrink-0 ${subtitleColor}`} />
                <div>
                  <p className={`font-extrabold ${titleColor}`}>Direct Relations Desk</p>
                  <p className="font-mono font-bold mt-0.5">+91 98765 43210</p>
                </div>
              </div>
            </div>
          </div>

          {/* COLUMN 4: FULL INTERACTIVE FOOTER MAP (span 3) */}
          <div className="lg:col-span-3 space-y-4" id="footer-map-column">
            <h4 className={`text-xs font-black uppercase tracking-widest font-mono border-b pb-2 ${titleColor} ${
              isLight ? 'border-stone-200' : isSummer ? 'border-amber-200' : 'border-stone-900'
            }`}>Interactive Map</h4>
            
            {/* Embedded maps card layout */}
            <div className={`relative rounded-2xl overflow-hidden shadow-md aspect-[16/10] sm:aspect-[16/8] lg:aspect-[16/10] border ${mapBorder}`}>
              <iframe
                title="Wavelength Cafe & Kitchen Guwahati Location Map"
                src="https://maps.google.com/maps?q=Wavelength%20Cafe%20Six%20Mile%20Guwahati&t=&z=15&ie=UTF8&iwloc=&output=embed"
                className={`absolute inset-0 w-full h-full border-0 transition-all duration-300 ${
                  isLight || isSummer ? 'opacity-90 hover:opacity-100' : 'grayscale opacity-80 contrast-125 hover:grayscale-0 hover:opacity-100'
                }`}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer"
              ></iframe>
              <div className={`absolute bottom-2 left-2 px-2 py-0.5 rounded-md border text-[9px] font-mono font-bold ${
                isLight 
                  ? 'bg-white/95 border-stone-200 text-[#b45309]' 
                  : isSummer 
                  ? 'bg-[#fffdec]/95 border-orange-200 text-[#ea580c]' 
                  : 'bg-stone-950/90 border-stone-850 text-amber-400'
              }`}>
                Live Radar Location
              </div>
            </div>
            
            <a
              href="https://maps.google.com/?q=Wavelength+Cafe+Six+Mile+Guwahati"
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center space-x-1.5 text-xs font-black transition-all underline decoration-dotted hover:decoration-solid cursor-pointer ${subtitleColor}`}
              id="footer-maps-link"
            >
              <span>Launch Google Navigation →</span>
            </a>
          </div>

        </div>

        {/* FOOTER BOTTOM METRICS & SECURE SYSTEM CHECKMARKS */}
        <div className="pt-10 flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Copyright block */}
          <div className="space-y-1.5 text-center md:text-left">
            <p className={`text-xs font-mono font-semibold ${textMuted}`}>
              © 2026 Wavelength Cafe & Kitchen. All Rights Reserved.
            </p>
            <p className="text-[10px] font-light max-w-sm">
              Delivering high fidelity culinary frequencies, gourmet bakes, and premium coffee hospitality.
            </p>
          </div>

          {/* Verification Badges */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <span className={`flex items-center space-x-1.5 px-3 py-1 rounded-full border text-[10px] font-bold font-mono ${
              isLight 
                ? 'bg-amber-50/60 border-amber-200 text-[#b45309]' 
                : isSummer 
                ? 'bg-[#fde68a]/20 border-[#fde68a] text-[#78350f]' 
                : 'bg-stone-900 border-stone-800 text-amber-400'
            }`}>
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>GSTIN REGISTERED</span>
            </span>
            <span className={`flex items-center space-x-1.5 px-3 py-1 rounded-full border text-[10px] font-bold font-mono ${
              isLight 
                ? 'bg-stone-100 border-stone-200 text-stone-600' 
                : isSummer 
                ? 'bg-amber-100/50 border-amber-200 text-amber-900' 
                : 'bg-stone-900 border-stone-800 text-stone-400'
            }`}>
              <Sparkles className="w-3.5 h-3.5" />
              <span>FSSAI COMPLIANT</span>
            </span>
          </div>

          {/* Credits section */}
          <p className={`flex items-center justify-center space-x-1 text-[11px] font-mono font-semibold ${textMuted}`}>
            <span>Handcrafted with</span>
            <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500 animate-pulse" />
            <span>for Guwahati guests</span>
          </p>
        </div>

      </div>
    </footer>
  );
}
