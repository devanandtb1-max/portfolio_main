import { Routes, Route, useLocation, Link } from 'react-router-dom';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { useTheme } from './hooks/useTheme';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ProjectPage from './pages/ProjectPage';

function NotFoundPage() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-6 pt-20">
      <div className="text-center max-w-md">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-neutral dark:text-dark-muted mb-3">
          404 · Page Not Found
        </p>
        <h1 className="font-display text-4xl font-semibold text-charcoal dark:text-dark-text mb-4">
          Page Not Found
        </h1>
        <p className="text-neutral dark:text-dark-muted mb-8">
          The page you requested does not exist.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 bg-forest hover:bg-forest-dark text-white rounded-full text-sm font-medium transition-colors"
        >
          <ArrowLeft size={16} />
          Return Home
        </Link>
      </div>
    </div>
  );
}

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-ivory dark:bg-dark-bg text-charcoal dark:text-dark-text transition-colors duration-300">
        <Navbar theme={theme} toggleTheme={toggleTheme} />

        <main id="main-content" className="flex-1">
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<HomePage />} />
              <Route path="/projects/:id" element={<ProjectPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </AnimatePresence>
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
