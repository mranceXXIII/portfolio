import { useState } from 'react'
import { techCategories } from '../data/techStack'

/**
 * Tech tile. All hover feedback happens ON the tile (lift + brand glow);
 * the name/blurb details render in the row's caption strip below the
 * marquee, so nothing ever floats outside the layout or overlaps.
 */
function TechTile({ item, onHover, onLeave }) {
  return (
    <div
      className="tech-item"
      style={{ '--glow': item.color }}
      onMouseEnter={() => onHover(item)}
      onMouseLeave={onLeave}
      onTouchStart={() => onHover(item)}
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
    </div>
  )
}

function TechRow({ group }) {
  const [active, setActive] = useState(null)

  const tiles = (dup) =>
    group.items.map((item) => (
      <TechTile
        item={item}
        key={`${group.category}-${item.name}${dup ? '-dup' : ''}`}
        onHover={setActive}
        onLeave={() => setActive(null)}
      />
    ))

  return (
    <div className="tech-category">
      <h3>{group.category}</h3>
      <div className="tech-marquee bleed">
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
      <p className="tech-caption" role="status">
        {active ? (
          <>
            <span className="cap-name">{active.name}</span>
            <span className="cap-dot" aria-hidden="true" />
            <span>{active.blurb}</span>
          </>
        ) : (
          <span>Hover an icon for details</span>
        )}
      </p>
    </div>
  )
}

/**
 * Tech stack rows rendered as infinite right-to-left marquees.
 * Hovering a row pauses the drift; individual icons lift and glow in
 * their brand color, and their details appear in the caption strip
 * below the row (contained — no floating tooltips, no overlap).
 */
export default function TechStack() {
  return (
    <section className="section" id="tech">
      <div className="container">
        <h2 className="section-title">Tech Stack</h2>
        <p className="section-sub">
          The tools I use across IT, automation, data engineering and
          development — drifting right to left, hover to pause and inspect any
          icon.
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
