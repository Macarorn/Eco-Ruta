import type { HistoryItem } from "../store/history"
import { totalPoints, totalsByMode } from "./points"

export type Award = {
  id: string
  title: string
  desc: string
  icon: string
  achieved: boolean
  progress: number
  target: number
}

const uniqueDays = (items: HistoryItem[]) =>
  Array.from(new Set(items.map(h => new Date(h.dateISO).toDateString())))

const streak = (items: HistoryItem[]) => {
  const days = uniqueDays(items).sort()
  if (!days.length) return 0
  let best = 1, cur = 1
  for (let i = 1; i < days.length; i++) {
    const d1 = new Date(days[i - 1])
    const d2 = new Date(days[i])
    const diff = Math.round((+d2 - +d1) / 86400000)
    if (diff === 1) cur += 1
    else cur = 1
    if (cur > best) best = cur
  }
  const todayStr = new Date().toDateString()
  const set = new Set(days)
  let current = 0
  let c = new Date(todayStr)
  while (set.has(c.toDateString())) { current += 1; c = new Date(+c - 86400000) }
  return Math.max(current, 0)
}

export const buildAwards = (items: HistoryItem[]): Award[] => {
  const totalKm = items.reduce((a, b) => a + b.distanceKm, 0)
  const totalCo2 = items.reduce((a, b) => a + b.co2Kg, 0)
  const totals = totalsByMode(items)
  const pts = totalPoints(items)
  const sk = streak(items)

  const rules = [
    { id: "first", title: "Primer recorrido", desc: "Crea y guarda tu primer recorrido", icon: "✨", progress: items.length >= 1 ? 1 : 0, target: 1 },
    { id: "km10", title: "Explorador 10 km", desc: "Acumula 10 km", icon: "🗺️", progress: totalKm, target: 10 },
    { id: "km50", title: "Explorador 50 km", desc: "Acumula 50 km", icon: "🌍", progress: totalKm, target: 50 },
    { id: "walk5", title: "Caminata x5", desc: "Completa 5 caminatas", icon: "🚶", progress: totals.walk.count, target: 5 },
    { id: "bike5", title: "Paseo en bici x5", desc: "Completa 5 paseos en bici", icon: "🚴", progress: totals.bike.count, target: 5 },
    { id: "transit5", title: "Transporte público x5", desc: "Usa transporte público 5 veces", icon: "🚌", progress: totals.transit.count, target: 5 },
    { id: "co2_5", title: "Ahorro verde", desc: "Ahorra 5 kg de CO₂", icon: "🌱", progress: totalCo2, target: 5 },
    { id: "streak3", title: "Racha de 3 días", desc: "Registra recorridos 3 días seguidos", icon: "🔥", progress: sk, target: 3 },
    { id: "points500", title: "500 puntos", desc: "Acumula 500 puntos", icon: "🏆", progress: pts, target: 500 },
  ]

  return rules.map(r => ({
    id: r.id,
    title: r.title,
    desc: r.desc,
    icon: r.icon,
    achieved: r.progress >= r.target,
    progress: Math.min(r.progress, r.target),
    target: r.target,
  }))
}
