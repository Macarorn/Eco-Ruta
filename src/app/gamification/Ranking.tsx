import { getLeaderboard } from "../../store/leaderboard"

export default function Ranking() {
  const rows = getLeaderboard()
  const meIdx = rows.findIndex(r => r.name === "Tú")

  return (
    <section>
      <h2 className="text-3xl font-bold mb-6">Ranking</h2>
      <div className="overflow-x-auto rounded-xl border border-zinc-800">
        <table className="min-w-[560px] w-full">
          <thead className="bg-zinc-900">
            <tr>
              <th className="text-left text-xs font-medium text-zinc-400 px-4 py-2">Posición</th>
              <th className="text-left text-xs font-medium text-zinc-400 px-4 py-2">Nombre</th>
              <th className="text-right text-xs font-medium text-zinc-400 px-4 py-2">Puntos</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={r.id} className={r.name === "Tú" ? "bg-emerald-900/10" : ""}>
                <td className="px-4 py-2">{i + 1}</td>
                <td className="px-4 py-2">{r.name}</td>
                <td className="px-4 py-2 text-right font-semibold">{r.points}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {meIdx >= 0 && (
        <div className="mt-3 text-sm text-zinc-400">Tu posición actual: {meIdx + 1} de {rows.length}</div>
      )}
    </section>
  )
}
