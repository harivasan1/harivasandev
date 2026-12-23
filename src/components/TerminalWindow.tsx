import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { RotateCcw, Terminal } from 'lucide-react';

interface TerminalLine {
  prompt: string;
  command: string;
  output: string;
  outputColor: string;
}

const TERMINAL_SCRIPT: TerminalLine[] = [
  {
    prompt: 'C:\\Users\\Hari>',
    command: 'whoami',
    output: 'Full-Stack Developer',
    outputColor: 'text-[#38BDF8]',
  },
  {
    prompt: 'C:\\Users\\Hari>',
    command: 'skills',
    output: 'React | JavaScript | Python | Firebase',
    outputColor: 'text-[#A5B4FC]',
  },
  {
    prompt: 'C:\\Users\\Hari>',
    command: 'status',
    output: 'Building innovative digital experiences...',
    outputColor: 'text-[#34D399]',
  },
];

export function TerminalWindow() {
  const prefersReducedMotion = useReducedMotion();
  const [stepIndex, setStepIndex] = useState(0);
  const [typedCmdChars, setTypedCmdChars] = useState(0);
  const [showOutputCount, setShowOutputCount] = useState(0);
  const [replaySeed, setReplaySeed] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) {
      setStepIndex(TERMINAL_SCRIPT.length);
      setShowOutputCount(TERMINAL_SCRIPT.length);
      return;
    }

    setStepIndex(0);
    setTypedCmdChars(0);
    setShowOutputCount(0);

    let currentLine = 0;
    let charIdx = 0;
    let timerId = 0;

    const tick = () => {
      if (currentLine >= TERMINAL_SCRIPT.length) return;
      const line = TERMINAL_SCRIPT[currentLine];

      if (charIdx < line.command.length) {
        charIdx += 1;
        setStepIndex(currentLine);
        setTypedCmdChars(charIdx);
        timerId = window.setTimeout(tick, 55);
      } else {
        setShowOutputCount(currentLine + 1);
        currentLine += 1;
        charIdx = 0;
        if (currentLine < TERMINAL_SCRIPT.length) {
          timerId = window.setTimeout(() => {
            setStepIndex(currentLine);
            setTypedCmdChars(0);
            tick();
          }, 360);
        } else {
          setStepIndex(TERMINAL_SCRIPT.length);
        }
      }
    };

    timerId = window.setTimeout(tick, 280);
    return () => window.clearTimeout(timerId);
  }, [prefersReducedMotion, replaySeed]);

  return (
    <div className="overflow-hidden rounded-xl border border-[#1E293B] bg-[#0F172A] shadow-lg">
      {/* VS Code / Terminal Title Bar */}
      <div className="flex items-center justify-between border-b border-[#1E293B] bg-[#0B1120] px-4 py-2.5">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" aria-hidden="true" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" aria-hidden="true" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" aria-hidden="true" />
          <span className="ml-2 inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
            <Terminal className="h-3 w-3 text-[#06B6D4]" aria-hidden="true" />
            <span>powershell — C:\Users\Hari</span>
          </span>
        </div>

        <button
          type="button"
          onClick={() => setReplaySeed((s) => s + 1)}
          aria-label="Replay terminal typing animation"
          className="group inline-flex items-center gap-1 rounded px-2 py-0.5 font-mono text-[11px] text-slate-400 transition-colors hover:bg-[#1E293B] hover:text-white"
        >
          <RotateCcw className="h-3 w-3 transition-transform duration-300 group-hover:-rotate-180" aria-hidden="true" />
          <span>Replay</span>
        </button>
      </div>

      {/* Terminal Body */}
      <div className="relative overflow-hidden space-y-2.5 p-4 font-mono text-xs leading-relaxed sm:text-[13px]">
        {!prefersReducedMotion && (
          <div
            aria-hidden="true"
            className="animate-tech-scan pointer-events-none absolute inset-x-0 top-0 h-14 bg-gradient-to-b from-transparent via-[#38BDF8]/10 to-transparent"
          />
        )}
        {TERMINAL_SCRIPT.map((item, idx) => {
          const isFuture = idx > stepIndex;
          const isCurrent = idx === stepIndex;
          const visibleCmd =
            idx < stepIndex
              ? item.command
              : isCurrent
                ? item.command.slice(0, typedCmdChars)
                : '';
          const showOut = idx < showOutputCount;

          if (isFuture) return null;

          return (
            <motion.div
              key={`${replaySeed}-${item.command}`}
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="relative space-y-0.5"
            >
              <div className="flex flex-wrap items-center gap-1.5 text-slate-200">
                <span className="text-[#06B6D4]">{item.prompt}</span>
                <span>{visibleCmd}</span>
                {isCurrent && (
                  <span
                    aria-hidden="true"
                    className="animate-terminal-cursor inline-block h-3.5 w-2 bg-[#06B6D4]"
                  />
                )}
              </div>
              {showOut && (
                <motion.div
                  initial={prefersReducedMotion ? undefined : { opacity: 0, x: -4 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className={item.outputColor}
                >
                  {item.output}
                </motion.div>
              )}
            </motion.div>
          );
        })}

        {stepIndex >= TERMINAL_SCRIPT.length && (
          <motion.div
            initial={prefersReducedMotion ? undefined : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.2 }}
            className="relative flex items-center gap-1.5 text-slate-200"
          >
            <span className="text-[#06B6D4]">C:\Users\Hari&gt;</span>
            <span
              aria-hidden="true"
              className="animate-terminal-cursor inline-block h-3.5 w-2 bg-[#06B6D4]"
            />
          </motion.div>
        )}
      </div>
    </div>
  );
}
