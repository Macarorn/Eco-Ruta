import { useMemo } from "react"
import { getHistory } from "../../store/history"
import { buildAwards } from "../../utils/awards"
import ProgressBar from "../../components/ui/ProgressBar"

export default function Achievements() {
  const items = getHistory()
  const awards = useMemo(() => buildAwards(items), [items])
  const earned = awards.filter(a => a.achieved).length

  return (
    <section>
      <h2 className="text-3xl font-bold mb-6">Logros</h2>
      <div className="text-sm text-zinc-400 mb-4">Completados {earned} de {awards.length}</div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {awards.map(a => (
          <div key={a.id} className={`rounded-xl border p-4 ${a.achieved ? "border-emerald-700/60 bg-emerald-900/10" : "border-zinc-800 bg-zinc-900/40"}`}>
            <div className="flex items-center gap-3 mb-2">
              <div className="text-2xl">{a.icon}</div>
              <div className="font-semibold">{a.title}</div>
            </div>
            <div className="text-sm text-zinc-400 mb-3">{a.desc}</div>
            <ProgressBar value={a.progress} max={a.target} />
            <div className="mt-2 text-xs text-zinc-400">{Math.min(a.progress, a.target)} / {a.target}</div>
            {a.achieved && <div className="mt-2 inline-block text-xs px-2 py-1 rounded-full bg-emerald-700 text-white">Completado</div>}
          </div>
        ))}
      </div>
    </section>
  )
}
