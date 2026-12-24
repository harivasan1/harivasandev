import { useEffect, type ReactNode } from 'react';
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
import { SITE_URL, usePageSeo } from '../utils/seo';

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
  const {
    portfolio,
    githubUsername,
    githubData,
    githubLoading,
    githubError,
    ensureGithubLoaded,
    refreshGithub,
  } = usePortfolio();

  usePageSeo({
    title: 'Projects & Research — Harivasan K | React & Full-Stack Portfolio',
    description:
      'Explore full-stack React, MERN, Python, AI RAG, and MCP projects by Harivasan K alongside live GitHub repositories, technical documentation, and research guides.',
    path: '/projects',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Projects', item: `${SITE_URL}/projects` },
      ],
    },
  });

  useEffect(() => {
    ensureGithubLoaded();
  }, [ensureGithubLoaded]);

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

  usePageSeo({
    title: 'Career, Education & Resume — Harivasan K | Software Developer',
    description:
      'View Harivasan K’s MCA and BCA education, VEI Technologies industrial training, Google Cloud badge, certifications, downloadable resume PDF, and direct contact details.',
    path: '/career',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: 'Career & Resume', item: `${SITE_URL}/career` },
      ],
    },
  });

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
