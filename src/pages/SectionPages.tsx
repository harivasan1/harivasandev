import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { usePortfolio } from '../contexts/PortfolioContext';
import { ProjectsSection } from '../components/ProjectsSection';
import { GithubSection } from '../components/GithubSection';
import { EducationExperienceSection } from '../components/EducationExperienceSection';
import { CertificationsSection } from '../components/CertificationsSection';
import { ResumeCenterSection } from '../components/ResumeCenterSection';
import { ContactSection } from '../components/ContactSection';
import { StudyResearchSection } from '../components/StudyResearchSection';
import { ModuleTechBanner } from '../components/ModuleTechBanner';

function SubPageShell({
  current,
  subtitle,
  children,
}: {
  current: string;
  subtitle?: string;
  children: ReactNode;
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="min-h-[75vh]">
      <ModuleTechBanner current={current} subtitle={subtitle} />
      <motion.div
        key={`content-${current}`}
        initial={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.32, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
}

export function ProjectsPage() {
  const { portfolio, githubUsername, githubData, githubLoading, githubError, refreshGithub } =
    usePortfolio();
  return (
    <SubPageShell
      current="Projects & Research"
      subtitle="Featured engineering builds, live GitHub repositories, study materials, and research documentation."
    >
      <div className="mx-auto max-w-[1280px] px-4 py-12 sm:px-6 lg:py-14">
        <div className="grid items-start gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ProjectsSection portfolio={portfolio} embedded />
          </div>
          <div className="lg:col-span-5">
            <GithubSection
              portfolio={portfolio}
              githubUsername={githubUsername}
              githubData={githubData}
              githubLoading={githubLoading}
              githubError={githubError}
              onRetry={() => void refreshGithub()}
              embedded
            />
          </div>
        </div>
      </div>

      <StudyResearchSection portfolio={portfolio} />
    </SubPageShell>
  );
}

export function CareerPage() {
  const { portfolio, resumePdfEndpoint, resumeFilename, resumeUpdatedAt } = usePortfolio();
  return (
    <SubPageShell
      current="Career, Resume & Contact"
      subtitle="Education, industrial training, certifications, downloadable resume, and direct contact."
    >
      <EducationExperienceSection portfolio={portfolio} />
      <CertificationsSection portfolio={portfolio} />
      <ResumeCenterSection
        portfolio={portfolio}
        resumePdfEndpoint={resumePdfEndpoint}
        resumeFilename={resumeFilename}
        resumeUpdatedAt={resumeUpdatedAt}
      />
      <ContactSection portfolio={portfolio} />
    </SubPageShell>
  );
}
