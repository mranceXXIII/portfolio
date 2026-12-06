import { useEffect, useRef, useState } from 'react'
import { profile } from '../data/profile'
import ContributionGraph from './ContributionGraph'

/**
 * Live GitHub stats from the public API with a graceful static fallback
 * if the request is rate-limited or offline, followed by the contribution
 * calendar. Numbers count up as the row scrolls into view (instant under
 * prefers-reduced-motion).
 */
const FALLBACK = {
  public_repos: 17,
  followers: 4,
  following: 3,
  memberSince: profile.memberSince,
}

function useCountUp(target, start, duration = 1100) {
  const [value, setValue] = useState(0)
  useEffect(() => {
    if (!start) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setValue(target)
      return undefined
    }
    let raf
    const t0 = performance.now()
    const tick = (now) => {
      const progress = Math.min((now - t0) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setValue(Math.round(target * eased))
      if (progress < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [start, target, duration])
  return value
}

export default function GitHubStats() {
  const [stats, setStats] = useState(FALLBACK)
  const [live, setLive] = useState(false)
  const cardsRef = useRef(null)
  const [startCount, setStartCount] = useState(false)

  useEffect(() => {
    let cancelled = false
    fetch(`https://api.github.com/users/${profile.handle}`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.json()
      })
      .then((data) => {
        if (cancelled) return
        setStats({
          public_repos: data.public_repos,
          followers: data.followers,
          following: data.following,
          memberSince: profile.memberSince,
        })
        setLive(true)
      })
      .catch(() => {
        /* keep fallback values */
      })
    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    const el = cardsRef.current
    if (!el) return undefined
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStartCount(true)
          observer.disconnect()
        }
      },
      { threshold: 0.3 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const repos = useCountUp(stats.public_repos, startCount)
  const followers = useCountUp(stats.followers, startCount)
  const following = useCountUp(stats.following, startCount)

  const cards = [
    { value: repos, label: 'Public Repositories' },
    { value: followers, label: 'Followers' },
    { value: following, label: 'Following' },
    { value: stats.memberSince, label: 'On GitHub since' },
  ]

  return (
    <section className="section" id="stats">
      <div className="container">
        <p className="eyebrow">01 · Profile</p>
        <h2 className="section-title">About</h2>
        <p className="section-sub">
          Full-stack and AI-agent developer shipping real tools — from Power BI
          plugins for AI agents to Express + Prisma backends. {live ? 'Live' : 'Cached'}{' '}
          numbers from the GitHub API, with the last year of public
          contribution activity below:
        </p>
        <div className="stats-grid reveal" ref={cardsRef}>
          {cards.map((card) => (
            <div className="stat-card" key={card.label}>
              <div className="stat-value">{card.value}</div>
              <div className="stat-label">{card.label}</div>
            </div>
          ))}
        </div>
        <ContributionGraph />
      </div>
    </section>
  )
}
