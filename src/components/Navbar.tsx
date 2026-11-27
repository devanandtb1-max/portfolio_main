import { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon, Menu, X, Download } from 'lucide-react';
import { GithubIcon } from './icons';
import { personalInfo } from '../data/personal';

interface NavbarProps {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

const navLinks = [
  { label: 'About', hash: 'about' },
  { label: 'Selected Work', hash: 'work' },
  { label: 'Expertise', hash: 'expertise' },
  { label: 'Contact', hash: 'contact' },
];

export default function Navbar({ theme, toggleTheme }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileOpen) setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleNavClick = (hash: string) => {
    setMobileOpen(false);
    if (location.pathname === '/') {
      const el = document.getElementById(hash);
      el?.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate(`/#${hash}`);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-ivory/92 dark:bg-dark-bg/92 backdrop-blur-md border-b border-stone/60 dark:border-dark-border/60'
          : 'bg-transparent'
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-forest focus:text-white focus:text-sm"
      >
        Skip to content
      </a>

      <nav
        aria-label="Primary navigation"
        className="max-w-7xl mx-auto px-6 lg:px-8 h-16 lg:h-20 flex items-center justify-between"
      >
        {/* Wordmark */}
        <Link
          to="/"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="font-display text-xl lg:text-2xl font-semibold text-charcoal dark:text-dark-text tracking-tight hover:text-forest dark:hover:text-forest-light transition-colors"
        >
          {personalInfo.wordmark}
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.label}
              type="button"
              onClick={() => handleNavClick(link.hash)}
              className="text-sm text-neutral dark:text-dark-muted hover:text-charcoal dark:hover:text-dark-text transition-colors link-underline cursor-pointer"
            >
              {link.label}
            </button>
          ))}
          {personalInfo.resumeUrl && (
            <a
              href={personalInfo.resumeUrl}
              download
              className="inline-flex items-center gap-1.5 text-sm text-forest dark:text-forest-light font-medium link-underline"
            >
              <Download size={14} />
              Resume
            </a>
          )}
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleTheme}
            className="p-2 rounded-lg text-neutral dark:text-dark-muted hover:text-charcoal dark:hover:text-dark-text hover:bg-stone/30 dark:hover:bg-dark-border/40 transition-all cursor-pointer"
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
          >
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>

          <a
            href={personalInfo.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:flex items-center gap-2 px-4 py-2 rounded-full border border-charcoal/80 dark:border-dark-border text-sm font-medium text-charcoal dark:text-dark-text hover:bg-charcoal hover:text-ivory dark:hover:bg-dark-text dark:hover:text-dark-bg transition-all"
          >
            <GithubIcon size={16} />
            View GitHub
          </a>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 rounded-lg text-charcoal dark:text-dark-text cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden fixed inset-0 top-16 bg-ivory dark:bg-dark-bg z-40 border-t border-stone/50 dark:border-dark-border"
          >
            <div className="flex flex-col items-center justify-center h-full gap-8 px-6">
              {navLinks.map((link) => (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => handleNavClick(link.hash)}
                  className="font-display text-3xl text-charcoal dark:text-dark-text hover:text-forest dark:hover:text-forest-light transition-colors"
                >
                  {link.label}
                </button>
              ))}
              {personalInfo.resumeUrl && (
                <a
                  href={personalInfo.resumeUrl}
                  download
                  className="inline-flex items-center gap-2 font-display text-2xl text-forest dark:text-forest-light"
                >
                  <Download size={20} />
                  Resume
                </a>
              )}
              <a
                href={personalInfo.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 rounded-full border border-charcoal dark:border-dark-text text-charcoal dark:text-dark-text"
              >
                <GithubIcon size={18} />
                View GitHub
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
