import { useState } from 'react'
import { techCategories } from '../data/techStack'

/**
 * Tech tile. Hover/tap uses the exact same treatment as the certificate
 * gallery slides: the tile lifts with an accent border and shadow while a
 * small caption rises over the bottom edge — the icon stays visible.
 * Keyboard focus mirrors hover; touch taps toggle the caption.
 */
function TechTile({ item, active, onEnter, onLeave, onTap }) {
  return (
    <div
      className={`tech-item ${active ? 'reveal-info' : ''}`}
      tabIndex={0}
      aria-label={`${item.name} — ${item.blurb}`}
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') onEnter()
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === 'mouse') onLeave()
      }}
      onFocus={onEnter}
      onBlur={onLeave}
      onTouchStart={() => onTap(item)}
    >
      {item.type === 'image' ? (
        <img src={item.url} alt={item.name} loading="lazy" />
      ) : (
        <span
          className="material-symbols-outlined"
          style={{ color: item.color }}
          aria-hidden="true"
        >
          {item.text}
        </span>
      )}
      <span className="tech-name">{item.name}</span>
      <span className="tech-info" aria-hidden={!active}>
        <span className="tech-info-name">{item.name}</span>
        <span className="tech-info-blurb">{item.blurb}</span>
      </span>
    </div>
  )
}

function TechRow({ group }) {
  const [activeName, setActiveName] = useState(null)

  const tiles = (dup) =>
    group.items.map((item) => (
      <TechTile
        item={item}
        key={`${group.category}-${item.name}${dup ? '-dup' : ''}`}
        active={activeName === item.name}
        onEnter={() => setActiveName(item.name)}
        onLeave={() => setActiveName(null)}
        onTap={(it) =>
          setActiveName((cur) => (cur === it.name ? null : it.name))
        }
      />
    ))

  return (
    <div className="tech-category">
      <h3>{group.category}</h3>
      <div className="tech-marquee">
        <div
          className="tech-track"
          style={{ animationDuration: `${Math.max(18, group.items.length * 3.2)}s` }}
        >
          <div className="tech-group">{tiles(false)}</div>
          <div className="tech-group" aria-hidden="true">
            {tiles(true)}
          </div>
        </div>
      </div>
    </div>
  )
}

/**
 * Tech stack rows rendered as infinite right-to-left marquees.
 * Hovering (mouse), focusing (keyboard) or tapping (touch) an icon pauses
 * the row and reveals the tool's details in a caption anchored to the
 * bottom of the tile — styled identically to the certificate gallery.
 */
export default function TechStack() {
  return (
    <section className="section" id="tech">
      <div className="container">
        <p className="eyebrow">04 · Toolbox</p>
        <h2 className="section-title">Tech Stack</h2>
        <p className="section-sub">
          The tools I use across IT, automation, data engineering and
          development — drifting right to left. Hover, tab or tap any icon to
          see what it does for me.
        </p>
        <div className="tech-grid reveal">
          {techCategories.map((group) => (
            <TechRow group={group} key={group.category} />
          ))}
        </div>
      </div>
    </section>
  )
}
