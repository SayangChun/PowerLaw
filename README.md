# PowerLaw · 幂律

独立主题站点：介绍幂律（Power Law）的数学本质，以及它在社会、经济、自然与日常生活中的应用与生活哲学。

## 本地运行

```bash
npm install
npm run dev
```

构建：

```bash
npm run build
npm run preview
```

## 结构说明

| 路径 | 作用 |
|------|------|
| `src/data/content.ts` | **内容数据中心**——文案、应用领域、事例、哲学条目 |
| `src/utils/powerlaw.ts` | 示意曲线数据生成 |
| `src/components/` | 页面区块组件 |
| `src/App.tsx` | 单页组装 |

## 如何添加新事例

打开 `src/data/content.ts`，在 `examples` 数组末尾追加一项：

```ts
{
  id: 'unique-id',
  title: '标题',
  category: 'life', // math | society | economy | life | nature | philosophy
  tag: '标签 · 关键词',
  summary: '列表卡片摘要',
  body: ['段落一', '段落二'],
  insight: '一句话洞见',
  formula: '可选公式',
  stats: [{ label: '指标', value: '值' }],
}
```

保存后事例集会自动出现，并支持分类筛选与弹层详情。

## 技术栈

- Vite + React + TypeScript
- Recharts（分布对比图）
- Lucide React（图标）

## 页面区块

1. **Hero** — 概念导入与幂律曲线示意  
2. **数学本质** — 定义、公式、尺度不变性等  
3. **正态 vs 幂律** — 交互对比图  
4. **领域应用** — 社会 / 经济 / 自然 / 生活  
5. **事例集** — 可扩展案例库  
6. **生活哲学** — 从幂律读出的处世原则  
