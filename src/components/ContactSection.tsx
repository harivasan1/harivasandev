import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import type { PortfolioData } from '../types/portfolio';
import { isSafeHttpUrl, toSafeExternalUrl } from '../data/harivasanResume';

interface ContactSectionProps {
  portfolio: PortfolioData;
}

export function ContactSection({ portfolio }: ContactSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    if (!portfolio.email || portfolio.email === 'Unavailable') return;
    try {
      await navigator.clipboard.writeText(portfolio.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <section
      id="contact"
      className="coder-grid relative mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:py-16"
    >
      <div className="mb-8 border-b border-[#E2E8F0] pb-4 dark:border-[#1E293B]">
        <h2 className="font-display text-2xl font-bold tracking-tight text-[#111827] dark:text-white sm:text-3xl">
          Contact
        </h2>
        <p className="mt-1 text-sm text-[#64748B] dark:text-[#94A3B8]">
          Reach out directly by email for software development opportunities or collaborations.
        </p>
      </div>

      <motion.div
        initial={prefersReducedMotion ? undefined : { opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        className="surface-card surface-card-hover relative overflow-hidden rounded-2xl p-6 sm:p-9"
      >
        {/* Subtle top accent hairline */}
        <div
          aria-hidden="true"
          className="absolute top-0 right-0 left-0 h-1 bg-gradient-to-r from-[#2563EB] via-[#06B6D4] to-[#2563EB]"
        />

        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#2563EB] to-[#06B6D4] text-white shadow-md">
              <Mail className="h-5 w-5" aria-hidden="true" />
            </div>

            <div>
              <div className="font-mono text-xs font-medium text-[#2563EB] dark:text-[#06B6D4]">
                {portfolio.availabilityText}
              </div>
              <h3 className="font-display mt-1 text-xl font-bold text-[#111827] dark:text-white">
                Get in touch with {portfolio.name}
              </h3>
              <a
                href={`mailto:${portfolio.email}`}
                className="mt-2 inline-block font-mono text-base font-semibold text-[#334155] underline decoration-[#2563EB]/40 underline-offset-4 transition-colors hover:text-[#2563EB] dark:text-[#E2E8F0] dark:hover:text-[#06B6D4] break-all sm:text-lg"
              >
                {portfolio.email}
              </a>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={`mailto:${portfolio.email}`}
              className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#1D4ED8]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>Send Email</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5 text-sm font-medium text-[#334155] transition-colors hover:border-[#2563EB] hover:text-[#2563EB] dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#CBD5E1] dark:hover:border-[#06B6D4] dark:hover:text-[#06B6D4]"
            >
              {copiedEmail ? (
                <>
                  <Check className="h-4 w-4 text-[#16A34A]" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>Copy Email</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Social & Content Channels */}
        <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[#E2E8F0] pt-5 dark:border-[#1E293B]">
          <span className="font-mono text-xs font-medium text-[#64748B] dark:text-[#94A3B8]">
            Connect &amp; Channels:
          </span>

          {isSafeHttpUrl(portfolio.githubUrl) && (
            <a
              href={toSafeExternalUrl(portfolio.githubUrl)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs font-medium text-[#334155] transition-colors hover:border-[#2563EB] hover:text-[#2563EB] dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#CBD5E1] dark:hover:border-[#06B6D4] dark:hover:text-[#06B6D4]"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}

          {isSafeHttpUrl(portfolio.linkedinUrl) && (
            <a
              href={toSafeExternalUrl(portfolio.linkedinUrl)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs font-medium text-[#334155] transition-colors hover:border-[#2563EB] hover:text-[#2563EB] dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#CBD5E1] dark:hover:border-[#06B6D4] dark:hover:text-[#06B6D4]"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}

          {isSafeHttpUrl(portfolio.youtubeUrl) && (
            <a
              href={toSafeExternalUrl(portfolio.youtubeUrl!)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs font-medium text-[#334155] transition-colors hover:border-[#2563EB] hover:text-[#2563EB] dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#CBD5E1] dark:hover:border-[#06B6D4] dark:hover:text-[#06B6D4]"
            >
              <span>YouTube (@AIMultiNexa)</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}

          {isSafeHttpUrl(portfolio.instagramUrl) && (
            <a
              href={toSafeExternalUrl(portfolio.instagramUrl!)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs font-medium text-[#334155] transition-colors hover:border-[#2563EB] hover:text-[#2563EB] dark:border-[#334155] dark:bg-[#0F172A] dark:text-[#CBD5E1] dark:hover:border-[#06B6D4] dark:hover:text-[#06B6D4]"
            >
              <span>Instagram (@aimultinexa)</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
        </div>
      </motion.div>
    </section>
  );
}
