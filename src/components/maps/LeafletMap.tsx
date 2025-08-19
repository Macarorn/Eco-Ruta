import { MapContainer, TileLayer, Polyline, CircleMarker, useMap, useMapEvents } from "react-leaflet"
import "leaflet/dist/leaflet.css"
import { useEffect, useMemo, useState } from "react"

type LatLng = { lat: number; lng: number }
type Props = {
  origin?: LatLng
  destination?: LatLng
  waypoints?: LatLng[]
  onPick?: (p: LatLng) => void
  height?: number
  center?: LatLng
  zoom?: number
  followMe?: boolean
}

function ClickHandler({ onPick }: { onPick?: (p: LatLng) => void }) {
  useMapEvents({ click: e => onPick?.({ lat: e.latlng.lat, lng: e.latlng.lng }) })
  return null
}

function Recenter({ target, zoom, enabled }: { target?: LatLng; zoom: number; enabled: boolean }) {
  const map = useMap()
  useEffect(() => {
    if (!enabled || !target) return
    map.setView([target.lat, target.lng], zoom, { animate: false })
  }, [enabled, target?.lat, target?.lng, zoom, map])
  return null
}

export default function LeafletMap(props: Props) {
  const { origin, destination, waypoints = [], onPick, height = 420, center, zoom = 16, followMe = true } = props
  const [myPos, setMyPos] = useState<LatLng | null>(null)

  useEffect(() => {
    if (!navigator.geolocation) return
    const watch = navigator.geolocation.watchPosition(
      p => setMyPos({ lat: p.coords.latitude, lng: p.coords.longitude }),
      () => {},
      { enableHighAccuracy: true, maximumAge: 10000 }
    )
    return () => navigator.geolocation.clearWatch(watch)
  }, [])

  const initialCenter = useMemo<LatLng>(() => {
    if (myPos) return myPos
    if (center) return center
    if (origin) return origin
    return { lat: 4.711, lng: -74.072 }
  }, [myPos, center, origin])

  const path = useMemo<LatLng[]>(() => {
    const pts: LatLng[] = []
    if (origin) pts.push(origin)
    waypoints.forEach(w => pts.push(w))
    if (destination) pts.push(destination)
    return pts
  }, [origin, destination, waypoints])

  return (
    <div style={{ height }}>
      <MapContainer center={[initialCenter.lat, initialCenter.lng]} zoom={zoom} style={{ height: "100%", width: "100%" }}>
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <Recenter target={myPos ?? undefined} zoom={zoom} enabled={!!followMe} />
        {origin && <CircleMarker center={[origin.lat, origin.lng]} radius={8} pathOptions={{ color: "#22c55e" }} />}
        {destination && <CircleMarker center={[destination.lat, destination.lng]} radius={8} pathOptions={{ color: "#ef4444" }} />}
        {waypoints.map((w, i) => (
          <CircleMarker key={i} center={[w.lat, w.lng]} radius={6} pathOptions={{ color: "#eab308" }} />
        ))}
        {path.length >= 2 && <Polyline positions={path.map(p => [p.lat, p.lng])} />}
        {myPos && <CircleMarker center={[myPos.lat, myPos.lng]} radius={6} pathOptions={{ color: "#3b82f6" }} />}
        <ClickHandler onPick={onPick} />
      </MapContainer>
    </div>
  )
}
