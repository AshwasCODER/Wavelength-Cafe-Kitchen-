import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, Mail, Lock, User, Sparkles, CheckCircle2, KeyRound, 
  Eye, EyeOff, ShieldCheck, ArrowRight, Star, Heart, Flame, Award
} from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  theme: 'light' | 'dark' | 'summer';
  onLoginSuccess: (user: { name: string; email: string }) => void;
}

type AuthTab = 'signin' | 'signup';

export default function AuthModal({ isOpen, onClose, theme, onLoginSuccess }: AuthModalProps) {
  const [activeTab, setActiveTab] = useState<AuthTab>('signin');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [vipTier, setVipTier] = useState<'epicurean' | 'barista' | 'workspace'>('epicurean');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Styles based on theme
  const isLight = theme === 'light';
  const isSummer = theme === 'summer';

  const modalBg = isLight 
    ? 'bg-[#faf9f6]/95 border-[#e6e2da] text-[#1c1917]' 
    : isSummer 
    ? 'bg-[#fffdec]/95 border-[#fde68a] text-[#431407]' 
    : 'bg-stone-950/95 border-stone-800 text-stone-200';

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

  const inputBg = isLight 
    ? 'bg-[#f3f1ed] border-[#ded9ce] text-[#1c1917]' 
    : isSummer 
    ? 'bg-[#fef3c7]/60 border-[#fde68a] text-[#431407]' 
    : 'bg-stone-900 border-stone-800 text-stone-200';

  const buttonClass = isLight 
    ? 'bg-[#b45309] hover:bg-[#d97706] text-white shadow-md shadow-amber-950/10' 
    : isSummer 
    ? 'bg-[#ea580c] hover:bg-[#f97316] text-white shadow-md shadow-orange-500/10' 
    : 'bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-stone-950 shadow-lg shadow-amber-500/5';

  const secondaryText = isLight 
    ? 'text-[#b45309]' 
    : isSummer 
    ? 'text-[#ea580c]' 
    : 'text-amber-400';

  // Dynamic password strength evaluation
  const passwordStrength = useMemo(() => {
    if (!password) return { score: 0, text: '', color: 'bg-transparent' };
    let score = 0;
    if (password.length >= 6) score += 1;
    if (password.length >= 10) score += 1;
    if (/[A-Z]/.test(password)) score += 1;
    if (/[0-9]/.test(password)) score += 1;
    if (/[^A-Za-z0-9]/.test(password)) score += 1;

    switch (score) {
      case 1:
      case 2:
        return { score, text: 'Simple', color: 'bg-red-500' };
      case 3:
      case 4:
        return { score, text: 'Strong', color: 'bg-amber-500' };
      case 5:
        return { score, text: 'Invincible Master', color: 'bg-emerald-500' };
      default:
        return { score: 0, text: '', color: 'bg-transparent' };
    }
  }, [password]);

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (activeTab === 'signup' && !name.trim()) {
      setError('Please enter your full name to join the circle.');
      return;
    }
    if (!email.trim() || !password.trim()) {
      setError('Both email and password credentials are required.');
      return;
    }
    if (!email.includes('@')) {
      setError('Please supply a valid corporate or private email address.');
      return;
    }
    if (password.length < 6) {
      setError('For security, your password must contain at least 6 characters.');
      return;
    }
    if (activeTab === 'signup' && password !== confirmPassword) {
      setError('The passwords written do not correspond.');
      return;
    }

    setLoading(true);

    // Simulate database transmission
    setTimeout(() => {
      setLoading(false);
      if (activeTab === 'signup') {
        setSuccess(`VIP Member account registered successfully as a [${vipTier.toUpperCase()}]! Welcoming you to the Wavelength Circle.`);
        setTimeout(() => {
          onLoginSuccess({ name: name.trim(), email: email.trim() });
          onClose();
          // Reset
          setName('');
          setEmail('');
          setPassword('');
          setConfirmPassword('');
          setSuccess('');
        }, 1500);
      } else {
        setSuccess('Authentication approved. Welcome back to Wavelength Guwahati!');
        setTimeout(() => {
          const calculatedName = email.split('@')[0];
          const formattedName = calculatedName.charAt(0).toUpperCase() + calculatedName.slice(1);
          onLoginSuccess({ name: formattedName, email: email.trim() });
          onClose();
          // Reset
          setEmail('');
          setPassword('');
          setSuccess('');
        }, 1500);
      }
    }, 1200);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* BACKDROP FILTER */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-stone-950/80 z-[110] backdrop-blur-md cursor-pointer"
            id="auth-backdrop"
          />

          {/* MAIN MODAL PANEL */}
          <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 overflow-y-auto pointer-events-none select-none">
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 30 }}
              transition={{ type: 'spring', damping: 28, stiffness: 240 }}
              className={`w-full max-w-[500px] border shadow-2xl rounded-3xl overflow-hidden pointer-events-auto relative ${modalBg}`}
              id="auth-modal-card"
            >
              {/* Top ambient color-bar */}
              <div className={`absolute top-0 left-0 w-full h-1.5 ${
                isLight ? 'bg-[#b45309]' : isSummer ? 'bg-[#ea580c]' : 'bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600'
              }`}></div>

              {/* Close Button */}
              <button
                onClick={onClose}
                className={`absolute top-4 right-4 p-2 rounded-xl transition-colors cursor-pointer border border-transparent ${
                  isLight 
                    ? 'text-stone-400 hover:text-stone-800 hover:bg-[#f3f1ed]' 
                    : isSummer 
                    ? 'text-stone-500 hover:text-[#431407] hover:bg-[#fef3c7]/40' 
                    : 'text-stone-400 hover:text-white hover:bg-stone-900/60'
                }`}
                id="auth-close-btn"
              >
                <X className="w-4.5 h-4.5" />
              </button>

              <div className="p-6 sm:p-8 space-y-6 pt-8">
                {/* BRAND LOGO ICON & HEADER */}
                <div className="text-center space-y-2">
                  <div className={`w-14 h-14 rounded-2xl mx-auto flex items-center justify-center ${
                    isLight 
                      ? 'bg-amber-50 border border-amber-100' 
                      : isSummer 
                      ? 'bg-orange-50 border border-orange-100' 
                      : 'bg-stone-900 border border-stone-800'
                  }`}>
                    <KeyRound className={`w-6 h-6 ${isLight ? 'text-[#b45309]' : isSummer ? 'text-[#ea580c]' : 'text-amber-400'}`} />
                  </div>
                  <h2 className={`text-2xl sm:text-3xl font-black tracking-tight font-sans ${titleColor}`}>
                    {activeTab === 'signup' ? 'Create VIP Account' : 'Sign In'}
                  </h2>
                  <p className={`text-xs font-light max-w-xs mx-auto ${textColor}`}>
                    {activeTab === 'signup' 
                      ? 'Join our premium circle at Guwahati for reservations, live tracking & private culinary invites.' 
                      : 'Authenticate to access your custom gastronomic board.'}
                  </p>
                </div>

                {/* TAB SWITCHER */}
                <div className={`p-1 rounded-xl border flex items-center relative ${
                  isLight 
                    ? 'bg-[#f3f1ed] border-[#ded9ce]' 
                    : isSummer 
                    ? 'bg-[#fef8d3] border-[#fde68a]' 
                    : 'bg-stone-950 border-stone-900'
                }`} id="auth-tab-bar">
                  <button
                    onClick={() => {
                      setActiveTab('signin');
                      setError('');
                      setSuccess('');
                    }}
                    className={`flex-1 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider relative z-10 transition-colors duration-200 cursor-pointer ${
                      activeTab === 'signin'
                        ? isLight || isSummer 
                          ? 'text-stone-950 font-black' 
                          : 'text-stone-950 font-black'
                        : isLight 
                        ? 'text-stone-500 hover:text-stone-800' 
                        : isSummer 
                        ? 'text-[#78350f] hover:text-[#431407]' 
                        : 'text-stone-400 hover:text-stone-200'
                    }`}
                  >
                    <span>Sign In</span>
                    {activeTab === 'signin' && (
                      <motion.div
                        layoutId="activeAuthTab"
                        className={`absolute inset-0 rounded-lg shadow-sm -z-10 ${
                          isLight ? 'bg-white' : isSummer ? 'bg-[#fffdec]' : 'bg-amber-400'
                        }`}
                        transition={{ type: 'spring', duration: 0.4 }}
                      />
                    )}
                  </button>

                  <button
                    onClick={() => {
                      setActiveTab('signup');
                      setError('');
                      setSuccess('');
                    }}
                    className={`flex-1 py-2.5 rounded-lg text-xs font-bold uppercase tracking-wider relative z-10 transition-colors duration-200 cursor-pointer ${
                      activeTab === 'signup'
                        ? isLight || isSummer 
                          ? 'text-stone-950 font-black' 
                          : 'text-stone-950 font-black'
                        : isLight 
                        ? 'text-stone-500 hover:text-stone-800' 
                        : isSummer 
                        ? 'text-[#78350f] hover:text-[#431407]' 
                        : 'text-stone-400 hover:text-stone-200'
                    }`}
                  >
                    <span>Create Account</span>
                    {activeTab === 'signup' && (
                      <motion.div
                        layoutId="activeAuthTab"
                        className={`absolute inset-0 rounded-lg shadow-sm -z-10 ${
                          isLight ? 'bg-white' : isSummer ? 'bg-[#fffdec]' : 'bg-amber-400'
                        }`}
                        transition={{ type: 'spring', duration: 0.4 }}
                      />
                    )}
                  </button>
                </div>

                {/* ERROR PANEL */}
                <AnimatePresence mode="wait">
                  {error && (
                    <motion.div 
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="p-3.5 bg-red-500/10 border border-red-500/25 text-red-500 text-xs rounded-xl font-medium font-mono leading-relaxed"
                    >
                      {error}
                    </motion.div>
                  )}
                  {success && (
                    <motion.div 
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="p-3.5 bg-emerald-500/10 border border-emerald-500/25 text-emerald-500 text-xs rounded-xl flex items-start space-x-2.5 leading-relaxed font-sans"
                    >
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{success}</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* FORM PANEL */}
                <form onSubmit={handleAuthSubmit} className="space-y-4" id="auth-form-submit">
                  
                  {/* SIGN-UP SPECIFIC PREFERENCE AND NAME FIELDS */}
                  <AnimatePresence mode="popLayout">
                    {activeTab === 'signup' && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="space-y-4 overflow-hidden"
                      >
                        {/* FULL NAME */}
                        <div className="space-y-1.5">
                          <label className={`text-xs font-bold uppercase tracking-wider font-mono ${textColor}`}>Full Name</label>
                          <div className="relative">
                            <User className="absolute left-3.5 top-3.5 w-4 h-4 text-stone-500" />
                            <input
                              type="text"
                              required
                              value={name}
                              onChange={(e) => setName(e.target.value)}
                              placeholder="E.g., Swapnil Pandey"
                              className={`w-full p-3.5 pl-10 rounded-xl focus:outline-none focus:ring-1 text-xs sm:text-sm transition-all font-sans ${inputBg} ${
                                isLight ? 'focus:ring-[#b45309]' : isSummer ? 'focus:ring-[#ea580c]' : 'focus:ring-amber-500'
                              }`}
                            />
                          </div>
                        </div>

                        {/* VIP TIER SELECTOR */}
                        <div className="space-y-1.5">
                          <label className={`text-xs font-bold uppercase tracking-wider font-mono ${textColor}`}>Select VIP Tier Interest</label>
                          <div className="grid grid-cols-3 gap-2">
                            {/* Option 1 */}
                            <button
                              type="button"
                              onClick={() => setVipTier('epicurean')}
                              className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer flex flex-col items-center justify-center space-y-1 ${
                                vipTier === 'epicurean'
                                  ? isLight 
                                    ? 'bg-amber-100/50 border-[#b45309] text-[#b45309]' 
                                    : isSummer 
                                    ? 'bg-orange-100/50 border-[#ea580c] text-[#ea580c]' 
                                    : 'bg-amber-500/10 border-amber-500 text-amber-400'
                                  : isLight 
                                  ? 'bg-[#f3f1ed] border-stone-200 text-stone-600 hover:bg-stone-100' 
                                  : isSummer 
                                  ? 'bg-[#fef3c7]/30 border-[#fde68a] text-[#78350f] hover:bg-[#fef3c7]/50' 
                                  : 'bg-stone-900 border-stone-800 text-stone-400 hover:bg-stone-850'
                              }`}
                            >
                              <Award className="w-4 h-4 shrink-0" />
                              <span className="text-[9px] font-bold uppercase tracking-tight">Epicurean</span>
                            </button>

                            {/* Option 2 */}
                            <button
                              type="button"
                              onClick={() => setVipTier('barista')}
                              className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer flex flex-col items-center justify-center space-y-1 ${
                                vipTier === 'barista'
                                  ? isLight 
                                    ? 'bg-amber-100/50 border-[#b45309] text-[#b45309]' 
                                    : isSummer 
                                    ? 'bg-orange-100/50 border-[#ea580c] text-[#ea580c]' 
                                    : 'bg-amber-500/10 border-amber-500 text-amber-400'
                                  : isLight 
                                  ? 'bg-[#f3f1ed] border-stone-200 text-stone-600 hover:bg-stone-100' 
                                  : isSummer 
                                  ? 'bg-[#fef3c7]/30 border-[#fde68a] text-[#78350f] hover:bg-[#fef3c7]/50' 
                                  : 'bg-stone-900 border-stone-800 text-stone-400 hover:bg-stone-850'
                              }`}
                            >
                              <Star className="w-4 h-4 shrink-0" />
                              <span className="text-[9px] font-bold uppercase tracking-tight">Coffee Lover</span>
                            </button>

                            {/* Option 3 */}
                            <button
                              type="button"
                              onClick={() => setVipTier('workspace')}
                              className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer flex flex-col items-center justify-center space-y-1 ${
                                vipTier === 'workspace'
                                  ? isLight 
                                    ? 'bg-amber-100/50 border-[#b45309] text-[#b45309]' 
                                    : isSummer 
                                    ? 'bg-orange-100/50 border-[#ea580c] text-[#ea580c]' 
                                    : 'bg-amber-500/10 border-amber-500 text-amber-400'
                                  : isLight 
                                  ? 'bg-[#f3f1ed] border-stone-200 text-stone-600 hover:bg-stone-100' 
                                  : isSummer 
                                  ? 'bg-[#fef3c7]/30 border-[#fde68a] text-[#78350f] hover:bg-[#fef3c7]/50' 
                                  : 'bg-stone-900 border-stone-800 text-stone-400 hover:bg-stone-850'
                              }`}
                            >
                              <Flame className="w-4 h-4 shrink-0" />
                              <span className="text-[9px] font-bold uppercase tracking-tight">Work & Social</span>
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* EMAIL ADDRESS */}
                  <div className="space-y-1.5">
                    <label className={`text-xs font-bold uppercase tracking-wider font-mono ${textColor}`}>Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-3.5 top-3.5 w-4 h-4 text-stone-500" />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="E.g., you@domain.com"
                        className={`w-full p-3.5 pl-10 rounded-xl focus:outline-none focus:ring-1 text-xs sm:text-sm transition-all font-sans ${inputBg} ${
                          isLight ? 'focus:ring-[#b45309]' : isSummer ? 'focus:ring-[#ea580c]' : 'focus:ring-amber-500'
                        }`}
                      />
                    </div>
                  </div>

                  {/* PASSWORD */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-center">
                      <label className={`text-xs font-bold uppercase tracking-wider font-mono ${textColor}`}>Password</label>
                      {activeTab === 'signin' && (
                        <button
                          type="button"
                          className={`text-[10px] font-mono hover:underline cursor-pointer ${secondaryText}`}
                          onClick={() => {
                            setSuccess('A master link was transmitted to your mailbox containing reset vectors.');
                          }}
                        >
                          Forgot Password?
                        </button>
                      )}
                    </div>
                    <div className="relative">
                      <Lock className="absolute left-3.5 top-3.5 w-4 h-4 text-stone-500" />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className={`w-full p-3.5 pl-10 pr-10 rounded-xl focus:outline-none focus:ring-1 text-xs sm:text-sm transition-all font-sans ${inputBg} ${
                          isLight ? 'focus:ring-[#b45309]' : isSummer ? 'focus:ring-[#ea580c]' : 'focus:ring-amber-500'
                        }`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-3 text-stone-500 hover:text-stone-300 transition-colors cursor-pointer p-0.5"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>

                    {/* DYNAMIC PASSWORD STRENGTH */}
                    {activeTab === 'signup' && password && (
                      <div className="space-y-1 pt-1">
                        <div className="flex items-center justify-between text-[10px] font-mono">
                          <span className="text-stone-500">Security Rating:</span>
                          <span className={passwordStrength.score >= 3 ? 'text-emerald-500 font-bold' : 'text-amber-500 font-bold'}>
                            {passwordStrength.text}
                          </span>
                        </div>
                        <div className="h-1 w-full bg-stone-800 rounded-full overflow-hidden">
                          <div 
                            className={`h-full transition-all duration-300 ${passwordStrength.color}`}
                            style={{ width: `${(passwordStrength.score / 5) * 100}%` }}
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* CONFIRM PASSWORD (SIGN UP ONLY) */}
                  <AnimatePresence mode="popLayout">
                    {activeTab === 'signup' && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-1.5 overflow-hidden"
                      >
                        <label className={`text-xs font-bold uppercase tracking-wider font-mono ${textColor}`}>Confirm Password</label>
                        <div className="relative">
                          <Lock className="absolute left-3.5 top-3.5 w-4 h-4 text-stone-500" />
                          <input
                            type="password"
                            required
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            placeholder="••••••••"
                            className={`w-full p-3.5 pl-10 rounded-xl focus:outline-none focus:ring-1 text-xs sm:text-sm transition-all font-sans ${inputBg} ${
                              isLight ? 'focus:ring-[#b45309]' : isSummer ? 'focus:ring-[#ea580c]' : 'focus:ring-amber-500'
                            }`}
                          />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* REMEMBER ME CHECKBOX */}
                  <div className="flex items-center justify-between pt-1">
                    <label className="flex items-center space-x-2.5 text-xs font-bold text-stone-400 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        className={`rounded w-4 h-4 text-amber-500 border-stone-700 bg-stone-900 focus:ring-amber-500 focus:ring-offset-0`}
                      />
                      <span className={isLight || isSummer ? 'text-stone-700 font-medium' : 'text-stone-400 font-light'}>Keep me remembered</span>
                    </label>
                  </div>

                  {/* SUBMIT BUTTON WITH LOADING SPINNER */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={loading}
                      className={`w-full py-4 rounded-xl text-xs uppercase tracking-wider font-extrabold cursor-pointer transition-all flex items-center justify-center space-x-2.5 ${buttonClass} ${
                        loading ? 'opacity-80 cursor-wait' : ''
                      }`}
                    >
                      {loading ? (
                        <>
                          <div className="w-4 h-4 border-2 border-stone-950 border-t-transparent rounded-full animate-spin"></div>
                          <span>Authenticating credentials...</span>
                        </>
                      ) : (
                        <>
                          <span>{activeTab === 'signup' ? 'Claim VIP Membership' : 'Sign In Securely'}</span>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  </div>
                </form>

                {/* SOCIAL ORNAMENT AND PLACEOHOLDERS */}
                <div className="space-y-4 pt-3 border-t border-stone-850/60 text-center">
                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-stone-800/10 dark:border-stone-800/40"></div>
                    </div>
                    <div className="relative text-[10px] uppercase tracking-widest font-mono font-bold">
                      <span className={`px-2 ${isLight ? 'bg-[#faf9f6]' : isSummer ? 'bg-[#fffdec]' : 'bg-[#0a0a0a]'}`}>
                        Third-Party Portal
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setLoading(true);
                        setTimeout(() => {
                          setLoading(false);
                          onLoginSuccess({ name: 'Guest Explorer', email: 'guest@google.com' });
                          onClose();
                        }, 1000);
                      }}
                      className={`py-3 px-4 rounded-xl text-xs font-bold border transition-all cursor-pointer flex items-center justify-center space-x-2 ${
                        isLight 
                          ? 'border-stone-200 hover:bg-stone-100 text-stone-800' 
                          : isSummer 
                          ? 'border-[#fde68a] hover:bg-[#fef3c7]/50 text-[#78350f]' 
                          : 'border-stone-800 hover:bg-stone-900 text-stone-200'
                      }`}
                    >
                      <svg className="w-4 h-4" viewBox="0 0 24 24">
                        <path
                          fill="currentColor"
                          d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                        />
                        <path
                          fill="currentColor"
                          d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                        />
                        <path
                          fill="currentColor"
                          d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                        />
                        <path
                          fill="currentColor"
                          d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                        />
                      </svg>
                      <span>Google API</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setLoading(true);
                        setTimeout(() => {
                          setLoading(false);
                          onLoginSuccess({ name: 'Assam Gourmet VIP', email: 'vip@wavelength.com' });
                          onClose();
                        }, 1000);
                      }}
                      className={`py-3 px-4 rounded-xl text-xs font-bold border transition-all cursor-pointer flex items-center justify-center space-x-2 ${
                        isLight 
                          ? 'border-stone-200 hover:bg-stone-100 text-stone-800' 
                          : isSummer 
                          ? 'border-[#fde68a] hover:bg-[#fef3c7]/50 text-[#78350f]' 
                          : 'border-stone-800 hover:bg-stone-900 text-stone-200'
                      }`}
                    >
                      <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />
                      <span>One-Click VIP</span>
                    </button>
                  </div>
                </div>

                {/* TRUST BADGE BAR */}
                <div className="flex items-center justify-center space-x-2 text-[10px] font-mono text-stone-500 pt-2 border-t border-stone-800/10 dark:border-stone-800/40">
                  <ShieldCheck className="w-4 h-4 text-emerald-500" />
                  <span>Guwahati Secure OAuth Gateway v2.5</span>
                </div>

              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
