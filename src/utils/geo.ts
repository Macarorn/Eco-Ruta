export type LatLng = { lat: number; lng: number }

const R = 6371
const toRad = (d: number) => (d * Math.PI) / 180

export const haversineKm = (a: LatLng, b: LatLng) => {
  const dLat = toRad(b.lat - a.lat)
  const dLng = toRad(b.lng - a.lng)
  const sa = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2
  const c = 2 * Math.atan2(Math.sqrt(sa), Math.sqrt(1 - sa))
  return R * c
}

export const polylineLengthKm = (pts: LatLng[]) => {
  if (pts.length < 2) return 0
  let total = 0
  for (let i = 1; i < pts.length; i++) total += haversineKm(pts[i - 1], pts[i])
  return total
}
