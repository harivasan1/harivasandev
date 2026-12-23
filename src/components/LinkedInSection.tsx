import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import type { LinkedInManualProfile, PortfolioData } from '../types/portfolio';
import { isSafeHttpUrl, toSafeExternalUrl } from '../data/harivasanResume';

interface LinkedInSectionProps {
  portfolio: PortfolioData;
  linkedIn?: LinkedInManualProfile;
}

export function LinkedInSection({ portfolio }: LinkedInSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const hasUrl = isSafeHttpUrl(portfolio.linkedinUrl);

  return (
    <section id="linkedin" className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6 lg:py-12">
      <div className="relative flex flex-wrap items-end justify-between gap-4 border-b border-[#E2E8F0] pb-4">
        <motion.div
          initial={prefersReducedMotion ? undefined : { opacity: 0, x: -12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
            LinkedIn Professional Profile
          </h2>
        </motion.div>

        <motion.div
          initial={prefersReducedMotion ? undefined : { opacity: 0, x: 12 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.4, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="flex items-center gap-3"
        >
          {hasUrl && (
            <motion.a
              whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.02 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 420, damping: 24 }}
              href={toSafeExternalUrl(portfolio.linkedinUrl)}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center gap-1.5 overflow-hidden rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white shadow-sm transition-all hover:bg-[#1D4ED8] hover:shadow-md hover:shadow-[#2563EB]/25 whitespace-nowrap shrink-0"
            >
              {!prefersReducedMotion && (
                <span
                  aria-hidden="true"
                  className="animate-btn-shimmer pointer-events-none absolute inset-y-0 left-0 w-1/2 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent"
                />
              )}
              <span className="relative">Connect on LinkedIn</span>
              <ArrowUpRight className="relative h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </motion.a>
          )}
        </motion.div>

        {!prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.75, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            style={{ originX: 0 }}
            className="pointer-events-none absolute right-0 -bottom-px left-0 h-[2px] bg-gradient-to-r from-[#2563EB] via-[#0284C7] to-transparent"
          />
        )}
      </div>
    </section>
  );
}
