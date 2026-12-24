import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { PortfolioProvider } from './contexts/PortfolioContext';
import { PublicLayout } from './layouts/PublicLayout';
import { HomePage } from './pages/HomePage';
import { IronManIntro } from './components/IronManIntro';
import { trackPageView } from './utils/analytics';

const ProjectsPage = lazy(() =>
  import('./pages/SectionPages').then((m) => ({ default: m.ProjectsPage }))
);
const CareerPage = lazy(() =>
  import('./pages/SectionPages').then((m) => ({ default: m.CareerPage }))
);
const ProjectDetailPage = lazy(() =>
  import('./pages/ProjectDetailPage').then((m) => ({ default: m.ProjectDetailPage }))
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

function RouteFallback() {
  return (
    <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6" aria-busy="true">
      <div className="h-8 w-56 animate-pulse rounded-lg bg-[#E2E8F0]" />
      <div className="mt-6 h-48 w-full animate-pulse rounded-2xl bg-[#E2E8F0]/70" />
    </div>
  );
}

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

  useEffect(() => {
    trackPageView(`${location.pathname}${location.search}`);
  }, [location.pathname, location.search]);

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={prefersReducedMotion ? undefined : { opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
        transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      >
        <Suspense fallback={<RouteFallback />}>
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
        </Suspense>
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
