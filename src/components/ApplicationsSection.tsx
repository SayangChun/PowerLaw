import { applications, categoryMeta } from '../data/content'
import './ApplicationsSection.css'

export function ApplicationsSection() {
  return (
    <section className="section" id="applications">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="section-label">应用</p>
            <h2 className="section-title">领域应用</h2>
          </div>
          <p className="section-subtitle">
            幂律在社会、经济、自然与日常中反复出现。
          </p>
        </div>

        <div className="apps">
          {applications.map((app) => {
            const meta = categoryMeta[app.category]
            return (
              <article key={app.id} className="apps__block">
                <h3>
                  {app.title}
                  <span>{meta.description}</span>
                </h3>
                <ul>
                  {app.items.map((item) => (
                    <li key={item.name}>
                      <strong>{item.name}</strong>
                      <span>{item.text}</span>
                    </li>
                  ))}
                </ul>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
