import { philosophy } from '../data/content'
import './PhilosophySection.css'

export function PhilosophySection() {
  return (
    <section className="section" id="philosophy">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="section-label">哲思</p>
            <h2 className="section-title">{philosophy.title}</h2>
          </div>
          <p className="section-subtitle">{philosophy.subtitle}</p>
        </div>

        <ol className="philosophy__list">
          {philosophy.principles.map((p, i) => (
            <li key={p.title}>
              <span className="philosophy__num">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            </li>
          ))}
        </ol>

        <blockquote className="philosophy__closing">
          {philosophy.closing}
        </blockquote>
      </div>
    </section>
  )
}
