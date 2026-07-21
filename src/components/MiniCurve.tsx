import { useMemo } from 'react'
import { generatePowerLawSeries } from '../utils/powerlaw'

/** 简约幂律曲线（描边跟随当前主题色） */
export function MiniCurve() {
  const points = useMemo(() => generatePowerLawSeries(2.1, 40, 1, 80), [])

  const w = 360
  const h = 140
  const pad = { t: 12, r: 12, b: 20, l: 12 }
  const iw = w - pad.l - pad.r
  const ih = h - pad.t - pad.b

  const logX = points.map((p) => Math.log(p.x))
  const logY = points.map((p) => Math.log(Math.max(p.y, 1e-6)))
  const minLX = Math.min(...logX)
  const maxLX = Math.max(...logX)
  const minLY = Math.min(...logY)
  const maxLY = Math.max(...logY)

  const coords = points.map((_, i) => {
    const x = pad.l + ((logX[i] - minLX) / (maxLX - minLX)) * iw
    const y = pad.t + (1 - (logY[i] - minLY) / (maxLY - minLY)) * ih
    return { x, y }
  })

  const path = coords
    .map((c, i) => `${i === 0 ? 'M' : 'L'} ${c.x.toFixed(1)} ${c.y.toFixed(1)}`)
    .join(' ')

  return (
    <svg viewBox={`0 0 ${w} ${h}`} width="100%" height="auto" role="img">
      <line
        x1={pad.l}
        y1={pad.t + ih}
        x2={w - pad.r}
        y2={pad.t + ih}
        stroke="var(--line)"
        strokeWidth="1"
      />
      <path
        d={path}
        fill="none"
        stroke="var(--fg)"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text
        x={pad.l}
        y={h - 2}
        fill="var(--muted)"
        fontSize="10"
        fontFamily="monospace"
      >
        log(x) →
      </text>
    </svg>
  )
}
