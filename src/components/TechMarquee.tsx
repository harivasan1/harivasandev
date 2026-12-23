import { useReducedMotion } from 'motion/react';
import { Cpu } from 'lucide-react';

interface TechMarqueeProps {
  items: string[];
}

export function TechMarquee({ items }: TechMarqueeProps) {
  const prefersReducedMotion = useReducedMotion();
  const displayItems = items.slice(0, 14);
  const trackItems = [...displayItems, ...displayItems];

  return (
    <div
      aria-label="Core engineering technologies"
      className="relative overflow-hidden border-b border-[#E2E8F0] bg-white/80 py-3 dark:border-[#1E293B] dark:bg-[#0B1120]/80"
    >
      <div className="mx-auto flex max-w-[1200px] items-center gap-4 px-4 sm:px-6">
        <div className="hidden items-center gap-1.5 font-mono text-[11px] font-semibold text-[#2563EB] dark:text-[#06B6D4] sm:inline-flex whitespace-nowrap shrink-0">
          <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Core Stack</span>
        </div>

        <div className="relative flex-1 overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-white to-transparent dark:from-[#0B1120]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-white to-transparent dark:from-[#0B1120]"
          />

          {prefersReducedMotion ? (
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-[#334155] dark:text-[#CBD5E1]">
              {displayItems.map((tech, idx) => (
                <span key={tech} className="inline-flex items-center gap-4 whitespace-nowrap">
                  <span>{tech}</span>
                  {idx < displayItems.length - 1 && (
                    <span aria-hidden="true" className="text-[#CBD5E1] dark:text-[#334155]">
                      /
                    </span>
                  )}
                </span>
              ))}
            </div>
          ) : (
            <div className="animate-marquee-tech flex w-max items-center gap-6 hover:[animation-play-state:paused]">
              {trackItems.map((tech, idx) => (
                <span
                  key={`${tech}-${idx}`}
                  className="inline-flex items-center gap-6 font-mono text-xs font-medium text-[#334155] transition-colors hover:text-[#2563EB] dark:text-[#CBD5E1] dark:hover:text-[#06B6D4] whitespace-nowrap"
                >
                  <span>{tech}</span>
                  <span aria-hidden="true" className="text-[#2563EB]/50 dark:text-[#06B6D4]/50">
                    ·
                  </span>
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
