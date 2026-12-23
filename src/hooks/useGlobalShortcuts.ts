import { useEffect, useState } from 'react';

export function useGlobalShortcuts(onToggleSearch: () => void) {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onToggleSearch();
      }
    };

    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 480);
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('scroll', handleScroll);
    };
  }, [onToggleSearch]);

  return { showBackToTop };
}
