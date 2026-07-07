import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, Clock, MapPin, Coffee, Users, Map } from 'lucide-react';
import { Reservation } from '../types';

interface MyBookingsPanelProps {
  isOpen: boolean;
  onClose: () => void;
  reservations: Reservation[];
  onCancelReservation: (id: string) => void;
  theme: 'light' | 'dark' | 'summer';
}

export default function MyBookingsPanel({
  isOpen,
  onClose,
  reservations,
  onCancelReservation,
  theme
}: MyBookingsPanelProps) {
  const isLight = theme === 'light';
  const isSummer = theme === 'summer';

  // Theme support classes
  const panelBg = isLight 
    ? 'bg-white border-l border-[#ded9ce] text-[#1c1917]' 
    : isSummer 
    ? 'bg-[#fffdec] border-l border-[#fde68a] text-[#431407]' 
    : 'bg-stone-950 border-l border-stone-850 text-white';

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
    ? 'text-[#57534e]' 
    : isSummer 
    ? 'text-[#78350f]' 
    : 'text-stone-400';

  const cardBg = isLight 
    ? 'bg-[#fdfcfb] border-[#e6e2da] shadow-sm hover:border-[#b45309]/30' 
    : isSummer 
    ? 'bg-[#fffdf2] border-[#fde68a] shadow-sm hover:border-[#ea580c]/30' 
    : 'bg-stone-900/90 border-stone-800 shadow-lg hover:border-stone-700';

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* BACKDROP */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.55 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black z-50 backdrop-blur-sm cursor-pointer"
            id="bookings-backdrop"
          />

          {/* DRAWER BODY */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 240 }}
            className={`fixed right-0 top-0 bottom-0 w-full max-w-md shadow-2xl z-50 flex flex-col justify-between transition-colors duration-300 ${panelBg}`}
            id="bookings-drawer-panel"
          >
            {/* DRAWER HEADER */}
            <div className={`p-5 flex items-center justify-between border-b ${
              isLight ? 'border-stone-150' : isSummer ? 'border-amber-150' : 'border-stone-850'
            }`}>
              <div className="flex items-center space-x-2.5">
                <Coffee className={`w-5 h-5 ${subtitleColor}`} />
                <div>
                  <h2 className={`text-base sm:text-lg font-black font-sans ${titleColor}`}>My Bookings</h2>
                  <p className="text-[10px] text-stone-500 font-medium font-mono uppercase">Wavelength Cafe & Kitchen</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className={`p-2 rounded-xl transition-all cursor-pointer border ${
                  isLight 
                    ? 'text-stone-500 bg-stone-50 hover:text-stone-900 border-stone-200' 
                    : isSummer 
                    ? 'text-stone-600 bg-amber-50 hover:text-[#431407] border-[#fde68a]' 
                    : 'text-stone-400 bg-stone-900 border-stone-800 hover:text-white'
                }`}
                id="bookings-drawer-close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* SCROLLABLE LIST AREA */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              <div className="space-y-4" id="reservations-list-container">
                {reservations.length === 0 ? (
                  <div className="text-center py-20 space-y-4" id="reservations-empty-state">
                    <div className={`w-16 h-16 rounded-2xl mx-auto flex items-center justify-center border border-dashed ${
                      isLight ? 'border-stone-200 bg-stone-50' : isSummer ? 'border-amber-200 bg-amber-50' : 'border-stone-800 bg-stone-900/50'
                    }`}>
                      <Calendar className="w-8 h-8 text-stone-400" />
                    </div>
                    <div>
                      <h4 className={`text-sm font-black font-sans ${titleColor}`}>No Reserved Seats</h4>
                      <p className={`text-xs mt-1.5 max-w-[280px] mx-auto leading-relaxed ${textColor}`}>
                        Book a table on our blueprint map to bypass physical queues and unlock premium dining reservations at Guwahati.
                      </p>
                    </div>
                  </div>
                ) : (
                  reservations.map((booking) => (
                    <motion.div
                      layout
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      key={booking.id}
                      className={`rounded-2xl p-5 space-y-4 relative overflow-hidden group border transition-all ${cardBg}`}
                      id={`reservation-card-${booking.id}`}
                    >
                      {/* Status top highlight */}
                      <div className={`absolute top-0 right-0 h-1 w-20 bg-gradient-to-r ${
                        isLight ? 'from-[#b45309] to-amber-500' : isSummer ? 'from-[#ea580c] to-orange-500' : 'from-amber-400 to-amber-500'
                      }`}></div>

                      {/* Title line */}
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className={`text-sm sm:text-base font-black font-sans ${titleColor}`}>{booking.tableName}</h4>
                          <p className="text-[9px] text-stone-400 font-mono font-bold mt-0.5">BOOKING ID: {booking.id}</p>
                        </div>
                        <span className={`text-[9px] font-black uppercase tracking-wider font-mono px-2 py-0.5 rounded-md border ${
                          isLight 
                            ? 'bg-amber-50 border-[#ded9ce] text-[#b45309]' 
                            : isSummer 
                            ? 'bg-orange-50 border-[#fde68a] text-[#ea580c]' 
                            : 'bg-amber-500/10 border-amber-500/20 text-amber-400'
                        }`}>
                          Confirmed
                        </span>
                      </div>

                      {/* Booking metrics */}
                      <div className="grid grid-cols-2 gap-3 text-[11px] font-mono font-bold text-stone-500 pt-1 border-t border-stone-850/10 dark:border-stone-850/50">
                        <div className="flex items-center space-x-1.5">
                          <Calendar className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                          <span>{booking.date}</span>
                        </div>
                        <div className="flex items-center space-x-1.5">
                          <Clock className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                          <span>{booking.timeSlot}</span>
                        </div>
                        <div className="flex items-center space-x-1.5">
                          <Users className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                          <span>{booking.guestsCount} Guests</span>
                        </div>
                        <div className="flex items-center space-x-1.5">
                          <MapPin className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                          <span className="capitalize">{booking.seatingArea.replace('-', ' ')}</span>
                        </div>
                      </div>

                      {/* Actions line */}
                      <div className={`border-t pt-3 flex items-center justify-between text-xs font-bold ${
                        isLight ? 'border-stone-100' : isSummer ? 'border-amber-100/50' : 'border-stone-800/40'
                      }`}>
                        <span className="text-[10px] text-stone-400 font-semibold font-mono">Dine-In Seat Guarded</span>
                        
                        <button
                          onClick={() => onCancelReservation(booking.id)}
                          className="text-red-500 hover:text-red-600 hover:underline font-extrabold cursor-pointer transition-colors"
                        >
                          Cancel Reservation
                        </button>
                      </div>
                    </motion.div>
                  ))
                )}
              </div>
            </div>

            {/* DRAWER FOOTER CODES */}
            <div className={`p-4 text-center border-t ${
              isLight ? 'border-stone-100' : isSummer ? 'border-amber-100/50' : 'border-stone-850'
            }`}>
              <p className="text-[9px] text-stone-400 font-mono font-bold">Wavelength Cafe & Kitchen • Six Mile, Guwahati</p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
