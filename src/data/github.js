import { DEVICON, SIMPLE } from './profile'

/**
 * Live repositories from the public GitHub API — every public repo on the
 * account, forks included. Private repos never appear in the public API
 * (that would require an authenticated token, which must never ship in a
 * public site bundle), so private/local work stays as curated entries in
 * projects.js and is shown under "Private & Local".
 */

const USER = 'mranceXXIII'

// Repos never listed (this portfolio site itself, GitHub Pages scaffolds).
const HIDDEN = new Set(['portfolio', 'mrancexxiii.github.io'])

const LANG_COLORS = {
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  Python: '#3776ab',
  PHP: '#4f5d95',
  PowerShell: '#012456',
  HTML: '#e34c26',
  CSS: '#663399',
  SCSS: '#c6538c',
  Shell: '#89e051',
  Java: '#b07219',
  'C#': '#178600',
  'C++': '#f34b7d',
  C: '#555555',
  Go: '#00add8',
  Rust: '#dea584',
  Kotlin: '#a97bff',
  Dart: '#00b4ab',
  Ruby: '#701516',
  Swift: '#f05138',
  'Jupyter Notebook': '#da5b0b',
  Vue: '#41b883',
}

const LANG_ICONS = {
  JavaScript: 'javascript',
  TypeScript: 'typescript',
  Python: 'python',
  PHP: 'php',
  PowerShell: 'powershell',
  HTML: 'html5',
  CSS: 'css3',
  SCSS: 'sass',
  Java: 'java',
  'C#': 'csharp',
  'C++': 'cplusplus',
  C: 'c',
  Go: 'go',
  Rust: 'rust',
  Kotlin: 'kotlin',
  Dart: 'dart',
  Ruby: 'ruby',
  Swift: 'swift',
  'Jupyter Notebook': 'jupyter',
  Vue: 'vuejs',
}

// Topic → tech chip for the ecosystem the work usually touches.
const TOPIC_ICONS = {
  powerbi: { name: 'Power BI', material: 'insights' },
  dax: { name: 'DAX', material: 'analytics' },
  'ai-agents': { name: 'AI Agents', icon: SIMPLE('claude', 'd97757') },
  databricks: { name: 'Databricks', icon: SIMPLE('databricks', 'ff3621') },
  sql: { name: 'SQL', material: 'database' },
  'data-engineering': { name: 'Data Engineering', material: 'database' },
  etl: { name: 'ETL', material: 'sync_alt' },
  automation: { name: 'Automation', material: 'smart_toy' },
  'microsoft-fabric': { name: 'MS Fabric', material: 'dataset' },
  'machine-learning': { name: 'Machine Learning', material: 'psychology' },
  react: { name: 'React', icon: DEVICON('react') },
  express: { name: 'Express', icon: DEVICON('express') },
  prisma: { name: 'Prisma', icon: DEVICON('prisma') },
  postgresql: { name: 'PostgreSQL', icon: DEVICON('postgresql') },
  mysql: { name: 'MySQL', icon: DEVICON('mysql') },
  tailwind: { name: 'Tailwind', icon: SIMPLE('tailwindcss', '06b6d4') },
  'school-management': { name: 'School System', material: 'school' },
}

// Keyword match for the "Data & IT Work" tab.
const DATA_IT_WORDS = [
  'data', 'sql', 'databricks', 'etl', 'elt', 'pipeline', 'lakehouse',
  'fabric', 'powerbi', 'power-bi', 'power bi', 'analytics', 'erp',
  'selenium', 'scraping', 'automation', 'windows', 'powershell',
  'helpdesk', 'active-directory', 'activedirectory', 'it-support',
  'it-operations', 'monitoring',
]

const labelize = (topic) =>
  topic
    .replace(/-/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase())

/** fork → Forks · licensed → Open Source · data/IT keywords → Data & IT Work */
function categorize(repo) {
  if (repo.fork) return 'fork'
  if (repo.license) return 'oss'
  const hay = [repo.name, repo.description, ...(repo.topics ?? [])]
    .filter(Boolean)
    .join(' ')
    .toLowerCase()
  if (DATA_IT_WORDS.some((word) => hay.includes(word))) return 'other'
  return 'original'
}

function toProject(repo) {
  const language = repo.language
  const tech = []
  if (language) {
    tech.push(
      LANG_ICONS[language]
        ? { name: language, icon: DEVICON(LANG_ICONS[language]) }
        : { name: language, material: 'code' },
    )
  }
  for (const topic of repo.topics ?? []) {
    if (tech.length >= 4) break
    const chip = TOPIC_ICONS[topic.toLowerCase()]
    if (chip && !tech.some((t) => t.name === chip.name)) tech.push(chip)
  }
  if (tech.length === 0) tech.push({ name: 'Repository', material: 'deployed_code' })

  return {
    name: repo.name,
    url: repo.html_url,
    description:
      repo.description ||
      'No description yet — open the repo to see what it does.',
    tech,
    language,
    langColor: LANG_COLORS[language] ?? '#8b949e',
    topics: (repo.topics ?? []).slice(0, 4),
    origin: categorize(repo),
    stars: repo.stargazers_count,
    pushedAt: repo.pushed_at,
    homepage: repo.homepage || undefined,
    live: true,
  }
}

export async function fetchGitHubProjects() {
  const res = await fetch(
    `https://api.github.com/users/${USER}/repos?per_page=100&sort=updated`,
    { headers: { Accept: 'application/vnd.github+json' } },
  )
  if (!res.ok) throw new Error(`GitHub API responded ${res.status}`)
  const repos = await res.json()
  return repos
    .filter((repo) => !repo.private && !HIDDEN.has(repo.name.toLowerCase()))
    .map(toProject)
}
