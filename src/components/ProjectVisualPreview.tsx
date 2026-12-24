import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import type { ProjectItem } from '../types/portfolio';

interface ProjectVisualPreviewProps {
  project: ProjectItem;
  className?: string;
}

export function ProjectVisualPreview({
  project,
  className = 'h-44 w-full',
}: ProjectVisualPreviewProps) {
  const prefersReducedMotion = useReducedMotion();
  const [imgFailed, setImgFailed] = useState(false);

  if (project.screenshotUrl && !imgFailed) {
    return (
      <div
        className={`overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#F1F5F9] dark:border-[#1E293B] dark:bg-[#0F172A] ${className}`}
      >
        <img
          src={project.screenshotUrl}
          alt={`${project.title} web application screenshot`}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
    );
  }

  const stackPreview = project.techStack.slice(0, 3).join(' / ');

  return (
    <div
      className={`relative flex flex-col justify-between overflow-hidden rounded-xl border border-[#E2E8F0] bg-gradient-to-br from-[#F8FAFC] via-[#FFFFFF] to-[#EEF2FF] p-4 transition-transform duration-300 group-hover:scale-[1.02] dark:border-[#1E293B] dark:from-[#0F172A] dark:via-[#111827] dark:to-[#1E1B4B]/40 ${className}`}
    >
      {!prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-6 bg-gradient-to-b from-transparent via-[#2563EB]/10 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 animate-tech-scan"
        />
      )}

      <div className="relative z-10 flex items-center justify-between border-b border-[#E2E8F0] pb-2 dark:border-[#1E293B]">
        <span className="font-mono text-[11px] font-medium text-[#2563EB] dark:text-[#06B6D4] truncate">
          {project.category}
        </span>
        <span className="font-mono text-[10px] text-[#64748B] dark:text-[#94A3B8] truncate max-w-[55%]">
          {stackPreview}
        </span>
      </div>

      <svg
        viewBox="0 0 320 96"
        className="relative z-10 my-auto h-20 w-full"
        role="img"
        aria-label={`${project.title} architecture schematic`}
      >
        <rect
          x="10"
          y="22"
          width="76"
          height="52"
          rx="8"
          fill="#FFFFFF"
          stroke="#CBD5E1"
          strokeWidth="1.5"
        />
        <line x1="22" y1="38" x2="72" y2="38" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" />
        <line x1="22" y1="50" x2="62" y2="50" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="22" y1="60" x2="54" y2="60" stroke="#CBD5E1" strokeWidth="1.5" strokeLinecap="round" />

        <path d="M86 48 H120" stroke="#CBD5E1" strokeWidth="1.5" />
        <path
          d="M86 48 H120"
          stroke="#06B6D4"
          strokeWidth="2"
          strokeDasharray="6 10"
          strokeLinecap="round"
          className={prefersReducedMotion ? undefined : 'animate-packet-flow'}
        />
        <circle cx="103" cy="48" r="3" fill="#06B6D4" />

        <rect
          x="120"
          y="16"
          width="82"
          height="64"
          rx="10"
          fill="#EEF2FF"
          stroke="#2563EB"
          strokeWidth="1.5"
        />
        <motion.circle
          cx="161"
          cy="42"
          r="13"
          fill="none"
          stroke="#06B6D4"
          strokeWidth="1"
          strokeDasharray="3 3"
          animate={prefersReducedMotion ? undefined : { rotate: 360 }}
          transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
          style={{ transformOrigin: '161px 42px' }}
        />
        <circle cx="161" cy="42" r="10" fill="#FFFFFF" stroke="#2563EB" strokeWidth="1.5" />
        <circle cx="161" cy="42" r="4" fill="#06B6D4" />
        <line x1="138" y1="64" x2="184" y2="64" stroke="#2563EB" strokeWidth="1.5" strokeLinecap="round" />

        <path d="M202 48 H234" stroke="#CBD5E1" strokeWidth="1.5" />
        <path
          d="M202 48 H234"
          stroke="#06B6D4"
          strokeWidth="2"
          strokeDasharray="6 10"
          strokeLinecap="round"
          className={prefersReducedMotion ? undefined : 'animate-packet-flow'}
        />
        <circle cx="218" cy="48" r="3" fill="#06B6D4" />

        <rect
          x="234"
          y="22"
          width="76"
          height="52"
          rx="8"
          fill="#FFFFFF"
          stroke="#CBD5E1"
          strokeWidth="1.5"
        />
        <line x1="246" y1="38" x2="294" y2="38" stroke="#111827" strokeWidth="2" strokeLinecap="round" />
        <line x1="246" y1="50" x2="286" y2="50" stroke="#64748B" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="246" y1="60" x2="278" y2="60" stroke="#CBD5E1" strokeWidth="1.5" strokeLinecap="round" />
      </svg>

      <div className="relative z-10 flex items-center justify-between text-[11px] text-[#64748B] dark:text-[#94A3B8]">
        <span className="truncate font-medium text-[#334155] dark:text-[#CBD5E1]">
          {project.title}
        </span>
        <span className="font-mono text-[#2563EB] dark:text-[#06B6D4] shrink-0">Spec</span>
      </div>
    </div>
  );
}
