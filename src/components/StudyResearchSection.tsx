import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Download,
  FileText,
  FlaskConical,
  Image as ImageIcon,
} from 'lucide-react';
import type { PortfolioData } from '../types/portfolio';
import {
  isSafeAssetOrHttpUrl,
  isSafeHttpUrl,
  toSafeAssetOrExternalUrl,
  toSafeExternalUrl,
} from '../data/harivasanResume';

interface StudyResearchSectionProps {
  portfolio: PortfolioData;
}

const PERSONAL_CLOUD_INFOGRAPHIC =
  '/assets/aistudio/professional_Personal_Cloud_Server_d726e12c.png';
const MERN_LMS_STUDY_GUIDE_PDF =
  '/assets/aistudio/Design_and_Development_of_a_MERN_Stack-Based_Learning_Management_System_for_Faculty_Student_Communication_b6ef8a12.pdf';
const MULTI_AGENT_AI_STUDY_GUIDE_PDF =
  '/assets/aistudio/Design_and_Development_of_an_Intelligent_Multi-Agent_AI_Assistant_Using_Retrieval-Augmented_Generation__RAG__and_Model_Context_Protocol__MCP__8676316f.pdf';
const JOURNAL_SEARCH_MCP_DOCS_PDF =
  '/assets/aistudio/Journal_Search_MCP_Expanded_Visual_Technical_Documentation_Harivasan_K_d5bd195b.pdf';

const MERN_GUIDE_CHAPTERS = [
  '1. Project Initialization — Workspace setup for separated React + Vite frontend and Express backend folders.',
  '2. Frontend Setup (React + Vite) — src/components, src/pages, services/api.js, App.jsx routing, and Vite configuration.',
  '3. Backend Setup (Node.js + Express + MongoDB) — Mongoose schemas, controllers, Express routers, and db.js connection.',
  '4. Architecture & Data Flow Diagrams — End-to-end HTTP request lifecycle from React UI -> Express API -> MongoDB.',
  '5. Quick MERN Commands Summary — Vite initialization, Express/Mongoose setup, nodemon dev runner, and API testing.',
];

const MULTI_AGENT_GUIDE_MODULES = [
  'Modules 1–3: AI Foundations, Tokenization, Context Windows, Embeddings, Vector DBs & Frontier AI Tools.',
  'Modules 4–6: Prompt Engineering, RTCFR Prompt Framework, and End-to-End LLM Inference & Memory Pipeline.',
  'Modules 7–10: Retrieval-Augmented Generation (RAG), Transformer Architecture, Gen AI Loop & AI Roadmap.',
  'Modules 11–13: AI Success Framework, AI Team as a Digital Company, and API/Webhook Automation (n8n, Make, Zapier).',
  'Modules 14–16: Autonomous AI Agents, Model Context Protocol (MCP) Architecture, and Foundation Model SDKs.',
  'Modules 17–20: Build-Ready AI Projects, Industry Verticals, AI Career Paths & Future AI Trends.',
];

const JOURNAL_MCP_DOCS_SECTIONS = [
  'Sections 1–4: Executive Summary, Academic API Integration (OpenAlex, Crossref, Semantic Scholar) & Python 3.12 Stack.',
  'Sections 5–7: Layered MCP stdio + FastAPI Gateway Architecture, 9 MCP Tools, REST Endpoints & SQLite TTL Cache.',
  'Sections 8–10: Security Controls, Production Safeguards, Remediation Checklist & Citation Search Workflows.',
  'Appendices A–E: Visual System Architecture, Request Lifecycle, Defence-in-Depth, Kubernetes Topology & Resilience Specs.',
];

export function StudyResearchSection({ portfolio }: StudyResearchSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  const [showMernOutline, setShowMernOutline] = useState(false);
  const [showMultiAgentOutline, setShowMultiAgentOutline] = useState(false);
  const [showJournalMcpOutline, setShowJournalMcpOutline] = useState(false);

  const studyBuilds = portfolio.projects.filter(
    (p) =>
      p.slug === 'ai-study-assistant' ||
      p.slug === 'journal-search-mcp-server' ||
      p.slug === 'fraud-detection-using-dbscan'
  );

  return (
    <section
      id="study-research"
      className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:py-16"
    >
      {/* Header */}
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-[#E2E8F0] pb-4 dark:border-[#1E293B]">
        <div>
          <div className="inline-flex items-center gap-2 font-mono text-xs font-medium text-[#2563EB] dark:text-[#06B6D4]">
            <FlaskConical className="h-4 w-4" aria-hidden="true" />
            <span>Academic Research &amp; Learning Workspace</span>
          </div>
          <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-[#111827] dark:text-white sm:text-3xl">
            Study Material &amp; Research
          </h2>
          <p className="mt-1 max-w-2xl text-sm text-[#64748B] dark:text-[#94A3B8]">
            Technical study guides, architecture references, and verified research builds.
          </p>
        </div>
      </div>

      {/* Uploaded Study Materials & Research Guides */}
      <div className="mb-10">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-lg font-bold text-[#111827] dark:text-white">
            Featured Study Materials &amp; Research Guides
          </h3>
          <span className="font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
            4 Resources · Created by {portfolio.name}
          </span>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Resource 1: Multi-Agent AI Assistant (RAG & MCP) Study Guide PDF */}
          <motion.article
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35 }}
            className="surface-card flex flex-col justify-between overflow-hidden rounded-2xl"
          >
            <div className="p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#2563EB] dark:text-[#06B6D4]">
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>AI, RAG &amp; MCP Research Guide</span>
                </span>
                <span className="text-[#64748B] dark:text-[#94A3B8]">112 Pages · PDF</span>
              </div>

              <h3 className="font-display mt-2 text-lg font-bold text-[#111827] dark:text-white">
                Design and Development of an Intelligent Multi-Agent AI Assistant Using
                Retrieval-Augmented Generation (RAG) and Model Context Protocol (MCP)
              </h3>

              <p className="mt-2 text-xs leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
                Comprehensive 20-module handbook spanning LLM architectures, embeddings, vector
                search, RTCFR prompt engineering, RAG workflows, autonomous agents, MCP client–server
                protocols, and full-stack AI deployment.
              </p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {['Multi-Agent AI', 'RAG', 'MCP', 'LLMs', 'Prompt Engineering', 'AI SDKs'].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 font-mono text-[11px] text-[#334155] dark:border-[#1E293B] dark:bg-[#090D16] dark:text-[#CBD5E1]"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>

              <div className="mt-4 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 dark:border-[#1E293B] dark:bg-[#090D16]">
                <button
                  type="button"
                  onClick={() => setShowMultiAgentOutline((prev) => !prev)}
                  className="flex w-full items-center justify-between text-left text-xs font-semibold text-[#111827] dark:text-white"
                  aria-expanded={showMultiAgentOutline}
                >
                  <span>Study Guide Contents (20 Modules)</span>
                  {showMultiAgentOutline ? (
                    <ChevronUp className="h-4 w-4 text-[#2563EB] dark:text-[#06B6D4]" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-[#2563EB] dark:text-[#06B6D4]" />
                  )}
                </button>

                <AnimatePresence initial={false}>
                  {showMultiAgentOutline && (
                    <motion.ul
                      initial={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                      className="mt-3 space-y-2 border-t border-[#E2E8F0] pt-3 text-xs leading-relaxed text-[#64748B] dark:border-[#1E293B] dark:text-[#94A3B8]"
                    >
                      {MULTI_AGENT_GUIDE_MODULES.map((mod) => (
                        <li key={mod} className="flex items-start gap-2">
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB] dark:bg-[#06B6D4]"
                          />
                          <span>{mod}</span>
                        </li>
                      ))}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E8F0] bg-[#F8FAFC]/70 px-5 py-3.5 text-xs dark:border-[#1E293B] dark:bg-[#090D16] sm:px-6">
              <a
                href={MULTI_AGENT_AI_STUDY_GUIDE_PDF}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-[#2563EB] hover:underline dark:text-[#06B6D4]"
              >
                <span>Open Study Guide (PDF)</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <a
                href={MULTI_AGENT_AI_STUDY_GUIDE_PDF}
                download="Multi_Agent_AI_RAG_MCP_Study_Guide_Harivasan_K.pdf"
                className="inline-flex items-center gap-1.5 font-medium text-[#334155] hover:text-[#2563EB] dark:text-[#CBD5E1] dark:hover:text-[#06B6D4]"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download PDF</span>
              </a>
            </div>
          </motion.article>

          {/* Resource 2: Journal Search MCP Server Technical Documentation PDF */}
          <motion.article
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, delay: 0.04 }}
            className="surface-card flex flex-col justify-between overflow-hidden rounded-2xl"
          >
            <div className="p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#2563EB] dark:text-[#06B6D4]">
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Technical &amp; Security Reference</span>
                </span>
                <span className="text-[#64748B] dark:text-[#94A3B8]">18 Pages · PDF</span>
              </div>

              <h3 className="font-display mt-2 text-lg font-bold text-[#111827] dark:text-white">
                Journal Search MCP Server — Expanded Visual &amp; Security Technical Documentation
              </h3>

              <p className="mt-2 text-xs leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
                Engineering reference for the live Journal Search MCP Server detailing stdio &amp;
                FastAPI Streamable HTTP transports, OpenAlex/Crossref/Semantic Scholar adapters,
                SQLite caching, security audit findings, and Kubernetes deployment topology.
              </p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {['FastMCP', 'FastAPI', 'OpenAlex', 'Crossref', 'SQLite', 'Security'].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 font-mono text-[11px] text-[#334155] dark:border-[#1E293B] dark:bg-[#090D16] dark:text-[#CBD5E1]"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>

              <div className="mt-4 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 dark:border-[#1E293B] dark:bg-[#090D16]">
                <button
                  type="button"
                  onClick={() => setShowJournalMcpOutline((prev) => !prev)}
                  className="flex w-full items-center justify-between text-left text-xs font-semibold text-[#111827] dark:text-white"
                  aria-expanded={showJournalMcpOutline}
                >
                  <span>Documentation Sections &amp; Diagrams (16 + A–E)</span>
                  {showJournalMcpOutline ? (
                    <ChevronUp className="h-4 w-4 text-[#2563EB] dark:text-[#06B6D4]" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-[#2563EB] dark:text-[#06B6D4]" />
                  )}
                </button>

                <AnimatePresence initial={false}>
                  {showJournalMcpOutline && (
                    <motion.ul
                      initial={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                      className="mt-3 space-y-2 border-t border-[#E2E8F0] pt-3 text-xs leading-relaxed text-[#64748B] dark:border-[#1E293B] dark:text-[#94A3B8]"
                    >
                      {JOURNAL_MCP_DOCS_SECTIONS.map((sec) => (
                        <li key={sec} className="flex items-start gap-2">
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB] dark:bg-[#06B6D4]"
                          />
                          <span>{sec}</span>
                        </li>
                      ))}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E8F0] bg-[#F8FAFC]/70 px-5 py-3.5 text-xs dark:border-[#1E293B] dark:bg-[#090D16] sm:px-6">
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={JOURNAL_SEARCH_MCP_DOCS_PDF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#2563EB] hover:underline dark:text-[#06B6D4]"
                >
                  <span>Open Docs (PDF)</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                <a
                  href="https://journal-search-mcp.onrender.com/mcp"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#334155] hover:text-[#2563EB] dark:text-[#CBD5E1] dark:hover:text-[#06B6D4]"
                >
                  <span>Live MCP Endpoint</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              <a
                href={JOURNAL_SEARCH_MCP_DOCS_PDF}
                download="Journal_Search_MCP_Technical_Documentation_Harivasan_K.pdf"
                className="inline-flex items-center gap-1.5 font-medium text-[#334155] hover:text-[#2563EB] dark:text-[#CBD5E1] dark:hover:text-[#06B6D4]"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download PDF</span>
              </a>
            </div>
          </motion.article>

          {/* Resource 3: MERN Stack LMS Study Guide PDF */}
          <motion.article
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, delay: 0.08 }}
            className="surface-card flex flex-col justify-between overflow-hidden rounded-2xl"
          >
            <div className="p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#2563EB] dark:text-[#06B6D4]">
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Study Guide &amp; Architecture PDF</span>
                </span>
                <span className="text-[#64748B] dark:text-[#94A3B8]">28 Pages · PDF</span>
              </div>

              <h3 className="font-display mt-2 text-lg font-bold text-[#111827] dark:text-white">
                Design and Development of a MERN Stack-Based Learning Management System for
                Faculty–Student Communication
              </h3>

              <p className="mt-2 text-xs leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
                Complete step-by-step developer study guide detailing React + Vite frontend setup,
                Node.js + Express + MongoDB backend structure, Mongoose models, REST controllers,
                visual data-flow roadmaps, and full-stack commands.
              </p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {['React + Vite', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'REST API'].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 font-mono text-[11px] text-[#334155] dark:border-[#1E293B] dark:bg-[#090D16] dark:text-[#CBD5E1]"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>

              <div className="mt-4 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] p-3.5 dark:border-[#1E293B] dark:bg-[#090D16]">
                <button
                  type="button"
                  onClick={() => setShowMernOutline((prev) => !prev)}
                  className="flex w-full items-center justify-between text-left text-xs font-semibold text-[#111827] dark:text-white"
                  aria-expanded={showMernOutline}
                >
                  <span>Study Guide Contents (5 Modules)</span>
                  {showMernOutline ? (
                    <ChevronUp className="h-4 w-4 text-[#2563EB] dark:text-[#06B6D4]" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-[#2563EB] dark:text-[#06B6D4]" />
                  )}
                </button>

                <AnimatePresence initial={false}>
                  {showMernOutline && (
                    <motion.ul
                      initial={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? undefined : { opacity: 0, y: -4 }}
                      transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                      className="mt-3 space-y-2 border-t border-[#E2E8F0] pt-3 text-xs leading-relaxed text-[#64748B] dark:border-[#1E293B] dark:text-[#94A3B8]"
                    >
                      {MERN_GUIDE_CHAPTERS.map((chapter) => (
                        <li key={chapter} className="flex items-start gap-2">
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB] dark:bg-[#06B6D4]"
                          />
                          <span>{chapter}</span>
                        </li>
                      ))}
                    </motion.ul>
                  )}
                </AnimatePresence>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E8F0] bg-[#F8FAFC]/70 px-5 py-3.5 text-xs dark:border-[#1E293B] dark:bg-[#090D16] sm:px-6">
              <a
                href={MERN_LMS_STUDY_GUIDE_PDF}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-[#2563EB] hover:underline dark:text-[#06B6D4]"
              >
                <span>Open Study Guide (PDF)</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <a
                href={MERN_LMS_STUDY_GUIDE_PDF}
                download="MERN_Stack_LMS_Study_Guide_Harivasan_K.pdf"
                className="inline-flex items-center gap-1.5 font-medium text-[#334155] hover:text-[#2563EB] dark:text-[#CBD5E1] dark:hover:text-[#06B6D4]"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download PDF</span>
              </a>
            </div>
          </motion.article>

          {/* Resource 4: Personal Cloud Server PNG Direct Link (No Inline Image) */}
          <motion.article
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.35, delay: 0.12 }}
            className="surface-card flex flex-col justify-between overflow-hidden rounded-2xl"
          >
            <div className="p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                <span className="inline-flex items-center gap-1.5 font-semibold text-[#2563EB] dark:text-[#06B6D4]">
                  <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Architecture Infographic Link</span>
                </span>
                <span className="text-[#64748B] dark:text-[#94A3B8]">PNG File</span>
              </div>

              <h3 className="font-display mt-2 text-lg font-bold text-[#111827] dark:text-white">
                Personal Cloud Server — Raspberry Pi 3 Model B+ &amp; Nextcloud
              </h3>

              <p className="mt-2 text-xs leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
                Self-hosted cloud architecture covering Raspberry Pi OS, Nginx/Apache, MariaDB,
                Nextcloud, Docker &amp; Portainer, WireGuard VPN, UFW/Fail2Ban/ClamAV security,
                system monitoring, backup recovery, and hardware budget planning.
              </p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {['Raspberry Pi 3', 'Nextcloud', 'Linux', 'Docker', 'WireGuard VPN', 'UFW'].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 font-mono text-[11px] text-[#334155] dark:border-[#1E293B] dark:bg-[#090D16] dark:text-[#CBD5E1]"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E8F0] bg-[#F8FAFC]/70 px-5 py-3.5 text-xs dark:border-[#1E293B] dark:bg-[#090D16] sm:px-6">
              <a
                href={PERSONAL_CLOUD_INFOGRAPHIC}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-[#2563EB] hover:underline dark:text-[#06B6D4]"
              >
                <span>Open Infographic (PNG)</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <a
                href={PERSONAL_CLOUD_INFOGRAPHIC}
                download="Personal_Cloud_Server_Harivasan_K.png"
                className="inline-flex items-center gap-1.5 font-medium text-[#334155] hover:text-[#2563EB] dark:text-[#CBD5E1] dark:hover:text-[#06B6D4]"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download PNG</span>
              </a>
            </div>
          </motion.article>
        </div>
      </div>

      {/* Verified Research & Study Implementations */}
      <div className="mb-10">
        <div className="mb-4 flex items-center justify-between gap-2">
          <h2 className="font-display text-lg font-bold text-[#111827] dark:text-white">
            Verified Study &amp; Research Builds
          </h2>
          <span className="font-mono text-xs text-[#64748B] dark:text-[#94A3B8]">
            From {portfolio.name}&apos;s Resume
          </span>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {studyBuilds.map((project, idx) => (
            <motion.article
              key={project.slug}
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              className="surface-card flex flex-col justify-between rounded-2xl p-5"
            >
              <div>
                <div className="font-mono text-[11px] font-medium text-[#2563EB] dark:text-[#06B6D4]">
                  {project.category}
                </div>
                <h3 className="font-display mt-1.5 text-base font-bold text-[#111827] dark:text-white">
                  {project.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
                  {project.shortDescription}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {project.techStack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2 py-0.5 font-mono text-[11px] text-[#334155] dark:border-[#1E293B] dark:bg-[#090D16] dark:text-[#CBD5E1]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#E2E8F0] pt-3 text-xs dark:border-[#1E293B]">
                <Link
                  to={`/projects/${encodeURIComponent(project.slug)}`}
                  className="inline-flex items-center gap-1 font-semibold text-[#2563EB] hover:underline dark:text-[#06B6D4]"
                >
                  <span>Case Study</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>

                <div className="flex items-center gap-3">
                  {isSafeAssetOrHttpUrl(project.docsUrl) && (
                    <a
                      href={toSafeAssetOrExternalUrl(project.docsUrl!)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#64748B] hover:text-[#111827] dark:text-[#94A3B8] dark:hover:text-white"
                    >
                      <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Docs</span>
                    </a>
                  )}
                  {isSafeHttpUrl(project.liveUrl || project.githubUrl) && (
                    <a
                      href={toSafeExternalUrl(project.liveUrl || project.githubUrl)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#64748B] hover:text-[#111827] dark:text-[#94A3B8] dark:hover:text-white"
                    >
                      <span>{project.liveUrl ? 'Endpoint' : 'GitHub'}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

    </section>
  );
}
