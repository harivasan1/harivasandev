import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

interface IronManIntroProps {
  onComplete: () => void;
}

const NAME_LETTERS = 'HARIVASAN'.split('');

const OUTER_TICKS = Array.from({ length: 36 }, (_, i) => i * 10);
const COIL_SEGMENTS = Array.from({ length: 10 }, (_, i) => i * 36);

export function IronManIntro({ onComplete }: IronManIntroProps) {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(!prefersReducedMotion);
  const [progress, setProgress] = useState(0);
  const [ignited, setIgnited] = useState(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  const dismiss = () => {
    setVisible(false);
  };

  useEffect(() => {
    if (prefersReducedMotion) {
      onCompleteRef.current();
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const startTime = performance.now();
    const durationMs = 2450;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const pct = Math.min(100, Math.round((elapsed / durationMs) * 100));
      setProgress(pct);
      if (pct < 100) {
        rafId = window.requestAnimationFrame(tick);
      }
    };
    rafId = window.requestAnimationFrame(tick);

    const igniteTimer = window.setTimeout(() => setIgnited(true), 1700);
    const finishTimer = window.setTimeout(() => setVisible(false), 2850);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setVisible(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(igniteTimer);
      window.clearTimeout(finishTimer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [prefersReducedMotion]);

  const statusLabel = progress < 40 ? 'INITIALIZING CORE' : progress < 82 ? 'ENGAGING HUD' : 'ONLINE';

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {visible && (
        <motion.div
          key="ironman-intro"
          role="dialog"
          aria-modal="true"
          aria-label="Harivasan K opening animation"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.07 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#020612] text-white select-none"
        >
          {/* Radial Reactor Ambient Glow */}
          <motion.div
            aria-hidden="true"
            animate={{
              scale: ignited ? [1, 1.35, 1.9] : [0.92, 1.06, 0.96],
              opacity: ignited ? [0.6, 0.95, 0.85] : [0.35, 0.52, 0.4],
            }}
            transition={{
              duration: ignited ? 0.9 : 2.2,
              ease: 'easeOut',
            }}
            className="pointer-events-none absolute h-[520px] w-[520px] rounded-full"
            style={{
              background:
                'radial-gradient(circle, rgba(56,189,248,0.42) 0%, rgba(37,99,235,0.22) 34%, rgba(2,6,18,0) 70%)',
            }}
          />

          {/* Subtle Blueprint Grid Overlay */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(56,189,248,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,189,248,0.18) 1px, transparent 1px)',
              backgroundSize: '48px 48px',
            }}
          />

          {/* Vignette Edge Framing */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at center, transparent 28%, rgba(2,6,18,0.92) 92%)',
            }}
          />

          {/* Tactical Corner HUD Brackets */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="pointer-events-none absolute inset-5 sm:inset-8"
          >
            {/* Top-left */}
            <div className="absolute top-0 left-0 h-8 w-8 border-t-2 border-l-2 border-[#38BDF8]/75 sm:h-12 sm:w-12" />
            <div className="absolute top-1.5 left-1.5 h-2 w-2 border-t border-l border-[#F59E0B]/80" />
            {/* Top-right */}
            <div className="absolute top-0 right-0 h-8 w-8 border-t-2 border-r-2 border-[#38BDF8]/75 sm:h-12 sm:w-12" />
            <div className="absolute top-1.5 right-1.5 h-2 w-2 border-t border-r border-[#F59E0B]/80" />
            {/* Bottom-left */}
            <div className="absolute bottom-0 left-0 h-8 w-8 border-b-2 border-l-2 border-[#38BDF8]/75 sm:h-12 sm:w-12" />
            <div className="absolute bottom-1.5 left-1.5 h-2 w-2 border-b border-l border-[#F59E0B]/80" />
            {/* Bottom-right */}
            <div className="absolute right-0 bottom-0 h-8 w-8 border-r-2 border-b-2 border-[#38BDF8]/75 sm:h-12 sm:w-12" />
            <div className="absolute right-1.5 bottom-1.5 h-2 w-2 border-r border-b border-[#F59E0B]/80" />

            {/* Subtle top HUD ticks */}
            <div className="absolute top-0 left-1/2 hidden -translate-x-1/2 items-center gap-2 font-mono text-[10px] tracking-[0.3em] text-[#38BDF8]/65 sm:flex">
              <span className="h-px w-10 bg-gradient-to-r from-transparent to-[#38BDF8]/60" />
              <span>MK·VII</span>
              <span className="h-1 w-1 rounded-full bg-[#F59E0B]" />
              <span>SYS·BOOT</span>
              <span className="h-px w-10 bg-gradient-to-l from-transparent to-[#38BDF8]/60" />
            </div>
          </motion.div>

          {/* Horizontal Laser Scan Sweep */}
          <motion.div
            aria-hidden="true"
            initial={{ y: '-48vh', opacity: 0 }}
            animate={{ y: '48vh', opacity: [0, 0.75, 0.75, 0] }}
            transition={{ duration: 1.55, delay: 0.15, ease: 'easeInOut' }}
            className="pointer-events-none absolute inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-[#7DD3FC] to-transparent shadow-[0_0_24px_rgba(56,189,248,0.95)]"
          />

          {/* Central Arc Reactor Assembly */}
          <div className="relative flex flex-col items-center justify-center px-6">
            <div className="relative flex h-44 w-44 items-center justify-center sm:h-52 sm:w-52">
              {/* Ignition Shockwave Pulse */}
              {ignited && (
                <motion.div
                  aria-hidden="true"
                  initial={{ scale: 0.4, opacity: 0.9 }}
                  animate={{ scale: 3.1, opacity: 0 }}
                  transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
                  className="pointer-events-none absolute inset-0 rounded-full border-2 border-[#7DD3FC] shadow-[0_0_40px_rgba(56,189,248,0.9)]"
                />
              )}

              {/* Outer Tick Ring (Clockwise) */}
              <motion.svg
                viewBox="0 0 240 240"
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0.65, rotate: -40 }}
                animate={{ opacity: 1, scale: 1, rotate: 320 }}
                transition={{
                  opacity: { duration: 0.4 },
                  scale: { duration: 0.75, ease: [0.16, 1, 0.3, 1] },
                  rotate: { duration: 16, repeat: Infinity, ease: 'linear' },
                }}
                className="absolute inset-0 h-full w-full"
              >
                <circle
                  cx="120"
                  cy="120"
                  r="109"
                  fill="none"
                  stroke="#38BDF8"
                  strokeOpacity="0.28"
                  strokeWidth="1"
                  strokeDasharray="6 6"
                />
                {OUTER_TICKS.map((angle) => {
                  const major = angle % 30 === 0;
                  return (
                    <line
                      key={angle}
                      x1="120"
                      y1={major ? '8' : '12'}
                      x2="120"
                      y2={major ? '20' : '17'}
                      stroke={major ? '#7DD3FC' : '#38BDF8'}
                      strokeOpacity={major ? 0.9 : 0.45}
                      strokeWidth={major ? 2 : 1}
                      transform={`rotate(${angle} 120 120)`}
                    />
                  );
                })}
              </motion.svg>

              {/* Middle Segmented Gold/Cyan Coil Ring (Counter-Clockwise) */}
              <motion.svg
                viewBox="0 0 240 240"
                aria-hidden="true"
                initial={{ opacity: 0, scale: 0.7, rotate: 20 }}
                animate={{ opacity: 1, scale: 1, rotate: -340 }}
                transition={{
                  opacity: { duration: 0.45, delay: 0.1 },
                  scale: { duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] },
                  rotate: { duration: 10, repeat: Infinity, ease: 'linear' },
                }}
                className="absolute inset-0 h-full w-full"
              >
                <circle
                  cx="120"
                  cy="120"
                  r="86"
                  fill="none"
                  stroke="#38BDF8"
                  strokeOpacity="0.7"
                  strokeWidth="3.5"
                  strokeDasharray="48 16 14 16"
                />
                {COIL_SEGMENTS.map((angle) => (
                  <rect
                    key={angle}
                    x="116"
                    y="38"
                    width="8"
                    height="12"
                    rx="1.5"
                    fill={angle % 72 === 0 ? '#F59E0B' : '#0EA5E9'}
                    fillOpacity={angle % 72 === 0 ? 0.9 : 0.75}
                    transform={`rotate(${angle} 120 120)`}
                  />
                ))}
              </motion.svg>

              {/* Inner Triangular Arc Reactor Core */}
              <svg viewBox="0 0 240 240" aria-hidden="true" className="relative h-full w-full">
                <defs>
                  <radialGradient id="arcCorePlasma" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="38%" stopColor="#BAE6FD" />
                    <stop offset="72%" stopColor="#0EA5E9" stopOpacity="0.85" />
                    <stop offset="100%" stopColor="#1D4ED8" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Inner glowing halo */}
                <motion.circle
                  cx="120"
                  cy="120"
                  r="64"
                  fill="url(#arcCorePlasma)"
                  initial={{ scale: 0.25, opacity: 0 }}
                  animate={{
                    scale: ignited ? 1.18 : 0.92,
                    opacity: ignited ? 1 : 0.72,
                  }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                />

                {/* Outer triangle bezel (draws in) */}
                <motion.polygon
                  points="120,164 78,94 162,94"
                  fill="rgba(14,165,233,0.14)"
                  stroke="#E0F2FE"
                  strokeWidth="3.5"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.9, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
                  style={{ filter: 'drop-shadow(0 0 12px rgba(56,189,248,0.95))' }}
                />

                {/* Inner glowing triangle core */}
                <motion.polygon
                  points="120,149 94,104 146,104"
                  fill={ignited ? '#FFFFFF' : '#7DD3FC'}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{
                    scale: ignited ? 1.08 : 0.96,
                    opacity: ignited ? 1 : 0.88,
                  }}
                  transition={{ duration: 0.5, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  style={{
                    transformOrigin: '120px 120px',
                    filter: 'drop-shadow(0 0 18px rgba(186,230,253,1))',
                  }}
                />
              </svg>
            </div>

            {/* HARIVASAN K Lock-On Wordmark */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="relative mt-5 text-center"
            >
              <div className="flex flex-nowrap items-baseline justify-center gap-2 sm:gap-3">
                <div
                  aria-hidden="true"
                  className="font-display inline-flex items-center font-bold uppercase text-white"
                  style={{
                    fontSize: 'clamp(1.65rem, 6vw, 3.35rem)',
                    letterSpacing: '0.2em',
                    textShadow: ignited
                      ? '0 0 28px rgba(56,189,248,0.95), 0 0 10px rgba(255,255,255,0.85)'
                      : '0 0 16px rgba(56,189,248,0.6)',
                  }}
                >
                  {NAME_LETTERS.map((letter, idx) => (
                    <motion.span
                      key={`${letter}-${idx}`}
                      initial={{ opacity: 0, y: 14, scale: 0.82 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{
                        duration: 0.32,
                        delay: 0.42 + idx * 0.065,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="inline-block"
                    >
                      {letter}
                    </motion.span>
                  ))}
                </div>

                <motion.span
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.36, delay: 1.08, ease: [0.16, 1, 0.3, 1] }}
                  className="font-display font-bold text-[#38BDF8]"
                  style={{
                    fontSize: 'clamp(1.65rem, 6vw, 3.35rem)',
                    textShadow: '0 0 24px rgba(56,189,248,0.9)',
                  }}
                >
                  K
                </motion.span>
              </div>

              {/* Laser underline sweep beneath name */}
              <motion.div
                aria-hidden="true"
                initial={{ scaleX: 0, opacity: 0 }}
                animate={{ scaleX: 1, opacity: 1 }}
                transition={{ duration: 0.65, delay: 0.78, ease: [0.16, 1, 0.3, 1] }}
                className="mx-auto mt-2.5 h-[2px] w-full max-w-[340px] origin-center bg-gradient-to-r from-transparent via-[#38BDF8] to-transparent shadow-[0_0_12px_rgba(56,189,248,0.9)]"
              />
            </motion.div>

            {/* Clean Charging Bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.35, delay: 0.55 }}
              className="mt-6 w-full max-w-[280px] sm:max-w-[320px]"
            >
              <div className="mb-1.5 flex items-center justify-between font-mono text-[10px] tracking-[0.22em] text-[#7DD3FC]">
                <span>{statusLabel}</span>
                <span className="tabular-nums text-[#FBBF24]">{String(progress).padStart(3, '0')}%</span>
              </div>
              <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-[#0F172A] ring-1 ring-[#38BDF8]/35">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-[#2563EB] via-[#38BDF8] to-[#E0F2FE] shadow-[0_0_12px_rgba(56,189,248,0.9)]"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </motion.div>
          </div>

          {/* Skip Button */}
          <button
            type="button"
            onClick={dismiss}
            className="absolute right-6 bottom-6 rounded border border-[#38BDF8]/40 bg-[#0B1120]/80 px-3 py-1.5 font-mono text-[10px] tracking-[0.2em] text-[#BAE6FD] uppercase transition-colors hover:border-[#38BDF8] hover:bg-[#1E293B] hover:text-white sm:right-8 sm:bottom-8"
          >
            Skip
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
