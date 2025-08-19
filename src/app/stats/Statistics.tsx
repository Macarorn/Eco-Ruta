import { useMemo, useState } from "react"
import { getHistory } from "../../store/history"
import { totalPoints } from "../../utils/points"
import { daysBackRange, formatShort, startOfDay } from "../../utils/time"
import { modeLabel, modeOptions } from "../../utils/i18n"
import StatCard from "../../components/ui/StatCard"
import Sparkline from "../../components/ui/Sparkline"
import ProgressBar from "../../components/ui/ProgressBar"

type Mode = "walk" | "bike" | "transit" | "all"

export default function Statistics() {
  const [rangeDays, setRangeDays] = useState<7 | 30 | 90>(7)
  const [mode, setMode] = useState<Mode>("all")
  const items = getHistory()
  const fromDate = useMemo(() => {
    const d = new Date()
    d.setDate(d.getDate() - (rangeDays - 1))
    return startOfDay(d)
  }, [rangeDays])

  const filtered = useMemo(() => {
    return items.filter(h => {
      const d = new Date(h.dateISO)
      if (d < fromDate) return false
      if (mode !== "all" && h.mode !== mode) return false
      return true
    })
  }, [items, fromDate, mode])

  const totals = useMemo(() => {
    const km = filtered.reduce((a, b) => a + b.distanceKm, 0)
    const min = filtered.reduce((a, b) => a + b.durationMin, 0)
    const co2 = filtered.reduce((a, b) => a + b.co2Kg, 0)
    const kcal = filtered.reduce((a, b) => a + b.kcal, 0)
    const pts = totalPoints(filtered)
    const activeDays = new Set(filtered.map(h => new Date(h.dateISO).toDateString())).size
    const avgKm = activeDays ? km / activeDays : 0
    return { km, min, co2, kcal, pts, activeDays, avgKm }
  }, [filtered])

  const perMode = useMemo(() => {
    const base = { walk: 0, bike: 0, transit: 0 }
    for (const h of filtered) base[h.mode] += h.distanceKm
    const totalKm = Math.max(1e-9, base.walk + base.bike + base.transit)
    return {
      km: base,
      pct: {
        walk: Math.round((base.walk / totalKm) * 100),
        bike: Math.round((base.bike / totalKm) * 100),
        transit: Math.round((base.transit / totalKm) * 100),
      },
    }
  }, [filtered])

  const days = daysBackRange(rangeDays)
  const seriesKm = useMemo(() => {
    return days.map(d => {
      const dayStr = d.toDateString()
      return filtered.filter(h => new Date(h.dateISO).toDateString() === dayStr).reduce((a, b) => a + b.distanceKm, 0)
    })
  }, [days, filtered])

  const seriesCo2 = useMemo(() => {
    return days.map(d => {
      const dayStr = d.toDateString()
      return filtered.filter(h => new Date(h.dateISO).toDateString() === dayStr).reduce((a, b) => a + b.co2Kg, 0)
    })
  }, [days, filtered])

  const goalKm = rangeDays === 7 ? 20 : rangeDays === 30 ? 80 : 200
  const kmProgress = Math.min(totals.km, goalKm)

  const top = useMemo(() => {
    return [...filtered].sort((a,b)=>b.distanceKm-a.distanceKm).slice(0,5)
  }, [filtered])

  return (
    <section>
      <h2 className="text-3xl font-bold mb-6">Estadísticas</h2>

      <div className="flex flex-wrap gap-3 mb-6">
        <div className="inline-flex rounded-lg border border-zinc-800 overflow-hidden">
          {[7,30,90].map(n=>(
            <button key={n} onClick={()=>setRangeDays(n as 7|30|90)} className={`px-3 py-2 text-sm ${rangeDays===n?"bg-emerald-700 text-white":"bg-zinc-900"}`}>{n} días</button>
          ))}
        </div>
        <select value={mode} onChange={e=>setMode(e.target.value as Mode)} className="rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2">
          {modeOptions.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
        <div className="text-sm text-zinc-400 self-center">Desde {formatShort(fromDate)} · Modo: {modeLabel(mode)}</div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-6">
        <StatCard label="Distancia total" value={`${totals.km.toFixed(2)} km`} right={<span className="text-xs text-zinc-400">{totals.activeDays} días activos</span>}>
          <Sparkline data={seriesKm} />
        </StatCard>
        <StatCard label="Tiempo total" value={`${totals.min} min`} />
        <StatCard label="CO₂ ahorrado" value={`${totals.co2.toFixed(2)} kg`}>
          <Sparkline data={seriesCo2} />
        </StatCard>
        <StatCard label="Calorías" value={totals.kcal} />
        <StatCard label="Puntos" value={totals.pts} />
      </div>

      <div className="grid lg:grid-cols-3 gap-6 mb-6">
        <div className="rounded-xl border border-zinc-800 p-4">
          <div className="text-sm text-zinc-400 mb-2">Meta de km</div>
          <div className="flex items-end justify-between mb-2">
            <div className="text-2xl font-bold">{kmProgress.toFixed(1)} km</div>
            <div className="text-sm text-zinc-400">de {goalKm} km</div>
          </div>
          <ProgressBar value={kmProgress} max={goalKm} />
          <div className="mt-2 text-xs text-zinc-400">Promedio por día activo: {totals.avgKm.toFixed(2)} km</div>
        </div>

        <div className="rounded-xl border border-zinc-800 p-4">
          <div className="text-sm text-zinc-400 mb-3">Distribución por modo</div>
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-xs text-zinc-400"><span>Caminata</span><span>{perMode.pct.walk}%</span></div>
              <div className="h-2 rounded-full bg-zinc-800 overflow-hidden"><div className="h-full bg-emerald-600" style={{width:`${perMode.pct.walk}%`}} /></div>
            </div>
            <div>
              <div className="flex justify-between text-xs text-zinc-400"><span>Paseo en bici</span><span>{perMode.pct.bike}%</span></div>
              <div className="h-2 rounded-full bg-zinc-800 overflow-hidden"><div className="h-full bg-emerald-500" style={{width:`${perMode.pct.bike}%`}} /></div>
            </div>
            <div>
              <div className="flex justify-between text-xs text-zinc-400"><span>Transporte público</span><span>{perMode.pct.transit}%</span></div>
              <div className="h-2 rounded-full bg-zinc-800 overflow-hidden"><div className="h-full bg-emerald-400" style={{width:`${perMode.pct.transit}%`}} /></div>
            </div>
          </div>
          <div className="mt-3 text-xs text-zinc-400">Km por modo: 🚶 {perMode.km.walk.toFixed(1)} · 🚴 {perMode.km.bike.toFixed(1)} · 🚌 {perMode.km.transit.toFixed(1)}</div>
        </div>

        <div className="rounded-xl border border-zinc-800 p-4">
          <div className="text-sm text-zinc-400 mb-3">Top 5 recorridos por distancia</div>
          <div className="space-y-2">
            {top.map(t => (
              <div key={t.id} className="flex items-center justify-between text-sm">
                <div className="truncate">{t.name}</div>
                <div className="font-semibold">{t.distanceKm.toFixed(2)} km</div>
              </div>
            ))}
            {top.length === 0 && <div className="text-zinc-500 text-sm">Sin datos</div>}
          </div>
        </div>
      </div>

      <div className="text-xs text-zinc-500">Las métricas se calculan con tu historial en el rango seleccionado.</div>
    </section>
  )
}
