import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, Clock, Search, X } from 'lucide-react';
import type { GithubData, PortfolioData, SearchResultItem } from '../types/portfolio';

interface CommandPaletteModalProps {
  isOpen: boolean;
  onClose: () => void;
  portfolio: PortfolioData;
  githubData: GithubData | null;
  rawResumeText: string;
}

const SUGGESTIONS = ['Python', 'React.js', 'AI Study Assistant', 'MCP', 'MCA', 'GitHub'];

function HighlightMatch({ text, query }: { text: string; query: string }) {
  const q = query.trim();
  if (!q) return <>{text}</>;
  const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const parts = text.split(new RegExp(`(${escaped})`, 'gi'));
  return (
    <>
      {parts.map((part, idx) =>
        part.toLowerCase() === q.toLowerCase() ? (
          <mark
            key={idx}
            className="rounded bg-[#2563EB]/15 px-0.5 font-semibold text-[#2563EB] dark:bg-[#06B6D4]/20 dark:text-[#06B6D4]"
          >
            {part}
          </mark>
        ) : (
          <span key={idx}>{part}</span>
        )
      )}
    </>
  );
}

export function CommandPaletteModal({
  isOpen,
  onClose,
  portfolio,
  githubData,
  rawResumeText,
}: CommandPaletteModalProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const [history, setHistory] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setActiveIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [isOpen]);

  const indexItems = useMemo<SearchResultItem[]>(() => {
    const items: SearchResultItem[] = [
      {
        id: 'person-profile',
        targetType: 'route',
        targetValue: '/',
        category: 'Personal Info',
        title: `${portfolio.name} — ${portfolio.title}`,
        subtitle: `${portfolio.location} · ${portfolio.email}`,
      },
      {
        id: 'developer-mindmap',
        targetType: 'section',
        targetValue: 'mindmap',
        category: 'Architecture',
        title: 'Developer Mind Map',
        subtitle: 'Interactive visual map of skills, projects, education, and cloud credentials',
      },
      {
        id: 'github-explorer',
        targetType: 'route',
        targetValue: '/projects',
        category: 'Projects & GitHub',
        title: 'Featured Projects & Live GitHub Repositories',
        subtitle: `Explore engineering builds and public repositories for ${portfolio.githubUrl}`,
      },
      {
        id: 'study-research',
        targetType: 'route',
        targetValue: '/projects#study-research',
        category: 'Study & Research',
        title: 'Study Material & Research',
        subtitle: 'Technical study guides, RAG & MCP documentation, and verified research builds',
      },
      {
        id: 'contact-page',
        targetType: 'route',
        targetValue: '/career#contact',
        category: 'Contact',
        title: `Email ${portfolio.name}`,
        subtitle: portfolio.email,
      },
      ...(portfolio.youtubeUrl
        ? [
            {
              id: 'youtube-channel',
              targetType: 'external' as const,
              targetValue: portfolio.youtubeUrl,
              category: 'Social Channel',
              title: 'YouTube — @AIMultiNexa',
              subtitle: portfolio.youtubeUrl,
            },
          ]
        : []),
      ...(portfolio.instagramUrl
        ? [
            {
              id: 'instagram-channel',
              targetType: 'external' as const,
              targetValue: portfolio.instagramUrl,
              category: 'Social Channel',
              title: 'Instagram — @aimultinexa',
              subtitle: portfolio.instagramUrl,
            },
          ]
        : []),
    ];

    portfolio.skills.forEach((group) => {
      group.items.forEach((skill) => {
        items.push({
          id: `skill-${group.category}-${skill}`,
          targetType: 'route',
          targetValue: '/#skills',
          category: 'Technical Skill',
          title: skill,
          subtitle: group.category,
        });
      });
    });

    portfolio.projects.forEach((project) => {
      items.push({
        id: `proj-${project.slug}`,
        targetType: 'project',
        targetValue: `/projects/${encodeURIComponent(project.slug)}`,
        category: 'Project',
        title: project.title,
        subtitle: `${project.techStack.join(' · ')} — ${project.shortDescription}`,
      });
    });

    portfolio.education.forEach((edu, idx) => {
      items.push({
        id: `edu-${idx}`,
        targetType: 'route',
        targetValue: '/career#education',
        category: 'Education',
        title: edu.degree,
        subtitle: `${edu.institution} (${edu.period})`,
      });
    });

    portfolio.internships.forEach((intern, idx) => {
      items.push({
        id: `exp-${idx}`,
        targetType: 'route',
        targetValue: '/career#education',
        category: 'Experience',
        title: `${intern.role} — ${intern.organization}`,
        subtitle: `${intern.period} · ${intern.projectTitle}`,
      });
    });

    portfolio.certifications.forEach((cert, idx) => {
      items.push({
        id: `cert-${idx}`,
        targetType: 'route',
        targetValue: '/career#certifications',
        category: 'Certification',
        title: cert.title,
        subtitle: `${cert.issuer} · ${cert.date}`,
      });
    });

    githubData?.repos.forEach((repo) => {
      items.push({
        id: `repo-${repo.id}`,
        targetType: 'external',
        targetValue: repo.htmlUrl,
        category: 'GitHub Repository',
        title: repo.name,
        subtitle: `${repo.language || 'Mixed'} — ${repo.description || 'Public GitHub repository'}`,
      });
    });

    items.push({
      id: 'resume-doc',
      targetType: 'route',
      targetValue: '/career#resume',
      category: 'Resume Content',
      title: `${portfolio.name} — Resume PDF`,
      subtitle: rawResumeText.slice(0, 220),
    });

    return items;
  }, [portfolio, githubData, rawResumeText]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return indexItems.slice(0, 8);
    return indexItems
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q)
      )
      .slice(0, 12);
  }, [query, indexItems]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  if (!isOpen) return null;

  const openResult = (item: SearchResultItem) => {
    const trimmed = query.trim();
    if (trimmed) {
      setHistory((prev) => [trimmed, ...prev.filter((x) => x !== trimmed)].slice(0, 5));
    }

    onClose();

    if (item.targetType === 'project' || item.targetType === 'route') {
      navigate(item.targetValue);
      return;
    }

    if (item.targetType === 'external') {
      window.open(item.targetValue, '_blank', 'noopener,noreferrer');
      return;
    }

    if (location.pathname !== '/') {
      navigate('/');
      window.setTimeout(() => {
        document.getElementById(item.targetValue)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
    } else {
      document.getElementById(item.targetValue)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
      return;
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (results.length > 0 ? (prev + 1) % results.length : 0));
      return;
    }
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) =>
        results.length > 0 ? (prev - 1 + results.length) % results.length : 0
      );
      return;
    }
    if (e.key === 'Enter' && results[activeIndex]) {
      e.preventDefault();
      openResult(results[activeIndex]);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#0F172A]/50 px-4 pt-14 backdrop-blur-xs sm:pt-20"
      role="dialog"
      aria-modal="true"
      aria-label="Global portfolio search"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[#E2E8F0] bg-white shadow-2xl dark:border-[#1E293B] dark:bg-[#111827]">
        {/* Search Input */}
        <div className="flex items-center gap-3 border-b border-[#E2E8F0] px-4 py-3.5 dark:border-[#1E293B]">
          <Search
            className="h-5 w-5 text-[#2563EB] dark:text-[#06B6D4] shrink-0"
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Search skills, projects, education, certifications, GitHub repos..."
            aria-label="Global search query"
            className="w-full bg-transparent text-sm text-[#111827] placeholder:text-[#94A3B8] focus:outline-none dark:text-white dark:placeholder:text-[#64748B]"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-[#64748B] hover:bg-[#F1F5F9] hover:text-[#111827] dark:text-[#94A3B8] dark:hover:bg-[#1E293B] dark:hover:text-white"
            aria-label="Close global search"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Suggestions & Session History */}
        {!query && (
          <div className="border-b border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5 dark:border-[#1E293B] dark:bg-[#0F172A]">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 text-[11px] font-medium text-[#64748B] dark:text-[#94A3B8]">
                Suggestions:
              </span>
              {SUGGESTIONS.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => setQuery(term)}
                  className="rounded-md border border-[#E2E8F0] bg-white px-2 py-0.5 text-[11px] font-medium text-[#334155] hover:border-[#2563EB] hover:text-[#2563EB] dark:border-[#334155] dark:bg-[#111827] dark:text-[#CBD5E1] dark:hover:border-[#06B6D4] dark:hover:text-[#06B6D4]"
                >
                  {term}
                </button>
              ))}
            </div>
            {history.length > 0 && (
              <div className="mt-2 flex flex-wrap items-center gap-1.5">
                <span className="mr-1 inline-flex items-center gap-1 text-[11px] text-[#64748B] dark:text-[#94A3B8]">
                  <Clock className="h-3 w-3" aria-hidden="true" />
                  Recent:
                </span>
                {history.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setQuery(term)}
                    className="rounded-md bg-[#F1F5F9] px-2 py-0.5 text-[11px] text-[#334155] hover:text-[#2563EB] dark:bg-[#1E293B] dark:text-[#CBD5E1] dark:hover:text-[#06B6D4]"
                  >
                    {term}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Results */}
        <div className="max-h-[56vh] overflow-y-auto p-2">
          {results.length === 0 ? (
            <div className="px-4 py-8 text-center">
              <p className="text-sm text-[#64748B] dark:text-[#94A3B8]">
                No local records matched &quot;
                <span className="font-medium text-[#111827] dark:text-white">{query}</span>&quot;.
              </p>
            </div>
          ) : (
            <ul role="listbox" className="divide-y divide-[#F1F5F9] dark:divide-[#1E293B]">
              {results.map((item, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <li key={item.id} role="option" aria-selected={isSelected}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => openResult(item)}
                      className={`flex w-full items-center justify-between gap-3 rounded-xl px-3.5 py-3 text-left transition-colors ${
                        isSelected
                          ? 'bg-[#EEF2FF] dark:bg-[#1E293B]'
                          : 'hover:bg-[#F8FAFC] dark:hover:bg-[#0F172A]'
                      }`}
                    >
                      <div className="min-w-0 flex-1">
                        <div className="font-mono text-[11px] font-medium text-[#2563EB] dark:text-[#06B6D4]">
                          {item.category}
                        </div>
                        <div className="mt-0.5 truncate text-sm font-semibold text-[#111827] dark:text-white">
                          <HighlightMatch text={item.title} query={query} />
                        </div>
                        <div className="mt-0.5 line-clamp-1 text-xs text-[#64748B] dark:text-[#94A3B8]">
                          <HighlightMatch text={item.subtitle} query={query} />
                        </div>
                      </div>
                      <ArrowRight
                        className={`h-4 w-4 shrink-0 ${
                          isSelected
                            ? 'text-[#2563EB] dark:text-[#06B6D4]'
                            : 'text-[#94A3B8] dark:text-[#64748B]'
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {/* Footer Hints */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E2E8F0] bg-[#F8FAFC] px-4 py-2.5 text-[11px] text-[#64748B] dark:border-[#1E293B] dark:bg-[#0F172A] dark:text-[#94A3B8]">
          <span>Up/Down to navigate · Enter to open</span>
          <span className="font-mono">ESC to close</span>
        </div>
      </div>
    </div>
  );
}
