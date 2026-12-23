import { motion, useReducedMotion } from 'motion/react';
import { Download, FileText, Printer } from 'lucide-react';
import type { PortfolioData } from '../types/portfolio';

interface ResumeCenterSectionProps {
  portfolio: PortfolioData;
  resumePdfEndpoint: string;
  resumeFilename: string;
  resumeUpdatedAt?: string;
}

export function ResumeCenterSection({
  portfolio,
  resumePdfEndpoint,
  resumeFilename,
}: ResumeCenterSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  const handlePrint = () => {
    window.print();
  };

  return (
    <section
      id="resume"
      className="border-y border-[#E2E8F0] bg-white py-14 lg:py-16"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[#E2E8F0] pb-4">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
              Resume Center
            </h2>
            <p className="mt-1 text-sm text-[#475569]">
              Approved resume document{' '}
              <span className="font-mono text-[#2563EB]">{resumeFilename}</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 no-print">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2 text-xs font-medium text-[#334155] transition-colors hover:border-[#2563EB]/50 hover:text-[#2563EB] whitespace-nowrap shrink-0"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Print Page</span>
            </button>

            <a
              href={resumePdfEndpoint}
              download={resumeFilename}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8] whitespace-nowrap shrink-0"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download Resume PDF</span>
            </a>
          </div>
        </div>

        <motion.div
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="surface-card rounded-2xl bg-[#F8FAFC]/70 p-6 sm:p-8"
        >
          <div className="flex items-center gap-2 text-[#2563EB]">
            <FileText className="h-5 w-5" aria-hidden="true" />
            <h3 className="font-display text-base font-bold text-[#0F172A]">
              Document Summary
            </h3>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-[#334155]">
            {portfolio.aboutMe}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
