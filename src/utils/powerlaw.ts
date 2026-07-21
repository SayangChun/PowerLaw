/** 生成幂律分布示意数据点（双对数友好） */
export function generatePowerLawSeries(
  alpha = 2.2,
  n = 40,
  xMin = 1,
  xMax = 100,
): { x: number; y: number; rank: number }[] {
  const points: { x: number; y: number; rank: number }[] = []
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1)
    const x = xMin * Math.pow(xMax / xMin, t)
    const y = Math.pow(x, -alpha)
    points.push({ x: Number(x.toFixed(2)), y: Number(y.toFixed(6)), rank: i + 1 })
  }
  // 归一化 y 使最大为 1，便于与正态对比
  const maxY = points[0]?.y ?? 1
  return points.map((p) => ({ ...p, y: Number((p.y / maxY).toFixed(6)) }))
}

/** 生成标准正态密度示意（截断到 ±3.5σ） */
export function generateNormalSeries(n = 40): { x: number; y: number }[] {
  const points: { x: number; y: number }[] = []
  for (let i = 0; i < n; i++) {
    const x = -3.5 + (7 * i) / (n - 1)
    const y = Math.exp(-0.5 * x * x) / Math.sqrt(2 * Math.PI)
    points.push({ x: Number(x.toFixed(2)), y: Number(y.toFixed(6)) })
  }
  const maxY = Math.max(...points.map((p) => p.y))
  return points.map((p) => ({ ...p, y: Number((p.y / maxY).toFixed(6)) }))
}

/** Zipf 示意：rank → frequency */
export function generateZipfSeries(n = 30, s = 1): { rank: number; freq: number }[] {
  const raw = Array.from({ length: n }, (_, i) => {
    const rank = i + 1
    return { rank, freq: 1 / Math.pow(rank, s) }
  })
  const max = raw[0].freq
  return raw.map((p) => ({ rank: p.rank, freq: Number((p.freq / max).toFixed(4)) }))
}
