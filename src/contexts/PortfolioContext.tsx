import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import {
  buildDefaultLinkedInProfile,
  DEFAULT_RESUME_PDF_URL,
  extractGithubUsername,
  HARIVASAN_DEFAULT_RAW_TEXT,
  HARIVASAN_PORTFOLIO_DATA,
} from '../data/harivasanResume';
import { fetchGithubData } from '../services/apiClient';
import type { GithubData, LinkedInManualProfile, PortfolioData } from '../types/portfolio';

interface PortfolioContextValue {
  portfolio: PortfolioData;
  linkedIn: LinkedInManualProfile;
  rawResumeText: string;
  resumeFilename: string;
  resumeUpdatedAt: string;
  resumePdfEndpoint: string;
  githubUsername: string | null;
  githubData: GithubData | null;
  githubLoading: boolean;
  githubError: string | null;
  ensureGithubLoaded: () => void;
  refreshGithub: () => Promise<void>;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

export function PortfolioProvider({ children }: { children: ReactNode }) {
  const portfolio = HARIVASAN_PORTFOLIO_DATA;
  const linkedIn = useMemo(() => buildDefaultLinkedInProfile(portfolio), [portfolio]);
  const rawResumeText = HARIVASAN_DEFAULT_RAW_TEXT;
  const resumeFilename = 'HARIVASAN_K_Resume.pdf';
  const resumeUpdatedAt = '2026-08-29';
  const resumePdfEndpoint = DEFAULT_RESUME_PDF_URL;

  const [githubData, setGithubData] = useState<GithubData | null>(null);
  const [githubLoading, setGithubLoading] = useState<boolean>(false);
  const [githubError, setGithubError] = useState<string | null>(null);
  const githubRequestedRef = useRef<boolean>(false);

  const githubUsername = useMemo(
    () => extractGithubUsername(portfolio.githubUrl),
    [portfolio.githubUrl]
  );

  const refreshGithub = useCallback(async () => {
    if (!githubUsername) {
      setGithubData(null);
      setGithubError(null);
      return;
    }
    githubRequestedRef.current = true;
    setGithubLoading(true);
    setGithubError(null);
    try {
      const data = await fetchGithubData(githubUsername);
      setGithubData(data);
    } catch (err) {
      setGithubError(err instanceof Error ? err.message : 'Unable to fetch GitHub data.');
      setGithubData(null);
    } finally {
      setGithubLoading(false);
    }
  }, [githubUsername]);

  const ensureGithubLoaded = useCallback(() => {
    if (githubRequestedRef.current || !githubUsername) return;
    void refreshGithub();
  }, [githubUsername, refreshGithub]);

  return (
    <PortfolioContext.Provider
      value={{
        portfolio,
        linkedIn,
        rawResumeText,
        resumeFilename,
        resumeUpdatedAt,
        resumePdfEndpoint,
        githubUsername,
        githubData,
        githubLoading,
        githubError,
        ensureGithubLoaded,
        refreshGithub,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio(): PortfolioContextValue {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error('usePortfolio must be used inside PortfolioProvider.');
  }
  return ctx;
}
