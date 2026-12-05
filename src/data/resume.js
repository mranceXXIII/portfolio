// Work experience, education & certifications — from the resume:
// "Mark_Joshua_Rance_Resume_IT_Support_Automation_Data_Engineer.pdf"
export const experience = [
  {
    role: 'IT Operations Support Specialist',
    subtitle: 'Data and Systems Support Specialist',
    company: 'Honda Motor Sports, Inc.',
    location: 'Makati City',
    period: 'March 2025 – Present',
    current: true,
    highlights: [
      'Enterprise systems support (L1–L3) and POS technical support (L1–L2), keeping operational systems stable.',
      'Administer Microsoft 365, user accounts & access permissions; manage HubSpot CRM, MaintainX, Growatt and Bluehost.',
      'Support Linux, Windows and macOS environments, incl. setup and maintenance of computers, mobile devices and printers.',
      'Develop and maintain ETL/ELT and Change Data Capture (CDC) pipelines that integrate internal systems and improve reporting data flow.',
      'Practice AI-assisted development daily with Claude Code, OpenCode, Codex CLI, Cursor and Gemini CLI — spec-driven agent governance (AGENTS.md), skills authoring and multi-agent workflows.',
      'Design and operate AI agent workflows for documentation, development assistance, support, email, scheduling and Jira task management.',
      'Serve as junior systems analyst & software developer (Agile SDLC) and as QA tester / Data QA associate validating HubSpot CRM datasets.',
    ],
  },
  {
    role: 'Lecturer (Part-Time)',
    company: 'Romblon State University — Cajidiocan Campus',
    period: 'July 2024 – December 2024',
    highlights: [
      'Taught Fundamentals of Business Analytics (Excel): data cleaning, pivot tables, dashboards and trend analysis.',
      'Taught Human-Computer Interaction (Python): GUI development with Tkinter, Flask, PyQt5 and Kivy; UI/UX principles and Agile.',
      'Covered database management (SQLite3, MySQL) and designed learning materials on analytics workflows.',
    ],
  },
]

// Full certificate list — mirrors the certificate gallery in
// certificates.js and the generated resume PDF (all verified from the
// original documents in the owner's Google Drive folder).
export const certifications = [
  { name: 'Data Engineer', issuer: 'DataCamp', date: 'Nov 2026' },
  { name: 'Associate Data Engineer', issuer: 'DataCamp', date: 'Nov 2026' },
  { name: 'Associate Data Engineer in SQL', issuer: 'DataCamp', date: 'Mar 2026' },
  { name: 'AZ-900: Microsoft Azure Fundamentals', issuer: 'Udemy', date: 'Jan 2026', icon: 'azure' },
  { name: 'DP-700 prep: Fabric Data Engineer Associate', issuer: 'Udemy', date: 'Jan 2026', material: 'dataset' },
  { name: 'Intermediate SQL', issuer: 'DataCamp', date: 'Feb 2026', material: 'database' },
  { name: 'Introduction to Relational Databases in SQL', issuer: 'DataCamp', date: 'Mar 2026', material: 'table' },
  { name: 'PostgreSQL Summary Stats and Window Functions', issuer: 'DataCamp', date: 'Jun 2026', material: 'functions' },
  { name: 'Introduction to Snowflake SQL', issuer: 'DataCamp', date: 'Mar 2026', icon: 'snowflake' },
  { name: 'Database Design', issuer: 'DataCamp', date: 'Mar 2026', material: 'schema' },
  { name: 'Understanding Data Engineering', issuer: 'DataCamp', date: 'Feb 2026', material: 'engineering' },
  { name: 'Data Warehousing Concepts', issuer: 'DataCamp', date: 'Mar 2026', material: 'warehouse' },
  { name: 'Cleaning Data with PySpark', issuer: 'DataCamp', date: 'Jun 2026', material: 'cleaning_services' },
  { name: 'Exploratory Data Analysis in Python', issuer: 'DataCamp', date: 'Feb 2026', material: 'query_stats' },
  { name: 'Understanding Data Visualization', issuer: 'DataCamp', date: 'Mar 2026', material: 'monitoring' },
  { name: 'Understanding Cloud Computing', issuer: 'DataCamp', date: 'Mar 2026', material: 'cloud' },
  { name: 'Introduction to AI Agents', issuer: 'DataCamp', date: 'Feb 2026', icon: 'claude' },
  { name: 'VJal Institute Certificate', issuer: 'VJal Institute', date: '2026', material: 'school' },
  { name: 'Certificate of Recognition — Syllabi Compliance', issuer: 'Romblon State University', date: '2026', material: 'workspace_premium' },
]

// AI-Assisted Development — how Joshua builds software with AI agents day to day.
// Evidence: PBIdev, Workflow-Agents, DevTeam, AI Office HQ (private), ECC/agent-spec
// ecosystem work, and merged VoiceStudio contributions.
export const aiDevelopment = {
  intro:
    'Development workflows where AI agents do the heavy lifting under explicit engineering guardrails — specs, tests, reviews and version control stay human-governed.',
  capabilities: [
    {
      title: 'AI Coding Agents & Harnesses',
      icon: 'terminal',
      items: [
        'Daily driver of Claude Code, OpenCode, Codex CLI, Cursor, Gemini CLI, Cline and GitHub Copilot.',
        'Harness optimization: agent skills, memory and research-first configuration (ECC ecosystem).',
        'Token-economy discipline: deterministic tests over agent effort, honest CI simulation.',
      ],
    },
    {
      title: 'Agent Skills & Plugin Authoring',
      icon: 'extension',
      items: [
        'PBIdev — authored an 11-skill Power BI developer plugin for AI agents, cross-AI compatible (Claude, Codex, Cursor, Gemini CLI, Cline).',
        'SKILL.md packs covering DAX, data modeling, Power Query, RLS, performance and debugging.',
        'Workflow-Agents — TypeScript tooling for structured, repeatable agent workflows.',
      ],
    },
    {
      title: 'Multi-Agent Systems',
      icon: 'hub',
      items: [
        'AI Office HQ — an 18-agent AI organization with task runtime, agent-to-agent messaging and approval-gated collaboration.',
        'Per-agent autonomy gates, office-life behavior engine and WebSocket-live agent state.',
        'DevTeam — PowerShell developer-team orchestration for multi-agent builds.',
      ],
    },
    {
      title: 'LLM Integration',
      icon: 'auto_awesome',
      items: [
        'Multi-provider gateways: OpenRouter, NVIDIA NIM, OpenAI, Anthropic, Google Gemini and Ollama (local inference).',
        'Per-agent model + API-key configuration, reasoning passthrough and Fernet credential vaulting.',
        'Obsidian memory adapter (FTS index, approved-folder writes) and 10 registry-driven connectors.',
      ],
    },
    {
      title: 'Spec-Driven Development',
      icon: 'rule',
      items: [
        'AGENTS.md / CLAUDE.md constitutions: merge protocols, parity rules and change discipline.',
        'agent-spec — tool-agnostic behavioral specification for how AI coding agents discover instructions and report work.',
        'Fail-before/pass-after regression tests, docs-sync in the same PR, changelog fragments per change.',
      ],
    },
    {
      title: 'Open-Source Agent Work',
      icon: 'public',
      items: [
        'VoiceStudio (trending local-first AI voice studio) — merged contributor; built the Prosody Mirror dubbing feature (PR #2410).',
        'Worked under strict agent governance: cross-platform parity, 21-locale i18n checks and review-first merge protocol.',
        'Active in the AI-agent ecosystem — ECC, skales, ruflo, impeccable and agent-spec forks in daily use.',
      ],
    },
  ],
}

export const education = {
  degree: 'Bachelor of Science in Information Technology',
  school: 'Romblon State University — Cajidiocan Campus',
  period: 'August 2020 – June 2024',
  distinction: 'Academic Distinction',
  coursework: [
    'Data Warehousing & Data Mining',
    'Advanced Database Systems',
    'Data Structures & Algorithms',
    'OOP (Java)',
    'Web Systems Technologies',
    'Statistics & Probability',
    'Information Assurance Security',
    'Systems Integration & Architecture',
  ],
}
