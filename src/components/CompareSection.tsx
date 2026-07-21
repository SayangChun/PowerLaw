import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'
import { useEffect, useMemo, useState } from 'react'
import { compareSection } from '../data/content'
import { generateNormalSeries, generateZipfSeries } from '../utils/powerlaw'
import './CompareSection.css'

function readCssVar(name: string, fallback: string) {
  if (typeof window === 'undefined') return fallback
  const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim()
  return v || fallback
}

export function CompareSection() {
  const normalData = useMemo(() => generateNormalSeries(40), [])
  const powerData = useMemo(() => generateZipfSeries(30, 1.2), [])

  const [colors, setColors] = useState({
    fg: '#111111',
    muted: '#666666',
    line: '#e5e5e5',
    bg: '#ffffff',
  })

  useEffect(() => {
    const sync = () => {
      setColors({
        fg: readCssVar('--fg', '#111111'),
        muted: readCssVar('--muted', '#666666'),
        line: readCssVar('--line', '#e5e5e5'),
        bg: readCssVar('--bg', '#ffffff'),
      })
    }
    sync()

    const obs = new MutationObserver(sync)
    obs.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    })
    return () => obs.disconnect()
  }, [])

  const tipStyle = {
    background: colors.bg,
    border: `1px solid ${colors.line}`,
    borderRadius: 0,
    fontSize: 12,
    color: colors.fg,
  }

  return (
    <section className="section" id="compare">
      <div className="container">
        <div className="section-head">
          <div>
            <p className="section-label">对比</p>
            <h2 className="section-title">{compareSection.title}</h2>
          </div>
          <p className="section-subtitle">{compareSection.subtitle}</p>
        </div>

        <div className="compare__grid">
          <div className="compare__col">
            <h3>{compareSection.normal.title}</h3>
            <div className="compare__chart">
              <ResponsiveContainer width="100%" height={180}>
                <LineChart data={normalData} margin={{ top: 4, right: 8, left: -16, bottom: 0 }}>
                  <XAxis
                    dataKey="x"
                    tick={{ fill: colors.muted, fontSize: 10 }}
                    axisLine={{ stroke: colors.line }}
                    tickLine={false}
                    tickFormatter={(v) => Number(v).toFixed(0)}
                  />
                  <YAxis hide domain={[0, 1.05]} />
                  <Tooltip contentStyle={tipStyle} />
                  <Line
                    type="monotone"
                    dataKey="y"
                    stroke={colors.fg}
                    strokeWidth={1.5}
                    dot={false}
                    isAnimationActive={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <ul>
              {compareSection.normal.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>

          <div className="compare__col">
            <h3>{compareSection.power.title}</h3>
            <div className="compare__chart">
              <ResponsiveContainer width="100%" height={180}>
                <LineChart data={powerData} margin={{ top: 4, right: 8, left: -16, bottom: 0 }}>
                  <XAxis
                    dataKey="rank"
                    tick={{ fill: colors.muted, fontSize: 10 }}
                    axisLine={{ stroke: colors.line }}
                    tickLine={false}
                  />
                  <YAxis hide domain={[0, 1.05]} />
                  <Tooltip contentStyle={tipStyle} />
                  <Line
                    type="monotone"
                    dataKey="freq"
                    stroke={colors.fg}
                    strokeWidth={1.5}
                    strokeDasharray="4 3"
                    dot={false}
                    isAnimationActive={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <ul>
              {compareSection.power.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
        </div>

        <p className="compare__takeaway">{compareSection.takeaway}</p>
      </div>
    </section>
  )
}
