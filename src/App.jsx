import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Info, X } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Achievements from './components/Achievements';
import CompetitiveProgramming from './components/CompetitiveProgramming';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import { PROFILE } from './data/profile';

const SECTION_IDS = [
  'home',
  'about',
  'skills',
  'projects',
  'achievements',
  'competitive-programming',
  'contact',
];

export default function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = window.localStorage.getItem('portfolio-theme');
      if (saved === 'light' || saved === 'dark') return saved;
    }
    return 'dark';
  });

  const [activeSection, setActiveSection] = useState('home');
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'light') {
      root.classList.remove('dark');
      root.classList.add('light');
    } else {
      root.classList.remove('light');
      root.classList.add('dark');
    }
    window.localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 420);

      const scrollPosition = window.scrollY + 140;
      for (let i = SECTION_IDS.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(SECTION_IDS[i]);
        if (el && el.offsetTop <= scrollPosition) {
          const id = SECTION_IDS[i];
          setActiveSection(id === 'competitive-programming' ? 'achievements' : id);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!toastMessage) return undefined;
    const timer = setTimeout(() => setToastMessage(''), 4200);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const showNotice = useCallback((message) => {
    setToastMessage(message);
  }, []);

  const handleResumeClick = useCallback(() => {
    if (PROFILE.resume.isPlaceholder) {
      showNotice(
        'Downloaded placeholder resume PDF. Replace public/Veyelunthal-Resume-Placeholder.pdf with your final resume.'
      );
    }
  }, [showNotice]);

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <div className="ambient-backdrop" aria-hidden="true">
        <div className="ambient-grid" />
        <div className="ambient-orb orb-purple" />
        <div className="ambient-orb orb-cyan" />
        <div className="ambient-orb orb-blue" />
      </div>

      <Navbar
        theme={theme}
        onToggleTheme={toggleTheme}
        activeSection={activeSection}
        onResumeClick={handleResumeClick}
      />

      <main id="main-content">
        <Hero onPlaceholderClick={showNotice} onResumeClick={handleResumeClick} />
        <About />
        <Skills />
        <Projects onPlaceholderClick={showNotice} />
        <Achievements />
        <CompetitiveProgramming onPlaceholderClick={showNotice} />
        <Contact onPlaceholderClick={showNotice} />
      </main>

      <Footer />
      <ScrollToTop visible={showScrollTop} />

      <AnimatePresence>
        {toastMessage && (
          <motion.div
            className="toast-banner"
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
          >
            <Info size={16} color="var(--accent-cyan)" style={{ flexShrink: 0 }} />
            <span>{toastMessage}</span>
            <button
              type="button"
              onClick={() => setToastMessage('')}
              aria-label="Dismiss notification"
              style={{ marginLeft: '0.35rem', color: 'var(--text-muted)' }}
            >
              <X size={15} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
