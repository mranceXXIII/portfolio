import { useEffect, useMemo, useState } from 'react'
import { projects } from '../data/projects'
import { fetchGitHubProjects } from '../data/github'

const TABS = [
  { id: 'original', label: 'Original Projects' },
  { id: 'private', label: 'Private & Local' },
  { id: 'oss', label: 'Open Source' },
  { id: 'other', label: 'Data & IT Work' },
  { id: 'fork', label: 'Forks & Community' },
  { id: 'all', label: 'All' },
]

const ORIGIN_ICON = {
  original: 'deployed_code',
  private: 'lock',
  oss: 'public',
  other: 'deployed_code',
  fork: 'call_split',
}

// Repo slug of an owned GitHub URL — used to skip live API entries that
// curated records in projects.js already describe (with richer copy).
function repoSlug(url) {
  if (!url) return null
  const match = url.match(/github\.com\/[^/]+\/([^/#?]+)/i)
  return match ? match[1].toLowerCase() : null
}

function TechChip({ tech }) {
  return (
    <span className="tech-chip">
      {tech.icon ? (
        <img src={tech.icon} alt="" loading="lazy" />
      ) : (
        <span className="material-symbols-outlined" aria-hidden="true">
          {tech.material}
        </span>
      )}
      {tech.name}
    </span>
  )
}

export default function Projects() {
  const [tab, setTab] = useState('original')
  const [liveRepos, setLiveRepos] = useState([])
  const [live, setLive] = useState(false)

  useEffect(() => {
    let cancelled = false
    fetchGitHubProjects()
      .then((repos) => {
        if (cancelled) return
        setLiveRepos(repos)
        setLive(true)
      })
      .catch(() => {
        /* offline or rate-limited — the curated list still renders */
      })
    return () => {
      cancelled = true
    }
  }, [])

  // Curated entries win over their live counterparts; the API fills in
  // every other public repo on the account — forks included. Private
  // repos never appear in the public API, so they stay curated-only.
  const all = useMemo(() => {
    const seen = new Set(
      projects.map((p) => repoSlug(p.url)).filter(Boolean),
    )
    const merged = [...projects]
    for (const repo of liveRepos) {
      if (seen.has(repo.name.toLowerCase())) continue
      seen.add(repo.name.toLowerCase())
      merged.push(repo)
    }
    return merged
  }, [liveRepos])

  const visible = all
    .filter((p) => (tab === 'all' ? true : p.origin === tab))
    .sort(
      (a, b) =>
        Number(b.featured ?? false) - Number(a.featured ?? false) ||
        (b.stars ?? 0) - (a.stars ?? 0) ||
        String(b.pushedAt ?? '').localeCompare(String(a.pushedAt ?? '')),
    )

  return (
    <section className="section" id="projects">
      <div className="container">
        <p className="eyebrow">05 · Selected work</p>
        <h2 className="section-title">Projects</h2>
        <p className="section-sub">
          Original builds, private repos and open-source contributions —
          AI-agent tooling first, then data engineering and the ecosystem I
          work in.{' '}
          {live
            ? `Showing ${all.length} repositories pulled live from GitHub — public repos and forks included.`
            : 'Loading the repository list from GitHub…'}
        </p>
        <div className="project-tabs">
          {TABS.map((t) => (
            <button
              key={t.id}
              className={`tab ${tab === t.id ? 'active' : ''}`}
              onClick={() => setTab(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>
        {visible.length === 0 ? (
          <p className="cert-note">Nothing in this category yet.</p>
        ) : (
          <div className="projects-grid">
            {visible.map((project) => (
              <article
                key={project.name}
                className={`project-card reveal ${project.featured ? 'featured' : ''}`}
              >
                <div className="card-head">
                  <span className="material-symbols-outlined" aria-hidden="true">
                    {ORIGIN_ICON[project.origin] ?? 'deployed_code'}
                  </span>
                  <h3>{project.name}</h3>
                </div>
                <p className="card-desc">{project.description}</p>
                <div className="card-topics">
                  {project.topics.map((topic) => (
                    <span className="topic-pill" key={topic}>
                      {topic}
                    </span>
                  ))}
                </div>
                <div className="card-tech">
                  {project.tech.map((tech) => (
                    <TechChip key={tech.name} tech={tech} />
                  ))}
                </div>
                <div className="card-footer">
                  {project.language || project.stars ? (
                    <span className="lang">
                      {project.language && (
                        <>
                          <span
                            className="dot"
                            style={{ background: project.langColor }}
                          />
                          {project.language}
                        </>
                      )}
                      {project.language && project.stars ? ' · ' : ''}
                      {project.stars ? `★ ${project.stars}` : ''}
                    </span>
                  ) : (
                    <span className="lang">—</span>
                  )}
                  {project.url || project.homepage ? (
                    <a
                      className="card-link"
                      href={project.homepage ?? project.url}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {project.homepage && !project.url
                        ? 'Visit site'
                        : 'View on GitHub'}{' '}
                      →
                    </a>
                  ) : (
                    <span className="card-link muted">
                      {project.origin === 'private'
                        ? 'Private project'
                        : 'Internal project'}
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
