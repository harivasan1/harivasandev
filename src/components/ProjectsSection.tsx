import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, ArrowUpRight, FileText, Search } from 'lucide-react';
import type { PortfolioData } from '../types/portfolio';
import {
  isSafeAssetOrHttpUrl,
  isSafeHttpUrl,
  toSafeAssetOrExternalUrl,
  toSafeExternalUrl,
} from '../data/harivasanResume';
import { ProjectVisualPreview } from './ProjectVisualPreview';

interface ProjectsSectionProps {
  portfolio: PortfolioData;
  embedded?: boolean;
}

const FILTER_OPTIONS = [
  'All Projects',
  'Full Stack Development',
  'Frontend Development',
  'Backend Development',
  'AI / Machine Learning',
  'Other Projects',
];

export function ProjectsSection({ portfolio, embedded = false }: ProjectsSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<string>('All Projects');
  const [query, setQuery] = useState<string>('');

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return portfolio.projects.filter((project) => {
      const catMatch =
        selectedCategory === 'All Projects' || project.category === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        project.title.toLowerCase().includes(q) ||
        project.shortDescription.toLowerCase().includes(q) ||
        project.techStack.some((t) => t.toLowerCase().includes(q)) ||
        project.highlights.some((h) => h.toLowerCase().includes(q))
      );
    });
  }, [portfolio.projects, selectedCategory, query]);

  return (
    <section
      id="projects"
      className={embedded ? 'w-full' : 'mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:py-16'}
    >
      <div className="mb-6 flex flex-col gap-4 border-b border-[#E2E8F0] pb-5 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
            Featured Projects
          </h2>
          <p className="mt-1 text-sm text-[#475569]">
            Verified academic and engineering projects with architectural summaries and source links.
          </p>
        </div>

        <div className="relative w-full md:w-64">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#64748B]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects or stack..."
            aria-label="Search featured projects"
            className="w-full rounded-lg border border-[#E2E8F0] bg-white py-2 pr-3 pl-9 text-sm text-[#0F172A] placeholder:text-[#64748B] focus:border-[#2563EB] focus:outline-none"
          />
        </div>
      </div>

      {/* Category Filter Bar */}
      <div
        className="mb-6 flex flex-wrap items-center gap-1.5"
        role="tablist"
        aria-label="Filter projects by category"
      >
        {FILTER_OPTIONS.map((option) => {
          const active = selectedCategory === option;
          return (
            <button
              key={option}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(option)}
              className={`relative rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                active
                  ? 'text-white'
                  : 'border border-[#E2E8F0] bg-white text-[#334155] hover:border-[#2563EB]/50 hover:text-[#2563EB]'
              }`}
            >
              {active && (
                <motion.span
                  layoutId={prefersReducedMotion ? undefined : 'projectsTabIndicator'}
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  aria-hidden="true"
                  className="absolute inset-0 rounded-lg bg-[#2563EB]"
                />
              )}
              <span className="relative z-10">{option}</span>
            </button>
          );
        })}
      </div>

      {filteredProjects.length === 0 ? (
        <div className="surface-card rounded-2xl p-8 text-center">
          <p className="text-sm text-[#475569]">
            No projects matched your current filter or search query.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All Projects');
              setQuery('');
            }}
            className="mt-4 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2 text-xs font-medium text-[#0F172A] hover:border-[#2563EB]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div
          className={
            embedded ? 'grid gap-5 sm:grid-cols-2' : 'grid gap-6 md:grid-cols-2 lg:grid-cols-3'
          }
        >
          {filteredProjects.map((project, idx) => (
            <motion.article
              key={project.slug}
              layout={!prefersReducedMotion}
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.35, delay: idx * 0.06 }}
              whileHover={prefersReducedMotion ? undefined : { y: -4 }}
              className="group surface-card surface-card-hover flex flex-col justify-between rounded-2xl p-5"
            >
              <div>
                <div className="overflow-hidden rounded-xl">
                  <ProjectVisualPreview project={project} className="h-40 w-full" />
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 text-xs font-mono text-[#2563EB]">
                  <span>{project.category}</span>
                  <span className="text-[#64748B]">Verified</span>
                </div>

                <h3 className="font-display mt-2 text-lg font-bold text-[#0F172A]">
                  <Link
                    to={`/projects/${encodeURIComponent(project.slug)}`}
                    className="transition-colors hover:text-[#2563EB]"
                  >
                    {project.title}
                  </Link>
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                  {project.shortDescription || project.highlights[0]}
                </p>

                <div className="mt-4 border-t border-[#E2E8F0] pt-3">
                  <div className="font-mono text-xs leading-relaxed text-[#334155]">
                    {project.techStack.join(' · ')}
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#E2E8F0] pt-4">
                <Link
                  to={`/projects/${encodeURIComponent(project.slug)}`}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8] whitespace-nowrap shrink-0"
                >
                  <span>View Details</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>

                <div className="flex items-center gap-3">
                  {isSafeHttpUrl(project.githubUrl) && (
                    <a
                      href={toSafeExternalUrl(project.githubUrl)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#334155] hover:text-[#2563EB] whitespace-nowrap"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                  {isSafeHttpUrl(project.liveUrl) && (
                    <a
                      href={toSafeExternalUrl(project.liveUrl)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#334155] hover:text-[#2563EB] whitespace-nowrap"
                    >
                      <span>Live</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                  {isSafeAssetOrHttpUrl(project.docsUrl) && (
                    <a
                      href={toSafeAssetOrExternalUrl(project.docsUrl!)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#334155] hover:text-[#2563EB] whitespace-nowrap"
                    >
                      <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Docs</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      )}
    </section>
  );
}
