import { useRef } from 'react';
import { motion, useReducedMotion, useScroll } from 'motion/react';
import { Briefcase, GraduationCap } from 'lucide-react';
import type { PortfolioData } from '../types/portfolio';

interface EducationExperienceSectionProps {
  portfolio: PortfolioData;
}

export function EducationExperienceSection({ portfolio }: EducationExperienceSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const timelineRef = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 85%', 'end 65%'],
  });

  const visibleEducation = portfolio.education.filter((edu) =>
    /mca|bca|master|bachelor|postgraduate|undergraduate/i.test(
      `${edu.degree} ${edu.universityOrBoard}`
    )
  );

  return (
    <section
      id="education"
      className="border-y border-[#E2E8F0] bg-white py-14 transition-colors dark:border-[#1E293B] dark:bg-[#0D1322] lg:py-16"
    >
      <div ref={timelineRef} className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="mb-8 border-b border-[#E2E8F0] pb-4 dark:border-[#1E293B]">
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#111827] dark:text-white sm:text-3xl">
            Education &amp; Experience
          </h2>
          <p className="mt-1 text-sm text-[#64748B] dark:text-[#94A3B8]">
            Scroll-drawn academic timeline and verified industrial training experience.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Animated Vertical Education Timeline */}
          <div className="surface-card rounded-2xl bg-[#F8FAFC]/70 p-6 dark:bg-[#111827] sm:p-8 lg:col-span-7">
            <div className="flex items-center gap-2.5 text-[#2563EB] dark:text-[#06B6D4]">
              <GraduationCap className="h-5 w-5" aria-hidden="true" />
              <h3 className="font-display text-lg font-semibold text-[#111827] dark:text-white">
                Academic Timeline
              </h3>
            </div>

            {visibleEducation.length === 0 ? (
              <p className="mt-4 text-sm text-[#64748B] dark:text-[#94A3B8]">
                No educational entries listed.
              </p>
            ) : (
              <div className="relative mt-6 pl-6">
                {/* Base Timeline Track */}
                <div
                  aria-hidden="true"
                  className="absolute top-1.5 bottom-1.5 left-1.5 w-0.5 bg-[#E2E8F0] dark:bg-[#1E293B]"
                />
                {/* Scroll-Drawn Progress Line */}
                <motion.div
                  aria-hidden="true"
                  style={{ scaleY: prefersReducedMotion ? 1 : scrollYProgress }}
                  className="absolute top-1.5 bottom-1.5 left-1.5 w-0.5 origin-top bg-gradient-to-b from-[#2563EB] to-[#06B6D4]"
                />

                <ol className="space-y-6">
                  {visibleEducation.map((edu, index) => {
                    const isPg = index === 0;
                    return (
                      <motion.li
                        key={`${edu.degree}-${index}`}
                        initial={prefersReducedMotion ? undefined : { opacity: 0, x: 14 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, amount: 0.25 }}
                        transition={{ duration: 0.35, delay: index * 0.07 }}
                        className="relative border-b border-[#E2E8F0] pb-5 last:border-b-0 last:pb-0 dark:border-[#1E293B]"
                      >
                        <span
                          aria-hidden="true"
                          className="absolute top-1.5 -left-[22px] h-2.5 w-2.5 rounded-full border-2 border-[#2563EB] bg-white dark:border-[#06B6D4] dark:bg-[#111827]"
                        />

                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h4 className="font-display text-base font-bold text-[#111827] dark:text-white">
                            {edu.degree}
                          </h4>
                        </div>

                        {isPg && edu.universityOrBoard && edu.universityOrBoard !== 'Unavailable' && (
                          <div className="mt-1.5 flex flex-wrap items-center gap-2 text-sm text-[#64748B] dark:text-[#94A3B8]">
                            <span>{edu.universityOrBoard}</span>
                          </div>
                        )}
                      </motion.li>
                    );
                  })}
                </ol>
              </div>
            )}
          </div>

          {/* Industrial Training & Internships */}
          <div
            id="experience"
            className="surface-card rounded-2xl bg-white p-6 dark:bg-[#111827] sm:p-8 lg:col-span-5"
          >
            <div className="flex items-center gap-2.5 text-[#2563EB] dark:text-[#06B6D4]">
              <Briefcase className="h-5 w-5" aria-hidden="true" />
              <h3 className="font-display text-lg font-semibold text-[#111827] dark:text-white">
                Internships &amp; Training
              </h3>
            </div>

            {portfolio.internships.length === 0 ? (
              <p className="mt-4 text-sm text-[#64748B] dark:text-[#94A3B8]">
                No formal employment listed. See Featured Projects and Technical Learning for
                practical experience.
              </p>
            ) : (
              <div className="mt-6 space-y-6">
                {portfolio.internships.map((intern, idx) => (
                  <motion.article
                    key={`${intern.organization}-${idx}`}
                    initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.35, delay: idx * 0.08 }}
                    className="border-b border-[#E2E8F0] pb-5 last:border-b-0 last:pb-0 dark:border-[#1E293B]"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="font-display text-base font-bold text-[#111827] dark:text-white">
                        {intern.role}
                      </h4>
                      <span className="font-mono text-xs font-medium text-[#2563EB] dark:text-[#06B6D4] tabular-nums">
                        {intern.period}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-medium text-[#334155] dark:text-[#CBD5E1]">
                      {intern.organization}
                    </p>
                    {intern.projectTitle && intern.projectTitle !== 'Unavailable' && (
                      <p className="mt-2 text-xs font-medium text-[#06B6D4]">
                        Project: {intern.projectTitle}
                      </p>
                    )}
                    {intern.technologies && intern.technologies.length > 0 && (
                      <p className="mt-1.5 font-mono text-[11px] text-[#64748B] dark:text-[#94A3B8]">
                        {intern.technologies.join(' · ')}
                      </p>
                    )}
                    <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
                      {intern.highlights.map((bullet, bIdx) => (
                        <li key={bIdx}>• {bullet}</li>
                      ))}
                    </ul>
                  </motion.article>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
