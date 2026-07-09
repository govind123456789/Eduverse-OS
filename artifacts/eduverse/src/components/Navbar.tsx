import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useLocation, Link } from 'wouter';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  const isAbout = location === '/about';

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrolled(currentScrollY > 50);
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setVisible(false);
      } else {
        setVisible(true);
      }
      setLastScrollY(currentScrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const scrollTo = (id: string) => {
    if (isAbout) {
      window.location.href = `/#${id}`;
      return;
    }
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: 'smooth' });
    setMobileMenuOpen(false);
  };

  const navLinks = [
    { label: 'Morning', id: 'hero' },
    { label: 'Campus', id: 'campus' },
    { label: 'Classroom', id: 'classroom' },
    { label: 'AI', id: 'ai' },
    { label: 'Ecosystem', id: 'ecosystem' },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: visible ? 0 : -100 }}
        transition={{ duration: 0.3 }}
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${
          scrolled ? 'glass py-4' : 'py-6 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo */}
          <Link href="/">
            <div className="flex items-center gap-3 cursor-pointer group">
              <div className="w-8 h-8 rounded-full bg-violet-500/20 flex items-center justify-center border border-violet-500/40 group-hover:glow-purple transition-all duration-300">
                <span className="font-bold text-lg gradient-text">E</span>
              </div>
              <span className="font-bold tracking-widest text-sm">EDUVERSE</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className="text-sm text-slate-300 hover:text-white transition-colors duration-200 tracking-wide"
              >
                {link.label}
              </button>
            ))}
            <Link href="/about">
              <span
                className={`text-sm tracking-wide transition-colors duration-200 cursor-pointer ${
                  isAbout ? 'text-violet-300 font-medium' : 'text-slate-300 hover:text-white'
                }`}
              >
                About
              </span>
            </Link>
          </div>

          {/* Right actions */}
          <div className="hidden md:flex items-center gap-3">
            <Link href="/signin">
              <motion.span
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="px-5 py-2.5 rounded-full text-sm text-slate-300 hover:text-white transition-colors cursor-pointer"
              >
                Sign In
              </motion.span>
            </Link>
            <Link href="/demo">
              <motion.span
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="px-6 py-2.5 rounded-full bg-violet-600/20 border border-violet-500 text-sm font-medium hover:bg-violet-600/40 glow-purple transition-all duration-300 cursor-pointer"
              >
                Book a Demo
              </motion.span>
            </Link>
          </div>

          {/* Mobile Toggle */}
          <div className="md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-white p-2"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-[90] glass-strong flex flex-col items-center justify-center px-6 pt-20 pb-6 md:hidden"
          >
            <div className="flex flex-col items-center gap-8 text-xl font-medium w-full">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => { scrollTo(link.id); setMobileMenuOpen(false); }}
                  className="w-full py-4 border-b border-white/10 text-center text-white"
                >
                  {link.label}
                </button>
              ))}
              <Link href="/about">
                <div
                  onClick={() => setMobileMenuOpen(false)}
                  className={`w-full py-4 border-b border-white/10 text-center cursor-pointer ${isAbout ? 'text-violet-300' : 'text-white'}`}
                >
                  About
                </div>
              </Link>
              <Link href="/signin">
                <div
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full py-4 border-b border-white/10 text-center cursor-pointer text-slate-300"
                >
                  Sign In
                </div>
              </Link>
              <Link href="/demo">
                <motion.div
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setMobileMenuOpen(false)}
                  className="mt-4 px-8 py-4 w-full rounded-full bg-violet-600 text-white font-medium glow-purple text-center cursor-pointer"
                >
                  Book a Demo
                </motion.div>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
