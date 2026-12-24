import { useEffect, useState, type ReactNode } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUp } from 'lucide-react';
import { usePortfolio } from '../contexts/PortfolioContext';
import { useGlobalShortcuts } from '../hooks/useGlobalShortcuts';
import { Navbar } from '../components/Navbar';
import { ScrollProgressBar } from '../components/ScrollProgressBar';
import { CustomCursor } from '../components/CustomCursor';
import { CommandPaletteModal } from '../components/CommandPaletteModal';

export function PublicLayout({ children }: { children: ReactNode }) {
  const prefersReducedMotion = useReducedMotion();
  const { portfolio, githubData, rawResumeText, ensureGithubLoaded } = usePortfolio();
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    if (searchOpen) {
      ensureGithubLoaded();
    }
  }, [searchOpen, ensureGithubLoaded]);

  const { showBackToTop } = useGlobalShortcuts(() => setSearchOpen((prev) => !prev));

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#111827] transition-colors dark:bg-[#090D16] dark:text-[#F8FAFC]">
      <ScrollProgressBar />
      <CustomCursor />
      <Navbar name={portfolio.name} onOpenSearch={() => setSearchOpen(true)} />

      <main>{children}</main>

      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            type="button"
            initial={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.85, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.85, y: 10 }}
            transition={{ duration: 0.2 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Back to top"
            className="no-print fixed right-5 bottom-20 z-30 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#E2E8F0] bg-white text-[#334155] shadow-md transition-colors hover:border-[#2563EB] hover:text-[#2563EB] dark:border-[#334155] dark:bg-[#111827] dark:text-[#CBD5E1] dark:hover:border-[#06B6D4] dark:hover:text-[#06B6D4]"
          >
            <ArrowUp className="h-4 w-4" />
          </motion.button>
        )}
      </AnimatePresence>

      <CommandPaletteModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        portfolio={portfolio}
        githubData={githubData}
        rawResumeText={rawResumeText}
      />
    </div>
  );
}
