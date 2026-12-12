import { profile } from '../data/profile'

export default function Hero() {
  return (
    <header className="hero" id="top">
      <div className="hero-glow" aria-hidden="true" />
      <div className="container">
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="hero-kicker">
              <span>Portfolio — {new Date().getFullYear()}</span>
              {profile.hireable && (
                <span className="hero-badge">
                  <span className="dot" />
                  Open to work
                </span>
              )}
            </p>
            <h1>
              Mark Joshua G. <em>Rance</em>
            </h1>
            <p className="title">{profile.title}</p>
            <ul className="hero-roles" aria-label="Focus areas">
              {profile.roles.map((role) => (
                <li key={role}>{role}</li>
              ))}
            </ul>
            <p className="tagline">{profile.tagline}</p>
            <div className="hero-meta">
              <span className="hero-meta-item">
                <span className="material-symbols-outlined" aria-hidden="true">
                  location_on
                </span>
                {profile.location}
              </span>
              <a className="hero-meta-item" href={`mailto:${profile.email}`}>
                <span className="material-symbols-outlined" aria-hidden="true">
                  mail
                </span>
                {profile.email}
              </a>
              <span className="hero-meta-item">
                <span className="material-symbols-outlined" aria-hidden="true">
                  work
                </span>
                Nearly 2 years across IT ops &amp; data
              </span>
            </div>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#projects">
                View projects
              </a>
              <a className="btn btn-ghost" href="#contact">
                Contact
              </a>
              <a
                className="btn btn-ghost"
                href={profile.github}
                target="_blank"
                rel="noreferrer"
              >
                <img
                  src="https://cdn.simpleicons.org/github/0f172a"
                  alt=""
                  width="16"
                  height="16"
                />
                github.com/{profile.handle}
              </a>
            </div>
          </div>
          <div className="hero-visual">
            <div className="portrait-stage">
              <img
                className="portrait-photo"
                src={profile.avatar}
                alt={`Portrait of ${profile.name}`}
              />
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
