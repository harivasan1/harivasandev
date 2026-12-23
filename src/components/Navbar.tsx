import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  name?: string;
  onOpenSearch?: () => void;
}

const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'Projects', path: '/projects' },
  { label: 'Career', path: '/career' },
];

export function Navbar(_props: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const prefersReducedMotion = useReducedMotion();

  const isRouteActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname === path || location.pathname.startsWith(`${path}/`);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2E8F0] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1280px] items-center justify-end gap-6 px-4 py-3.5 sm:px-6 lg:justify-center">
        {/* 3-Page Primary Navigation */}
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => {
            const isActive = isRouteActive(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`relative py-1 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB] whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#2563EB]'
                    : 'text-[#475569] hover:text-[#0F172A]'
                }`}
              >
                <span>{item.label}</span>
                {isActive && (
                  <motion.span
                    layoutId={prefersReducedMotion ? undefined : 'navActiveIndicator'}
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute right-0 -bottom-0.5 left-0 h-0.5 rounded-full bg-gradient-to-r from-[#2563EB] to-[#0284C7]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Mobile Menu Toggle */}
        <div className="flex items-center gap-2.5 shrink-0 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E2E8F0] text-[#334155] hover:border-[#2563EB]/50 hover:text-[#0F172A] lg:hidden"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          className="border-t border-[#E2E8F0] bg-white px-4 py-3 lg:hidden"
          aria-label="Mobile navigation"
        >
          <div className="grid grid-cols-2 gap-1 sm:grid-cols-3">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`rounded-lg px-3 py-2.5 text-left text-sm font-medium ${
                  isRouteActive(item.path)
                    ? 'bg-[#EFF6FF] text-[#2563EB]'
                    : 'text-[#334155] hover:bg-[#F1F5F9]'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
