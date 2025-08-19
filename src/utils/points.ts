import type { HistoryItem } from "../store/history"

export const modeMultiplier = (m: HistoryItem["mode"]) => {
  if (m === "walk") return 1.2
  if (m === "bike") return 1.0
  return 0.8
}

export const pointsForItem = (h: HistoryItem) => {
  const base = Math.round(h.distanceKm * 10)
  const multi = modeMultiplier(h.mode)
  const co2 = Math.round(h.co2Kg)
  return Math.max(1, Math.round(base * multi) + co2)
}

export const totalPoints = (items: HistoryItem[]) =>
  items.reduce((a, b) => a + pointsForItem(b), 0)

export const totalsByMode = (items: HistoryItem[]) => {
  const acc = { walk: { km: 0, count: 0 }, bike: { km: 0, count: 0 }, transit: { km: 0, count: 0 } }
  for (const h of items) {
    acc[h.mode].km += h.distanceKm
    acc[h.mode].count += 1
  }
  return acc
}
