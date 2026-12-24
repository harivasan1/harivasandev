import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowLeft, ArrowUpRight, CheckCircle2, FileText, Layers } from 'lucide-react';
import { usePortfolio } from '../contexts/PortfolioContext';
import {
  isSafeAssetOrHttpUrl,
  isSafeHttpUrl,
  toSafeAssetOrExternalUrl,
  toSafeExternalUrl,
} from '../data/harivasanResume';
import { ProjectVisualPreview } from '../components/ProjectVisualPreview';
import { ModuleTechBanner } from '../components/ModuleTechBanner';
import { SITE_URL, usePageSeo } from '../utils/seo';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { portfolio } = usePortfolio();
  const prefersReducedMotion = useReducedMotion();

  const project = portfolio.projects.find((p) => p.slug === slug);

  usePageSeo(
    project
      ? {
          title: `${project.title} — Project by Harivasan K`,
          description: project.shortDescription,
          path: `/projects/${project.slug}`,
          ogType: 'article',
          jsonLd: {
            '@context': 'https://schema.org',
            '@graph': [
              {
                '@type': 'BreadcrumbList',
                itemListElement: [
                  { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
                  { '@type': 'ListItem', position: 2, name: 'Projects', item: `${SITE_URL}/projects` },
                  {
                    '@type': 'ListItem',
                    position: 3,
                    name: project.title,
                    item: `${SITE_URL}/projects/${project.slug}`,
                  },
                ],
              },
              {
                '@type': project.githubUrl ? 'SoftwareSourceCode' : 'CreativeWork',
                name: project.title,
                description: project.shortDescription,
                url: `${SITE_URL}/projects/${project.slug}`,
                author: {
                  '@id': `${SITE_URL}/#person`,
                },
                keywords: project.techStack.join(', '),
                ...(project.githubUrl ? { codeRepository: project.githubUrl } : {}),
                ...(project.liveUrl ? { sameAs: project.liveUrl } : {}),
              },
            ],
          },
        }
      : {
          title: 'Project Not Found — Harivasan K',
          description: 'The requested project page does not exist on Harivasan K’s developer portfolio.',
          path: slug ? `/projects/${slug}` : '/projects',
          robots: 'noindex, follow',
        }
  );

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!project) {
    return (
      <div className="mx-auto max-w-[900px] px-4 py-20 text-center sm:px-6">
        <h1 className="font-display text-3xl font-bold text-[#0F172A]">
          Project Not Found
        </h1>
        <p className="mt-3 text-sm text-[#475569]">
          The requested project page does not exist in the current published portfolio.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Portfolio</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-[75vh]">
      <ModuleTechBanner current={project.title} subtitle={project.category} />

      <div className="mx-auto max-w-[1040px] px-4 py-10 sm:px-6 lg:py-12">
        {/* Header */}
        <motion.div
          initial={prefersReducedMotion ? undefined : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="surface-card rounded-2xl p-6 sm:p-10"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="font-mono text-xs font-medium text-[#2563EB]">
                {project.category}
              </div>
              <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
                {project.title}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {isSafeHttpUrl(project.githubUrl) && (
                <a
                  href={toSafeExternalUrl(project.githubUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F172A] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1E293B]"
                >
                  <span>GitHub Source Code</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
                </a>
              )}
              {isSafeHttpUrl(project.liveUrl) && (
                <a
                  href={toSafeExternalUrl(project.liveUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1D4ED8]"
                >
                  <span>Live Deployment</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              )}
            {isSafeAssetOrHttpUrl(project.docsUrl) && (
              <a
                href={toSafeAssetOrExternalUrl(project.docsUrl!)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2 text-xs font-semibold text-[#0F172A] hover:border-[#2563EB] hover:text-[#2563EB]"
              >
                <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Technical Docs (PDF)</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#334155] dark:text-[#CBD5E1]">
          {project.shortDescription}
        </p>

        <div className="mt-6">
          <ProjectVisualPreview project={project} className="h-64 w-full sm:h-80" />
        </div>

        {/* Problem & Solution */}
        <div className="mt-8 grid gap-6 border-t border-[#E2E8F0] pt-8 dark:border-[#1E293B] md:grid-cols-2">
          <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 dark:border-[#1E293B] dark:bg-[#090D16]">
            <h2 className="font-display text-sm font-bold text-[#111827] dark:text-white">
              Problem Statement
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
              {project.problemStatement || 'Unavailable'}
            </p>
          </div>
          <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 dark:border-[#1E293B] dark:bg-[#090D16]">
            <h2 className="font-display text-sm font-bold text-[#111827] dark:text-white">
              Solution
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
              {project.solution || 'Unavailable'}
            </p>
          </div>
        </div>

        {/* Architecture & Contribution */}
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-[#E2E8F0] bg-white p-5 dark:border-[#1E293B] dark:bg-[#0F172A]">
            <div className="flex items-center gap-2 text-sm font-bold text-[#0F172A]">
              <Layers className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
              <h2>Architecture</h2>
            </div>
            <p className="mt-2 font-mono text-xs leading-relaxed text-[#334155] dark:text-[#CBD5E1]">
              {project.architecture || 'Unavailable'}
            </p>
          </div>

          <div className="rounded-xl border border-[#E2E8F0] bg-white p-5 dark:border-[#1E293B] dark:bg-[#0F172A]">
            <h2 className="font-display text-sm font-bold text-[#111827] dark:text-white">
              My Contribution
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
              {project.contribution || 'Unavailable'}
            </p>
          </div>
        </div>

        {/* Tech Stack & Key Functionalities */}
        <div className="mt-8 grid gap-8 border-t border-[#E2E8F0] pt-8 dark:border-[#1E293B] md:grid-cols-12">
          <div className="md:col-span-5">
            <h2 className="font-display text-base font-bold text-[#111827] dark:text-white">
              Technology Stack
            </h2>
            <ul className="mt-3 divide-y divide-[#E2E8F0] rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-4 dark:divide-[#1E293B] dark:border-[#1E293B] dark:bg-[#090D16]">
              {project.techStack.map((tech) => (
                <li
                  key={tech}
                  className="py-2.5 font-mono text-xs font-medium text-[#111827] dark:text-[#E2E8F0]"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-7">
            <h2 className="font-display text-base font-bold text-[#111827] dark:text-white">
              Key Functionalities
            </h2>
            <ul className="mt-3 space-y-3">
              {project.highlights.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[#334155] dark:text-[#CBD5E1]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-[#E2E8F0] pt-6">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Return to All Projects</span>
          </Link>
        </div>
      </motion.div>
      </div>
    </div>
  );
}
