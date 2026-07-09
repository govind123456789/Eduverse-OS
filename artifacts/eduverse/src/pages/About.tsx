import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link } from 'wouter';
import { Phone, Mail, Twitter, Linkedin, Instagram, Youtube, ArrowUpRight } from 'lucide-react';

// ─── Fade-in on scroll ────────────────────────────────────────────────────────
function Reveal({
  children,
  className = '',
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-8%' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ─── Values (condensed to 4) ──────────────────────────────────────────────────
const VALUES = [
  {
    title: 'Student First',
    desc: 'Every product decision starts with one question — does this make a student\'s journey better?',
  },
  {
    title: 'Innovation with Purpose',
    desc: 'We use AI to solve real problems in education, not to add complexity.',
  },
  {
    title: 'Trust & Privacy',
    desc: 'Student data is sacred. We build secure, transparent systems schools and families can rely on.',
  },
  {
    title: 'Opportunity for All',
    desc: 'Every student deserves access to competitions, mentorship, and opportunities — regardless of background.',
  },
];

// ─── Social links ─────────────────────────────────────────────────────────────
const SOCIALS = [
  { icon: Twitter,   label: 'Twitter / X',  href: '#', handle: '@eduverse' },
  { icon: Linkedin,  label: 'LinkedIn',     href: '#', handle: 'EduVerse' },
  { icon: Instagram, label: 'Instagram',    href: '#', handle: '@eduverse.in' },
  { icon: Youtube,   label: 'YouTube',      href: '#', handle: 'EduVerse' },
];

// ─── Page ─────────────────────────────────────────────────────────────────────
export default function About() {
  return (
    <div className="min-h-screen bg-[#050816] text-white">

      {/* ── Subtle top glow ─────────────────────────── */}
      <div
        className="fixed inset-x-0 top-0 h-[500px] pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 80% 40% at 50% -10%, rgba(139,92,246,0.14) 0%, transparent 70%)',
        }}
      />

      {/* ─────────────── HERO ──────────────────────────── */}
      <section className="relative pt-36 pb-28 px-6 max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-10"
        >
          <span className="h-px w-8 bg-violet-500/60" />
          <span className="text-violet-400 text-xs tracking-[0.3em] uppercase font-medium">About EduVerse</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.02] mb-8 max-w-4xl"
        >
          Education isn't just about classrooms.{' '}
          <span className="gradient-text">It's about every moment.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-slate-400 text-lg leading-relaxed max-w-2xl font-light"
        >
          EduVerse is the Operating System for Modern Education — a connected platform that brings
          students, educators, parents, and institutions together on one intelligent ecosystem.
        </motion.p>
      </section>

      {/* ─────────────── DIVIDER ───────────────────────── */}
      <div className="max-w-5xl mx-auto px-6">
        <div className="h-px bg-white/6" />
      </div>

      {/* ─────────────── OUR STORY ─────────────────────── */}
      <section className="py-24 px-6 max-w-5xl mx-auto grid md:grid-cols-[1fr_2fr] gap-16 items-start">
        <Reveal>
          <p className="text-slate-500 text-xs tracking-[0.25em] uppercase font-medium pt-1">Our Story</p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="space-y-5 text-slate-300 text-[16px] leading-[1.75]">
            <p>
              Founded in <span className="text-white font-medium">2026</span> by{' '}
              <span className="text-violet-300 font-medium">Govind Tiwari</span>, EduVerse was built
              around a single observation: schools had gone digital, but education was still fragmented.
              One platform for attendance, another for exams, another for communication — none of them
              talking to each other.
            </p>
            <p>
              We set out to fix that. Not with another tool, but with an operating system — one that
              connects every actor in a school's ecosystem and turns everyday operations into
              meaningful, continuous learning journeys.
            </p>
            <p className="text-slate-400">
              From a child's first day to graduation, every record, achievement, and milestone
              lives in one place.
            </p>
          </div>
        </Reveal>
      </section>

      {/* ─────────────── DIVIDER ───────────────────────── */}
      <div className="max-w-5xl mx-auto px-6">
        <div className="h-px bg-white/6" />
      </div>

      {/* ─────────────── FOUNDER ───────────────────────── */}
      <section className="py-24 px-6 max-w-5xl mx-auto grid md:grid-cols-[1fr_2fr] gap-16 items-start">
        <Reveal>
          <p className="text-slate-500 text-xs tracking-[0.25em] uppercase font-medium pt-1">Leadership</p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="flex flex-col sm:flex-row gap-8 items-start">
            {/* Avatar */}
            <div
              className="w-16 h-16 rounded-2xl flex-shrink-0 flex items-center justify-center font-black text-2xl text-white border border-violet-500/30"
              style={{ background: 'radial-gradient(circle at 40% 30%, #a78bfa, #6d28d9)' }}
            >
              G
            </div>

            <div>
              <div className="flex flex-wrap items-baseline gap-3 mb-3">
                <h2 className="text-white text-xl font-bold">Govind Tiwari</h2>
                <span className="text-violet-400 text-sm">Founder & CEO</span>
              </div>
              <p className="text-slate-400 text-[15px] leading-relaxed max-w-xl">
                Technology professional and entrepreneur with a background in AI, analytics, and
                enterprise data platforms built for global financial institutions. He started EduVerse
                with a conviction that education deserves the same quality of infrastructure that
                the best technology companies take for granted.
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ─────────────── DIVIDER ───────────────────────── */}
      <div className="max-w-5xl mx-auto px-6">
        <div className="h-px bg-white/6" />
      </div>

      {/* ─────────────── VALUES ────────────────────────── */}
      <section className="py-24 px-6 max-w-5xl mx-auto grid md:grid-cols-[1fr_2fr] gap-16 items-start">
        <Reveal>
          <p className="text-slate-500 text-xs tracking-[0.25em] uppercase font-medium pt-1">What We Believe</p>
        </Reveal>

        <div className="space-y-0 divide-y divide-white/6">
          {VALUES.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.06}>
              <div className="py-6 grid sm:grid-cols-[180px_1fr] gap-4 items-start group">
                <span className="text-white text-sm font-medium">{v.title}</span>
                <p className="text-slate-400 text-sm leading-relaxed">{v.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ─────────────── DIVIDER ───────────────────────── */}
      <div className="max-w-5xl mx-auto px-6">
        <div className="h-px bg-white/6" />
      </div>

      {/* ─────────────── CONTACT ───────────────────────── */}
      <section className="py-24 px-6 max-w-5xl mx-auto grid md:grid-cols-[1fr_2fr] gap-16 items-start">
        <Reveal>
          <p className="text-slate-500 text-xs tracking-[0.25em] uppercase font-medium pt-1">Get in Touch</p>
        </Reveal>

        <div className="space-y-10">
          {/* Direct contact */}
          <Reveal delay={0.06}>
            <div className="space-y-4">
              <a
                href="tel:+919587746703"
                className="flex items-center gap-4 group w-fit"
              >
                <div className="w-10 h-10 rounded-xl glass border border-white/10 flex items-center justify-center text-slate-400 group-hover:text-violet-300 group-hover:border-violet-500/30 transition-all duration-200">
                  <Phone size={16} />
                </div>
                <div>
                  <p className="text-slate-500 text-xs mb-0.5 tracking-wide">Phone</p>
                  <p className="text-white text-[15px] font-medium group-hover:text-violet-300 transition-colors">
                    +91 95877 46703
                  </p>
                </div>
              </a>

              <a
                href="mailto:ask@eduverse.in"
                className="flex items-center gap-4 group w-fit"
              >
                <div className="w-10 h-10 rounded-xl glass border border-white/10 flex items-center justify-center text-slate-400 group-hover:text-violet-300 group-hover:border-violet-500/30 transition-all duration-200">
                  <Mail size={16} />
                </div>
                <div>
                  <p className="text-slate-500 text-xs mb-0.5 tracking-wide">Email</p>
                  <p className="text-white text-[15px] font-medium group-hover:text-violet-300 transition-colors">
                    ask@eduverse.in
                  </p>
                </div>
              </a>
            </div>
          </Reveal>

          {/* Social */}
          <Reveal delay={0.12}>
            <div>
              <p className="text-slate-500 text-xs tracking-[0.2em] uppercase mb-4">Follow Us</p>
              <div className="flex flex-wrap gap-3">
                {SOCIALS.map(({ icon: Icon, label, href, handle }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl glass border border-white/10 text-slate-400 hover:text-white hover:border-white/20 transition-all duration-200 group"
                  >
                    <Icon size={15} />
                    <span className="text-sm">{handle}</span>
                    <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-60 transition-opacity -ml-0.5" />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ─────────────── DIVIDER ───────────────────────── */}
      <div className="max-w-5xl mx-auto px-6">
        <div className="h-px bg-white/6" />
      </div>

      {/* ─────────────── FOOTER CTA ────────────────────── */}
      <section className="py-24 px-6 max-w-5xl mx-auto">
        <Reveal className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-8">
          <div>
            <h3 className="text-white text-2xl font-bold mb-2">Ready to see EduVerse?</h3>
            <p className="text-slate-400 text-sm">Book a personalised demo for your school.</p>
          </div>
          <div className="flex items-center gap-3 flex-shrink-0">
            <Link href="/">
              <motion.span
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="px-6 py-2.5 rounded-xl text-sm text-slate-400 hover:text-white transition-colors cursor-pointer"
              >
                Explore Platform
              </motion.span>
            </Link>
            <Link href="/demo">
              <motion.span
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.97 }}
                className="px-6 py-2.5 rounded-xl text-sm font-medium text-white cursor-pointer glow-purple transition-all"
                style={{ background: 'linear-gradient(135deg, #7c3aed, #4f46e5)' }}
              >
                Book a Demo
              </motion.span>
            </Link>
          </div>
        </Reveal>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/6 py-8 px-6">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-600 text-xs">
          <span>© {new Date().getFullYear()} EduVerse OS. All rights reserved.</span>
          <span>The Operating System for Modern Education</span>
        </div>
      </footer>
    </div>
  );
}
