import type { ReactNode } from 'react';

interface SkillSymbolProps {
  name: string;
}

function renderSymbol(name: string): ReactNode {
  const key = name.trim().toLowerCase();

  // JavaScript — official yellow square mark
  if (key === 'javascript') {
    return (
      <svg viewBox="0 0 48 48" className="h-8 w-8" aria-hidden="true">
        <rect width="48" height="48" rx="8" fill="#F7DF1E" />
        <path
          d="M25.6 36.2c.9 1.5 2.1 2.6 4.2 2.6 1.8 0 2.9-.9 2.9-2.1 0-1.5-1.2-2-3.1-2.8l-1.1-.5c-3.1-1.3-5.1-2.9-5.1-6.4 0-3.2 2.4-5.6 6.2-5.6 2.7 0 4.6.9 6 3.4l-3.3 2.1c-.7-1.3-1.5-1.8-2.7-1.8-1.2 0-2 .8-2 1.8 0 1.3.8 1.8 2.6 2.6l1.1.5c3.6 1.5 5.6 3.1 5.6 6.6 0 3.8-3 5.9-7 5.9-3.9 0-6.5-1.9-7.7-4.4l3.4-1.9Zm-14.3.4c.7 1.2 1.3 2.2 2.7 2.2 1.4 0 2.2-.5 2.2-2.6V21.7h4.3v14.7c0 4.5-2.6 6.5-6.4 6.5-3.4 0-5.4-1.8-6.4-3.9l3.6-2.4Z"
          fill="#0F172A"
        />
      </svg>
    );
  }

  // Python — official dual blue/yellow interlocked snakes
  if (key === 'python') {
    return (
      <svg viewBox="0 0 48 48" className="h-8 w-8" aria-hidden="true">
        <path
          d="M23.9 4c-5.8 0-9.6 2.5-9.6 6.2v4.6h9.8v1.5H10.6C6.9 16.3 4 19.6 4 24.4c0 4.9 2.5 8 6.4 8h3.7v-4.2c0-4.3 3.7-8.1 8.1-8.1h9.6c3 0 5.4-2.5 5.4-5.5V10.2C37.2 6.5 31.8 4 23.9 4Zm-5.1 4.2a1.7 1.7 0 1 1 0 3.4 1.7 1.7 0 0 1 0-3.4Z"
          fill="#3776AB"
        />
        <path
          d="M24.1 44c5.8 0 9.6-2.5 9.6-6.2v-4.6h-9.8v-1.5h13.5c3.7 0 6.6-3.3 6.6-8.1 0-4.9-2.5-8-6.4-8h-3.7v4.2c0 4.3-3.7 8.1-8.1 8.1h-9.6c-3 0-5.4 2.5-5.4 5.5v4.4C10.8 41.5 16.2 44 24.1 44Zm5.1-4.2a1.7 1.7 0 1 1 0-3.4 1.7 1.7 0 0 1 0 3.4Z"
          fill="#FFD43B"
        />
      </svg>
    );
  }

  // HTML5 — official orange shield
  if (key === 'html5') {
    return (
      <svg viewBox="0 0 48 48" className="h-8 w-8" aria-hidden="true">
        <path d="M7 5h34l-3.1 34.4L24 43.2l-13.9-3.8L7 5Z" fill="#E34F26" />
        <path d="M24 8v32.1l11.2-3.1L37.8 8H24Z" fill="#EF652A" />
        <path
          d="M24 17.5h-9.2l.6 6.4H24v-4.3h-4.7l-.2-2.1H24v-4.3H10.5l1.1 12.8H24v-4.3h-.1l.1-.1v-4.1Zm0 13.7-4.8-1.3-.3-3.4h-4.3l.6 6.7L24 35.6v-4.4Z"
          fill="#FFFFFF"
        />
        <path
          d="M24 17.5v4.3h4.9l-.5 5.1-4.4 1.2v4.4l8.8-2.4 1-11.2.1-1.4H24Zm0-4.3v4.3h10.2l.4-4.3H24Z"
          fill="#EBEBEB"
        />
      </svg>
    );
  }

  // CSS3 — official blue shield
  if (key === 'css3') {
    return (
      <svg viewBox="0 0 48 48" className="h-8 w-8" aria-hidden="true">
        <path d="M7 5h34l-3.1 34.4L24 43.2l-13.9-3.8L7 5Z" fill="#1572B6" />
        <path d="M24 8v32.1l11.2-3.1L37.8 8H24Z" fill="#33A9DC" />
        <path
          d="M14.2 13.2H34l-.6 4.3h-9.4l-9.2-.1-.6-4.2Zm1.4 8.2h17.1l-.4 4.3H16l-.4-4.3Zm.6 5.9h4.3l.3 3.4 3.2.9v4.4l-7.2-2-.6-6.7Z"
          fill="#FFFFFF"
        />
        <path
          d="M33.2 17.5H24v3.9h8.8l-.9 9.5-7.9 2.1v4.4l11.5-3.2 1.7-16.7Z"
          fill="#EBEBEB"
        />
      </svg>
    );
  }

  // React.js — official cyan atom
  if (key.includes('react')) {
    return (
      <svg viewBox="0 0 48 48" className="h-8 w-8" aria-hidden="true">
        <circle cx="24" cy="24" r="3.6" fill="#00D8FF" />
        <g fill="none" stroke="#00B4D8" strokeWidth="2.4">
          <ellipse cx="24" cy="24" rx="19" ry="7.4" />
          <ellipse cx="24" cy="24" rx="19" ry="7.4" transform="rotate(60 24 24)" />
          <ellipse cx="24" cy="24" rx="19" ry="7.4" transform="rotate(120 24 24)" />
        </g>
      </svg>
    );
  }

  // Node.js — official green hexagon
  if (key.includes('node')) {
    return (
      <svg viewBox="0 0 48 48" className="h-8 w-8" aria-hidden="true">
        <path d="M24 3 42 13.4v21.2L24 45 6 34.6V13.4L24 3Z" fill="#339933" />
        <path d="M24 8.5 37.5 16.3v15.4L24 39.5l-13.5-7.8V16.3L24 8.5Z" fill="#215732" opacity="0.25" />
        <text
          x="24"
          y="29"
          textAnchor="middle"
          fontSize="13.5"
          fontWeight="800"
          fill="#FFFFFF"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
        >
          JS
        </text>
      </svg>
    );
  }

  // Express.js — official minimal dark badge
  if (key.includes('express')) {
    return (
      <svg viewBox="0 0 48 48" className="h-8 w-8" aria-hidden="true">
        <rect width="48" height="48" rx="10" fill="#0F172A" />
        <text
          x="24"
          y="30"
          textAnchor="middle"
          fontSize="19"
          fontWeight="700"
          fill="#FFFFFF"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
          letterSpacing="-1"
        >
          ex
        </text>
      </svg>
    );
  }

  // FastAPI — official teal circle with lightning bolt
  if (key === 'fastapi') {
    return (
      <svg viewBox="0 0 48 48" className="h-8 w-8" aria-hidden="true">
        <circle cx="24" cy="24" r="21" fill="#009688" />
        <path d="M25.5 9 14 27h9l-1 12 12-18h-9l.5-12Z" fill="#FFFFFF" />
      </svg>
    );
  }

  // REST API — interconnected HTTP nodes
  if (key === 'rest api') {
    return (
      <svg viewBox="0 0 48 48" className="h-8 w-8" aria-hidden="true">
        <rect width="48" height="48" rx="10" fill="#EFF6FF" stroke="#BFDBFE" strokeWidth="2" />
        <path d="M16 17h16M16 24h10M16 31h16" stroke="#2563EB" strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="33" cy="24" r="3.5" fill="#0284C7" />
        <circle cx="15" cy="17" r="2.2" fill="#0F172A" />
        <circle cx="15" cy="31" r="2.2" fill="#0F172A" />
      </svg>
    );
  }

  // MongoDB — official green leaf
  if (key === 'mongodb') {
    return (
      <svg viewBox="0 0 48 48" className="h-8 w-8" aria-hidden="true">
        <path
          d="M24 4c5.5 6.8 11 13.8 11 22.8 0 6.8-4.5 11.4-9.5 13.8L24 45l-1.5-4.4C17.5 38.2 13 33.6 13 26.8 13 17.8 18.5 10.8 24 4Z"
          fill="#47A248"
        />
        <path d="M24 4v41l1.5-4.4C30.5 38.2 35 33.6 35 26.8 35 17.8 29.5 10.8 24 4Z" fill="#3F9142" />
        <path d="M24 14v28" stroke="#D1FAE5" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }

  // Firebase — official layered flame
  if (key === 'firebase') {
    return (
      <svg viewBox="0 0 48 48" className="h-8 w-8" aria-hidden="true">
        <path d="M10 35 15.2 6.8c.3-1.4 2.2-1.7 2.9-.4L23.5 17 10 35Z" fill="#FFA000" />
        <path d="m10 35 20.5-19.7c.9-.9 2.5-.5 2.7.8L38 35 24.4 43a2.2 2.2 0 0 1-2.2 0L10 35Z" fill="#FFCA28" />
        <path d="M10 35 24 19l6.5-6.2L10 35Z" fill="#F57C00" opacity="0.45" />
      </svg>
    );
  }

  // SQLite — official blue database feather mark
  if (key === 'sqlite') {
    return (
      <svg viewBox="0 0 48 48" className="h-8 w-8" aria-hidden="true">
        <rect width="48" height="48" rx="10" fill="#0F80CC" />
        <ellipse cx="24" cy="14" rx="12" ry="4.5" fill="#7DD3FC" />
        <path
          d="M12 14v20c0 2.5 5.4 4.5 12 4.5s12-2 12-4.5V14c0 2.5-5.4 4.5-12 4.5S12 16.5 12 14Z"
          fill="#E0F2FE"
          opacity="0.92"
        />
        <path d="M12 24c0 2.5 5.4 4.5 12 4.5s12-2 12-4.5" fill="none" stroke="#0F80CC" strokeWidth="2.2" />
      </svg>
    );
  }

  // OpenAI API — official interlocking spiral rosette
  if (key.includes('openai')) {
    return (
      <svg viewBox="0 0 48 48" className="h-8 w-8" aria-hidden="true">
        <rect width="48" height="48" rx="10" fill="#10A37F" />
        <g fill="none" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="24" cy="24" r="5" />
          <path d="M24 11c4.5 0 8 3 8.2 7.2M35.3 17.5c2.2 3.9 1.2 8.4-2.4 10.6M35.3 30.5c-2.3 3.9-6.8 5.2-10.5 3.2M24 37c-4.5 0-8-3-8.2-7.2M12.7 30.5c-2.2-3.9-1.2-8.4 2.4-10.6M12.7 17.5c2.3-3.9 6.8-5.2 10.5-3.2" />
        </g>
      </svg>
    );
  }

  // RAG — document retrieval + generation spark
  if (key === 'rag') {
    return (
      <svg viewBox="0 0 48 48" className="h-8 w-8" aria-hidden="true">
        <rect width="48" height="48" rx="10" fill="#1D4ED8" />
        <rect x="11" y="10" width="16" height="22" rx="2.5" fill="#FFFFFF" opacity="0.92" />
        <path d="M15 16h8M15 21h8M15 26h5" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" />
        <circle cx="31.5" cy="30.5" r="7" fill="#38BDF8" stroke="#1D4ED8" strokeWidth="2" />
        <path d="M31.5 26.8v7.4M27.8 30.5h7.4" stroke="#0F172A" strokeWidth="2" strokeLinecap="round" />
      </svg>
    );
  }

  // FAISS — vector similarity lattice
  if (key === 'faiss') {
    return (
      <svg viewBox="0 0 48 48" className="h-8 w-8" aria-hidden="true">
        <rect width="48" height="48" rx="10" fill="#0F172A" />
        <path d="M13 33 21 15l10 11 5-12" fill="none" stroke="#38BDF8" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="13" cy="33" r="3.4" fill="#2563EB" />
        <circle cx="21" cy="15" r="3.4" fill="#60A5FA" />
        <circle cx="31" cy="26" r="3.4" fill="#38BDF8" />
        <circle cx="36" cy="14" r="3.4" fill="#22D3EE" />
      </svg>
    );
  }

  // DBSCAN — density cluster points + outliers
  if (key === 'dbscan') {
    return (
      <svg viewBox="0 0 48 48" className="h-8 w-8" aria-hidden="true">
        <rect width="48" height="48" rx="10" fill="#EEF2FF" stroke="#C7D2FE" strokeWidth="2" />
        <circle cx="18" cy="20" r="8.5" fill="#2563EB" opacity="0.18" />
        <circle cx="16" cy="18" r="2.8" fill="#2563EB" />
        <circle cx="21" cy="21" r="2.8" fill="#2563EB" />
        <circle cx="15" cy="24" r="2.5" fill="#1D4ED8" />
        <circle cx="32" cy="30" r="7.5" fill="#0284C7" opacity="0.18" />
        <circle cx="30" cy="29" r="2.8" fill="#0284C7" />
        <circle cx="35" cy="32" r="2.5" fill="#0369A1" />
        <circle cx="36" cy="13" r="2.8" fill="#EF4444" />
      </svg>
    );
  }

  // Collaborative Filtering — user/item matrix network
  if (key.includes('collaborative')) {
    return (
      <svg viewBox="0 0 48 48" className="h-8 w-8" aria-hidden="true">
        <rect width="48" height="48" rx="10" fill="#0284C7" />
        <path d="M15 16 33 16M15 16 33 32M15 32 33 16M15 32 33 32" stroke="#BAE6FD" strokeWidth="2" opacity="0.85" />
        <circle cx="15" cy="16" r="4" fill="#FFFFFF" />
        <circle cx="15" cy="32" r="4" fill="#FFFFFF" />
        <circle cx="33" cy="16" r="4" fill="#FDE047" />
        <circle cx="33" cy="32" r="4" fill="#34D399" />
      </svg>
    );
  }

  // Machine Learning — neural network emblem
  if (key.includes('machine learning')) {
    return (
      <svg viewBox="0 0 48 48" className="h-8 w-8" aria-hidden="true">
        <rect width="48" height="48" rx="10" fill="#4338CA" />
        <path d="M14 15 24 12 34 24M14 15 24 24 34 24M14 33 24 24M14 33 24 36 34 24" stroke="#A5B4FC" strokeWidth="1.8" />
        <circle cx="14" cy="15" r="3" fill="#FFFFFF" />
        <circle cx="14" cy="33" r="3" fill="#FFFFFF" />
        <circle cx="24" cy="12" r="3" fill="#38BDF8" />
        <circle cx="24" cy="24" r="3.4" fill="#38BDF8" />
        <circle cx="24" cy="36" r="3" fill="#38BDF8" />
        <circle cx="34" cy="24" r="3.6" fill="#FBBF24" />
      </svg>
    );
  }

  // Google Cloud Platform — official 4-color cloud mark
  if (key.includes('google cloud') || key === 'gcp') {
    return (
      <svg viewBox="0 0 48 48" className="h-8 w-8" aria-hidden="true">
        <path d="M31.6 18.2a10.4 10.4 0 0 0-17.9-1.9l4.7 4.7a4.6 4.6 0 0 1 8.4 1.6h4.8v-4.4Z" fill="#EA4335" />
        <path d="M35.9 21.8h-4.3v4.4a4.6 4.6 0 0 1-3.2 4.4l4.6 4.6a10.3 10.3 0 0 0 7.1-9.6c0-2.1-.6-3.8-4.2-3.8Z" fill="#4285F4" />
        <path d="M16.1 35.8h12.3l4.6 4.6H16.1a10.3 10.3 0 0 1-8.7-4.8l4.7-4.7a4.6 4.6 0 0 0 4 4.9Z" fill="#34A853" />
        <path d="M12.1 30.9 7.4 35.6A10.4 10.4 0 0 1 13.7 16.3l4.7 4.7a4.6 4.6 0 0 0-6.3 9.9Z" fill="#FBBC05" />
      </svg>
    );
  }

  // Docker — official blue whale with containers
  if (key === 'docker') {
    return (
      <svg viewBox="0 0 48 48" className="h-8 w-8" aria-hidden="true">
        <rect x="13" y="19" width="5" height="4.5" rx="0.8" fill="#2496ED" />
        <rect x="19" y="19" width="5" height="4.5" rx="0.8" fill="#2496ED" />
        <rect x="25" y="19" width="5" height="4.5" rx="0.8" fill="#2496ED" />
        <rect x="19" y="13.5" width="5" height="4.5" rx="0.8" fill="#2496ED" />
        <rect x="25" y="13.5" width="5" height="4.5" rx="0.8" fill="#2496ED" />
        <path
          d="M42.8 23.2c-1.5-.9-3.6-1-5.2-.4-.3-1.8-1.4-3.3-2.9-4.3l-1-.7-.7 1c-1.2 1.8-1.4 4.3-.4 6.2-.8.5-2.1.9-3.6.9H7.2c-.8 5.2.9 10.3 4.3 13.1 2.7 2.2 6.6 3.2 11.4 3.2 9.4 0 16.5-4.4 19.6-12.5 1.3.1 3.7 0 4.9-2.5l.3-.6-.6-.4c-1.3-.8-2.9-1.1-4.3-1Z"
          fill="#2496ED"
        />
        <circle cx="15" cy="31" r="1.4" fill="#FFFFFF" />
      </svg>
    );
  }

  // Git — official orange diamond branch
  if (key === 'git') {
    return (
      <svg viewBox="0 0 48 48" className="h-8 w-8" aria-hidden="true">
        <path d="M24 3 45 24 24 45 3 24 24 3Z" fill="#F05032" />
        <path d="M18.5 13 29 23.5M24 18.5v13" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" />
        <circle cx="24" cy="18.5" r="3.2" fill="#FFFFFF" />
        <circle cx="30" cy="24.5" r="3.2" fill="#FFFFFF" />
        <circle cx="24" cy="32.5" r="3.2" fill="#FFFFFF" />
      </svg>
    );
  }

  // GitHub — official dark octocat silhouette
  if (key === 'github') {
    return (
      <svg viewBox="0 0 48 48" className="h-8 w-8" aria-hidden="true">
        <circle cx="24" cy="24" r="21" fill="#0F172A" />
        <path
          fill="#FFFFFF"
          d="M24 10c-7.7 0-14 6.3-14 14 0 6.2 4 11.4 9.6 13.3.7.1 1-.3 1-.7v-2.4c-3.9.8-4.7-1.7-4.7-1.7-.6-1.6-1.6-2-1.6-2-1.3-.9.1-.9.1-.9 1.4.1 2.2 1.5 2.2 1.5 1.3 2.2 3.3 1.5 4.1 1.2.1-.9.5-1.5.9-1.9-3.1-.4-6.4-1.6-6.4-7 0-1.5.5-2.8 1.5-3.8-.1-.4-.6-1.8.1-3.7 0 0 1.2-.4 3.9 1.5 1.1-.3 2.3-.5 3.5-.5s2.4.2 3.5.5c2.7-1.8 3.9-1.5 3.9-1.5.8 1.9.3 3.3.1 3.7.9 1 1.5 2.3 1.5 3.8 0 5.4-3.3 6.6-6.4 7 .5.4 1 1.3 1 2.6v3.8c0 .4.3.8 1 .7A14 14 0 0 0 38 24c0-7.7-6.3-14-14-14Z"
        />
      </svg>
    );
  }

  // Visual Studio Code — official blue folded ribbon
  if (key.includes('visual studio') || key === 'vscode') {
    return (
      <svg viewBox="0 0 48 48" className="h-8 w-8" aria-hidden="true">
        <path d="M34.5 5 16.4 22.1 8.8 16.3 5 18.6v10.8l3.8 2.3 7.6-5.8L34.5 43 43 38.9V9.1L34.5 5Z" fill="#0065A9" />
        <path d="M34.5 5 16.4 22.1 34.5 36.2V5Z" fill="#007ACC" />
        <path d="M34.5 13.8 22.4 24l12.1 10.2V13.8Z" fill="#FFFFFF" opacity="0.22" />
        <path d="M34.5 5 43 9.1v29.8L34.5 43V5Z" fill="#1F9CF0" />
      </svg>
    );
  }

  // Postman — official orange circle with angled rocket
  if (key === 'postman') {
    return (
      <svg viewBox="0 0 48 48" className="h-8 w-8" aria-hidden="true">
        <circle cx="24" cy="24" r="21" fill="#FF6C37" />
        <path d="M31.5 14.5 16.8 26.2l5.1 2.4 2.6 5.1 7-19.2Z" fill="#FFFFFF" />
        <path d="m21.9 28.6 9.6-14.1-7 19.2-2.6-5.1Z" fill="#FED7AA" />
      </svg>
    );
  }

  // MS Office — official coral/orange cube emblem
  if (key.includes('ms office') || key.includes('office')) {
    return (
      <svg viewBox="0 0 48 48" className="h-8 w-8" aria-hidden="true">
        <path d="M29.5 6 10 13.2v21.6l7.5-2.7V16.8L29.5 14v21L10 34.8 29.5 42l8.5-2.6V8.6L29.5 6Z" fill="#D83B01" />
      </svg>
    );
  }

  // MCP — Model Context Protocol connected hub mark
  if (key === 'mcp') {
    return (
      <svg viewBox="0 0 48 48" className="h-8 w-8" aria-hidden="true">
        <rect width="48" height="48" rx="10" fill="#0F172A" />
        <path
          d="M13 31V19a4.5 4.5 0 0 1 9 0v8M22 19a4.5 4.5 0 0 1 9 0v12M31 24h5"
          fill="none"
          stroke="#38BDF8"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="36.5" cy="24" r="3" fill="#2563EB" />
      </svg>
    );
  }

  // Streamlit — official red crown/paper plane mark
  if (key === 'streamlit') {
    return (
      <svg viewBox="0 0 48 48" className="h-8 w-8" aria-hidden="true">
        <path d="M24 14 42 22 24 35 6 22l18-8Z" fill="#FF4B4B" />
        <path d="M24 14 42 22 33 35H15L6 22l18-8Z" fill="#FF4B4B" opacity="0.88" />
        <path d="M24 14v21l9 0 9-13-18-8Z" fill="#D93838" />
      </svg>
    );
  }

  // pypdf — official crimson PDF document mark
  if (key === 'pypdf') {
    return (
      <svg viewBox="0 0 48 48" className="h-8 w-8" aria-hidden="true">
        <path d="M10 5h19l9 9v29H10V5Z" fill="#DC2626" />
        <path d="M29 5v9h9l-9-9Z" fill="#FCA5A5" />
        <text
          x="24"
          y="32"
          textAnchor="middle"
          fontSize="11"
          fontWeight="800"
          fill="#FFFFFF"
          fontFamily="ui-sans-serif, system-ui, sans-serif"
        >
          PDF
        </text>
      </svg>
    );
  }

  // Codex — OpenAI dark terminal/code badge
  if (key === 'codex') {
    return (
      <svg viewBox="0 0 48 48" className="h-8 w-8" aria-hidden="true">
        <rect width="48" height="48" rx="10" fill="#0F172A" />
        <path
          d="M17 18l-6 6 6 6M31 18l6 6-6 6M26 15l-4 18"
          fill="none"
          stroke="#38BDF8"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  // Google AI Studio — official 4-point Gemini/blue-purple sparkle
  if (key.includes('ai studio')) {
    return (
      <svg viewBox="0 0 48 48" className="h-8 w-8" aria-hidden="true">
        <defs>
          <linearGradient id="aiStudioGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#4285F4" />
            <stop offset="55%" stopColor="#6366F1" />
            <stop offset="100%" stopColor="#06B6D4" />
          </linearGradient>
        </defs>
        <path
          d="M24 4c1.2 10.6 9.4 18.8 20 20-10.6 1.2-18.8 9.4-20 20-1.2-10.6-9.4-18.8-20-20 10.6-1.2 18.8-9.4 20-20Z"
          fill="url(#aiStudioGrad)"
        />
      </svg>
    );
  }

  // Antigravity — ascending orbital ring chevron mark
  if (key === 'antigravity') {
    return (
      <svg viewBox="0 0 48 48" className="h-8 w-8" aria-hidden="true">
        <defs>
          <linearGradient id="agGrad" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>
        </defs>
        <rect width="48" height="48" rx="10" fill="#0F172A" />
        <path
          d="M12 34C15 16 20 10 24 10s9 6 12 24"
          fill="none"
          stroke="url(#agGrad)"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        <circle cx="24" cy="24" r="3.5" fill="#FFFFFF" />
      </svg>
    );
  }

  // Figma — official 5-shape multi-color mark
  if (key === 'figma') {
    return (
      <svg viewBox="0 0 48 48" className="h-8 w-8" aria-hidden="true">
        <path d="M16 4h8v14h-8a7 7 0 0 1 0-14Z" fill="#F24E1E" />
        <path d="M24 4h8a7 7 0 0 1 0 14h-8V4Z" fill="#FF7262" />
        <circle cx="31" cy="25" r="7" fill="#1ABCFE" />
        <path d="M16 18h8v14h-8a7 7 0 0 1 0-14Z" fill="#A259FF" />
        <path d="M16 32h8v6.5a7 7 0 1 1-8-6.5Z" fill="#0ACF83" />
      </svg>
    );
  }

  // Stitch — UI wireframe weave mark
  if (key === 'stitch') {
    return (
      <svg viewBox="0 0 48 48" className="h-8 w-8" aria-hidden="true">
        <defs>
          <linearGradient id="stitchGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0284C7" />
            <stop offset="100%" stopColor="#2563EB" />
          </linearGradient>
        </defs>
        <rect width="48" height="48" rx="10" fill="url(#stitchGrad)" />
        <path
          d="M14 17c0-2.5 2-4.5 4.5-4.5h11a4.5 4.5 0 0 1 0 9h-11a4.5 4.5 0 0 0 0 9h11a4.5 4.5 0 0 1 0 9h-11"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  // Clean fallback monogram badge
  const initials = name
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <svg viewBox="0 0 48 48" className="h-8 w-8" aria-hidden="true">
      <rect width="48" height="48" rx="10" fill="#2563EB" />
      <text
        x="24"
        y="30"
        textAnchor="middle"
        fontSize="16"
        fontWeight="700"
        fill="#FFFFFF"
        fontFamily="ui-sans-serif, system-ui, sans-serif"
      >
        {initials || 'SK'}
      </text>
    </svg>
  );
}

export function SkillSymbol({ name }: SkillSymbolProps) {
  return renderSymbol(name);
}
