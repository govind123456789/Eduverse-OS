import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'wouter';
import { Eye, EyeOff, Mail, Lock, ArrowRight, CheckCircle2 } from 'lucide-react';

type Tab = 'signin' | 'signup';

export default function SignIn() {
  const [, setLocation] = useLocation();
  const [tab, setTab] = useState<Tab>('signin');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [googleLoading, setGoogleLoading] = useState(false);
  const [resetSent, setResetSent] = useState(false);

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirm: '',
    role: 'student',
  });

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    if (error) setError('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (tab === 'signup') {
      if (form.password.length < 6) {
        setError('Password must be at least 6 characters');
        return;
      }
      if (form.password !== form.confirm) {
        setError('Passwords do not match');
        return;
      }
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1600);
  };

  const roles = [
    { value: 'student', label: 'Student' },
    { value: 'parent', label: 'Parent' },
    { value: 'teacher', label: 'Teacher / Educator' },
    { value: 'admin', label: 'School Administrator' },
    { value: 'principal', label: 'Principal' },
  ];

  return (
    <div className="min-h-[100dvh] bg-[#050816] text-white flex flex-col">
      {/* Top bar */}
      <div className="flex-shrink-0 px-6 pt-6 pb-4 flex items-center justify-between max-w-7xl mx-auto w-full relative z-20">
        <div onClick={() => setLocation('/')} className="flex items-center gap-3 cursor-pointer group">
          <div className="w-8 h-8 rounded-full bg-violet-500/20 flex items-center justify-center border border-violet-500/40 group-hover:glow-purple transition-all duration-300">
            <span className="font-bold text-lg gradient-text">E</span>
          </div>
          <span className="font-bold tracking-widest text-sm hidden sm:block">EDUVERSE</span>
        </div>
        <motion.span
          onClick={() => setLocation('/demo')}
          whileHover={{ scale: 1.04 }}
          className="text-sm text-slate-400 hover:text-white transition-colors cursor-pointer"
        >
          Book a Demo →
        </motion.span>
      </div>

      {/* Main content */}
      <div className="flex-1 flex items-center justify-center px-4 py-8 relative z-10 w-full">
        {/* Background glow */}
        <div
          className="fixed inset-0 pointer-events-none"
          style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 40%, rgba(139,92,246,0.12) 0%, transparent 70%)' }}
        />

        <AnimatePresence mode="wait">
          {submitted ? (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center max-w-md w-full px-4"
            >
              <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center mx-auto mb-4 md:mb-6">
                <CheckCircle2 size={32} className="text-green-400" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-2 md:mb-3">
                {tab === 'signin' ? 'Welcome back!' : 'Account created!'}
              </h2>
              <p className="text-sm md:text-base text-slate-400 mb-6 md:mb-8">
                {tab === 'signin'
                  ? 'You have been signed in to EduVerse successfully.'
                  : 'Your EduVerse account is ready. The full platform is launching soon.'}
              </p>
              <motion.button
                onClick={() => setLocation('/')}
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="w-full sm:w-auto px-8 py-3 rounded-2xl font-medium text-white glow-purple transition-all"
                style={{ background: 'linear-gradient(135deg, #7c3aed, #4f46e5)' }}
              >
                Back to Home
              </motion.button>
            </motion.div>
          ) : (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-md"
            >
              {/* Card */}
              <div className="glass-strong rounded-3xl border border-white/10 p-6 sm:p-8 md:p-10 relative overflow-hidden">
                <div
                  className="absolute -top-20 -right-20 w-40 h-40 md:w-48 md:h-48 rounded-full blur-3xl pointer-events-none"
                  style={{ background: 'rgba(139,92,246,0.18)' }}
                />
                <div
                  className="absolute -bottom-20 -left-20 w-40 h-40 md:w-48 md:h-48 rounded-full blur-3xl pointer-events-none"
                  style={{ background: 'rgba(6,182,212,0.10)' }}
                />

                {/* Header */}
                <div className="relative z-10 text-center mb-6 md:mb-8">
                  <div
                    className="w-10 h-10 md:w-12 md:h-12 rounded-xl flex items-center justify-center mx-auto mb-3 md:mb-4"
                    style={{ background: 'radial-gradient(circle at 40% 35%, #a78bfa, #7c3aed)' }}
                  >
                    <span className="text-white font-black text-lg md:text-xl">E</span>
                  </div>
                  <h1 className="text-xl md:text-2xl font-bold text-white">
                    {tab === 'signin' ? 'Sign in to EduVerse' : 'Create your account'}
                  </h1>
                  <p className="text-slate-400 text-xs md:text-sm mt-1">
                    {tab === 'signin' ? "Welcome back. Let's continue your journey." : 'Join the Operating System for Modern Education.'}
                  </p>
                </div>

                {/* Tab toggle */}
                <div className="relative z-10 flex gap-1 p-1 glass rounded-xl mb-6 md:mb-8">
                  {(['signin', 'signup'] as Tab[]).map((t) => (
                    <button
                      key={t}
                      onClick={() => { setTab(t); setSubmitted(false); setError(''); }}
                      className={`flex-1 py-2 md:py-2.5 rounded-lg text-xs md:text-sm font-medium transition-all duration-200 ${
                        tab === t
                          ? 'bg-violet-600 text-white shadow-lg'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {t === 'signin' ? 'Sign In' : 'Create Account'}
                    </button>
                  ))}
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="relative z-10 space-y-4">
                  {error && (
                    <div className="bg-red-500/10 border border-red-500/50 text-red-400 text-xs md:text-sm p-3 rounded-lg text-center">
                      {error}
                    </div>
                  )}

                  <AnimatePresence>
                    {tab === 'signup' && (
                      <motion.div
                        key="name"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                        <label className="text-slate-300 text-[10px] md:text-xs font-medium block mb-1 md:mb-1.5">Full Name</label>
                        <input
                          type="text"
                          required
                          value={form.name}
                          onChange={set('name')}
                          placeholder="Your full name"
                          className="w-full glass border border-white/10 rounded-xl px-4 py-2.5 md:py-3 text-xs md:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-violet-500 transition-colors"
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div>
                    <label className="text-slate-300 text-[10px] md:text-xs font-medium block mb-1 md:mb-1.5">Email Address</label>
                    <div className="relative">
                      <Mail size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 md:w-4 md:h-4" />
                      <input
                        type="email"
                        required
                        value={form.email}
                        onChange={set('email')}
                        placeholder="you@school.edu"
                        className="w-full glass border border-white/10 rounded-xl pl-10 pr-4 py-2.5 md:py-3 text-xs md:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-violet-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-slate-300 text-[10px] md:text-xs font-medium block mb-1 md:mb-1.5">Password</label>
                    <div className="relative">
                      <Lock size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 md:w-4 md:h-4" />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        required
                        value={form.password}
                        onChange={set('password')}
                        placeholder="••••••••"
                        className="w-full glass border border-white/10 rounded-xl pl-10 pr-10 py-2.5 md:py-3 text-xs md:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-violet-500 transition-colors"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
                        aria-label="Toggle password visibility"
                      >
                        {showPassword ? <EyeOff size={14} className="md:w-4 md:h-4" /> : <Eye size={14} className="md:w-4 md:h-4" />}
                      </button>
                    </div>
                  </div>

                  <AnimatePresence>
                    {tab === 'signup' && (
                      <motion.div
                        key="extra"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden space-y-4"
                      >
                        <div>
                          <label className="text-slate-300 text-[10px] md:text-xs font-medium block mb-1 md:mb-1.5">Confirm Password</label>
                          <div className="relative">
                            <Lock size={14} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 md:w-4 md:h-4" />
                            <input
                              type={showConfirm ? 'text' : 'password'}
                              required
                              value={form.confirm}
                              onChange={set('confirm')}
                              placeholder="••••••••"
                              className="w-full glass border border-white/10 rounded-xl pl-10 pr-10 py-2.5 md:py-3 text-xs md:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-violet-500 transition-colors"
                            />
                            <button
                              type="button"
                              onClick={() => setShowConfirm(!showConfirm)}
                              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
                              aria-label="Toggle confirm password visibility"
                            >
                              {showConfirm ? <EyeOff size={14} className="md:w-4 md:h-4" /> : <Eye size={14} className="md:w-4 md:h-4" />}
                            </button>
                          </div>
                        </div>
                        <div>
                          <label className="text-slate-300 text-[10px] md:text-xs font-medium block mb-1 md:mb-1.5">I am a…</label>
                          <select
                            value={form.role}
                            onChange={set('role')}
                            className="w-full glass border border-white/10 rounded-xl px-4 py-2.5 md:py-3 text-xs md:text-sm text-white bg-transparent focus:outline-none focus:border-violet-500 transition-colors"
                          >
                            {roles.map((r) => (
                              <option key={r.value} value={r.value} className="bg-[#0d0f1e]">
                                {r.label}
                              </option>
                            ))}
                          </select>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {tab === 'signin' && (
                    <div className="text-right">
                      <button
                        type="button"
                        onClick={() => setResetSent(true)}
                        disabled={resetSent}
                        className="text-[10px] md:text-xs text-violet-400 hover:text-violet-300 transition-colors disabled:text-emerald-400 disabled:cursor-default"
                      >
                        {resetSent ? `Reset link sent to ${form.email || 'your email'}` : 'Forgot password?'}
                      </button>
                    </div>
                  )}

                  <motion.button
                    type="submit"
                    disabled={loading}
                    whileHover={!loading ? { scale: 1.02, y: -1 } : {}}
                    whileTap={!loading ? { scale: 0.98 } : {}}
                    className="w-full py-3 md:py-3.5 rounded-xl font-medium text-sm md:text-base text-white flex items-center justify-center gap-2 transition-all duration-300 glow-purple disabled:opacity-70 disabled:cursor-not-allowed mt-2"
                    style={{ background: 'linear-gradient(135deg, #7c3aed, #4f46e5)' }}
                  >
                    {loading ? (
                      <span className="flex items-center gap-2">
                        <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        {tab === 'signin' ? 'Signing in…' : 'Creating account…'}
                      </span>
                    ) : (
                      <>
                        {tab === 'signin' ? 'Sign In' : 'Create Account'}
                        <ArrowRight size={16} />
                      </>
                    )}
                  </motion.button>

                  {/* Divider */}
                  <div className="flex items-center gap-3 my-4">
                    <div className="flex-1 h-px bg-white/10" />
                    <span className="text-slate-500 text-[10px] md:text-xs">or continue with</span>
                    <div className="flex-1 h-px bg-white/10" />
                  </div>

                  {/* Google SSO */}
                  <motion.button
                    type="button"
                    disabled={googleLoading}
                    onClick={() => {
                      setGoogleLoading(true);
                      setTimeout(() => {
                        setGoogleLoading(false);
                        setSubmitted(true);
                      }, 1400);
                    }}
                    whileHover={!googleLoading ? { scale: 1.02, y: -1 } : {}}
                    whileTap={!googleLoading ? { scale: 0.98 } : {}}
                    className="w-full py-2.5 md:py-3 rounded-xl glass border border-white/10 text-xs md:text-sm text-white flex items-center justify-center gap-2 md:gap-3 hover:border-white/20 transition-all disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {googleLoading ? (
                      <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                    ) : (
                      <svg width="16" height="16" viewBox="0 0 18 18" className="md:w-[18px] md:h-[18px]">
                        <path fill="#4285F4" d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844a4.14 4.14 0 01-1.796 2.716v2.259h2.908c1.702-1.567 2.684-3.875 2.684-6.616z" />
                        <path fill="#34A853" d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 009 18z" />
                        <path fill="#FBBC05" d="M3.964 10.706A5.41 5.41 0 013.682 9c0-.593.102-1.17.282-1.706V4.962H.957A8.996 8.996 0 000 9c0 1.452.348 2.827.957 4.038l3.007-2.332z" />
                        <path fill="#EA4335" d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 00.957 4.962L3.964 7.294C4.672 5.163 6.656 3.58 9 3.58z" />
                      </svg>
                    )}
                    {googleLoading ? 'Connecting…' : 'Continue with Google'}
                  </motion.button>
                </form>

                {/* Footer note */}
                <p className="relative z-10 text-center text-slate-500 text-[10px] md:text-xs mt-4 md:mt-6">
                  {tab === 'signin' ? (
                    <>
                      Don't have an account?{' '}
                      <button onClick={() => { setTab('signup'); setError(''); }} className="text-violet-400 hover:text-violet-300 transition-colors">
                        Create one free
                      </button>
                    </>
                  ) : (
                    <>
                      By creating an account you agree to our{' '}
                      <button type="button" onClick={() => setLocation('/about')} className="text-violet-400 hover:text-violet-300">Terms</button>
                      {' '}and{' '}
                      <button type="button" onClick={() => setLocation('/about')} className="text-violet-400 hover:text-violet-300">Privacy Policy</button>.
                    </>
                  )}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
