import { useState } from 'react'
import { certifications, education } from '../data/resume'
import { certificates, driveFolder } from '../data/certificates'
import { DEVICON, SIMPLE } from '../data/profile'

const ICONS = {
  azure: { url: DEVICON('azure'), color: '#0078d4' },
  snowflake: { url: SIMPLE('snowflake', '29b5e8'), color: '#29b5e8' },
  claude: { url: SIMPLE('claude', 'd97757'), color: '#d97757' },
}

/**
 * Certificate slide. The caption is anchored INSIDE the slide (bottom
 * overlay) — shown on mouse hover and on first tap for touch screens;
 * a second tap opens the certificate full size.
 */
function CertSlide({ cert, dup }) {
  const [tapped, setTapped] = useState(false)
  return (
    <a
      className={`cert-slide ${tapped ? 'reveal-info' : ''}`}
      href={cert.image}
      target="_blank"
      rel="noreferrer"
      title={`${cert.name} — ${cert.issuer} (${cert.date}). Click to view full size.`}
      key={`${cert.name}${dup ? '-dup' : ''}`}
      onMouseLeave={() => setTapped(false)}
      onTouchStart={(e) => {
        if (!tapped) {
          e.preventDefault()
          setTapped(true)
        }
      }}
    >
      <img
        src={cert.image}
        alt={`${cert.name} certificate from ${cert.issuer}`}
        loading="lazy"
      />
      <span className="cert-cap" aria-hidden={!tapped}>
        <strong>{cert.name}</strong>
        <span>
          {cert.issuer} · {cert.date}
        </span>
      </span>
    </a>
  )
}

export default function Credentials() {
  return (
    <section className="section" id="credentials">
      <div className="container">
        <h2 className="section-title">Certifications & Education</h2>
        <p className="section-sub">
          Formal credentials backing the hands-on work.
        </p>
        <div className="creds-grid">
          <div>
            <h3 className="creds-heading">Certifications</h3>
            <div className="cert-list reveal">
              {certifications.map((cert) => {
                const icon = cert.icon ? ICONS[cert.icon] : null
                return (
                  <div className="cert-card" key={cert.name}>
                    {icon ? (
                      <img src={icon.url} alt="" loading="lazy" />
                    ) : (
                      <span
                        className="material-symbols-outlined"
                        style={{ color: 'var(--accent)' }}
                        aria-hidden="true"
                      >
                        {cert.material ?? 'workspace_premium'}
                      </span>
                    )}
                    <span>
                      {cert.name}
                      <span className="cert-issuer">
                        {cert.issuer}
                        {cert.date ? ` · ${cert.date}` : ''}
                      </span>
                    </span>
                  </div>
                )
              })}
            </div>
          </div>
          <div>
            <h3 className="creds-heading">Education</h3>
            <div className="edu-card reveal">
              <span className="material-symbols-outlined edu-icon" aria-hidden="true">
                school
              </span>
              <h4>{education.degree}</h4>
              <p className="edu-school">
                {education.school} · {education.period}
              </p>
              <p className="edu-distinction">🎓 {education.distinction}</p>
              <div className="card-topics">
                {education.coursework.map((c) => (
                  <span className="topic-pill" key={c}>
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="cert-marquee-wrap">
          <h3 className="creds-heading">Certificate gallery</h3>
          <div className="cert-marquee bleed reveal">
            <div
              className="cert-track"
              style={{ animationDuration: `${certificates.length * 6.5}s` }}
            >
              <div className="cert-group">
                {certificates.map((cert) => (
                  <CertSlide cert={cert} key={cert.name} />
                ))}
              </div>
              <div className="cert-group" aria-hidden="true">
                {certificates.map((cert) => (
                  <CertSlide cert={cert} dup />
                ))}
              </div>
            </div>
          </div>
          <p className="cert-note">
            Scroll pauses on hover — click any certificate to view it full size,
            or browse the{' '}
            <a href={driveFolder} target="_blank" rel="noreferrer">
              original PDFs on Google Drive
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  )
}
