type Props = { value: number; max: number }
export default function ProgressBar({ value, max }: Props) {
  const pct = Math.max(0, Math.min(100, Math.round((value / max) * 100)))
  return (
    <div className="w-full h-2 rounded-full bg-zinc-800 overflow-hidden">
      <div className="h-full bg-emerald-600" style={{ width: `${pct}%` }} />
    </div>
  )
}
