export type Mode = "walk" | "bike" | "transit"
export type LatLng = { lat: number; lng: number }
export type Plan = {
  mode?: Mode
  origin?: string
  destination?: string
  originCoords?: LatLng
  destinationCoords?: LatLng
  waypoints: string[]
  waypointsCoords: LatLng[]
  distanceKm?: number
  durationMin?: number
  co2Kg?: number
}
const KEY = "ecoruta:plan"
export const getPlan = (): Plan => {
  try {
    const raw = localStorage.getItem(KEY)
    const parsed = raw ? (JSON.parse(raw) as Plan) : { waypoints: [], waypointsCoords: [] }
    if (!parsed.waypoints) parsed.waypoints = []
    if (!parsed.waypointsCoords) parsed.waypointsCoords = []
    return parsed
  } catch {
    return { waypoints: [], waypointsCoords: [] }
  }
}
export const setPlan = (patch: Partial<Plan>) => {
  const current = getPlan()
  const next = { ...current, ...patch }
  localStorage.setItem(KEY, JSON.stringify(next))
  return next
}
export const resetPlan = () => {
  const empty: Plan = { waypoints: [], waypointsCoords: [] }
  localStorage.setItem(KEY, JSON.stringify(empty))
  return empty
}
