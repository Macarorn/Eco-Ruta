import { useEffect, useMemo, useState } from "react"
import { getHistory, removeHistory, clearHistory } from "../../store/history"
import type { HistoryItem } from "../../store/history"
import { exportHistoryCSV, exportHistoryPDF } from "../../utils/export"
import { modeLabel, modeOptions } from "../../utils/i18n"

type Mode = "walk" | "bike" | "transit" | "all"

const calcStreak = (items: HistoryItem[]) => {
  if (!items.length) return { current: 0, best: 0, daysActive: 0 }
  const days = Array.from(new Set(items.map(h => new Date(h.dateISO).toDateString()))).sort()
  let best = 1, current = 1
  for (let i = 1; i < days.length; i++) {
    const d1 = new Date(days[i - 1])
    const d2 = new Date(days[i])
    const diff = Math.round((+d2 - +d1) / 86400000)
    if (diff === 1) { current += 1; best = Math.max(best, current) } else { current = 1 }
  }
  const todayStr = new Date().toDateString()
  const hasToday = days.includes(todayStr)
  const currentStreak = (() => {
    let streak = 0
    let cur = new Date(todayStr)
    const set = new Set(days)
    while (set.has(cur.toDateString())) { streak += 1; cur = new Date(+cur - 86400000) }
    return streak
  })()
  return { current: hasToday ? currentStreak : 0, best, daysActive: days.length }
}

export default function History() {
  const [items, setItems] = useState(getHistory())
  const [mode, setMode] = useState<Mode>("all")
  const [from, setFrom] = useState("")
  const [to, setTo] = useState("")
  const [q, setQ] = useState("")

  useEffect(() => {
    const onFocus = () => setItems(getHistory())
    window.addEventListener("focus", onFocus)
    return () => window.removeEventListener("focus", onFocus)
  }, [])

  const filtered = useMemo(() => {
    const f = items.filter(h => {
      if (mode !== "all" && h.mode !== mode) return false
      if (from) { if (new Date(h.dateISO) < new Date(from)) return false }
      if (to) { if (new Date(h.dateISO) > new Date(to + "T23:59:59")) return false }
      if (q) {
        const t = `${h.name} ${h.origin ?? ""} ${h.destination ?? ""}`.toLowerCase()
        if (!t.includes(q.toLowerCase())) return false
      }
      return true
    })
    return f
  }, [items, mode, from, to, q])

  const totals = useMemo(() => {
    const km = filtered.reduce((a, b) => a + b.distanceKm, 0)
    const min = filtered.reduce((a, b) => a + b.durationMin, 0)
    const co2 = filtered.reduce((a, b) => a + b.co2Kg, 0)
    return { km: Number(km.toFixed(2)), min, co2: Math.round(co2 * 100) / 100 }
  }, [filtered])

  const streak = useMemo(() => calcStreak(items), [items])

  const onRemove = (id: string) => {
    removeHistory(id)
    setItems(getHistory())
  }
  const onClear = () => {
    clearHistory()
    setItems([])
  }
  const onExportCSV = () => exportHistoryCSV(filtered)
  const onExportPDF = () => exportHistoryPDF(filtered)

  return (
    <section>
      <h2 className="text-3xl font-bold mb-6">Historial</h2>

      <div className="grid sm:grid-cols-5 gap-3 mb-4">
        <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Buscar por nombre u origen/destino" className="rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 sm:col-span-2" />
        <select value={mode} onChange={e=>setMode(e.target.value as Mode)} className="rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2">
          {modeOptions.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
        <input type="date" value={from} onChange={e=>setFrom(e.target.value)} className="rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2" />
        <input type="date" value={to} onChange={e=>setTo(e.target.value)} className="rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2" />
      </div>

      <div className="grid sm:grid-cols-5 gap-3 mb-6">
        <div className="rounded-xl border border-zinc-800 p-4">
          <div className="text-sm text-zinc-400">Total km</div>
          <div className="text-2xl font-bold">{totals.km}</div>
        </div>
        <div className="rounded-xl border border-zinc-800 p-4">
          <div className="text-sm text-zinc-400">Tiempo total</div>
          <div className="text-2xl font-bold">{totals.min} min</div>
        </div>
        <div className="rounded-xl border border-zinc-800 p-4">
          <div className="text-sm text-zinc-400">CO₂ ahorrado</div>
          <div className="text-2xl font-bold">{totals.co2} kg</div>
        </div>
        <div className="rounded-xl border border-zinc-800 p-4">
          <div className="text-sm text-zinc-400">Racha actual</div>
          <div className="text-2xl font-bold">{streak.current} días</div>
        </div>
        <div className="rounded-xl border border-zinc-800 p-4">
          <div className="text-sm text-zinc-400">Mejor racha</div>
          <div className="text-2xl font-bold">{streak.best} días</div>
        </div>
      </div>

      <div className="flex justify-between mb-3 gap-2">
        <div className="text-sm text-zinc-400 self-center">Días activos: {streak.daysActive}</div>
        <div className="flex gap-2">
          <button onClick={onExportCSV} className="px-4 py-2 rounded-lg bg-zinc-800">Exportar CSV</button>
          <button onClick={onExportPDF} className="px-4 py-2 rounded-lg bg-zinc-800">Exportar PDF</button>
          <button onClick={onClear} className="px-4 py-2 rounded-lg bg-zinc-800">Limpiar historial</button>
        </div>
      </div>

      <div className="space-y-3">
        {filtered.map(h => (
          <div key={h.id} className="rounded-xl border border-zinc-800 p-4 flex flex-col sm:flex-row sm:items-center gap-3">
            <div className="flex-1">
              <div className="text-sm text-zinc-400">{new Date(h.dateISO).toLocaleString()}</div>
              <div className="text-lg font-semibold">{h.name}</div>
              <div className="text-sm text-zinc-400">{modeLabel(h.mode)}</div>
            </div>
            <div className="grid grid-cols-3 gap-3 text-center">
              <div><div className="text-xs text-zinc-400">Km</div><div className="font-bold">{h.distanceKm.toFixed(2)}</div></div>
              <div><div className="text-xs text-zinc-400">Min</div><div className="font-bold">{h.durationMin}</div></div>
              <div><div className="text-xs text-zinc-400">CO₂</div><div className="font-bold">{h.co2Kg.toFixed(2)}</div></div>
            </div>
            <div className="flex justify-end">
              <button onClick={()=>onRemove(h.id)} className="px-3 py-2 rounded-lg bg-zinc-800">Eliminar</button>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <div className="text-zinc-500">Sin recorridos</div>
        )}
      </div>
    </section>
  )
}
