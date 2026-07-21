import { mathSection } from '../data/content'
import './MathSection.css'

export function MathSection() {
  return (
    <section className="section" id="math">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="section-label">数学</p>
            <h2 className="section-title">{mathSection.title}</h2>
          </div>
          <p className="section-subtitle">{mathSection.subtitle}</p>
        </div>

        <div className="math__layout">
          <aside className="math__aside">
            <div className="formula">{mathSection.formula}</div>
            <p className="math__note">{mathSection.formulaNote}</p>
            <p className="math__def">{mathSection.definition}</p>
            <p className="math__alpha">{mathSection.alphaNote}</p>
          </aside>

          <div className="math__props">
            {mathSection.properties.map((p) => (
              <div key={p.title} className="math__prop">
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
