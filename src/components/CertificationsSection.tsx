import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Award, Calendar, Eye, ShieldCheck, Trophy, X } from 'lucide-react';
import type { CertificationItem, PortfolioData } from '../types/portfolio';
import { isSafeHttpUrl, toSafeExternalUrl } from '../data/harivasanResume';

interface CertificationsSectionProps {
  portfolio: PortfolioData;
}

interface PreviewCertModalData extends CertificationItem {
  badgeImageUrl?: string;
}

const GOOGLE_CLOUD_BADGE_IMG = '/assets/images/google-cloud-badge.webp';

export function CertificationsSection({ portfolio }: CertificationsSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [selectedCert, setSelectedCert] = useState<PreviewCertModalData | null>(null);

  useEffect(() => {
    if (!selectedCert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedCert(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedCert]);

  const linkedinPostsUrl = isSafeHttpUrl(portfolio.linkedinUrl)
    ? `${toSafeExternalUrl(portfolio.linkedinUrl).replace(/\/+$/, '')}/recent-activity/all/`
    : '';

  return (
    <section
      id="certifications"
      className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:py-16"
    >
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[#E2E8F0] pb-4">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
            Certifications &amp; Achievements
          </h2>
          <p className="mt-1 text-sm text-[#475569]">
            Verified technical workshops, training programs, and conference participation. Click any
            certificate or badge to inspect details.
          </p>
        </div>

        {linkedinPostsUrl && (
          <a
            href={linkedinPostsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F172A] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1E293B] whitespace-nowrap shrink-0"
          >
            <span>View LinkedIn Certificate Posts</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
          </a>
        )}
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Certifications Grid */}
        <div className="lg:col-span-8">
          <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-[#111827] dark:text-white">
            <Award className="h-4 w-4 text-[#2563EB] dark:text-[#06B6D4]" aria-hidden="true" />
            <span>Certifications</span>
          </div>

          {portfolio.certifications.length === 0 ? (
            <div className="surface-card rounded-xl p-6 text-sm text-[#64748B] dark:text-[#94A3B8]">
              No certifications listed.
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {portfolio.certifications.map((cert, idx) => (
                <motion.article
                  key={`${cert.title}-${idx}`}
                  initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                  className="surface-card surface-card-hover group flex flex-col justify-between rounded-xl p-5"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedCert(cert)}
                    className="flex flex-1 flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                  >
                    <div className="flex w-full items-start justify-between gap-2">
                      <span className="font-mono text-xs font-medium text-[#2563EB] dark:text-[#06B6D4]">
                        {cert.issuer}
                      </span>
                      <span className="font-mono text-xs text-[#64748B] dark:text-[#94A3B8] tabular-nums shrink-0">
                        {cert.date}
                      </span>
                    </div>

                    <h3 className="font-display mt-2 text-base font-bold text-[#111827] transition-colors group-hover:text-[#2563EB] dark:text-white dark:group-hover:text-[#06B6D4]">
                      {cert.title}
                    </h3>

                    {cert.details && cert.details !== 'Unavailable' && (
                      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
                        {cert.details}
                      </p>
                    )}

                    <div className="mt-4 flex w-full items-center justify-between border-t border-[#E2E8F0] pt-3 text-xs dark:border-[#1E293B]">
                      <span className="inline-flex items-center gap-1.5 font-medium text-[#2563EB] dark:text-[#06B6D4]">
                        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Preview Certificate</span>
                      </span>
                      {cert.credentialId && (
                        <span className="font-mono text-[#64748B] dark:text-[#94A3B8] truncate max-w-[120px]">
                          {cert.credentialId}
                        </span>
                      )}
                    </div>
                  </button>

                  {isSafeHttpUrl(cert.verificationUrl) && (
                    <div className="mt-2 flex justify-end">
                      <a
                        href={toSafeExternalUrl(cert.verificationUrl)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#06B6D4] hover:underline"
                      >
                        <span>Verify Credential</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  )}
                </motion.article>
              ))}
            </div>
          )}
        </div>

        {/* Achievements + Google Cloud Badge Showcase */}
        <aside className="lg:col-span-4 space-y-4">
          <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-[#111827] dark:text-white">
            <Trophy className="h-4 w-4 text-[#2563EB] dark:text-[#06B6D4]" aria-hidden="true" />
            <span>Achievements &amp; Badges</span>
          </div>

          {/* Google Cloud Badge Card */}
          <motion.button
            type="button"
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            whileHover={prefersReducedMotion ? undefined : { y: -3 }}
            transition={{ duration: 0.35 }}
            onClick={() =>
              setSelectedCert({
                title: 'Google Cloud Technical Series — AI Agents Edition',
                issuer: 'Google Cloud',
                date: '07 Aug 2025',
                credentialId: '',
                verificationUrl: '',
                details:
                  'Completed 3 hands-on labs and earned the Cloud Technical Series badge, demonstrating practical exposure to Google Cloud and Agentic AI technologies.',
                badgeImageUrl: GOOGLE_CLOUD_BADGE_IMG,
              })
            }
            className="surface-card surface-card-hover group flex w-full items-center gap-4 rounded-2xl p-4 text-left"
          >
            <div className="h-20 w-20 shrink-0 overflow-hidden rounded-full border border-[#E2E8F0] bg-white p-0.5 shadow-sm">
              <img
                src={GOOGLE_CLOUD_BADGE_IMG}
                alt="Google Cloud Technical Series AI Agents Edition badge earned by Harivasan K"
                width={80}
                height={80}
                loading="lazy"
                decoding="async"
                className="h-full w-full rounded-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="min-w-0 flex-1">
              <div className="font-mono text-[11px] font-semibold text-[#2563EB] dark:text-[#06B6D4]">
                Google Cloud · 07 Aug 2025
              </div>
              <div className="font-display mt-0.5 text-sm font-bold text-[#111827] dark:text-white">
                Cloud Technical Series
              </div>
              <div className="mt-0.5 text-xs text-[#64748B] dark:text-[#94A3B8]">
                AI Agents Edition Badge · Click to enlarge
              </div>
            </div>
          </motion.button>

          <motion.div
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="surface-card rounded-2xl p-6"
          >
            {portfolio.achievements.length === 0 ? (
              <p className="text-sm text-[#64748B] dark:text-[#94A3B8]">No achievements listed.</p>
            ) : (
              <ul className="divide-y divide-[#E2E8F0] text-sm leading-relaxed text-[#334155] dark:divide-[#1E293B] dark:text-[#CBD5E1]">
                {portfolio.achievements.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 py-3.5 first:pt-0 last:pb-0">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB] dark:bg-[#06B6D4]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
          </motion.div>
        </aside>
      </div>

      {/* Certificate / Badge Preview Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={prefersReducedMotion ? undefined : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0 }}
            transition={{ duration: 0.18 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="certificate-modal-title"
            onClick={(e) => {
              if (e.target === e.currentTarget) setSelectedCert(null);
            }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/60 px-4 py-6 backdrop-blur-xs"
          >
            <motion.div
              initial={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-lg overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-2xl dark:border-[#1E293B] dark:bg-[#111827]"
            >
              {/* Modal Top Bar */}
              <div className="flex items-center justify-between border-b border-[#E2E8F0] bg-[#F8FAFC] px-5 py-3.5 dark:border-[#1E293B] dark:bg-[#0F172A]">
                <div className="flex items-center gap-2 font-mono text-xs text-[#2563EB] dark:text-[#06B6D4]">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  <span>Verified Resume Credential</span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  aria-label="Close certificate preview"
                  className="rounded-lg p-1.5 text-[#64748B] transition-colors hover:bg-[#E2E8F0]/60 hover:text-[#111827] dark:text-[#94A3B8] dark:hover:bg-[#1E293B] dark:hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Certificate Card Body */}
              <div className="p-6 sm:p-7">
                <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 dark:border-[#1E293B] dark:bg-[#090D16]">
                  {selectedCert.badgeImageUrl && (
                    <div className="mb-4 flex justify-center">
                      <img
                        src={selectedCert.badgeImageUrl}
                        alt={selectedCert.title}
                        width={176}
                        height={176}
                        decoding="async"
                        className="h-44 w-44 rounded-full border border-[#E2E8F0] bg-white object-cover shadow-md"
                      />
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-mono font-semibold text-[#2563EB] dark:text-[#06B6D4]">
                      {selectedCert.issuer}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[#64748B] dark:text-[#94A3B8] tabular-nums">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      {selectedCert.date}
                    </span>
                  </div>

                  <h3
                    id="certificate-modal-title"
                    className="font-display mt-3 text-xl font-bold text-[#111827] dark:text-white"
                  >
                    {selectedCert.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#334155] dark:text-[#CBD5E1]">
                    Awarded to <span className="font-semibold">{portfolio.name}</span>.{' '}
                    {selectedCert.details && selectedCert.details !== 'Unavailable'
                      ? selectedCert.details
                      : 'Completed and recorded in verified portfolio resume documentation.'}
                  </p>

                  {selectedCert.credentialId && (
                    <div className="mt-4 border-t border-[#E2E8F0] pt-3 font-mono text-xs text-[#64748B] dark:border-[#1E293B] dark:text-[#94A3B8]">
                      Credential ID: {selectedCert.credentialId}
                    </div>
                  )}
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                  {isSafeHttpUrl(selectedCert.verificationUrl) ? (
                    <a
                      href={toSafeExternalUrl(selectedCert.verificationUrl)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
                    >
                      <span>Open Verification Link</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : linkedinPostsUrl ? (
                    <a
                      href={linkedinPostsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F172A] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1E293B]"
                    >
                      <span>View LinkedIn Certificate Posts</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="font-mono text-xs text-[#64748B]">
                      Source: Verified Resume Record
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={() => setSelectedCert(null)}
                    className="rounded-lg border border-[#E2E8F0] bg-white px-4 py-2 text-xs font-medium text-[#334155] transition-colors hover:border-[#2563EB] hover:text-[#2563EB]"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
