import { usePortfolio } from '../contexts/PortfolioContext';
import { HeroSection } from '../components/HeroSection';
import { MindMapSection } from '../components/MindMapSection';
import { TechMarquee } from '../components/TechMarquee';
import { LinkedInSection } from '../components/LinkedInSection';
import { SkillsSection } from '../components/SkillsSection';

export function HomePage() {
  const {
    portfolio,
    linkedIn,
    resumePdfEndpoint,
    githubData,
  } = usePortfolio();

  const stackItems = Array.from(
    new Set(portfolio.skills.flatMap((group) => group.items))
  );

  return (
    <>
      <HeroSection
        portfolio={portfolio}
        resumePdfEndpoint={resumePdfEndpoint}
        repoCount={githubData ? githubData.profile.publicRepos : null}
      />

      <TechMarquee items={stackItems} />

      <MindMapSection
        portfolio={portfolio}
        repoCount={githubData ? githubData.profile.publicRepos : null}
      />

      <LinkedInSection portfolio={portfolio} linkedIn={linkedIn} />

      <SkillsSection portfolio={portfolio} />
    </>
  );
}
