import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Route, Switch, Router as WouterRouter, useLocation } from 'wouter';

function ScrollToTop() {
  const [pathname] = useLocation();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  
  return null;
}
import './index.css';

import Navbar from './components/Navbar';
import CustomCursor from './components/CustomCursor';
import LoadingScreen from './components/LoadingScreen';
import Hero from './components/sections/Hero';
import Bedroom from './components/sections/Bedroom';
import BusTracking from './components/sections/BusTracking';
import CampusReveal from './components/sections/CampusReveal';
import Attendance from './components/sections/Attendance';
import Classroom from './components/sections/Classroom';
import PersonalAI from './components/sections/PersonalAI';
import Lab from './components/sections/Lab';
import Library from './components/sections/Library';
import Sports from './components/sections/Sports';
import Clubs from './components/sections/Clubs';
import TeacherStory from './components/sections/TeacherStory';
import ParentStory from './components/sections/ParentStory';
import PrincipalStory from './components/sections/PrincipalStory';
import StudentGrowth from './components/sections/StudentGrowth';
import Ecosystem from './components/sections/Ecosystem';
import About from './pages/About';
import SignIn from './pages/SignIn';
import BookDemo from './pages/BookDemo';

// Pages that render their own top bar — no shared Navbar needed
const STANDALONE_ROUTES = ['/signin', '/demo'];

function Home() {
  return (
    <>
      <main>
        <Hero />
        <Bedroom />
        <BusTracking />
        <CampusReveal />
        <Attendance />
        <Classroom />
        <PersonalAI />
        <Lab />
        <Library />
        <Sports />
        <Clubs />
        <TeacherStory />
        <ParentStory />
        <PrincipalStory />
        <StudentGrowth />
        <Ecosystem />
      </main>
      <footer className="py-12 border-t border-white/10 text-center text-slate-400">
        <p className="text-sm">© {new Date().getFullYear()} EduVerse OS. The Operating System for Modern Education.</p>
      </footer>
    </>
  );
}

function AppContent() {
  const path = window.location.pathname.replace(
    import.meta.env.BASE_URL.replace(/\/$/, ''),
    '',
  ) || '/';
  const isStandalone = STANDALONE_ROUTES.includes(path);

  return (
    <div className="relative bg-[#050816] overflow-x-hidden min-h-screen text-white">
      <CustomCursor />
      {!isStandalone && <Navbar />}
      <Switch>
        <Route path="/signin" component={SignIn} />
        <Route path="/demo" component={BookDemo} />
        <Route path="/about" component={About} />
        <Route path="/" component={Home} />
      </Switch>
    </div>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 2200);
    return () => clearTimeout(t);
  }, []);

  const base = import.meta.env.BASE_URL.replace(/\/$/, '');

  return (
    <WouterRouter base={base}>
      <div className="relative bg-[#050816] overflow-x-hidden min-h-screen text-white">
        <ScrollToTop />
        <AnimatePresence>
          {loading && <LoadingScreen key="loading" />}
        </AnimatePresence>

        {!loading && <AppContent />}
      </div>
    </WouterRouter>
  );
}
