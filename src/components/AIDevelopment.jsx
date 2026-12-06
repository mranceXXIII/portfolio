import { aiDevelopment } from '../data/resume'

export default function AIDevelopment() {
  return (
    <section className="section band" id="ai-development">
      <div className="container">
        <p className="eyebrow">How I build</p>
        <h2 className="section-title">AI-Assisted Development</h2>
        <p className="section-sub">{aiDevelopment.intro}</p>
        <div className="ai-grid">
          {aiDevelopment.capabilities.map((cap) => (
            <article className="ai-card reveal" key={cap.title}>
              <div className="ai-card-head">
                <span className="material-symbols-outlined" aria-hidden="true">
                  {cap.icon}
                </span>
                <h3>{cap.title}</h3>
              </div>
              <ul className="ai-card-items">
                {cap.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
