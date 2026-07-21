import { hero } from '../data/content'
import { MiniCurve } from './MiniCurve'
import './Hero.css'

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero__grid">
        <div className="hero__content">
          <p className="hero__eyebrow">{hero.eyebrow}</p>
          <h1 className="hero__title">
            {hero.title.split('\n').map((line) => (
              <span key={line}>{line}</span>
            ))}
          </h1>
          <p className="hero__subtitle">{hero.subtitle}</p>
          <div className="hero__actions">
            <a href="#math" className="btn btn-primary">
              {hero.ctaPrimary}
            </a>
            <a href="#examples" className="btn btn-ghost">
              {hero.ctaSecondary}
            </a>
          </div>
        </div>
        <div className="hero__curve" aria-hidden="true">
          <MiniCurve />
          <p className="hero__curve-caption">双对数 · 重尾示意</p>
        </div>
      </div>
    </section>
  )
}
