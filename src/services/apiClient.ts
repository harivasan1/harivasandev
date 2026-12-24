import type { GithubData } from '../types/portfolio';

interface GithubCacheEntry {
  expiresAt: number;
  data: GithubData;
}

const githubCache = new Map<string, GithubCacheEntry>();
const githubInFlight = new Map<string, Promise<GithubData>>();
const GITHUB_CACHE_TTL_MS = 5 * 60 * 1000;

function isValidGithubUsername(username: string): boolean {
  return /^[a-zA-Z0-9](?:[a-zA-Z0-9]|-(?=[a-zA-Z0-9])){0,38}$/.test(username);
}

export async function fetchGithubData(username: string): Promise<GithubData> {
  const cleanUsername = username.trim();
  if (!isValidGithubUsername(cleanUsername)) {
    throw new Error('Invalid GitHub username format.');
  }

  const cacheKey = cleanUsername.toLowerCase();
  const cached = githubCache.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) {
    return cached.data;
  }

  const existingPromise = githubInFlight.get(cacheKey);
  if (existingPromise) {
    return existingPromise;
  }

  const headers: Record<string, string> = {
    Accept: 'application/vnd.github+json',
  };

  const requestPromise = (async () => {

  const [profileRes, reposRes] = await Promise.all([
    fetch(`https://api.github.com/users/${encodeURIComponent(cleanUsername)}`, { headers }),
    fetch(
      `https://api.github.com/users/${encodeURIComponent(cleanUsername)}/repos?sort=updated&per_page=100&type=owner`,
      { headers }
    ),
  ]);

  if (profileRes.status === 404) {
    throw new Error(`GitHub user "${cleanUsername}" was not found.`);
  }

  if (
    profileRes.status === 403 ||
    profileRes.status === 429 ||
    reposRes.status === 403 ||
    reposRes.status === 429
  ) {
    throw new Error(
      'GitHub API rate limit temporarily reached. You can still open the verified GitHub profile directly.'
    );
  }

  if (!profileRes.ok || !reposRes.ok) {
    throw new Error('Unable to retrieve live GitHub repositories right now.');
  }

  const profileJson = await profileRes.json();
  const reposJson = await reposRes.json();

  const payload: GithubData = {
    profile: {
      login: profileJson.login,
      name: profileJson.name || profileJson.login,
      avatarUrl: profileJson.avatar_url,
      bio: profileJson.bio || null,
      htmlUrl: profileJson.html_url,
      location: profileJson.location || null,
      blog: profileJson.blog || null,
      publicRepos: Number(profileJson.public_repos ?? 0),
      followers: Number(profileJson.followers ?? 0),
      following: Number(profileJson.following ?? 0),
      createdAt: profileJson.created_at,
    },
    repos: Array.isArray(reposJson)
      ? reposJson.map((repo) => ({
          id: repo.id,
          name: repo.name,
          fullName: repo.full_name,
          description: repo.description || null,
          htmlUrl: repo.html_url,
          homepage: repo.homepage || null,
          language: repo.language || null,
          stargazersCount: Number(repo.stargazers_count ?? 0),
          forksCount: Number(repo.forks_count ?? 0),
          topics: Array.isArray(repo.topics) ? repo.topics : [],
          createdAt: repo.created_at,
          updatedAt: repo.updated_at,
          pushedAt: repo.pushed_at,
          isFork: Boolean(repo.fork),
        }))
      : [],
    fetchedAt: new Date().toISOString(),
  };

  githubCache.set(cacheKey, {
    expiresAt: Date.now() + GITHUB_CACHE_TTL_MS,
    data: payload,
  });

  return payload;
  })();

  githubInFlight.set(cacheKey, requestPromise);
  try {
    return await requestPromise;
  } finally {
    githubInFlight.delete(cacheKey);
  }
}

export interface AcademicWork {
  id: string;
  title: string;
  authors: string[];
  year: number | null;
  venue: string;
  citedByCount: number;
  url: string;
  isOpenAccess: boolean;
}

export async function searchAcademicWorks(query: string): Promise<AcademicWork[]> {
  const cleanQuery = query.trim();
  if (!cleanQuery) return [];

  const endpoint = `https://api.openalex.org/works?search=${encodeURIComponent(
    cleanQuery
  )}&per-page=8&select=id,title,publication_year,cited_by_count,doi,open_access,primary_location,authorships`;

  const response = await fetch(endpoint, {
    headers: {
      Accept: 'application/json',
    },
  });

  if (response.status === 429) {
    throw new Error('OpenAlex search rate limit reached briefly. Please try again in a moment.');
  }

  if (!response.ok) {
    throw new Error('Unable to fetch academic papers from OpenAlex right now.');
  }

  const json = await response.json();
  const results = Array.isArray(json?.results) ? json.results : [];

  return results
    .filter((work: Record<string, unknown>) => typeof work?.title === 'string' && work.title.trim())
    .map((work: Record<string, unknown>) => {
      const authorships = Array.isArray(work.authorships) ? work.authorships : [];
      const authors = authorships
        .slice(0, 3)
        .map((a) => {
          const authorObj = (a as { author?: { display_name?: string } })?.author;
          return authorObj?.display_name || '';
        })
        .filter(Boolean);

      const primaryLoc = work.primary_location as
        | { source?: { display_name?: string }; landing_page_url?: string }
        | undefined;
      const openAccess = work.open_access as { is_oa?: boolean; oa_url?: string } | undefined;

      const resolvedUrl =
        openAccess?.oa_url ||
        primaryLoc?.landing_page_url ||
        (typeof work.doi === 'string' ? work.doi : '') ||
        (typeof work.id === 'string' ? work.id : '');

      return {
        id: String(work.id || work.title),
        title: String(work.title).trim(),
        authors,
        year: typeof work.publication_year === 'number' ? work.publication_year : null,
        venue: primaryLoc?.source?.display_name || 'Academic Publication',
        citedByCount: Number(work.cited_by_count ?? 0),
        url: resolvedUrl,
        isOpenAccess: Boolean(openAccess?.is_oa),
      };
    });
}
