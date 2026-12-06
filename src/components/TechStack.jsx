import { useState } from 'react'
import { techCategories } from '../data/techStack'

/**
 * Tech tile. The hover/tap info overlay lives INSIDE the tile — it starts
 * exactly where the icon is and never renders outside the layout, so it
 * works at any size, in any orientation, with mouse hover or touch tap.
 */
function TechTile({ item, active, onEnter, onLeave, onTap }) {
  return (
    <div
      className={`tech-item ${active ? 'reveal-info' : ''}`}
      style={{ '--glow': item.color }}
      onPointerEnter={(e) => {
        if (e.pointerType === 'mouse') onEnter()
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === 'mouse') onLeave()
      }}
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
 * Hovering (mouse) or tapping (touch) an icon pauses the row and reveals
 * the tool's details in an overlay anchored on the tile itself — packed
 * inside the layout for desktop, landscape and mobile alike.
 */
export default function TechStack() {
  return (
    <section className="section" id="tech">
      <div className="container">
        <p className="eyebrow">Toolbox</p>
        <h2 className="section-title">Tech Stack</h2>
        <p className="section-sub">
          The tools I use across IT, automation, data engineering and
          development — drifting right to left. Hover or tap any icon to see
          what it does for me.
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
