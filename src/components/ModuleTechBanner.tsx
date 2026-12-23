import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { TechBackdropCanvas } from './TechBackdropCanvas';

interface ModuleTechBannerProps {
  current: string;
  subtitle?: string;
}

export function ModuleTechBanner({ current, subtitle }: ModuleTechBannerProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="mx-auto max-w-[1200px] px-4 pt-6 sm:px-6">
      <motion.div
        key={current}
        initial={prefersReducedMotion ? undefined : { opacity: 0, y: 12, scale: 0.99 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
        className="relative overflow-hidden rounded-2xl border border-[#1E293B] bg-[#0F172A] px-5 py-5 text-white shadow-lg sm:px-7 sm:py-6"
      >
        <TechBackdropCanvas variant="dark" />

        {!prefersReducedMotion && (
          <div
            aria-hidden="true"
            className="animate-tech-scan pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-transparent via-[#38BDF8]/12 to-transparent"
          />
        )}

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 font-mono text-xs text-slate-400"
            >
              <Link to="/" className="transition-colors hover:text-[#38BDF8]">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span className="font-medium text-[#38BDF8]">{current}</span>
            </nav>

            <h1 className="font-display mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {current}
            </h1>
            {subtitle && (
              <p className="mt-1 max-w-2xl text-xs text-slate-300 sm:text-sm">{subtitle}</p>
            )}
          </div>

          <div className="flex items-center gap-5">
            {/* Consistent Animated Circuit Hub Tech Graphic */}
            <svg
              viewBox="0 0 180 64"
              aria-hidden="true"
              className="hidden h-14 w-44 shrink-0 sm:block"
            >
              <path d="M 10 32 H 58" stroke="#1E293B" strokeWidth="2" />
              <path
                d="M 10 32 H 58"
                stroke="#38BDF8"
                strokeWidth="2"
                strokeDasharray="6 10"
                strokeLinecap="round"
                className={prefersReducedMotion ? undefined : 'animate-packet-flow'}
              />

              <path d="M 122 32 H 170" stroke="#1E293B" strokeWidth="2" />
              <path
                d="M 122 32 H 170"
                stroke="#2563EB"
                strokeWidth="2"
                strokeDasharray="6 10"
                strokeLinecap="round"
                className={prefersReducedMotion ? undefined : 'animate-packet-flow'}
              />

              <circle cx="10" cy="32" r="3.5" fill="#2563EB" />
              <circle cx="170" cy="32" r="3.5" fill="#38BDF8" />

              <motion.circle
                cx="90"
                cy="32"
                r="22"
                fill="none"
                stroke="#2563EB"
                strokeWidth="1.2"
                strokeDasharray="4 4"
                animate={prefersReducedMotion ? undefined : { rotate: 360 }}
                transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
                style={{ transformOrigin: '90px 32px' }}
              />
              <motion.circle
                cx="90"
                cy="32"
                r="15"
                fill="none"
                stroke="#38BDF8"
                strokeWidth="1.2"
                strokeDasharray="3 5"
                animate={prefersReducedMotion ? undefined : { rotate: -360 }}
                transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                style={{ transformOrigin: '90px 32px' }}
              />
              <circle cx="90" cy="32" r="7" fill="#0B1120" stroke="#38BDF8" strokeWidth="1.8" />
              <circle cx="90" cy="32" r="2.8" fill="#2563EB" />
            </svg>

            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#334155] bg-[#111827] px-3.5 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-[#38BDF8] hover:text-white whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
              <span>Back to Home</span>
            </Link>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
