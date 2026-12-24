import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  Brain,
  FolderGit2,
  Layers,
  Network,
  Server,
} from 'lucide-react';
import type { PortfolioData, ProjectItem } from '../types/portfolio';

interface MindMapSectionProps {
  portfolio: PortfolioData;
  repoCount?: number | null;
}

interface ProjectNode {
  slug: string;
  project: ProjectItem;
  accent: string;
  icon: typeof FolderGit2;
}

const DESKTOP_PATHS: Array<{ index: number; d: string; delay: number }> = [
  { index: 0, d: 'M 400 200 C 295 200, 260 95, 195 95', delay: 0.08 },
  { index: 1, d: 'M 400 200 C 505 200, 540 95, 605 95', delay: 0.16 },
  { index: 2, d: 'M 400 200 C 295 200, 260 305, 195 305', delay: 0.24 },
  { index: 3, d: 'M 400 200 C 505 200, 540 305, 605 305', delay: 0.32 },
];

function getProjectIcon(category: string) {
  const lower = category.toLowerCase();
  if (lower.includes('ai') || lower.includes('machine')) return Brain;
  if (lower.includes('backend')) return Server;
  if (lower.includes('full stack')) return Layers;
  return FolderGit2;
}

export function MindMapSection({ portfolio }: MindMapSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  const projectNodes = useMemo<ProjectNode[]>(() => {
    const accents = ['#2563EB', '#0284C7', '#2563EB', '#0284C7'];
    return portfolio.projects.slice(0, 4).map((project, idx) => ({
      slug: project.slug,
      project,
      accent: accents[idx % accents.length],
      icon: getProjectIcon(project.category),
    }));
  }, [portfolio.projects]);

  const [activeIndex, setActiveIndex] = useState(0);
  const selected = projectNodes[activeIndex] ?? projectNodes[0];

  const renderProjectButton = (node: ProjectNode, index: number) => {
    const Icon = node.icon;
    const isActive = activeIndex === index;

    return (
      <motion.button
        key={node.slug}
        type="button"
        onClick={() => setActiveIndex(index)}
        initial={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.94 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.35, delay: index * 0.07 }}
        whileHover={prefersReducedMotion ? undefined : { y: -4, scale: 1.015 }}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.985 }}
        className={`group relative w-full rounded-2xl border p-4 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
          isActive
            ? 'border-[#2563EB] bg-white shadow-lg ring-2 ring-[#2563EB]/20'
            : 'border-[#E2E8F0] bg-white/90 hover:border-[#2563EB]/50 hover:shadow-md'
        }`}
      >
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <span
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-white transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-3"
              style={{ backgroundColor: node.accent }}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <div className="font-display truncate text-sm font-bold text-[#0F172A]">
                {node.project.title}
              </div>
              <div className="font-mono text-[11px] text-[#64748B]">
                {node.project.category}
              </div>
            </div>
          </div>
          <span
            className={`font-mono text-[10px] font-semibold uppercase shrink-0 ${
              isActive ? 'text-[#2563EB]' : 'text-[#94A3B8]'
            }`}
          >
            {isActive ? 'Active' : 'View'}
          </span>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {node.project.techStack.slice(0, 3).map((tech) => (
            <span
              key={tech}
              className="truncate max-w-[140px] rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 font-mono text-[11px] text-[#334155]"
            >
              {tech}
            </span>
          ))}
        </div>
      </motion.button>
    );
  };

  if (!selected) return null;

  return (
    <section
      id="mindmap"
      className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:py-16"
    >
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[#E2E8F0] pb-4">
        <div>
          <div className="flex items-center gap-2 font-mono text-xs font-medium text-[#2563EB]">
            <Network className="h-4 w-4" aria-hidden="true" />
            <span>Featured Projects Map</span>
          </div>
          <h2 className="font-display mt-1 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
            Project Architecture Map
          </h2>
          <p className="mt-1 text-sm text-[#475569]">
            Select any of the four featured projects to preview highlights or jump straight into its
            details.
          </p>
        </div>

        <Link
          to="/projects"
          className="group inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8] whitespace-nowrap shrink-0"
        >
          <span>View All Projects</span>
          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>
      </div>

      {/* Interactive Mind Map Canvas */}
      <div className="surface-card coder-grid relative overflow-hidden rounded-2xl p-5 sm:p-8">
        {/* Desktop Hub-and-Spoke Visual Map */}
        <div className="relative hidden md:block">
          {/* Animated Curved SVG Connectors */}
          <svg
            viewBox="0 0 800 400"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
          >
            <defs>
              <linearGradient id="mindmapGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#2563EB" />
                <stop offset="100%" stopColor="#0284C7" />
              </linearGradient>
            </defs>

            {DESKTOP_PATHS.map((p) => {
              const isSelected = activeIndex === p.index;
              return (
                <g key={p.index}>
                  <path
                    d={p.d}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="text-[#CBD5E1]"
                  />
                  <motion.path
                    d={p.d}
                    fill="none"
                    stroke="url(#mindmapGrad)"
                    strokeWidth={isSelected ? 3.5 : 2}
                    strokeLinecap="round"
                    initial={prefersReducedMotion ? undefined : { pathLength: 0, opacity: 0 }}
                    whileInView={{ pathLength: 1, opacity: isSelected ? 1 : 0.45 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.7, delay: p.delay, ease: [0.16, 1, 0.3, 1] }}
                  />
                  {!prefersReducedMotion && (
                    <path
                      d={p.d}
                      fill="none"
                      stroke={isSelected ? '#22D3EE' : '#38BDF8'}
                      strokeWidth={isSelected ? '2.8' : '1.6'}
                      strokeLinecap="round"
                      strokeDasharray={isSelected ? '7 25' : '4 28'}
                      className={
                        isSelected
                          ? 'animate-packet-flow opacity-95'
                          : 'animate-packet-flow-slow opacity-50'
                      }
                    />
                  )}
                </g>
              );
            })}
          </svg>

          {/* 3-Column Mind Map Grid */}
          <div className="relative z-10 grid min-h-[380px] grid-cols-12 items-center gap-6">
            {/* Left Project Buttons (0 & 2) */}
            <div className="col-span-4 flex flex-col justify-between gap-12">
              {projectNodes[0] && renderProjectButton(projectNodes[0], 0)}
              {projectNodes[2] && renderProjectButton(projectNodes[2], 2)}
            </div>

            {/* Central Root Node with Profile Picture */}
            <div className="col-span-4 flex justify-center">
              <motion.div
                initial={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.88 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="relative flex flex-col items-center rounded-2xl border-2 border-[#2563EB]/50 bg-white px-6 py-5 text-center shadow-xl"
              >
                <div className="relative flex items-center justify-center">
                  {!prefersReducedMotion && (
                    <>
                      <div
                        aria-hidden="true"
                        className="animate-hub-ping pointer-events-none absolute -inset-1 rounded-full border border-[#2563EB]/45"
                      />
                      <div
                        aria-hidden="true"
                        className="animate-hub-ping-delayed pointer-events-none absolute -inset-1 rounded-full border border-[#38BDF8]/45"
                      />
                      <div
                        aria-hidden="true"
                        className="animate-orbit-slow pointer-events-none absolute -inset-2 rounded-full border border-dashed border-[#0284C7]/55"
                      />
                    </>
                  )}
                  <div className="relative h-20 w-20 overflow-hidden rounded-full border-2 border-[#2563EB] bg-[#EFF6FF] p-0.5">
                    <img
                      src="/assets/images/harivasan-k-avatar.webp"
                      alt={`${portfolio.name} — Full-Stack and AI Developer`}
                      width={80}
                      height={80}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full rounded-full object-cover object-top"
                    />
                  </div>
                </div>
                <div className="font-display mt-3 text-base font-bold text-[#0F172A]">
                  {portfolio.name}
                </div>
                <div className="mt-0.5 font-mono text-[11px] text-[#2563EB]">
                  Full-Stack &amp; AI Developer
                </div>
              </motion.div>
            </div>

            {/* Right Project Buttons (1 & 3) */}
            <div className="col-span-4 flex flex-col justify-between gap-12">
              {projectNodes[1] && renderProjectButton(projectNodes[1], 1)}
              {projectNodes[3] && renderProjectButton(projectNodes[3], 3)}
            </div>
          </div>
        </div>

        {/* Mobile Vertical Tree View */}
        <div className="space-y-4 md:hidden">
          <div className="flex items-center gap-3 rounded-2xl border border-[#2563EB]/40 bg-white p-4 shadow-sm">
            <img
              src="/assets/images/harivasan-k-avatar.webp"
              alt={`${portfolio.name} — Full-Stack and AI Developer`}
              width={56}
              height={56}
              loading="lazy"
              decoding="async"
              className="h-14 w-14 shrink-0 rounded-full border-2 border-[#2563EB] object-cover object-top"
            />
            <div>
              <div className="font-display text-base font-bold text-[#0F172A]">
                {portfolio.name}
              </div>
              <div className="font-mono text-xs text-[#2563EB]">
                Featured Projects
              </div>
            </div>
          </div>

          <div className="relative space-y-3 pl-5">
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-1.5 w-0.5 bg-gradient-to-b from-[#2563EB] to-[#0284C7]"
            />
            {projectNodes.map((node, idx) => renderProjectButton(node, idx))}
          </div>
        </div>

        {/* Expanded Active Project Details Panel */}
        <div className="mt-8 border-t border-[#E2E8F0] pt-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={selected.slug}
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-xl border border-[#E2E8F0] bg-white p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="max-w-2xl">
                  <div className="flex items-center gap-2 font-mono text-xs font-medium text-[#2563EB]">
                    <span
                      className="inline-block h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: selected.accent }}
                      aria-hidden="true"
                    />
                    <span>{selected.project.category}</span>
                  </div>
                  <h3 className="font-display mt-1.5 text-lg font-bold text-[#0F172A] sm:text-xl">
                    {selected.project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                    {selected.project.shortDescription}
                  </p>
                </div>

                <Link
                  to={`/projects/${encodeURIComponent(selected.slug)}`}
                  className="group relative inline-flex items-center gap-1.5 overflow-hidden rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white transition-all hover:bg-[#1D4ED8] hover:shadow-md hover:shadow-[#2563EB]/25 whitespace-nowrap shrink-0"
                >
                  {!prefersReducedMotion && (
                    <span
                      aria-hidden="true"
                      className="animate-btn-shimmer pointer-events-none absolute inset-y-0 left-0 w-1/2 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent"
                    />
                  )}
                  <span className="relative">Open Project</span>
                  <ArrowUpRight className="relative h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                </Link>
              </div>

              <div className="mt-4 flex flex-wrap gap-2 border-t border-[#E2E8F0] pt-4">
                {selected.project.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 font-mono text-xs text-[#334155]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
