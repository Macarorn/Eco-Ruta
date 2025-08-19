import { useEffect, useMemo, useState } from "react"
import { useNavigate } from "react-router-dom"
import { getPlan, setPlan } from "../../store/plan"
import LeafletMap from "../../components/maps/LeafletMap"
import { ModeBadge } from "../../components/ui/ModeBadge"

type LatLng = { lat: number; lng: number }

export default function MapSelect() {
  const navigate = useNavigate()
  const plan = getPlan()
  const [originCoords, setOriginCoords] = useState<LatLng | undefined>(plan.originCoords)
  const [destinationCoords, setDestinationCoords] = useState<LatLng | undefined>(plan.destinationCoords)
  const [waypointsCoords, setWaypointsCoords] = useState<LatLng[]>(plan.waypointsCoords || [])
  const [step, setStep] = useState<"origin" | "destination" | "waypoint">("origin")
  const [latInput, setLatInput] = useState("")
  const [lngInput, setLngInput] = useState("")

  useEffect(() => {
    if (!plan.mode || !plan.origin || !plan.destination) navigate("/app/route/mode")
  }, [])

  const onPick = (p: LatLng) => {
    if (step === "origin") setOriginCoords(p)
    else if (step === "destination") setDestinationCoords(p)
    else setWaypointsCoords(prev => [...prev, p])
  }

  const addWaypointManual = () => {
    const lat = parseFloat(latInput)
    const lng = parseFloat(lngInput)
    if (Number.isFinite(lat) && Number.isFinite(lng)) {
      setWaypointsCoords(prev => [...prev, { lat, lng }])
      setLatInput("")
      setLngInput("")
    }
  }

  const next = () => {
    setPlan({ originCoords, destinationCoords, waypointsCoords })
    navigate("/app/route/preview")
  }

  const canContinue = useMemo(() => !!originCoords && !!destinationCoords, [originCoords, destinationCoords])
  const fmt = (c?: LatLng) => (c ? `${c.lat.toFixed(5)}, ${c.lng.toFixed(5)}` : "—")

  return (
    <section>
      <div className="mb-4 flex items-center gap-3">
        <h2 className="text-3xl font-bold">Selecciona en el mapa</h2>
        <ModeBadge mode={plan.mode} />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="rounded-xl border border-zinc-800 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-zinc-400">Inicio</div>
              <div className="font-semibold">{plan.origin || "—"}</div>
              <div className="text-xs text-zinc-400">{fmt(originCoords)}</div>
            </div>
            <button onClick={() => setStep("origin")} className={`px-3 py-2 rounded-lg ${step==="origin"?"bg-emerald-700 text-white":"bg-zinc-800"}`}>Punto</button>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm text-zinc-400">Destino</div>
              <div className="font-semibold">{plan.destination || "—"}</div>
              <div className="text-xs text-zinc-400">{fmt(destinationCoords)}</div>
            </div>
            <button onClick={() => setStep("destination")} className={`px-3 py-2 rounded-lg ${step==="destination"?"bg-emerald-700 text-white":"bg-zinc-800"}`}>Punto</button>
          </div>
          <div>
            <div className="text-sm text-zinc-400 mb-2">Paradas</div>
            <div className="flex gap-2 mb-2">
              <button onClick={() => setStep("waypoint")} className={`px-3 py-2 rounded-lg ${step==="waypoint"?"bg-emerald-700 text-white":"bg-zinc-800"}`}>Mapa</button>
              <button onClick={() => setWaypointsCoords([])} className="px-3 py-2 rounded-lg bg-zinc-800">Limpiar</button>
            </div>
            <div className="flex gap-2 mb-2">
              <input value={latInput} onChange={e=>setLatInput(e.target.value)} placeholder="lat" className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2" />
              <input value={lngInput} onChange={e=>setLngInput(e.target.value)} placeholder="lng" className="w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2" />
              <button onClick={addWaypointManual} className="px-3 py-2 rounded-lg bg-zinc-800">Agregar</button>
            </div>
            <ul className="space-y-1 text-sm max-h-32 overflow-auto pr-1">
              {waypointsCoords.map((p, i) => (
                <li key={i} className="flex items-center justify-between rounded-lg bg-zinc-800/60 px-3 py-2">
                  <span>{i+1}. {fmt(p)}</span>
                  <button onClick={() => setWaypointsCoords(prev => prev.filter((_, idx) => idx !== i))} className="text-zinc-400 hover:text-white">Quitar</button>
                </li>
              ))}
              {waypointsCoords.length === 0 && <li className="text-zinc-500">Sin paradas</li>}
            </ul>
          </div>
          <button disabled={!canContinue} onClick={next} className={`px-4 py-2 rounded-lg ${canContinue?"bg-emerald-700 text-white":"bg-zinc-800 text-zinc-500 cursor-not-allowed"}`}>Continuar</button>
        </div>
        <div className="lg:col-span-2">
          <LeafletMap
            origin={originCoords}
            destination={destinationCoords}
            waypoints={waypointsCoords}
            onPick={onPick}
            followMe
            height={480}
          />
        </div>
      </div>
    </section>
  )
}
