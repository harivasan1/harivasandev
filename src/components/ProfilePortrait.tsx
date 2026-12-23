import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface ProfilePortraitProps {
  name: string;
}

const FLOATING_BADGES = [
  { label: 'React', pos: '-top-2 -left-4 sm:-left-6', delayClass: 'animate-float-gentle' },
  { label: 'Python', pos: 'top-8 -right-4 sm:-right-6', delayClass: 'animate-float-gentle-delayed' },
  { label: 'TypeScript', pos: 'bottom-10 -left-5 sm:-left-7', delayClass: 'animate-float-gentle-delayed' },
  { label: 'Node.js', pos: '-bottom-2 right-2 sm:right-0', delayClass: 'animate-float-gentle' },
];

export function ProfilePortrait({ name }: ProfilePortraitProps) {
  const prefersReducedMotion = useReducedMotion();
  const [imgSrc, setImgSrc] = useState('/assets/aistudio/image_750f2386.png');
  const [usingPlaceholder, setUsingPlaceholder] = useState(false);

  return (
    <motion.div
      initial={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="relative mx-auto flex w-full max-w-[290px] items-center justify-center py-4"
    >
      {/* Soft Blue & Slate Glow */}
      <div
        aria-hidden="true"
        className="animate-gradient-drift pointer-events-none absolute inset-4 rounded-full bg-gradient-to-tr from-[#2563EB]/20 via-[#0284C7]/15 to-transparent blur-2xl"
      />

      {/* Outer Orbital Ring with Satellite Node */}
      <div
        aria-hidden="true"
        className="animate-orbit-slow pointer-events-none absolute h-64 w-64 rounded-full border border-dashed border-[#2563EB]/45 sm:h-72 sm:w-72"
      >
        <span className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-[#0284C7] shadow-[0_0_8px_rgba(2,132,199,0.75)]" />
      </div>

      {/* Inner Counter-Rotating Orbital Ring */}
      <div
        aria-hidden="true"
        className="animate-orbit-reverse pointer-events-none absolute h-60 w-60 rounded-full border border-dotted border-[#0F172A]/30 sm:h-[268px] sm:w-[268px]"
      >
        <span className="absolute right-3 bottom-3 h-1.5 w-1.5 rounded-full bg-[#2563EB] shadow-[0_0_8px_rgba(37,99,235,0.75)]" />
      </div>

      {/* Portrait Frame with Hover Scale */}
      <motion.div
        whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
        transition={{ duration: 0.2 }}
        className="relative h-56 w-56 overflow-hidden rounded-full border-4 border-white bg-gradient-to-br from-[#EFF6FF] to-[#F1F5F9] p-1 shadow-xl ring-1 ring-[#2563EB]/25 sm:h-64 sm:w-64"
      >
        <img
          src={imgSrc}
          alt={`${name} developer portrait`}
          onError={() => {
            if (!usingPlaceholder) {
              setUsingPlaceholder(true);
              setImgSrc('/assets/images/profile-placeholder.svg');
            }
          }}
          className="h-full w-full rounded-full object-cover object-top"
        />
      </motion.div>

      {/* Subtle Floating Technology Labels */}
      {FLOATING_BADGES.map((badge, idx) => (
        <motion.div
          key={badge.label}
          initial={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.35, delay: 0.14 + idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
          whileHover={prefersReducedMotion ? undefined : { scale: 1.08 }}
          className={`absolute z-10 rounded-lg border border-[#1E293B] bg-[#0F172A] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#38BDF8] shadow-md ${badge.pos} ${badge.delayClass}`}
        >
          {badge.label}
        </motion.div>
      ))}
    </motion.div>
  );
}
