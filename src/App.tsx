import { useCallback, useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { PortfolioProvider } from './contexts/PortfolioContext';
import { PublicLayout } from './layouts/PublicLayout';
import { HomePage } from './pages/HomePage';
import { CareerPage, ProjectsPage } from './pages/SectionPages';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { IronManIntro } from './components/IronManIntro';

function AnimatedRoutes() {
  const location = useLocation();
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    document.documentElement.classList.remove('dark');
  }, []);

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.slice(1);
      const timer = window.setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 240);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo(0, 0);
  }, [location.pathname, location.hash]);

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={prefersReducedMotion ? undefined : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      >
        <Routes location={location}>
          <Route
            path="/"
            element={
              <PublicLayout>
                <HomePage />
              </PublicLayout>
            }
          />
          <Route
            path="/projects"
            element={
              <PublicLayout>
                <ProjectsPage />
              </PublicLayout>
            }
          />
          <Route
            path="/projects/:slug"
            element={
              <PublicLayout>
                <ProjectDetailPage />
              </PublicLayout>
            }
          />
          <Route
            path="/career"
            element={
              <PublicLayout>
                <CareerPage />
              </PublicLayout>
            }
          />

          {/* Redirect legacy routes to their section within the 3 pages */}
          <Route path="/about" element={<Navigate to="/#about" replace />} />
          <Route path="/skills" element={<Navigate to="/#skills" replace />} />
          <Route path="/github" element={<Navigate to="/projects" replace />} />
          <Route path="/research" element={<Navigate to="/projects#study-research" replace />} />
          <Route path="/education" element={<Navigate to="/career#education" replace />} />
          <Route path="/credentials" element={<Navigate to="/career#certifications" replace />} />
          <Route path="/resume" element={<Navigate to="/career#resume" replace />} />
          <Route path="/contact" element={<Navigate to="/career#contact" replace />} />

          <Route
            path="*"
            element={
              <PublicLayout>
                <NotFoundPage />
              </PublicLayout>
            }
          />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  const [showIntro, setShowIntro] = useState(true);
  const handleIntroComplete = useCallback(() => setShowIntro(false), []);

  return (
    <PortfolioProvider>
      {showIntro && <IronManIntro onComplete={handleIntroComplete} />}
      <BrowserRouter>
        <AnimatedRoutes />
      </BrowserRouter>
    </PortfolioProvider>
  );
}
