export type HistoryItem = {
  id: string
  dateISO: string
  name: string
  mode: "walk" | "bike" | "transit"
  origin?: string
  destination?: string
  distanceKm: number
  durationMin: number
  co2Kg: number
  kcal: number
}
const K = "ecoruta:history"
const mkId = () => (crypto?.randomUUID ? crypto.randomUUID() : `id_${Date.now()}_${Math.random().toString(36).slice(2)}`)
export const getHistory = (): HistoryItem[] => {
  try { const raw = localStorage.getItem(K); return raw ? JSON.parse(raw) as HistoryItem[] : [] } catch { return [] }
}
export const addHistory = (item: Omit<HistoryItem, "id" | "dateISO">) => {
  const id = mkId()
  const dateISO = new Date().toISOString()
  const next = [{ id, dateISO, ...item }, ...getHistory()]
  localStorage.setItem(K, JSON.stringify(next))
  return id
}
export const removeHistory = (id: string) => {
  const next = getHistory().filter(h => h.id !== id)
  localStorage.setItem(K, JSON.stringify(next))
}
export const clearHistory = () => {
  localStorage.setItem(K, JSON.stringify([]))
}
