import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { usePageSeo } from '../utils/seo';

export function NotFoundPage() {
  const location = useLocation();

  usePageSeo({
    title: '404 Page Not Found — Harivasan K',
    description: 'The requested page does not exist on Harivasan K’s developer portfolio.',
    path: location.pathname,
    robots: 'noindex, follow',
  });

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-[700px] flex-col items-center justify-center px-4 text-center">
      <span className="font-mono text-xs font-semibold tracking-widest text-[#2563EB] uppercase">
        Error 404
      </span>
      <h1 className="font-display mt-2 text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
        Page Not Found
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-[#475569]">
        The requested route does not exist on this portfolio. You can return to the main page or
        press Ctrl + K to search portfolio records.
      </p>
      <Link
        to="/"
        className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Back to Home</span>
      </Link>
    </div>
  );
}
