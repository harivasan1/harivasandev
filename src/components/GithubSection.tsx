import { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, GitFork, RefreshCw, Search, Star } from 'lucide-react';
import type { GithubData, PortfolioData } from '../types/portfolio';
import { isSafeHttpUrl, toSafeExternalUrl } from '../data/harivasanResume';

interface GithubSectionProps {
  portfolio: PortfolioData;
  githubUsername: string | null;
  githubData: GithubData | null;
  githubLoading: boolean;
  githubError: string | null;
  onRetry: () => void;
  embedded?: boolean;
}

function formatDate(iso: string): string {
  try {
    return new Date(iso).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  } catch {
    return iso;
  }
}

const LANG_COLORS = [
  'bg-[#2563EB]',
  'bg-[#0284C7]',
  'bg-[#0F172A]',
  'bg-[#3B82F6]',
  'bg-[#64748B]',
];

export function GithubSection({
  portfolio,
  githubUsername,
  githubData,
  githubLoading,
  githubError,
  onRetry,
  embedded = false,
}: GithubSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLanguage, setSelectedLanguage] = useState('All');
  const [sortBy, setSortBy] = useState<'updated' | 'stars'>('updated');
  const [avatarError, setAvatarError] = useState(false);

  const languages = useMemo(() => {
    if (!githubData) return ['All'];
    const unique = Array.from(
      new Set(githubData.repos.map((r) => r.language).filter((l): l is string => Boolean(l)))
    );
    return ['All', ...unique];
  }, [githubData]);

  // Genuine language share computed solely from fetched public repositories
  const languageSummary = useMemo(() => {
    if (!githubData || githubData.repos.length === 0) return [];
    const counts = new Map<string, number>();
    githubData.repos.forEach((repo) => {
      if (repo.language) {
        counts.set(repo.language, (counts.get(repo.language) || 0) + 1);
      }
    });
    const total = Array.from(counts.values()).reduce((a, b) => a + b, 0);
    if (total === 0) return [];
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([name, count], idx) => ({
        name,
        count,
        percent: Math.round((count / total) * 100),
        colorClass: LANG_COLORS[idx % LANG_COLORS.length],
      }));
  }, [githubData]);

  const filteredRepos = useMemo(() => {
    if (!githubData) return [];
    const q = searchQuery.trim().toLowerCase();

    return githubData.repos
      .filter((repo) => {
        if (selectedLanguage !== 'All' && repo.language !== selectedLanguage) return false;
        if (!q) return true;
        return (
          repo.name.toLowerCase().includes(q) ||
          (repo.description || '').toLowerCase().includes(q) ||
          (repo.language || '').toLowerCase().includes(q)
        );
      })
      .sort((a, b) => {
        if (sortBy === 'stars') return b.stargazersCount - a.stargazersCount;
        return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
      });
  }, [githubData, searchQuery, selectedLanguage, sortBy]);

  return (
    <section
      id="github"
      className={
        embedded
          ? 'surface-card rounded-2xl bg-white p-5 sm:p-6'
          : 'border-y border-[#E2E8F0] bg-white py-14 lg:py-16'
      }
    >
      <div className={embedded ? 'w-full' : 'mx-auto max-w-[1200px] px-4 sm:px-6'}>
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b border-[#E2E8F0] pb-4">
          <div>
            <h2 className="font-display text-xl font-bold tracking-tight text-[#0F172A] sm:text-2xl">
              GitHub Live Repositories
            </h2>
            <p className="mt-1 text-xs text-[#475569] sm:text-sm">
              Public repositories from{' '}
              <span className="font-mono font-semibold text-[#2563EB]">
                {githubUsername ? `@${githubUsername}` : 'Unavailable'}
              </span>
            </p>
          </div>

          <div className="flex items-center gap-2">
            {githubUsername && (
              <button
                type="button"
                onClick={onRetry}
                disabled={githubLoading}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-1.5 text-xs font-medium text-[#334155] transition-colors hover:border-[#2563EB] hover:text-[#2563EB] disabled:opacity-50 whitespace-nowrap shrink-0"
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 ${githubLoading ? 'animate-spin' : ''}`}
                  aria-hidden="true"
                />
                <span>Refresh</span>
              </button>
            )}
            {isSafeHttpUrl(portfolio.githubUrl) && (
              <a
                href={toSafeExternalUrl(portfolio.githubUrl)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F172A] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#1E293B] whitespace-nowrap shrink-0"
              >
                <span>GitHub Profile</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#38BDF8]" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        {!githubUsername ? (
          <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 text-sm text-[#475569]">
            No GitHub username was detected in the published resume.
          </div>
        ) : githubLoading && !githubData ? (
          <div className="space-y-3">
            <div className="h-24 animate-pulse rounded-xl border border-[#E2E8F0] bg-[#F1F5F9]" />
            <div className="h-32 animate-pulse rounded-xl border border-[#E2E8F0] bg-[#F1F5F9]" />
            <div className="h-32 animate-pulse rounded-xl border border-[#E2E8F0] bg-[#F1F5F9]" />
          </div>
        ) : githubError ? (
          <div className="rounded-xl border border-rose-200 bg-rose-50 p-5">
            <p className="text-sm text-rose-800">{githubError}</p>
            <button
              type="button"
              onClick={onRetry}
              className="mt-3 rounded-lg border border-rose-300 bg-white px-4 py-2 text-xs font-semibold text-rose-800 hover:bg-rose-100"
            >
              Retry GitHub API
            </button>
          </div>
        ) : githubData ? (
          <div className="space-y-5">
            {/* Dark Navy GitHub Profile & Language Summary Card */}
            <div className="rounded-xl border border-[#1E293B] bg-[#0F172A] p-4 text-white sm:p-5">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div className="flex items-center gap-3.5">
                  {!avatarError && githubData.profile.avatarUrl ? (
                    <img
                      src={githubData.profile.avatarUrl}
                      alt={`${githubData.profile.name} GitHub profile avatar`}
                      width={48}
                      height={48}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() => setAvatarError(true)}
                      className="h-12 w-12 rounded-xl border border-[#334155] object-cover"
                    />
                  ) : (
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#334155] bg-[#1E293B] font-display text-base font-bold text-[#38BDF8]">
                      {githubData.profile.login.slice(0, 2).toUpperCase()}
                    </div>
                  )}

                  <div className="min-w-0">
                    <h3 className="font-display truncate text-base font-bold text-white">
                      {githubData.profile.name}
                    </h3>
                    <div className="font-mono text-xs text-[#38BDF8]">
                      @{githubData.profile.login}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 border-t border-[#1E293B] pt-3 text-center sm:border-t-0 sm:border-l sm:pt-0 sm:pl-4">
                  <div>
                    <div className="font-mono text-base font-semibold text-white tabular-nums">
                      {githubData.profile.publicRepos}
                    </div>
                    <div className="text-[11px] text-slate-400">Repos</div>
                  </div>
                  <div>
                    <div className="font-mono text-base font-semibold text-white tabular-nums">
                      {githubData.profile.followers}
                    </div>
                    <div className="text-[11px] text-slate-400">Followers</div>
                  </div>
                  <div>
                    <div className="font-mono text-base font-semibold text-white tabular-nums">
                      {githubData.profile.following}
                    </div>
                    <div className="text-[11px] text-slate-400">Following</div>
                  </div>
                </div>
              </div>

              {languageSummary.length > 0 && (
                <div className="mt-4 border-t border-[#1E293B] pt-3">
                  <div className="flex h-1.5 w-full overflow-hidden rounded-full bg-[#1E293B]">
                    {languageSummary.map((lang) => (
                      <div
                        key={lang.name}
                        style={{ width: `${lang.percent}%` }}
                        className={lang.colorClass}
                        title={`${lang.name}: ${lang.count} repos`}
                      />
                    ))}
                  </div>
                  <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-slate-300">
                    {languageSummary.map((lang) => (
                      <span key={lang.name} className="inline-flex items-center gap-1.5 font-mono">
                        <span className={`h-2 w-2 rounded-full ${lang.colorClass}`} aria-hidden="true" />
                        <span>{lang.name}</span>
                        <span className="text-slate-400 tabular-nums">{lang.count}</span>
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Search, Language Filter & Sort */}
            <div className="space-y-2.5">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                <div className="relative flex-1">
                  <Search
                    className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#64748B]"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search repositories..."
                    aria-label="Search GitHub repositories"
                    className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] py-2 pr-3 pl-9 text-xs text-[#0F172A] placeholder:text-[#64748B] focus:border-[#2563EB] focus:bg-white focus:outline-none sm:text-sm"
                  />
                </div>

                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as 'updated' | 'stars')}
                  aria-label="Sort repositories"
                  className="rounded-lg border border-[#E2E8F0] bg-white px-3 py-2 text-xs font-medium text-[#334155] focus:border-[#2563EB] focus:outline-none"
                >
                  <option value="updated">Recent</option>
                  <option value="stars">Stars</option>
                </select>
              </div>

              <div className="flex flex-wrap items-center gap-1">
                {languages.map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => setSelectedLanguage(lang)}
                    className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      selectedLanguage === lang
                        ? 'bg-[#2563EB] text-white'
                        : 'border border-[#E2E8F0] bg-[#F8FAFC] text-[#334155] hover:border-[#2563EB]/50 hover:text-[#2563EB]'
                    }`}
                  >
                    {lang}
                  </button>
                ))}
              </div>
            </div>

            {filteredRepos.length === 0 ? (
              <div className="rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 text-sm text-[#475569]">
                No repositories match your search or language filter.
              </div>
            ) : (
              <div
                className={
                  embedded
                    ? 'max-h-[760px] space-y-3 overflow-y-auto pr-1'
                    : 'grid gap-5 md:grid-cols-2 lg:grid-cols-3'
                }
              >
                {filteredRepos.map((repo, idx) => (
                  <motion.article
                    key={repo.id}
                    initial={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{ duration: 0.24, delay: Math.min(idx * 0.035, 0.2) }}
                    whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                    className="surface-card surface-card-hover flex flex-col justify-between rounded-xl bg-[#F8FAFC]/70 p-4"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <h4 className="font-display text-sm font-bold text-[#0F172A] break-words sm:text-base">
                          {repo.name}
                        </h4>
                        <a
                          href={toSafeExternalUrl(repo.htmlUrl)}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${repo.name} on GitHub`}
                          className="rounded p-1 text-[#64748B] hover:text-[#2563EB] shrink-0"
                        >
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      </div>

                      <p className="mt-1.5 text-xs leading-relaxed text-[#475569] sm:text-sm">
                        {repo.description || 'No description provided in repository metadata.'}
                      </p>
                    </div>

                    <div className="mt-3.5 border-t border-[#E2E8F0] pt-2.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-mono font-medium text-[#2563EB]">
                          {repo.language || 'Mixed'}
                        </span>
                        <div className="flex items-center gap-3 font-mono text-[#334155] tabular-nums">
                          <span className="inline-flex items-center gap-1">
                            <Star className="h-3.5 w-3.5 text-[#64748B]" aria-hidden="true" />
                            {repo.stargazersCount}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <GitFork className="h-3.5 w-3.5 text-[#64748B]" aria-hidden="true" />
                            {repo.forksCount}
                          </span>
                        </div>
                      </div>
                      <div className="mt-1.5 font-mono text-[11px] text-[#64748B] tabular-nums">
                        Updated {formatDate(repo.updatedAt)}
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            )}
          </div>
        ) : null}
      </div>
    </section>
  );
}
