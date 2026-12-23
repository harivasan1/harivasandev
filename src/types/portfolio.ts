export interface EducationItem {
  degree: string;
  institution: string;
  universityOrBoard: string;
  period: string;
  score: string;
  highlights: string[];
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export interface ProjectItem {
  slug: string;
  title: string;
  category: string;
  shortDescription: string;
  problemStatement: string;
  solution: string;
  architecture: string;
  contribution: string;
  techStack: string[];
  highlights: string[];
  githubUrl: string;
  liveUrl: string;
  docsUrl?: string;
  screenshotUrl: string;
}

export interface InternshipItem {
  role: string;
  organization: string;
  period: string;
  projectTitle: string;
  technologies: string[];
  highlights: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  credentialId: string;
  verificationUrl: string;
  details: string;
}

export interface ExternalLinkItem {
  label: string;
  url: string;
}

export interface LinkedInManualProfile {
  headline: string;
  about: string;
  currentRole: string;
  educationSummary: string;
  featuredSkills: string[];
}

export interface PortfolioData {
  name: string;
  title: string;
  location: string;
  email: string;
  phone: string;
  availabilityText: string;
  showPhonePublicly: boolean;
  githubUrl: string;
  linkedinUrl: string;
  youtubeUrl?: string;
  instagramUrl?: string;
  otherLinks: ExternalLinkItem[];
  careerObjective: string;
  aboutMe: string;
  developerIntro: string;
  problemSolvingApproach: string;
  currentlyLearning: string;
  education: EducationItem[];
  skills: SkillCategory[];
  projects: ProjectItem[];
  internships: InternshipItem[];
  certifications: CertificationItem[];
  achievements: string[];
  languages: string[];
}

export interface GithubProfile {
  login: string;
  name: string;
  avatarUrl: string;
  bio: string | null;
  htmlUrl: string;
  location: string | null;
  blog: string | null;
  publicRepos: number;
  followers: number;
  following: number;
  createdAt: string;
}

export interface GithubRepo {
  id: number;
  name: string;
  fullName: string;
  description: string | null;
  htmlUrl: string;
  homepage: string | null;
  language: string | null;
  stargazersCount: number;
  forksCount: number;
  topics: string[];
  createdAt: string;
  updatedAt: string;
  pushedAt: string;
  isFork: boolean;
}

export interface GithubData {
  profile: GithubProfile;
  repos: GithubRepo[];
  fetchedAt: string;
}

export interface SearchResultItem {
  id: string;
  targetType: 'section' | 'route' | 'project' | 'external';
  targetValue: string;
  category: string;
  title: string;
  subtitle: string;
}
