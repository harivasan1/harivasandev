import type { LinkedInManualProfile, PortfolioData } from '../types/portfolio';

export const DEFAULT_RESUME_PDF_URL = '/assets/aistudio/HARIVASAN_K_Resume__2__f185d2be.pdf';

export const HARIVASAN_PORTFOLIO_DATA: PortfolioData = {
  name: 'Harivasan K',
  title: 'MCA Student & Full-Stack AI Developer',
  location: 'Chengalpattu, Tamil Nadu',
  email: 'kharivasan@gmail.com',
  phone: '+91 93425 65770',
  availabilityText: 'Open to Entry-Level Software Development Roles',
  showPhonePublicly: false,
  githubUrl: 'https://github.com/harivasan1',
  linkedinUrl: 'https://www.linkedin.com/in/harivasan-k-',
  youtubeUrl: 'https://www.youtube.com/@AIMultiNexa',
  instagramUrl: 'https://www.instagram.com/aimultinexa?dmpr=MWdkbGY0ODEwejB2aQ==',
  otherLinks: [
    {
      label: 'Journal Search MCP Deployment',
      url: 'https://journal-search-mcp.onrender.com/mcp',
    },
    {
      label: 'YouTube (@AIMultiNexa)',
      url: 'https://www.youtube.com/@AIMultiNexa',
    },
    {
      label: 'Instagram (@aimultinexa)',
      url: 'https://www.instagram.com/aimultinexa?dmpr=MWdkbGY0ODEwejB2aQ==',
    },
  ],
  careerObjective:
    'Motivated and results-oriented MCA student with hands-on experience in full-stack web development. Skilled in stack technologies, Python, machine learning and building API-based applications. Have worked on practical projects that include scalable web applications, research tools and intelligent systems. Currently focused on expanding knowledge in cloud computing and Google Cloud Platform (GCP). Looking for an entry-level software development role to use skills work, on real-world projects and grow within a technology-driven environment.',
  developerIntro:
    'Building practical full-stack web applications, API-driven research tools, and intelligent RAG systems with Python, React, and Node.js.',
  aboutMe:
    'I am Harivasan K, an MCA student at Karpaga Vinayaga College of Engineering and Technology, Padalam, with a BCA degree from Rajeshwari Vedachalam Government Arts College, Chengalpattu. My hands-on work covers full-stack MERN applications, Python machine learning pipelines, Retrieval-Augmented Generation (RAG) assistants, and MCP academic search servers, alongside an industrial internship building collaborative filtering recommendation systems at VEI Technologies.',
  problemSolvingApproach:
    'I focus on breaking complex workflows into modular APIs, clean user interfaces, and testable data pipelines—whether retrieving semantic document chunks via FAISS, querying scholarly metadata across OpenAlex and Crossref, or building responsive CRUD dashboards.',
  currentlyLearning: 'Cloud Computing on Google Cloud Platform (GCP)',
  education: [
    {
      degree: 'Master of Computer Applications (MCA)',
      institution: 'Karpaga Vinayaga College of Engineering and Technology, Padalam',
      universityOrBoard: 'Postgraduate Program',
      period: '2025 – 2027 (Pursuing)',
      score: 'Pursuing',
      highlights: [
        'Expanding practical knowledge in cloud computing on Google Cloud Platform (GCP) and intelligent systems.',
      ],
    },
    {
      degree: 'Bachelor of Computer Applications (BCA)',
      institution: 'Rajeshwari Vedachalam Government Arts College, Chengalpattu',
      universityOrBoard: 'Undergraduate Degree',
      period: '2022 – 2025',
      score: '63%',
      highlights: [
        'Built foundational programming and software engineering skills across web development and databases.',
      ],
    },
    {
      degree: 'Higher Secondary Certificate (HSC)',
      institution: 'Ramakrishna Mission Vidyalaya Matric Hr. Sec. School',
      universityOrBoard: 'Higher Secondary',
      period: '2021 – 2022',
      score: '63%',
      highlights: [],
    },
    {
      degree: 'Secondary School Leaving Certificate (SSLC)',
      institution: 'Seventh Day Adventist Matric Hr. Sec. School, Chengalpattu',
      universityOrBoard: 'Secondary School',
      period: '2019 – 2020',
      score: '43%',
      highlights: [],
    },
  ],
  skills: [
    {
      category: 'Programming Languages',
      items: ['JavaScript', 'Python'],
    },
    {
      category: 'Frontend Development',
      items: ['HTML5', 'CSS3', 'React.js'],
    },
    {
      category: 'Backend Development',
      items: ['Node.js', 'Express.js', 'FastAPI', 'REST API'],
    },
    {
      category: 'Databases',
      items: ['MongoDB', 'Firebase', 'SQLite'],
    },
    {
      category: 'AI and Machine Learning',
      items: ['RAG', 'FAISS', 'OpenAI API', 'DBSCAN', 'Collaborative Filtering', 'Machine Learning'],
    },
    {
      category: 'Cloud and DevOps',
      items: ['Google Cloud Platform (GCP)', 'Docker'],
    },
    {
      category: 'Developer Tools',
      items: ['Git', 'GitHub', 'Visual Studio Code', 'Postman', 'MS Office'],
    },
    {
      category: 'Other Technical Skills',
      items: ['MCP', 'Streamlit', 'pypdf'],
    },
    {
      category: 'AI & Design Tools Used for Development',
      items: ['Codex', 'Google AI Studio', 'Antigravity', 'Figma', 'Stitch'],
    },
  ],
  projects: [
    {
      slug: 'digimanagepro',
      title: 'DigiManagePro',
      category: 'Full Stack Development',
      shortDescription:
        'AI-powered multi-channel digital marketing management SaaS workspace for agencies featuring governed analytics, Lead CRM, reporting, and approvals.',
      problemStatement:
        'Digital marketing agencies manage campaigns, leads, analytics, and client approvals across disconnected ad platforms and reporting tools.',
      solution:
        'Built a unified multi-client SaaS workspace consolidating Google Ads, Meta Ads, GA4 analytics, Lead CRM, governed reporting, approvals, and AI-assisted workflows.',
      architecture:
        'Responsive multi-client workspace frontend deployed on Vercel -> Governed analytics & CRM modules -> Reporting, approvals, and AI-assisted workflow layers.',
      contribution:
        'Designed and built the multi-channel marketing management workspace interface, theme/motion preferences, CRM, analytics views, and Vercel deployment.',
      techStack: ['React.js', 'Tailwind CSS', 'REST API', 'AI Workflows', 'Vercel'],
      highlights: [
        'Multi-channel marketing management SaaS platform built for digital agencies.',
        'Governed multi-client workspace covering Google Ads, Meta Ads, and GA4 analytics.',
        'Integrated Lead CRM, reporting, approvals, and AI-assisted workflows.',
        'Live deployment on Vercel with light/dark theme and reduced-motion preferences.',
      ],
      githubUrl: '',
      liveUrl: 'https://digimanagepro.vercel.app',
      screenshotUrl: '',
    },
    {
      slug: 'ai-study-assistant',
      title: 'AI Study Assistant',
      category: 'AI / Machine Learning',
      shortDescription:
        'AI-powered study assistant enabling students to upload PDF study materials, ask document-grounded questions, generate summaries, and take quizzes.',
      problemStatement:
        'Students studying dense PDF textbooks and lecture notes need fast, accurate answers and self-testing tools grounded in their own study files.',
      solution:
        'Built a Retrieval-Augmented Generation (RAG) workflow using pypdf text extraction, chunking, OpenAI embeddings, FAISS vector search, summarization, and multiple-choice quiz generation.',
      architecture:
        'Streamlit frontend -> pypdf text extraction & chunking -> OpenAI embeddings -> FAISS semantic vector index -> OpenAI context-aware response & MCQ generation.',
      contribution:
        'Sole developer of the academic project: implemented PDF ingestion, chunking, FAISS indexing, RAG Q&A, summarization, and quiz generation.',
      techStack: ['Python', 'Streamlit', 'OpenAI API', 'RAG', 'FAISS', 'pypdf'],
      highlights: [
        'Developed an AI-powered study assistant that enables students to upload PDF study materials and ask questions based on the document content.',
        'Implemented Retrieval-Augmented Generation (RAG) using OpenAI embeddings and FAISS semantic search to retrieve relevant document chunks before generating answers.',
        'Added document summarization and multiple-choice quiz generation features using OpenAI.',
        'Implemented PDF text extraction, text chunking, embeddings, vector search, and context-aware response generation.',
      ],
      githubUrl: 'https://github.com/harivasan1/Ai-study-assistant',
      liveUrl: '',
      screenshotUrl: '',
    },
    {
      slug: 'journal-search-mcp-server',
      title: 'Journal Search MCP Server',
      category: 'Backend Development',
      shortDescription:
        'MCP-based academic research search server integrating OpenAlex, Semantic Scholar, and Crossref APIs, deployed on Render.',
      problemStatement:
        'Researchers and AI tools need a unified endpoint to discover academic papers, authors, journals, and citations across multiple scholarly databases.',
      solution:
        'Created a FastAPI and Model Context Protocol (MCP) server packaged with Docker and SQLite that unifies OpenAlex, Semantic Scholar, and Crossref discovery endpoints.',
      architecture:
        'FastAPI & MCP server (Dockerized on Render) -> SQLite metadata cache -> Upstream OpenAlex, Semantic Scholar, and Crossref REST integrations.',
      contribution:
        'Designed and implemented the MCP & REST API endpoints, integrated three scholarly APIs, containerized with Docker, and deployed to Render.',
      techStack: ['Python', 'FastAPI', 'MCP', 'Docker', 'SQLite', 'REST API'],
      highlights: [
        'Developed an MCP-based academic research search server for papers, authors, journals, and citations.',
        'Integrated OpenAlex, Semantic Scholar, and Crossref APIs for research discovery and metadata retrieval.',
        'Deployed the application on Render with MCP and REST API endpoints.',
      ],
      githubUrl: '',
      liveUrl: 'https://journal-search-mcp.onrender.com/mcp',
      docsUrl:
        '/assets/aistudio/Journal_Search_MCP_Expanded_Visual_Technical_Documentation_Harivasan_K_d5bd195b.pdf',
      screenshotUrl: '',
    },
    {
      slug: 'learning-management-system-mern',
      title: 'Learning Management System (MERN Stack)',
      category: 'Full Stack Development',
      shortDescription:
        'Full-stack MERN learning management platform featuring user authentication, course management, and a responsive UI.',
      problemStatement:
        'Educators and learners require a structured web portal to manage courses and authenticated student access.',
      solution:
        'Built an end-to-end MERN application with React.js frontend, Express.js/Node.js REST backend, authentication flows, and MongoDB persistence.',
      architecture:
        'React.js responsive client -> Express.js / Node.js API & authentication layer -> MongoDB collections for users and courses.',
      contribution:
        'Implemented full-stack user authentication, course management APIs, and responsive UI.',
      techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
      highlights: [
        'Developed a full-stack learning management system.',
        'Implemented user authentication, course management, and responsive UI.',
      ],
      githubUrl: '',
      liveUrl: '',
      screenshotUrl: '',
    },
    {
      slug: 'employee-hr-management-system',
      title: 'Employee HR Management System',
      category: 'Full Stack Development',
      shortDescription:
        'Full-stack MERN employee records management application featuring CRUD operations and an interactive HR dashboard.',
      problemStatement:
        'HR workflows require centralized employee record creation, updates, and structured inspection.',
      solution:
        'Engineered a MERN stack HR application with complete CRUD endpoints and an interactive React.js dashboard for managing employee records.',
      architecture:
        'React.js interactive dashboard -> Express.js & Node.js CRUD REST API -> MongoDB employee records store.',
      contribution:
        'Built CRUD API endpoints and the interactive frontend dashboard for employee record management.',
      techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
      highlights: [
        'Developed an employee management application with CRUD operations.',
        'Built an interactive dashboard for managing employee records.',
      ],
      githubUrl: '',
      liveUrl: '',
      screenshotUrl: '',
    },
    {
      slug: 'fraud-detection-using-dbscan',
      title: 'Fraud Detection Using DBSCAN',
      category: 'AI / Machine Learning',
      shortDescription:
        'Unsupervised machine learning anomaly and fraud detection pipeline powered by the DBSCAN clustering algorithm.',
      problemStatement:
        'Detecting anomalous or fraudulent transactions requires identifying outliers that do not conform to dense normal behavioral clusters.',
      solution:
        'Implemented data preprocessing and density-based spatial clustering (DBSCAN) in Python to isolate anomalous records.',
      architecture:
        'Raw transaction dataset -> Python data preprocessing -> DBSCAN density clustering -> Anomaly & outlier identification.',
      contribution:
        'Performed data preprocessing, feature preparation, and DBSCAN clustering for anomaly detection.',
      techStack: ['Python', 'Machine Learning', 'DBSCAN'],
      highlights: [
        'Developed a machine learning model for fraud detection using the DBSCAN clustering algorithm.',
        'Performed data preprocessing and anomaly detection.',
      ],
      githubUrl: '',
      liveUrl: '',
      screenshotUrl: '',
    },
    {
      slug: 'medicareflow',
      title: 'MediCareFlow',
      category: 'Frontend Development',
      shortDescription:
        'Responsive healthcare management web application with clean navigation and structured patient-facing pages.',
      problemStatement:
        'Healthcare portals must present clear information and accessible navigation across desktop and mobile screens.',
      solution:
        'Created a responsive React.js web interface using semantic HTML5 and CSS3 focused on intuitive navigation.',
      architecture:
        'Component-based React.js UI -> Semantic HTML5 structure -> Responsive CSS3 layouts.',
      contribution:
        'Built responsive pages and user-friendly navigation flows in React.js, HTML5, and CSS3.',
      techStack: ['React.js', 'HTML5', 'CSS3'],
      highlights: [
        'Developed a healthcare management web application.',
        'Built responsive pages and user-friendly navigation.',
      ],
      githubUrl: '',
      liveUrl: '',
      screenshotUrl: '',
    },
  ],
  internships: [
    {
      role: 'Industrial Trainee',
      organization: 'VEI Technologies Pvt. Ltd., Chennai',
      period: '05 Jan 2026 – 31 Jan 2026',
      projectTitle:
        'Implementation of a Movie Recommendation System Using Collaborative Filtering Techniques',
      technologies: ['Python', 'Machine Learning', 'Collaborative Filtering'],
      highlights: [
        'Successfully completed one-month industrial training (05 Jan 2026 – 31 Jan 2026).',
        'Learned collaborative filtering techniques for recommendation systems.',
        'Gained practical exposure to software development and machine learning concepts.',
        'Worked on implementing a movie recommendation system.',
      ],
    },
  ],
  certifications: [
    {
      title: 'Industrial Training – Movie Recommendation System',
      issuer: 'VEI Technologies Pvt. Ltd., Chennai',
      date: 'Jan 2026',
      credentialId: '',
      verificationUrl: '',
      details: 'One-month industrial training on collaborative filtering recommendation systems.',
    },
    {
      title: 'Industry-Oriented Training in React JS',
      issuer: 'IQMath Technologies & StartupTN',
      date: 'Completed',
      credentialId: '',
      verificationUrl: '',
      details: 'Industry-oriented React.js frontend development training.',
    },
    {
      title: 'AI Vibe Coding Workshop',
      issuer: 'EMC',
      date: 'Completed',
      credentialId: '',
      verificationUrl: '',
      details: 'Workshop on AI-assisted application development workflows.',
    },
    {
      title: 'Designing a Digital Payment System from Scratch',
      issuer: 'GUVI × HCL',
      date: 'Completed',
      credentialId: '',
      verificationUrl: '',
      details: 'System design training covering digital payment architecture.',
    },
    {
      title: 'Udemy Certification (Web Development)',
      issuer: 'Udemy',
      date: 'Completed',
      credentialId: '',
      verificationUrl: '',
      details: 'Web development certification.',
    },
    {
      title: 'Claude Code Workshop Certificate',
      issuer: 'Claude Code Workshop',
      date: '29 Aug 2026',
      credentialId: '',
      verificationUrl: '',
      details: 'Workshop focused on Claude Code and AI-assisted software development.',
    },
  ],
  achievements: [
    'Presented a paper at an International Conference.',
    'Participated in an 8-Hour Hackathon.',
    'Successfully completed multiple industry training programs and technical workshops.',
    'Google Cloud – Cloud Technical Series | Agentic AI Edition: Completed 3 hands-on labs and earned the Cloud Technical Series badge, demonstrating practical exposure to Google Cloud and Agentic AI technologies.',
  ],
  languages: ['Tamil', 'English', 'Hindi'],
};

export const HARIVASAN_DEFAULT_RAW_TEXT = `HARIVASAN K
Chengalpattu, Tamil Nadu | +91 93425 65770 | kharivasan@gmail.com
github.com/harivasan1 | linkedin.com/in/harivasan-k-
Career Objective: Motivated and results-oriented MCA student with hands-on experience in full-stack web development. Skilled in stack technologies, Python, machine learning and building API-based applications. Have worked on practical projects that include scalable web applications, research tools and intelligent systems. Currently focused on expanding knowledge in cloud computing and Google Cloud Platform (GCP).
Projects:
1. AI Study Assistant (Python, Streamlit, OpenAI API, RAG, FAISS, pypdf) — https://github.com/harivasan1/Ai-study-assistant
2. Journal Search MCP Server (Python, FastAPI, MCP, Docker, SQLite, REST API) — https://journal-search-mcp.onrender.com/mcp
3. Learning Management System (MERN Stack: React.js, Node.js, Express.js, MongoDB)
4. Employee HR Management System (React.js, Node.js, Express.js, MongoDB)
5. Fraud Detection Using DBSCAN (Python, Machine Learning, DBSCAN)
6. MediCareFlow (React.js, HTML5, CSS3)
Internship: Industrial Trainee — VEI Technologies Pvt. Ltd., Chennai (05 Jan 2026 – 31 Jan 2026), Movie Recommendation System Using Collaborative Filtering Techniques.
Education: MCA (2025 – 2027 Pursuing) Karpaga Vinayaga College of Engineering and Technology, Padalam; BCA (2022 – 2025, 63%) Rajeshwari Vedachalam Government Arts College, Chengalpattu; HSC (2021 – 2022, 63%) Ramakrishna Mission Vidyalaya Matric Hr. Sec. School; SSLC (2019 – 2020, 43%) Seventh Day Adventist Matric Hr. Sec. School, Chengalpattu.
Technical Skills: JavaScript, Python, HTML5, CSS3, React.js, Node.js, Express.js, MongoDB, Firebase, Git, GitHub, Visual Studio Code, Postman, MS Office.
AI & Design Tools Used for Development: Codex, Google AI Studio, Antigravity, Figma, Stitch.
Certifications: Industrial Training – Movie Recommendation System (VEI Technologies), Industry-Oriented Training in React JS (IQMath Technologies & StartupTN), AI Vibe Coding Workshop (EMC), Designing a Digital Payment System from Scratch (GUVI × HCL), Udemy Certification (web development), Claude Code Workshop Certificate (29 Aug 2026).
Achievements: Presented a paper at an International Conference; Participated in an 8-Hour Hackathon; Google Cloud – Cloud Technical Series | Agentic AI Edition (3 hands-on labs & badge).
Languages: Tamil, English, Hindi.`;

export function buildDefaultLinkedInProfile(data: PortfolioData): LinkedInManualProfile {
  return {
    headline: `${data.title} | Full-Stack MERN, Python & RAG Systems`,
    about: data.aboutMe,
    currentRole: data.internships[0]
      ? `${data.internships[0].role} at ${data.internships[0].organization} (${data.internships[0].period})`
      : 'Unavailable',
    educationSummary: data.education[0]
      ? `${data.education[0].degree} — ${data.education[0].institution} (${data.education[0].period})`
      : 'Unavailable',
    featuredSkills: data.skills.flatMap((s) => s.items).slice(0, 12),
  };
}

export function extractGithubUsername(urlOrHandle: string): string | null {
  if (!urlOrHandle || urlOrHandle === 'Unavailable') return null;
  const cleaned = urlOrHandle.trim();
  const match = cleaned.match(/github\.com\/([a-zA-Z0-9-]{1,39})/i);
  if (match && match[1]) return match[1];
  if (/^[a-zA-Z0-9](?:[a-zA-Z0-9]|-(?=[a-zA-Z0-9])){0,38}$/.test(cleaned)) {
    return cleaned;
  }
  return null;
}

export function isSafeHttpUrl(url: string | undefined | null): boolean {
  if (!url || url === 'Unavailable' || !url.trim()) return false;
  try {
    const parsed = new URL(url.startsWith('http') ? url : `https://${url}`);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function toSafeExternalUrl(url: string): string {
  if (!url || url === 'Unavailable' || !url.trim()) return '#';
  const normalized =
    url.startsWith('http://') || url.startsWith('https://') ? url : `https://${url}`;
  return isSafeHttpUrl(normalized) ? normalized : '#';
}

export function isSafeAssetOrHttpUrl(url: string | undefined | null): boolean {
  if (!url || url === 'Unavailable' || !url.trim()) return false;
  if (url.startsWith('/assets/')) return true;
  return isSafeHttpUrl(url);
}

export function toSafeAssetOrExternalUrl(url: string): string {
  if (!url || url === 'Unavailable' || !url.trim()) return '#';
  if (url.startsWith('/assets/')) return url;
  return toSafeExternalUrl(url);
}

export function slugifyTitle(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'project';
}
