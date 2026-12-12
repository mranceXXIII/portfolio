import { useEffect, useMemo, useRef, useState } from 'react'
import { profile } from '../data/profile'

/**
 * GitHub contribution calendar — the same "N contributions in the last
 * year" graph as the GitHub profile, rendered with the site's own design
 * system. Data comes from the public github-contributions-api (GitHub's
 * own count + intensity level per day, trailing 12 months). Only public
 * activity is involved — no tokens ship in the bundle — and every failure
 * mode degrades to a quiet link back to the GitHub profile.
 */

const API_URL = `https://github-contributions-api.jogruber.de/v4/${profile.handle}?y=last`

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const MONTHS_FULL = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]
const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const WEEKDAYS_FULL = [
  'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday',
]

const formatFullDate = (iso) => {
  const dt = new Date(`${iso}T00:00:00Z`)
  return `${WEEKDAYS_FULL[dt.getUTCDay()]}, ${MONTHS_FULL[dt.getUTCMonth()]} ${dt.getUTCDate()}, ${dt.getUTCFullYear()}`
}

/** Turn the API's flat day list into weeks (Sun–Sat columns), month labels
 *  and summary numbers (total, longest/current streak, best day). */
function buildModel(data) {
  const days = data.contributions.map((d) => ({ ...d }))
  if (days.length === 0) return null

  const lead = new Date(`${days[0].date}T00:00:00Z`).getUTCDay()
  const cells = []
  for (let i = 0; i < lead; i++) cells.push(null)
  for (const day of days) cells.push(day)
  while (cells.length % 7 !== 0) cells.push(null)
  const weeks = cells.length / 7

  // Label the first week that contains a day of each new month.
  const months = []
  let prevMonth = -1
  for (let w = 0; w < weeks; w++) {
    let day = null
    for (let i = 0; i < 7 && !day; i++) day = cells[w * 7 + i]
    if (!day) continue
    const month = new Date(`${day.date}T00:00:00Z`).getUTCMonth()
    if (month !== prevMonth) {
      months.push({ index: w, label: MONTHS[month] })
      prevMonth = month
    }
  }

  const total = days.reduce((sum, d) => sum + d.count, 0)
  let longest = 0
  let run = 0
  for (const d of days) {
    run = d.count > 0 ? run + 1 : 0
    longest = Math.max(longest, run)
  }
  let current = 0
  for (let i = days.length - 1; i >= 0; i--) {
    if (days[i].count > 0) current++
    else if (i === days.length - 1) continue // today not committed yet — keep yesterday's streak
    else break
  }
  const bestDay = days.reduce((a, b) => (b.count > a.count ? b : a), days[0])

  return {
    cells,
    weeks,
    months,
    total,
    longest,
    current,
    best: bestDay.count,
    bestLabel: formatFullDate(bestDay.date).split(', ').slice(1).join(', '),
  }
}

export default function ContributionGraph() {
  const [data, setData] = useState(null)
  const [status, setStatus] = useState('loading')
  const calRef = useRef(null)
  const [tip, setTip] = useState(null)

  useEffect(() => {
    let cancelled = false
    fetch(API_URL)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.json()
      })
      .then((json) => {
        if (cancelled) return
        setData(json)
        setStatus('ready')
      })
      .catch(() => {
        if (!cancelled) setStatus('error')
      })
    return () => {
      cancelled = true
    }
  }, [])

  const model = useMemo(() => (data ? buildModel(data) : null), [data])

  if (status === 'loading') {
    return (
      <div className="gh-wrap reveal">
        <div className="gh-skeleton" aria-hidden="true" />
      </div>
    )
  }

  if (status === 'error' || !model) {
    return (
      <div className="gh-wrap reveal">
        <p className="gh-failed">
          Live contribution data is unavailable right now — view the full
          graph on{' '}
          <a href={profile.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          .
        </p>
      </div>
    )
  }

  // Event delegation: one handler for the whole grid keeps 365+ cells cheap.
  const showTip = (cell) => {
    const cal = calRef.current
    if (!cell || !cal) return
    const calRect = cal.getBoundingClientRect()
    const rect = cell.getBoundingClientRect()
    const left = Math.min(
      Math.max(rect.left - calRect.left + rect.width / 2, 78),
      calRect.width - 78,
    )
    setTip({
      left,
      top: rect.top - calRect.top,
      count: Number(cell.dataset.count),
      date: cell.dataset.date,
    })
  }

  return (
    <div className="gh-wrap reveal">
      <div className="gh-cal" ref={calRef}>
        <div className="gh-head">
          <h3 className="gh-total">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              title="View contribution activity on GitHub"
            >
              {model.total.toLocaleString('en-US')} contributions in the last
              year
            </a>
          </h3>
          <div className="gh-legend" aria-hidden="true">
            <span>Less</span>
            <i className="gh-cell" />
            <i className="gh-cell l1" />
            <i className="gh-cell l2" />
            <i className="gh-cell l3" />
            <i className="gh-cell l4" />
            <span>More</span>
          </div>
        </div>

        <div className="gh-scroll" onScroll={() => setTip(null)}>
          {/* --gh-weeks pins both column templates (months + grid) to the
              same track count so the flexible week columns stay aligned. */}
          <div className="gh-frame" style={{ '--gh-weeks': model.weeks }}>
            <div className="gh-months" aria-hidden="true">
              {model.months.map((m) => (
                <span key={`${m.label}-${m.index}`} style={{ gridColumnStart: m.index + 1 }}>
                  {m.label}
                </span>
              ))}
            </div>
            <div className="gh-weekdays" aria-hidden="true">
              {WEEKDAYS.map((day, i) => (
                <span key={day}>{[1, 3, 5].includes(i) ? day : ''}</span>
              ))}
            </div>
            <div
              className="gh-grid"
              role="img"
              aria-label={`${model.total} public contributions to GitHub in the last year`}
              onMouseOver={(e) => {
                const cell = e.target.closest?.('.gh-cell[data-date]')
                if (cell) showTip(cell)
              }}
              onMouseLeave={() => setTip(null)}
            >
              {model.cells.map((d, i) =>
                d ? (
                  <i
                    key={i}
                    className={`gh-cell l${d.level}`}
                    data-date={d.date}
                    data-count={d.count}
                  />
                ) : (
                  <i key={i} className="gh-cell ghost" />
                ),
              )}
            </div>
          </div>
        </div>

        {tip && (
          <div className="gh-tip" style={{ left: tip.left, top: tip.top }}>
            <strong>
              {tip.count === 1 ? '1 contribution' : `${tip.count} contributions`}
            </strong>
            <span>{formatFullDate(tip.date)}</span>
          </div>
        )}

        <div className="gh-meta">
          <div className="gh-mini">
            <strong>{model.longest} days</strong>
            <span>Longest streak</span>
          </div>
          <div className="gh-mini">
            <strong>
              {model.current} {model.current === 1 ? 'day' : 'days'}
            </strong>
            <span>Current streak</span>
          </div>
          <div className="gh-mini">
            <strong>{model.best}</strong>
            <span>Most in a day · {model.bestLabel}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
