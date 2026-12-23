import { motion, useReducedMotion } from 'motion/react';
import { FileCode2 } from 'lucide-react';
import type { PortfolioData } from '../types/portfolio';

interface AboutSectionProps {
  portfolio: PortfolioData;
}

export function AboutSection({ portfolio }: AboutSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const headingWords = ['About', 'Me'];

  return (
    <section
      id="about"
      className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:py-16"
    >
      <div className="mb-8 border-b border-[#E2E8F0] pb-4">
        <h2 className="font-display flex gap-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
          {headingWords.map((word, idx) => (
            <motion.span
              key={word}
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.35, delay: idx * 0.08 }}
            >
              {word}
            </motion.span>
          ))}
        </h2>
        <p className="mt-1 text-sm text-[#475569]">
          Academic background, engineering focus, and problem-solving approach.
        </p>
      </div>

      <motion.div
        initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="surface-card rounded-2xl p-6 sm:p-8"
      >
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-display text-lg font-semibold text-[#0F172A]">
            Professional Overview
          </h3>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#2563EB]">
            <FileCode2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>README.md</span>
          </span>
        </div>

        <p className="mt-3 text-base leading-relaxed text-[#334155]">
          {portfolio.aboutMe}
        </p>
      </motion.div>
    </section>
  );
}
