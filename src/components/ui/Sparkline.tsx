type Props = { data: number[]; width?: number; height?: number; className?: string }
export default function Sparkline({ data, width = 180, height = 48, className = "text-emerald-500" }: Props) {
  const min = Math.min(...data, 0)
  const max = Math.max(...data, 1)
  const range = max - min || 1
  const step = data.length > 1 ? width / (data.length - 1) : width
  const points = data.map((v, i) => {
    const x = i * step
    const y = height - ((v - min) / range) * height
    return `${x},${y}`
  }).join(" ")
  return (
    <svg width={width} height={height} className={className}>
      <polyline fill="none" stroke="currentColor" strokeWidth="2" points={points} />
    </svg>
  )
}
