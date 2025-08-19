import { MapContainer, TileLayer, CircleMarker, useMap } from "react-leaflet"
import "leaflet/dist/leaflet.css"
import { useEffect, useMemo, useRef, useState } from "react"

type LatLng = { lat: number; lng: number }
type Props = { height?: number; zoom?: number }

function RecenterOnce({ to, zoom }: { to?: LatLng; zoom: number }) {
  const map = useMap()
  const done = useRef(false)
  useEffect(() => {
    if (!to || done.current) return
    map.setView([to.lat, to.lng], zoom, { animate: false })
    done.current = true
  }, [to?.lat, to?.lng, zoom, map])
  return null
}

export default function LocationMap({ height = 420, zoom = 12 }: Props) {
  const [pos, setPos] = useState<LatLng | null>(null)

  useEffect(() => {
    if (!navigator.geolocation) return
    const opt: PositionOptions = { enableHighAccuracy: true, maximumAge: 10000 }
    navigator.geolocation.getCurrentPosition(p => setPos({ lat: p.coords.latitude, lng: p.coords.longitude }), () => {}, opt)
    const id = navigator.geolocation.watchPosition(p => setPos({ lat: p.coords.latitude, lng: p.coords.longitude }), () => {}, opt)
    return () => navigator.geolocation.clearWatch(id)
  }, [])

  const center = useMemo<LatLng>(() => pos ?? { lat: 4.711, lng: -74.072 }, [pos])

  return (
    <div style={{ height }}>
      <MapContainer center={[center.lat, center.lng]} zoom={zoom} style={{ height: "100%", width: "100%", borderRadius: 16 }}>
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <RecenterOnce to={pos ?? undefined} zoom={zoom} />
        {pos && <CircleMarker center={[pos.lat, pos.lng]} radius={7} pathOptions={{ color: "#3b82f6", fillColor: "#3b82f6", fillOpacity: 0.9 }} />}
      </MapContainer>
    </div>
  )
}
