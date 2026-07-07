import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar as CalendarIcon, Clock, Users, MapPin, Coffee, ClipboardCheck, Sparkles, HelpCircle, User } from 'lucide-react';
import { TABLES, TIME_SLOTS } from '../data';
import { TableConfig, Reservation } from '../types';

interface ReservationSectionProps {
  onAddReservation: (booking: Omit<Reservation, 'id' | 'createdAt' | 'status'>) => void;
  existingReservations: Reservation[];
  theme: 'light' | 'dark' | 'summer';
  user: { name: string; email: string } | null;
}

export default function ReservationSection({ onAddReservation, existingReservations, theme, user }: ReservationSectionProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[6]); // default to 5:30 PM
  const [guestsCount, setGuestsCount] = useState(2);
  const [seatingArea, setSeatingArea] = useState<'cozy-lounge' | 'sunlit-balcony' | 'private-cabin' | 'chefs-table'>('cozy-lounge');
  
  // Interactive selected table node
  const [selectedTableId, setSelectedTableId] = useState<string>('t3');

  const [formSuccess, setFormSuccess] = useState(false);
  const [lastBookingId, setLastBookingId] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Populate guest info from logged-in user if available
  useEffect(() => {
    if (user) {
      setName(user.name);
      setEmail(user.email);
    }
  }, [user]);

  // Reset form success after 5 seconds
  useEffect(() => {
    if (formSuccess) {
      const timer = setTimeout(() => setFormSuccess(false), 5000);
      return () => clearTimeout(timer);
    }
  }, [formSuccess]);

  // Set default date to today
  useEffect(() => {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    setDate(`${yyyy}-${mm}-${dd}`);
  }, []);

  // Filter tables based on area
  const suggestedTables = TABLES.filter((table) => {
    if (seatingArea === 'private-cabin') return table.type === 'private-cabin';
    if (seatingArea === 'sunlit-balcony') return table.type === 'window-seat';
    if (seatingArea === 'chefs-table') return table.type === 'outdoor-deck';
    return table.type === 'indoor-booth';
  });

  // Auto-select a suggested table if area changes and current isn't in options
  useEffect(() => {
    if (suggestedTables.length > 0) {
      const exists = suggestedTables.find((t) => t.id === selectedTableId);
      if (!exists) {
        setSelectedTableId(suggestedTables[0].id);
      }
    }
  }, [seatingArea, suggestedTables, selectedTableId]);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!name.trim()) newErrors.name = 'Full Name is required';
    if (!phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^[0-9]{10}$/.test(phone.trim())) {
      newErrors.phone = 'Please enter a valid 10-digit mobile number';
    }
    if (email.trim() && !/\S+@\S+\.\S+/.test(email.trim())) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!date) newErrors.date = 'Reservation Date is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    const selectedTable = TABLES.find((t) => t.id === selectedTableId) || TABLES[2];
    const generatedId = 'WAV-' + Math.floor(1000 + Math.random() * 9000);

    onAddReservation({
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      date,
      timeSlot,
      guestsCount,
      seatingArea,
      tableId: selectedTable.id,
      tableName: selectedTable.name
    });

    setLastBookingId(generatedId);
    setFormSuccess(true);
    
    // reset form fields (leave email & name if logged in)
    if (!user) {
      setName('');
      setEmail('');
    }
    setPhone('');
    setGuestsCount(2);
  };

  // Theme support classes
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

  const blueprintBg = isLight 
    ? 'bg-[#fcfbf9] border-[#e6e2da]' 
    : isSummer 
    ? 'bg-[#fffcf0] border-[#fde68a]' 
    : 'bg-stone-950 border-stone-850';

  const gridLineColor = isLight 
    ? 'opacity-[0.06] bg-[linear-gradient(to_right,#000_1px,transparent_1px),linear-gradient(to_bottom,#000_1px,transparent_1px)] bg-[size:24px_24px]' 
    : isSummer 
    ? 'opacity-[0.05] bg-[linear-gradient(to_right,#ea580c_1px,transparent_1px),linear-gradient(to_bottom,#ea580c_1px,transparent_1px)] bg-[size:24px_24px]' 
    : 'opacity-40 bg-[linear-gradient(to_right,#141416_1px,transparent_1px),linear-gradient(to_bottom,#141416_1px,transparent_1px)] bg-[size:24px_24px]';

  const buttonClass = isLight 
    ? 'bg-[#b45309] hover:bg-[#d97706] text-white shadow-md shadow-amber-950/15' 
    : isSummer 
    ? 'bg-[#ea580c] hover:bg-[#f97316] text-white shadow-md shadow-orange-500/15' 
    : 'bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 font-bold shadow-lg shadow-amber-500/10';

  return (
    <section id="reserve" className={`py-20 sm:py-28 relative transition-colors duration-300 ${sectionBg}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* SECTION HEADER */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14 space-y-2.5" id="reserve-header">
          <div className={`inline-flex items-center space-x-1.5 px-3.5 py-1 rounded-full border ${
            isLight 
              ? 'bg-amber-100/50 border-amber-200' 
              : isSummer 
              ? 'bg-orange-100/60 border-orange-200' 
              : 'bg-amber-500/10 border-amber-500/20'
          }`}>
            <span className={`text-[10px] font-extrabold tracking-widest uppercase font-mono ${subtitleColor}`}>Dine with us</span>
          </div>
          <h2 className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight font-sans ${titleColor}`}>
            Reserve Your <span className={`font-serif font-normal italic ${subtitleColor}`}>Gourmet Seat</span>
          </h2>
          <p className={`text-xs sm:text-sm font-light leading-relaxed ${textColor}`}>
            Skip the GS Road queue. Choose your preferred calendar date, timing slots, and visually select your exact desired dining coordinates from our responsive blueprint!
          </p>
        </div>

        {/* RESERVATION SUCCESS FEEDBACK MODAL */}
        <AnimatePresence>
          {formSuccess && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className={`mb-8 p-6 border rounded-3xl max-w-2xl mx-auto shadow-2xl relative overflow-hidden ${
                isLight 
                  ? 'bg-emerald-50/90 border-emerald-200' 
                  : isSummer 
                  ? 'bg-emerald-50/90 border-emerald-200' 
                  : 'bg-gradient-to-r from-emerald-950/80 to-stone-900 border-emerald-500/30'
              }`}
              id="reserve-success-panel"
            >
              <div className="absolute top-0 left-0 bottom-0 w-2 bg-emerald-500 animate-pulse"></div>
              <div className="flex items-start space-x-4">
                <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center shrink-0 border border-emerald-500/20">
                  <ClipboardCheck className="w-5 h-5 text-emerald-600" />
                </div>
                <div>
                  <h3 className={`text-lg font-bold font-sans flex items-center space-x-2 ${isLight || isSummer ? 'text-stone-900' : 'text-white'}`}>
                    <span>Table Booked Successfully!</span>
                    <span className="text-xs font-mono font-normal text-stone-500">ID: {lastBookingId}</span>
                  </h3>
                  <p className={`text-xs sm:text-sm leading-relaxed mt-1 font-light ${isLight || isSummer ? 'text-stone-700' : 'text-stone-300'}`}>
                    Your gourmet placement is confirmed at Wavelength. A live receipt has been recorded in your dashboard (see "My Bookings" dropdown). We look forward to having you!
                  </p>
                  
                  {/* Summary coordinates */}
                  <div className={`flex flex-wrap gap-4 mt-4 text-xs font-mono p-2.5 rounded-xl border ${
                    isLight 
                      ? 'bg-[#f3f1ed] border-[#ded9ce] text-amber-900' 
                      : isSummer 
                      ? 'bg-[#fef3c7]/60 border-[#fde68a] text-orange-950' 
                      : 'bg-stone-950/60 border-stone-800/40 text-amber-400'
                  }`}>
                    <span>Date: {date}</span>
                    <span>Time: {timeSlot}</span>
                    <span>Guests: {guestsCount}</span>
                    <span>Table: {TABLES.find((t) => t.id === selectedTableId)?.name}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch" id="reserve-grid-main">
          
          {/* LEFT: DETAIL AND TABLE SELECTION VISUAL MAP */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            
            {/* ARCHITECTURAL MAP CARD */}
            <div className={`p-5 rounded-3xl border flex-1 flex flex-col justify-between ${cardBg}`}>
              <div>
                <div className="flex justify-between items-center mb-3">
                  <h3 className={`text-base font-bold font-sans flex items-center space-x-2 ${titleColor}`}>
                    <MapPin className={`w-4 h-4 ${subtitleColor}`} />
                    <span>Interactive Blueprint Map</span>
                  </h3>
                  <span className="text-[10px] text-stone-500 font-mono font-semibold">Tap a node to pick placement</span>
                </div>
                <p className={`text-xs font-light mb-6 ${textColor}`}>
                  Review our local physical arrangement. Cozy lounge booths sit inside, sun-lit window seats overlook GS Road, and VIP isolated cabins offer quiet dining blocks.
                </p>
              </div>

              {/* DRAWN BLUEPRINT BOX */}
              <div 
                className={`relative rounded-2xl p-4 aspect-[4/3] w-full max-w-lg mx-auto flex items-center justify-center overflow-hidden shadow-inner ${blueprintBg}`}
                id="blueprint-container"
              >
                {/* BLUEPRINT GRID LINES */}
                <div className={`absolute inset-0 ${gridLineColor}`}></div>
                
                {/* LABELS REPRESENTING ZONES */}
                <div className="absolute top-2 left-3 text-[8px] font-bold font-mono text-stone-400 uppercase tracking-widest">VIP Cabin Level</div>
                <div className="absolute bottom-2 left-3 text-[8px] font-bold font-mono text-stone-400 uppercase tracking-widest">Balcony Window Deck</div>
                <div className="absolute top-2 right-3 text-[8px] font-bold font-mono text-stone-400 uppercase tracking-widest">Garden Outdoor Deck</div>

                {/* TABLES MAP NODES */}
                {TABLES.map((table) => {
                  const isSelected = selectedTableId === table.id;
                  const isSuggested = suggestedTables.some((t) => t.id === table.id);
                  
                  // Dynamic node colors
                  let nodeStyle = '';
                  if (isSelected) {
                    nodeStyle = isLight 
                      ? 'bg-[#b45309] text-white border-[#b45309] shadow-md shadow-amber-950/20' 
                      : isSummer 
                      ? 'bg-[#ea580c] text-white border-[#ea580c] shadow-md shadow-orange-500/20' 
                      : 'bg-gradient-to-tr from-amber-500 to-orange-400 text-stone-950 border-amber-300 shadow-lg shadow-amber-500/20';
                  } else if (isSuggested) {
                    nodeStyle = isLight 
                      ? 'bg-amber-50/90 text-[#b45309] border-[#b45309]/30 hover:bg-[#b45309]/5 hover:text-[#b45309]' 
                      : isSummer 
                      ? 'bg-orange-50/90 text-[#ea580c] border-[#ea580c]/30 hover:bg-[#ea580c]/5 hover:text-[#ea580c]' 
                      : 'bg-stone-900 text-amber-400 border-amber-500/40 hover:bg-stone-850';
                  } else {
                    nodeStyle = isLight 
                      ? 'bg-[#f3f1ed] text-stone-400 border-stone-200 hover:text-[#1c1917] hover:border-stone-400' 
                      : isSummer 
                      ? 'bg-[#fef3c7]/30 text-stone-400 border-stone-200 hover:text-[#431407] hover:border-stone-400' 
                      : 'bg-stone-900/60 text-stone-500 border-stone-800 hover:text-stone-300 hover:border-stone-700';
                  }

                  return (
                    <motion.button
                      key={table.id}
                      type="button"
                      onClick={() => setSelectedTableId(table.id)}
                      className={`absolute rounded-xl flex flex-col items-center justify-center p-2 cursor-pointer border transition-all text-[10px] ${nodeStyle}`}
                      style={{ 
                        left: `${table.x}%`, 
                        top: `${table.y}%`,
                        transform: 'translate(-50%, -50%)',
                        minWidth: table.capacity >= 6 ? '70px' : '52px',
                        minHeight: '42px'
                      }}
                      whileHover={{ scale: isSelected ? 1.1 : 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      id={`blueprint-table-node-${table.id}`}
                    >
                      <span className="text-[8px] uppercase tracking-wider font-mono opacity-80">T-{table.id.slice(1)}</span>
                      <span className="text-[10px] font-extrabold mt-0.5">{table.capacity}p</span>
                      {table.isVip && (
                        <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-amber-400 border border-stone-900"></span>
                      )}
                    </motion.button>
                  );
                })}
              </div>

              {/* BLUEPRINT METRICS LEGEND */}
              <div className="flex flex-wrap justify-center items-center gap-x-5 gap-y-2 mt-6 text-[10px] text-stone-500 font-mono font-semibold">
                <span className="flex items-center space-x-1.5">
                  <span className={`w-3.5 h-3.5 rounded-sm border ${
                    isLight ? 'bg-[#b45309] border-[#b45309]' : isSummer ? 'bg-[#ea580c] border-[#ea580c]' : 'bg-gradient-to-tr from-amber-500 to-orange-400 border-amber-300'
                  }`}></span>
                  <span>Your Selection</span>
                </span>
                <span className="flex items-center space-x-1.5">
                  <span className={`w-3.5 h-3.5 rounded-sm border ${
                    isLight ? 'bg-amber-50 border-[#b45309]/30' : isSummer ? 'bg-orange-50 border-[#ea580c]/30' : 'bg-stone-900 border-amber-500/40'
                  }`}></span>
                  <span>Match Area Filters</span>
                </span>
                <span className="flex items-center space-x-1.5">
                  <span className={`w-3.5 h-3.5 rounded-sm border ${
                    isLight ? 'bg-[#f3f1ed] border-stone-200' : isSummer ? 'bg-[#fef3c7]/30 border-stone-200' : 'bg-stone-900/60 border-stone-800'
                  }`}></span>
                  <span>Other Tables</span>
                </span>
              </div>
            </div>

          </div>

          {/* RIGHT: RESERVATION DETAILS FORM */}
          <div className="lg:col-span-5">
            <div className={`p-5 sm:p-6 rounded-3xl border h-full flex flex-col justify-between ${cardBg}`}>
              
              <form onSubmit={handleBookingSubmit} className="space-y-4" id="reserve-form">
                <div className="pb-3 border-b border-stone-800/10 dark:border-stone-800">
                  <h3 className={`text-base font-bold font-sans flex items-center space-x-2 ${titleColor}`}>
                    <ClipboardCheck className={`w-4 h-4 ${subtitleColor}`} />
                    <span>Booking Credentials</span>
                  </h3>
                  <p className="text-stone-500 text-[10px] font-semibold mt-0.5">Contact parameters for security notifications.</p>
                </div>

                {/* Name Input */}
                <div className="space-y-1">
                  <label className={`text-xs font-semibold ${textColor}`}>Guest Full Name</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (errors.name) delete errors.name;
                    }}
                    placeholder="Enter guest name"
                    className={`w-full text-xs sm:text-sm p-3 rounded-xl focus:outline-none focus:ring-1 transition-all font-sans border ${inputBg} ${
                      errors.name ? 'border-red-500' : ''
                    }`}
                  />
                  {errors.name && <p className="text-[10px] text-red-500 font-mono mt-0.5">{errors.name}</p>}
                </div>

                {/* Phone & Email Inputs Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className={`text-xs font-semibold ${textColor}`}>Mobile Number</label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => {
                        setPhone(e.target.value.replace(/\D/g, '').slice(0, 10));
                        if (errors.phone) delete errors.phone;
                      }}
                      placeholder="e.g. 9876543210"
                      className={`w-full text-xs sm:text-sm p-3 rounded-xl focus:outline-none focus:ring-1 transition-all font-mono border ${inputBg} ${
                        errors.phone ? 'border-red-500' : ''
                      }`}
                    />
                    {errors.phone && <p className="text-[10px] text-red-500 font-mono mt-0.5">{errors.phone}</p>}
                  </div>

                  <div className="space-y-1">
                    <label className={`text-xs font-semibold ${textColor}`}>Email Address</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) delete errors.email;
                      }}
                      placeholder="e.g. name@domain.com"
                      className={`w-full text-xs sm:text-sm p-3 rounded-xl focus:outline-none focus:ring-1 transition-all font-sans border ${inputBg} ${
                        errors.email ? 'border-red-500' : ''
                      }`}
                    />
                    {errors.email && <p className="text-[10px] text-red-500 font-mono mt-0.5">{errors.email}</p>}
                  </div>
                </div>

                {/* Seating Area Filter Dropdown */}
                <div className="space-y-1">
                  <label className={`text-xs font-semibold ${textColor}`}>Preferred Seating Area Zone</label>
                  <select
                    value={seatingArea}
                    onChange={(e) => setSeatingArea(e.target.value as any)}
                    className={`w-full text-xs sm:text-sm p-3 rounded-xl focus:outline-none transition-all font-sans cursor-pointer border ${inputBg}`}
                  >
                    <option value="cozy-lounge" className={isLight ? 'bg-white text-stone-900' : isSummer ? 'bg-[#fffdec]' : 'bg-stone-950 text-white'}>Cozy Inner Lounge (Booth Seating)</option>
                    <option value="sunlit-balcony" className={isLight ? 'bg-white text-stone-900' : isSummer ? 'bg-[#fffdec]' : 'bg-stone-950 text-white'}>Sunlit Balcony Deck (Six Mile Street View)</option>
                    <option value="chefs-table" className={isLight ? 'bg-white text-stone-900' : isSummer ? 'bg-[#fffdec]' : 'bg-stone-950 text-white'}>Outdoor Garden (Fresh Air Vibes)</option>
                    <option value="private-cabin" className={isLight ? 'bg-white text-stone-900' : isSummer ? 'bg-[#fffdec]' : 'bg-stone-950 text-white'}>VIP Wave Cabin (Isolated Luxury)</option>
                  </select>
                </div>

                {/* Date & Time Selectors Row */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className={`text-xs font-semibold ${textColor}`}>Date</label>
                    <input
                      type="date"
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className={`w-full text-xs sm:text-sm p-3 rounded-xl focus:outline-none transition-all font-sans cursor-pointer border ${inputBg}`}
                    />
                  </div>

                  <div className="space-y-1">
                    <label className={`text-xs font-semibold ${textColor}`}>Time Slot</label>
                    <select
                      value={timeSlot}
                      onChange={(e) => setTimeSlot(e.target.value)}
                      className={`w-full text-xs sm:text-sm p-3 rounded-xl focus:outline-none transition-all font-sans cursor-pointer border ${inputBg}`}
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot} className={isLight ? 'bg-white text-stone-900' : isSummer ? 'bg-[#fffdec]' : 'bg-stone-950 text-white'}>{slot}</option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Guests counter & Table Select summary */}
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="space-y-1">
                    <label className={`text-xs font-semibold ${textColor}`}>Guests Count</label>
                    <div className={`rounded-xl p-1 flex items-center justify-between font-mono h-11 border ${
                      isLight 
                        ? 'bg-[#f3f1ed] border-[#ded9ce]' 
                        : isSummer 
                        ? 'bg-[#fef3c7]/60 border-[#fde68a]' 
                        : 'bg-stone-950 border-stone-800'
                    }`}>
                      <button
                        type="button"
                        onClick={() => setGuestsCount(Math.max(1, guestsCount - 1))}
                        className="px-2.5 py-1 text-stone-400 hover:text-stone-700 dark:hover:text-white transition-colors cursor-pointer text-sm font-extrabold"
                      >
                        -
                      </button>
                      <span className={`font-bold text-xs ${isLight || isSummer ? 'text-[#1c1917]' : 'text-white'}`}>{guestsCount} Guest{guestsCount > 1 ? 's' : ''}</span>
                      <button
                        type="button"
                        onClick={() => setGuestsCount(Math.min(12, guestsCount + 1))}
                        className="px-2.5 py-1 text-stone-400 hover:text-stone-700 dark:hover:text-white transition-colors cursor-pointer text-sm font-extrabold"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className={`text-xs font-semibold ${textColor}`}>Selected Table</label>
                    <div className={`rounded-xl px-3 flex items-center text-xs font-extrabold font-sans h-11 border ${
                      isLight 
                        ? 'bg-[#f3f1ed] border-[#ded9ce] text-[#b45309]' 
                        : isSummer 
                        ? 'bg-[#fef3c7]/60 border-[#fde68a] text-[#ea580c]' 
                        : 'bg-stone-950/40 border-stone-800 text-amber-400'
                    }`}>
                      {TABLES.find((t) => t.id === selectedTableId)?.name || 'Select from map'}
                    </div>
                  </div>
                </div>

                <div className="pt-4">
                  <button
                    type="submit"
                    className={`w-full py-3.5 rounded-xl transition-all cursor-pointer text-xs uppercase tracking-wider font-extrabold text-center flex items-center justify-center space-x-2 ${buttonClass}`}
                  >
                    <ClipboardCheck className="w-4 h-4 stroke-[2.5]" />
                    <span>Confirm Table Reservation</span>
                  </button>
                </div>
              </form>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
