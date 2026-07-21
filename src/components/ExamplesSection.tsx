import { useEffect, useMemo, useState } from 'react'
import { X } from 'lucide-react'
import {
  examples,
  categoryMeta,
  type Category,
  type Example,
} from '../data/content'
import './ExamplesSection.css'

const filters: { id: Category | 'all'; label: string }[] = [
  { id: 'all', label: '全部' },
  { id: 'society', label: '社会' },
  { id: 'economy', label: '经济' },
  { id: 'nature', label: '自然' },
  { id: 'life', label: '生活' },
]

export function ExamplesSection() {
  const [filter, setFilter] = useState<Category | 'all'>('all')
  const [active, setActive] = useState<Example | null>(null)

  const list = useMemo(
    () =>
      filter === 'all' ? examples : examples.filter((e) => e.category === filter),
    [filter],
  )

  useEffect(() => {
    if (!active) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActive(null)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [active])

  return (
    <section className="section" id="examples">
      <div className="container">
        <div className="examples__top">
          <div className="section-head">
            <div>
              <p className="section-label">事例</p>
              <h2 className="section-title">事例集</h2>
            </div>
            <p className="section-subtitle">
              在 content.ts 中追加事例即可自动出现。
            </p>
          </div>

          <div className="examples__filters" role="tablist">
            {filters.map((f) => (
              <button
                key={f.id}
                role="tab"
                aria-selected={filter === f.id}
                className={`examples__filter ${filter === f.id ? 'is-active' : ''}`}
                onClick={() => setFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="examples__list">
          {list.map((ex) => (
            <button
              key={ex.id}
              type="button"
              className="examples__item"
              onClick={() => setActive(ex)}
            >
              <span className="examples__meta">
                {categoryMeta[ex.category].label} · {ex.tag}
              </span>
              <span className="examples__title">{ex.title}</span>
              <span className="examples__summary">{ex.summary}</span>
            </button>
          ))}
        </div>
      </div>

      {active && (
        <div
          className="examples__backdrop"
          role="presentation"
          onClick={() => setActive(null)}
        >
          <div
            className="examples__modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="example-title"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="examples__close"
              aria-label="关闭"
              onClick={() => setActive(null)}
            >
              <X size={18} />
            </button>

            <p className="examples__meta">
              {categoryMeta[active.category].label} · {active.tag}
            </p>
            <h3 id="example-title">{active.title}</h3>

            {active.formula && (
              <div className="formula examples__formula">{active.formula}</div>
            )}

            <div className="examples__body">
              {active.body.map((para) => (
                <p key={para.slice(0, 24)}>{para}</p>
              ))}
            </div>

            {active.stats && (
              <div className="examples__stats">
                {active.stats.map((s) => (
                  <div key={s.label}>
                    <span>{s.label}</span>
                    <strong>{s.value}</strong>
                  </div>
                ))}
              </div>
            )}

            <p className="examples__insight">{active.insight}</p>
          </div>
        </div>
      )}
    </section>
  )
}
