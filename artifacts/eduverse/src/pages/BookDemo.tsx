import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLocation } from 'wouter';
import {
  User, Mail, Phone, Building2, Users, MessageSquare,
  ArrowRight, CheckCircle2, ChevronDown,
} from 'lucide-react';
import ParticleCanvas from '../components/ParticleCanvas';

const SCHOOL_SIZES = [
  'Under 200 students',
  '200 – 500 students',
  '500 – 1,000 students',
  '1,000 – 3,000 students',
  '3,000 – 10,000 students',
  '10,000+ students',
];

const ROLES = [
  'Principal / Head of School',
  'School Administrator',
  'IT Director',
  'Teacher / Educator',
  'Parent Representative',
  'District / Board Official',
  'Other',
];

const INTERESTS = [
  { id: 'attendance', label: 'Smart Attendance' },
  { id: 'ai', label: 'AI Learning Assistant' },
  { id: 'bus', label: 'Bus Tracking' },
  { id: 'parent', label: 'Parent Communication' },
  { id: 'analytics', label: 'School Analytics' },
  { id: 'clubs', label: 'Clubs & Activities' },
  { id: 'library', label: 'Digital Library' },
  { id: 'sports', label: 'Sports & Fitness' },
];

interface FormData {
  name: string;
  email: string;
  phone: string;
  school: string;
  role: string;
  size: string;
  interests: string[];
  message: string;
}

const empty: FormData = {
  name: '',
  email: '',
  phone: '',
  school: '',
  role: '',
  size: '',
  interests: [],
  message: '',
};

function Field({
  label, icon: Icon, children,
}: {
  label: string;
  icon: React.ElementType;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="text-slate-300 text-[10px] md:text-xs font-medium mb-1.5 flex items-center gap-1.5">
        <Icon size={12} className="text-violet-400" />
        {label}
      </label>
      {children}
    </div>
  );
}

const inputClass =
  'w-full glass border border-white/10 rounded-xl px-3 md:px-4 py-2.5 md:py-3 text-xs md:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-violet-500 transition-colors bg-transparent';

export default function BookDemo() {
  const [, setLocation] = useLocation();
  const [form, setForm] = useState<FormData>(empty);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const set = (k: keyof FormData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const toggleInterest = (id: string) =>
    setForm((f) => ({
      ...f,
      interests: f.interests.includes(id)
        ? f.interests.filter((i) => i !== id)
        : [...f.interests, id],
    }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1800);
  };

  return (
    <div className="min-h-screen bg-[#050816] text-white overflow-x-hidden">
      {/* Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <ParticleCanvas count={400} color="#8B5CF6" color2="#06B6D4" speed={0.15} size={1} className="opacity-20" />
        <div
          className="absolute inset-0"
          style={{ background: 'radial-gradient(ellipse 70% 60% at 50% 30%, rgba(139,92,246,0.10) 0%, transparent 70%)' }}
        />
      </div>

      {/* Top bar */}
      <div className="relative z-20 px-4 md:px-6 pt-6 md:pt-8 pb-4 flex items-center justify-between max-w-7xl mx-auto">
        <div onClick={() => setLocation('/')} className="flex items-center gap-3 cursor-pointer group">
          <div className="w-8 h-8 rounded-full bg-violet-500/20 flex items-center justify-center border border-violet-500/40 group-hover:glow-purple transition-all duration-300">
            <span className="font-bold text-lg gradient-text">E</span>
          </div>
          <span className="font-bold tracking-widest text-sm hidden sm:block">EDUVERSE</span>
        </div>
        <motion.span
          onClick={() => setLocation('/signin')}
          whileHover={{ scale: 1.04 }}
          className="text-sm text-slate-400 hover:text-white transition-colors cursor-pointer"
        >
          Sign In →
        </motion.span>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 py-6 md:py-12 grid lg:grid-cols-2 gap-10 md:gap-16 items-start">

        {/* Left: info panel */}
        <div className="lg:sticky lg:top-28">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="inline-flex items-center gap-2 glass border border-violet-500/30 rounded-full px-3 md:px-4 py-1.5 mb-6">
              <span className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-violet-400 animate-pulse" />
              <span className="text-violet-300 text-[10px] md:text-xs font-medium tracking-wide">Free demo · No commitment</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 md:mb-5 leading-tight">
              See EduVerse in{' '}
              <span className="gradient-text">action</span>
            </h1>
            <p className="text-slate-400 leading-relaxed mb-8 md:mb-10 text-sm md:text-[15px]">
              Book a personalised 30-minute walkthrough with our team. We'll show you exactly how
              EduVerse transforms your school's day-to-day operations, learning outcomes, and
              community connections.
            </p>

            {/* What to expect */}
            <div className="space-y-3 md:space-y-4">
              {[
                { icon: '🎯', title: 'Personalised walkthrough', desc: 'Tailored to your school size, role, and specific challenges.' },
                { icon: '⚡', title: 'Live platform demo', desc: 'See real features — attendance, AI tutor, parent comms, analytics — in action.' },
                { icon: '💬', title: 'Q&A with our team', desc: 'Ask anything. Get straight answers from the people who built EduVerse.' },
                { icon: '🗓️', title: '30 minutes, fully flexible', desc: "We'll work around your schedule — mornings, evenings, weekends." },
              ].map((item, i) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 + i * 0.08 }}
                  className="flex items-start gap-3 md:gap-4 glass rounded-2xl p-3 md:p-4 border border-white/8"
                >
                  <div className="w-8 h-8 md:w-10 md:h-10 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-sm md:text-lg flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-white font-medium text-xs md:text-sm mb-0.5">{item.title}</div>
                    <div className="text-slate-400 text-[10px] md:text-xs leading-relaxed">{item.desc}</div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Social proof */}
            <div className="mt-6 md:mt-8 glass rounded-2xl p-4 md:p-5 border border-white/8">
              <div className="flex items-start gap-3">
                <div className="text-xl md:text-2xl">💬</div>
                <div>
                  <p className="text-slate-300 text-xs md:text-sm leading-relaxed italic mb-2">
                    "EduVerse brought our entire school onto one platform. Parents are happier, teachers
                    have more time, and our students are more engaged than ever."
                  </p>
                  <div className="text-slate-500 text-[10px] md:text-xs">— School Principal, Early Access Partner</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right: form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-[500px] lg:max-w-none mx-auto"
        >
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-strong rounded-3xl border border-white/10 p-6 md:p-10 text-center"
              >
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center mx-auto mb-4 md:mb-6">
                  <CheckCircle2 size={32} className="text-green-400 md:w-10 md:h-10" />
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-2 md:mb-3">Demo Booked!</h2>
                <p className="text-slate-400 mb-2 md:mb-3 leading-relaxed text-sm md:text-base">
                  Thank you, <span className="text-white font-medium">{form.name || 'there'}</span>! We've
                  received your request and our team will reach out to{' '}
                  <span className="text-violet-300 break-all">{form.email}</span> within 24 hours to confirm your demo slot.
                </p>
                <p className="text-slate-500 text-xs md:text-sm mb-6 md:mb-8">
                  In the meantime, explore the platform on our website.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <motion.button
                    onClick={() => setLocation('/')}
                    whileHover={{ scale: 1.04, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    className="px-6 md:px-8 py-3 rounded-2xl font-medium text-white glow-purple text-sm md:text-base"
                    style={{ background: 'linear-gradient(135deg, #7c3aed, #4f46e5)' }}
                  >
                    Explore EduVerse
                  </motion.button>
                  <button
                    onClick={() => { setSubmitted(false); setForm(empty); }}
                    className="px-6 md:px-8 py-3 rounded-2xl font-medium glass border border-white/20 text-slate-300 hover:text-white hover:border-white/40 transition-all text-sm md:text-base"
                  >
                    Book another
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="glass-strong rounded-3xl border border-white/10 p-6 md:p-10 space-y-4 md:space-y-5 relative overflow-hidden w-full"
              >
                <div
                  className="absolute -top-20 -right-20 w-40 h-40 md:w-48 md:h-48 rounded-full blur-3xl pointer-events-none"
                  style={{ background: 'rgba(139,92,246,0.12)' }}
                />

                <div className="relative z-10">
                  <h2 className="text-lg md:text-xl font-bold text-white mb-1">Book your free demo</h2>
                  <p className="text-slate-400 text-xs md:text-sm">Fill in the details below and we'll be in touch.</p>
                </div>

                <div className="relative z-10 grid sm:grid-cols-2 gap-3 md:gap-4">
                  <Field label="Full Name" icon={User}>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={set('name')}
                      placeholder="Your name"
                      className={inputClass}
                    />
                  </Field>
                  <Field label="Work Email" icon={Mail}>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={set('email')}
                      placeholder="you@school.edu"
                      className={inputClass}
                    />
                  </Field>
                </div>

                <div className="relative z-10 grid sm:grid-cols-2 gap-3 md:gap-4">
                  <Field label="Phone Number" icon={Phone}>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={set('phone')}
                      placeholder="+91 98765 43210"
                      className={inputClass}
                    />
                  </Field>
                  <Field label="School / Institution" icon={Building2}>
                    <input
                      type="text"
                      required
                      value={form.school}
                      onChange={set('school')}
                      placeholder="School name"
                      className={inputClass}
                    />
                  </Field>
                </div>

                <div className="relative z-10 grid sm:grid-cols-2 gap-3 md:gap-4">
                  <Field label="Your Role" icon={User}>
                    <div className="relative">
                      <select
                        required
                        value={form.role}
                        onChange={set('role')}
                        className={`${inputClass} appearance-none pr-8 md:pr-10`}
                      >
                        <option value="" className="bg-[#0d0f1e]">Select role…</option>
                        {ROLES.map((r) => (
                          <option key={r} value={r} className="bg-[#0d0f1e]">{r}</option>
                        ))}
                      </select>
                      <ChevronDown size={14} className="absolute right-3 md:right-4 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
                    </div>
                  </Field>
                  <Field label="School Size" icon={Users}>
                    <div className="relative">
                      <select
                        required
                        value={form.size}
                        onChange={set('size')}
                        className={`${inputClass} appearance-none pr-8 md:pr-10`}
                      >
                        <option value="" className="bg-[#0d0f1e]">Select size…</option>
                        {SCHOOL_SIZES.map((s) => (
                          <option key={s} value={s} className="bg-[#0d0f1e]">{s}</option>
                        ))}
                      </select>
                      <ChevronDown size={14} className="absolute right-3 md:right-4 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" />
                    </div>
                  </Field>
                </div>

                {/* Interests multi-select */}
                <div className="relative z-10">
                  <label className="text-slate-300 text-[10px] md:text-xs font-medium mb-2 flex items-center gap-1.5">
                    <span className="text-violet-400 text-[10px] md:text-xs">✦</span>
                    Features you're most interested in
                  </label>
                  <div className="flex flex-wrap gap-1.5 md:gap-2">
                    {INTERESTS.map((item) => {
                      const active = form.interests.includes(item.id);
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => toggleInterest(item.id)}
                          className={`px-2 md:px-3 py-1 md:py-1.5 rounded-lg text-[10px] md:text-xs font-medium border transition-all duration-200 ${
                            active
                              ? 'bg-violet-600/30 border-violet-500 text-violet-200'
                              : 'glass border-white/10 text-slate-400 hover:text-white hover:border-white/20'
                          }`}
                        >
                          {item.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="relative z-10">
                  <Field label="Anything specific you'd like to see? (optional)" icon={MessageSquare}>
                    <textarea
                      rows={3}
                      value={form.message}
                      onChange={set('message')}
                      placeholder="Tell us about your school's challenges..."
                      className={`${inputClass} resize-none`}
                    />
                  </Field>
                </div>

                <motion.button
                  type="submit"
                  disabled={loading}
                  whileHover={!loading ? { scale: 1.02, y: -1 } : {}}
                  whileTap={!loading ? { scale: 0.98 } : {}}
                  className="relative z-10 w-full py-3 md:py-4 rounded-xl font-medium text-sm md:text-base text-white flex items-center justify-center gap-2 transition-all duration-300 glow-purple disabled:opacity-70 disabled:cursor-not-allowed mt-2"
                  style={{ background: 'linear-gradient(135deg, #7c3aed, #4f46e5)' }}
                >
                  {loading ? (
                    <>
                      <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Sending your request…
                    </>
                  ) : (
                    <>
                      Book My Free Demo
                      <ArrowRight size={16} />
                    </>
                  )}
                </motion.button>

                <p className="relative z-10 text-center text-slate-500 text-[10px] md:text-xs pt-1">
                  No credit card required · We'll reach out within 24 hours
                </p>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
