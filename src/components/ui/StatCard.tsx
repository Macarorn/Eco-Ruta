type Props = { label: string; value: string | number; right?: React.ReactNode; children?: React.ReactNode }
export default function StatCard({ label, value, right, children }: Props) {
  return (
    <div className="rounded-xl border border-zinc-800 p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="text-sm text-zinc-400">{label}</div>
        {right}
      </div>
      <div className="text-2xl font-bold mt-1">{value}</div>
      {children && <div className="mt-3">{children}</div>}
    </div>
  )
}
