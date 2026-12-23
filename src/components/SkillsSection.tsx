import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  Brain,
  Cloud,
  Code2,
  Cpu,
  Database,
  Layers,
  Network,
  Server,
  Sparkles,
  Terminal,
  Wrench,
} from 'lucide-react';
import type { PortfolioData } from '../types/portfolio';
import { SkillSymbol } from './SkillSymbol';

type SkillGroup = PortfolioData['skills'][number];

interface SkillsSectionProps {
  portfolio: PortfolioData;
}

function getCategoryIcon(category: string) {
  const lower = category.toLowerCase();
  if (lower.includes('language')) return Code2;
  if (lower.includes('frontend')) return Layers;
  if (lower.includes('backend')) return Server;
  if (lower.includes('database')) return Database;
  if (lower.includes('design') || lower.includes('used for development')) return Sparkles;
  if (lower.includes('ai') || lower.includes('machine')) return Brain;
  if (lower.includes('cloud') || lower.includes('devops')) return Cloud;
  if (lower.includes('tool')) return Wrench;
  return Terminal;
}

interface PositionedNode {
  group: SkillGroup;
  path: string;
  side: 'left' | 'right' | 'center';
  delay: number;
}

const LEFT_PATHS = [
  'M 450 230 C 350 230, 315 58, 225 58',
  'M 450 230 C 350 230, 315 170, 225 170',
  'M 450 230 C 350 230, 315 288, 225 288',
  'M 450 230 C 350 230, 315 402, 225 402',
];

const RIGHT_PATHS = [
  'M 450 230 C 550 230, 585 58, 675 58',
  'M 450 230 C 550 230, 585 170, 675 170',
  'M 450 230 C 550 230, 585 288, 675 288',
  'M 450 230 C 550 230, 585 402, 675 402',
];

const CENTER_BOTTOM_PATH = 'M 450 230 L 450 388';

export function SkillsSection({ portfolio }: SkillsSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<string>(
    portfolio.skills[0]?.category ?? ''
  );

  const totalSymbols = useMemo(
    () => portfolio.skills.reduce((sum, g) => sum + g.items.length, 0),
    [portfolio.skills]
  );

  const normalizedQuery = '';

  const matchingCategories = useMemo(
    () => new Set(portfolio.skills.map((g) => g.category)),
    [portfolio.skills]
  );

  const positioned = useMemo<PositionedNode[]>(() => {
    const groups = portfolio.skills;
    const nodes: PositionedNode[] = [];
    const leftGroups = groups.slice(0, 4);
    const rightGroups = groups.slice(4, 8);
    const centerGroup = groups[8];

    leftGroups.forEach((group, idx) => {
      nodes.push({
        group,
        path: LEFT_PATHS[idx] ?? LEFT_PATHS[0],
        side: 'left',
        delay: 0.06 + idx * 0.05,
      });
    });

    rightGroups.forEach((group, idx) => {
      nodes.push({
        group,
        path: RIGHT_PATHS[idx] ?? RIGHT_PATHS[0],
        side: 'right',
        delay: 0.06 + idx * 0.05,
      });
    });

    if (centerGroup) {
      nodes.push({
        group: centerGroup,
        path: CENTER_BOTTOM_PATH,
        side: 'center',
        delay: 0.28,
      });
    }

    return nodes;
  }, [portfolio.skills]);

  const leftNodes = positioned.filter((n) => n.side === 'left');
  const rightNodes = positioned.filter((n) => n.side === 'right');
  const centerNode = positioned.find((n) => n.side === 'center');

  const selectedGroup =
    portfolio.skills.find((g) => g.category === activeCategory) ?? portfolio.skills[0];

  const renderCategoryNode = (node: PositionedNode, index: number) => {
    const Icon = getCategoryIcon(node.group.category);
    const isSelected = selectedGroup?.category === node.group.category;
    const isDimmed = normalizedQuery.length > 0 && !matchingCategories.has(node.group.category);

    return (
      <motion.div
        key={node.group.category}
        role="button"
        tabIndex={0}
        onClick={() => setActiveCategory(node.group.category)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setActiveCategory(node.group.category);
          }
        }}
        initial={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.3, delay: index * 0.04 }}
        whileHover={prefersReducedMotion ? undefined : { y: -2 }}
        className={`relative cursor-pointer rounded-2xl border p-3.5 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
          isDimmed ? 'opacity-30' : 'opacity-100'
        } ${
          isSelected
            ? 'border-[#2563EB] bg-white shadow-lg ring-2 ring-[#2563EB]/20'
            : 'border-[#E2E8F0] bg-white/95 hover:border-[#2563EB]/55'
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span
              className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-lg ${
                isSelected ? 'bg-[#2563EB] text-white' : 'bg-[#EFF6FF] text-[#2563EB]'
              }`}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <h3 className="font-display truncate text-xs font-bold text-[#0F172A]">
              {node.group.category}
            </h3>
          </div>
          <span
            className={`font-mono text-[10px] font-semibold shrink-0 tabular-nums ${
              isSelected ? 'text-[#2563EB]' : 'text-[#94A3B8]'
            }`}
          >
            {node.group.items.length}
          </span>
        </div>

        <div className="mt-2.5 flex flex-wrap gap-1.5 border-t border-[#F1F5F9] pt-2.5">
          {node.group.items.map((skill, skillIdx) => {
            const matchHit =
              normalizedQuery.length > 0 && skill.toLowerCase().includes(normalizedQuery);
            return (
              <motion.div
                key={skill}
                title={skill}
                aria-label={skill}
                initial={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.78 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.25,
                  delay: Math.min(index * 0.03 + skillIdx * 0.025, 0.36),
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={prefersReducedMotion ? undefined : { y: -3, scale: 1.12, rotate: -2 }}
                className={`group/sym relative flex h-9 w-9 items-center justify-center rounded-lg border bg-[#F8FAFC] p-1.5 transition-colors duration-150 hover:border-[#2563EB]/70 hover:bg-white hover:shadow-sm ${
                  matchHit ? 'border-[#2563EB] bg-white ring-2 ring-[#2563EB]/25' : 'border-[#E2E8F0]'
                }`}
              >
                <SkillSymbol name={skill} />
                <span
                  role="tooltip"
                  className="pointer-events-none absolute -top-8 left-1/2 z-30 -translate-x-1/2 scale-95 rounded bg-[#0F172A] px-1.5 py-0.5 font-mono text-[10px] whitespace-nowrap text-white opacity-0 shadow-md transition-all duration-150 group-hover/sym:scale-100 group-hover/sym:opacity-100"
                >
                  {skill}
                </span>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    );
  };

  return (
    <section
      id="skills"
      className="border-y border-[#E2E8F0] bg-white py-14 lg:py-16"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="mb-8 border-b border-[#E2E8F0] pb-5">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs font-medium text-[#2563EB]">
              <Network className="h-4 w-4" aria-hidden="true" />
              <span>Interactive Skills Architecture</span>
            </div>
            <h2 className="font-display mt-1 text-2xl font-bold tracking-tight text-[#0F172A] sm:text-3xl">
              Technical Skills Mind Map
            </h2>
          </div>
        </div>

        {/* Mind Map Canvas */}
        <div className="surface-card coder-grid relative overflow-hidden rounded-2xl p-5 sm:p-7">
          {/* Desktop Hub-and-Spoke Skills Map */}
          <div className="relative hidden lg:block">
            <svg
              viewBox="0 0 900 460"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full"
            >
              <defs>
                <linearGradient id="skillsMapGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#2563EB" />
                  <stop offset="100%" stopColor="#0284C7" />
                </linearGradient>
              </defs>

              {positioned.map((node) => {
                const isSelected = selectedGroup?.category === node.group.category;
                const isMatch = matchingCategories.has(node.group.category);
                return (
                  <g key={node.group.category}>
                    <path
                      d={node.path}
                      fill="none"
                      stroke="#CBD5E1"
                      strokeWidth="2"
                      opacity={isMatch ? 0.9 : 0.25}
                    />
                    <motion.path
                      d={node.path}
                      fill="none"
                      stroke="url(#skillsMapGrad)"
                      strokeWidth={isSelected ? 3.2 : 1.8}
                      strokeLinecap="round"
                      initial={prefersReducedMotion ? undefined : { pathLength: 0, opacity: 0 }}
                      whileInView={{
                        pathLength: 1,
                        opacity: !isMatch ? 0.15 : isSelected ? 1 : 0.42,
                      }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{ duration: 0.65, delay: node.delay, ease: [0.16, 1, 0.3, 1] }}
                    />
                    {!prefersReducedMotion && (
                      <path
                        d={node.path}
                        fill="none"
                        stroke={isSelected ? '#22D3EE' : '#38BDF8'}
                        strokeWidth={isSelected ? '2.6' : '1.4'}
                        strokeLinecap="round"
                        strokeDasharray={isSelected ? '6 24' : '4 28'}
                        className={
                          isSelected
                            ? 'animate-packet-flow opacity-95'
                            : 'animate-packet-flow-slow opacity-45'
                        }
                      />
                    )}
                  </g>
                );
              })}
            </svg>

            <div className="relative z-10 grid min-h-[460px] grid-cols-12 items-center gap-5">
              {/* Left 4 Categories */}
              <div className="col-span-4 flex flex-col justify-between gap-3.5">
                {leftNodes.map((node, idx) => renderCategoryNode(node, idx))}
              </div>

              {/* Center Root Node + 9th Category Below */}
              <div className="col-span-4 flex flex-col items-center justify-center gap-12">
                <motion.div
                  initial={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className="relative flex flex-col items-center rounded-2xl border-2 border-[#2563EB]/50 bg-[#0F172A] px-6 py-5 text-center text-white shadow-xl"
                >
                  <div className="relative flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#38BDF8] bg-[#1E293B]">
                    {!prefersReducedMotion && (
                      <>
                        <div
                          aria-hidden="true"
                          className="animate-hub-ping pointer-events-none absolute -inset-1 rounded-full border border-[#38BDF8]/55"
                        />
                        <div
                          aria-hidden="true"
                          className="animate-hub-ping-delayed pointer-events-none absolute -inset-1 rounded-full border border-[#2563EB]/55"
                        />
                        <div
                          aria-hidden="true"
                          className="animate-orbit-slow pointer-events-none absolute -inset-2 rounded-full border border-dashed border-[#38BDF8]/60"
                        />
                      </>
                    )}
                    <Cpu className="h-6 w-6 text-[#38BDF8]" aria-hidden="true" />
                  </div>
                  <div className="font-display mt-3 text-base font-bold">
                    Technical Stack
                  </div>
                  <div className="mt-0.5 font-mono text-[11px] text-[#38BDF8] tabular-nums">
                    {totalSymbols} symbols · {portfolio.skills.length} branches
                  </div>
                </motion.div>

                {centerNode && (
                  <div className="w-full max-w-[320px]">
                    {renderCategoryNode(centerNode, 8)}
                  </div>
                )}
              </div>

              {/* Right 4 Categories */}
              <div className="col-span-4 flex flex-col justify-between gap-3.5">
                {rightNodes.map((node, idx) => renderCategoryNode(node, idx + 4))}
              </div>
            </div>
          </div>

          {/* Mobile & Tablet Vertical Tree */}
          <div className="space-y-4 lg:hidden">
            <div className="flex items-center gap-3 rounded-2xl border border-[#2563EB]/40 bg-[#0F172A] p-4 text-white shadow-sm">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-[#38BDF8] bg-[#1E293B]">
                <Cpu className="h-5 w-5 text-[#38BDF8]" aria-hidden="true" />
              </div>
              <div>
                <div className="font-display text-base font-bold">Technical Stack</div>
              </div>
            </div>

            <div className="relative grid gap-3 pl-5 sm:grid-cols-2">
              <div
                aria-hidden="true"
                className="absolute top-2 bottom-2 left-1.5 w-0.5 bg-gradient-to-b from-[#2563EB] to-[#0284C7]"
              />
              {positioned.map((node, idx) => renderCategoryNode(node, idx))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
