import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  FolderGit2,
} from 'lucide-react';
import type { PortfolioData } from '../types/portfolio';
import { isSafeHttpUrl, toSafeExternalUrl } from '../data/harivasanResume';
import { TerminalWindow } from './TerminalWindow';
import { TechBackdropCanvas } from './TechBackdropCanvas';

interface HeroSectionProps {
  portfolio: PortfolioData;
  resumePdfEndpoint: string;
  repoCount: number | null;
}

const ROLE_TITLES = [
  'Full-Stack Developer',
  'Software Engineer',
  'AI & MCP Systems Builder',
  'Cloud & Python Developer',
];

export function HeroSection({
  portfolio,
  resumePdfEndpoint,
}: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const intervalId = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLE_TITLES.length);
    }, 3200);
    return () => window.clearInterval(intervalId);
  }, [prefersReducedMotion]);

  return (
    <section
      id="home"
      className="coder-grid relative overflow-hidden border-b border-[#E2E8F0] bg-[#F8FAFC] pt-6 pb-12 sm:pt-10 sm:pb-16"
    >
      <TechBackdropCanvas variant="light" />

      <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6">
        {/* Main Hero */}
        <div>
          {/* Animated Heading + Terminal Window + CTAs */}
          <motion.div
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="surface-card relative flex flex-col justify-between overflow-hidden rounded-2xl p-6 sm:p-8"
          >
            {/* Subtle Ambient Gradient Orb & Scan Beam */}
            {!prefersReducedMotion && (
              <>
                <div
                  aria-hidden="true"
                  className="animate-gradient-drift pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-gradient-to-br from-[#2563EB]/14 via-[#38BDF8]/12 to-transparent blur-3xl"
                />
                <div
                  aria-hidden="true"
                  className="animate-gradient-drift pointer-events-none absolute -bottom-28 -left-24 h-64 w-64 rounded-full bg-gradient-to-tr from-[#0284C7]/10 via-[#2563EB]/8 to-transparent blur-3xl"
                />
                <div
                  aria-hidden="true"
                  className="animate-tech-scan pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-transparent via-[#38BDF8]/8 to-transparent"
                />
              </>
            )}

            <div className="relative z-10">
              <motion.h1
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.42, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="font-display text-4xl font-bold tracking-tight text-[#0F172A] sm:text-5xl"
                style={{ textWrap: 'balance' }}
              >
                Hi, I&apos;m{' '}
                <span className="animate-text-shimmer bg-gradient-to-r from-[#1D4ED8] via-[#0284C7] to-[#2563EB] bg-clip-text text-transparent">
                  {portfolio.name && portfolio.name !== 'Unavailable' ? portfolio.name : 'Harivasan K'}
                </span>
                .
              </motion.h1>

              <motion.div
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                className="mt-2.5 flex min-h-[28px] items-center gap-2 font-display text-base font-semibold text-[#1E293B] sm:text-lg"
              >
                <motion.span
                  aria-hidden="true"
                  animate={prefersReducedMotion ? undefined : { opacity: [1, 0.45, 1] }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                  className="font-mono text-sm text-[#2563EB]"
                >
                  &gt;_
                </motion.span>
                <div className="relative flex-1 overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={ROLE_TITLES[roleIndex]}
                      initial={prefersReducedMotion ? undefined : { opacity: 0, y: 10, filter: 'blur(2px)' }}
                      animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                      exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10, filter: 'blur(2px)' }}
                      transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                      className="inline-block"
                    >
                      {ROLE_TITLES[roleIndex]}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </motion.div>

              <motion.p
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="mt-3 max-w-2xl text-sm leading-relaxed text-[#475569] sm:text-base"
              >
                {portfolio.developerIntro}
              </motion.p>

              <motion.div
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="mt-6"
              >
                <TerminalWindow />
              </motion.div>
            </div>

            <motion.div
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.38, ease: [0.16, 1, 0.3, 1] }}
              className="relative z-10 mt-7 space-y-4"
            >
              <div className="flex flex-wrap items-center gap-3">
                <motion.div
                  whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.015 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                >
                  <Link
                    to="/projects"
                    className="group relative inline-flex items-center gap-2 overflow-hidden rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#1D4ED8] hover:shadow-md hover:shadow-[#2563EB]/25 whitespace-nowrap shrink-0"
                  >
                    {!prefersReducedMotion && (
                      <span
                        aria-hidden="true"
                        className="animate-btn-shimmer pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-transparent via-white/25 to-transparent -translate-x-full"
                      />
                    )}
                    <FolderGit2 className="relative h-4 w-4 transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
                    <span className="relative">View My Projects</span>
                  </Link>
                </motion.div>

                <motion.a
                  whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.015 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                  href={resumePdfEndpoint}
                  download="HARIVASAN_K_Resume.pdf"
                  className="group inline-flex items-center gap-2 rounded-lg border border-[#0F172A] bg-[#0F172A] px-5 py-2.5 text-sm font-semibold text-white transition-all hover:bg-[#1E293B] hover:shadow-md hover:shadow-[#0F172A]/20 whitespace-nowrap shrink-0"
                >
                  <Download className="h-4 w-4 text-[#38BDF8] transition-transform duration-200 group-hover:translate-y-0.5" aria-hidden="true" />
                  <span>Download Resume</span>
                </motion.a>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#E2E8F0] pt-4 text-sm font-medium text-[#334155]">
                {isSafeHttpUrl(portfolio.githubUrl) && (
                  <a
                    href={toSafeExternalUrl(portfolio.githubUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 transition-colors hover:text-[#2563EB]"
                  >
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </a>
                )}
                {isSafeHttpUrl(portfolio.linkedinUrl) && (
                  <a
                    href={toSafeExternalUrl(portfolio.linkedinUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 transition-colors hover:text-[#2563EB]"
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </a>
                )}
                {isSafeHttpUrl(portfolio.youtubeUrl) && (
                  <a
                    href={toSafeExternalUrl(portfolio.youtubeUrl!)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 transition-colors hover:text-[#2563EB]"
                  >
                    <span>YouTube</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </a>
                )}
                {isSafeHttpUrl(portfolio.instagramUrl) && (
                  <a
                    href={toSafeExternalUrl(portfolio.instagramUrl!)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 transition-colors hover:text-[#2563EB]"
                  >
                    <span>Instagram</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </a>
                )}
                <Link
                  to="/career#contact"
                  className="text-[#475569] transition-colors hover:text-[#0F172A]"
                >
                  Contact
                </Link>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll-Down Indicator */}
        <div className="mt-8 flex justify-center">
          <a
            href="#mindmap"
            className="inline-flex items-center gap-2 text-xs font-medium text-[#475569] transition-colors hover:text-[#2563EB]"
          >
            <span>Explore Developer Mind Map</span>
            <motion.span
              aria-hidden="true"
              animate={prefersReducedMotion ? undefined : { y: [0, 3, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ArrowDown className="h-3.5 w-3.5" />
            </motion.span>
          </a>
        </div>
      </div>
    </section>
  );
}
