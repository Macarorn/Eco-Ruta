import { useEffect, useMemo, useState } from "react"
import { useNavigate } from "react-router-dom"
import { getPlan, setPlan, resetPlan } from "../../store/plan"
import { ModeBadge } from "../../components/ui/ModeBadge"
import { polylineLengthKm } from "../../utils/geo"
import type { LatLng as GLL } from "../../utils/geo"
import { speedKmh, co2KgPerKm, kcalPerKm } from "../../utils/metrics"
import { addHistory } from "../../store/history"
import { modeLabel } from "../../utils/i18n"

export default function Preview() {
  const navigate = useNavigate()
  const plan = getPlan()
  const [savedId, setSavedId] = useState<string | null>(null)
  const [name, setName] = useState(plan.origin && plan.destination ? `${plan.origin} → ${plan.destination}` : "Mi recorrido")

  useEffect(() => {
    if (!plan.mode || !plan.origin || !plan.destination) navigate("/app/route/mode")
  }, [])

  const path = useMemo<GLL[]>(() => {
    const pts: GLL[] = []
    if (plan.originCoords) pts.push(plan.originCoords)
    if (plan.waypointsCoords?.length) pts.push(...plan.waypointsCoords)
    if (plan.destinationCoords) pts.push(plan.destinationCoords)
    return pts
  }, [plan.originCoords, plan.destinationCoords, plan.waypointsCoords])

  const distanceKm = useMemo(() => Number(polylineLengthKm(path).toFixed(2)), [path])
  const v = speedKmh(plan.mode as any)
  const durationMin = useMemo(() => Math.max(1, Math.round((distanceKm / v) * 60)), [distanceKm, v])
  const co2Kg = useMemo(() => Math.round(distanceKm * co2KgPerKm * 100) / 100, [distanceKm])
  const kcal = useMemo(() => Math.round(distanceKm * kcalPerKm(plan.mode as any)), [distanceKm, plan.mode])
  const speedStr = `${v} km/h`
  const paceMinPerKm = useMemo(() => {
    const minPerKm = 60 / v
    const m = Math.floor(minPerKm)
    const s = Math.round((minPerKm - m) * 60)
    return `${m}:${String(s).padStart(2, "0")} min/km`
  }, [v])

  const save = () => {
    setPlan({ distanceKm, durationMin, co2Kg })
    const id = addHistory({
      name,
      mode: plan.mode as any,
      origin: plan.origin,
      destination: plan.destination,
      distanceKm,
      durationMin,
      co2Kg,
      kcal,
    })
    setSavedId(id)
  }

  const reset = () => {
    resetPlan()
    navigate("/app/route/mode")
  }

  return (
    <section>
      <div className="mb-4 flex items-center gap-3">
        <h2 className="text-3xl font-bold">Resumen del recorrido</h2>
        <ModeBadge mode={plan.mode as any} />
      </div>

      <div className="rounded-xl border border-zinc-800 p-6 grid gap-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <label className="block">
            <span className="text-sm text-zinc-400">Nombre</span>
            <input value={name} onChange={e=>setName(e.target.value)} className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2" />
          </label>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="text-sm text-zinc-400">Modo</div>
              <div className="font-semibold">{modeLabel(plan.mode as any)}</div>
            </div>
            <div>
              <div className="text-sm text-zinc-400">Velocidad ref.</div>
              <div className="font-semibold">{speedStr}</div>
            </div>
          </div>
          <div>
            <div className="text-sm text-zinc-400">Inicio</div>
            <div className="font-semibold">{plan.origin}</div>
          </div>
          <div>
            <div className="text-sm text-zinc-400">Destino</div>
            <div className="font-semibold">{plan.destination}</div>
          </div>
          <div className="sm:col-span-2">
            <div className="text-sm text-zinc-400">Paradas</div>
            <div className="font-semibold">{plan.waypointsCoords?.length ? plan.waypointsCoords.map(p=>`${p.lat.toFixed(4)},${p.lng.toFixed(4)}`).join(" → ") : "Sin paradas"}</div>
          </div>
        </div>

        <div className="grid sm:grid-cols-4 gap-4">
          <div className="rounded-xl border border-zinc-800 p-4">
            <div className="text-sm text-zinc-400">Distancia</div>
            <div className="text-2xl font-bold">{distanceKm} km</div>
          </div>
          <div className="rounded-xl border border-zinc-800 p-4">
            <div className="text-sm text-zinc-400">Tiempo</div>
            <div className="text-2xl font-bold">{durationMin} min</div>
          </div>
          <div className="rounded-xl border border-zinc-800 p-4">
            <div className="text-sm text-zinc-400">Ritmo</div>
            <div className="text-2xl font-bold">{paceMinPerKm}</div>
          </div>
          <div className="rounded-xl border border-zinc-800 p-4">
            <div className="text-sm text-zinc-400">CO₂ ahorrado</div>
            <div className="text-2xl font-bold">{co2Kg} kg</div>
          </div>
        </div>

        <div className="grid sm:grid-cols-3 gap-4">
          <div className="rounded-xl border border-zinc-800 p-4">
            <div className="text-sm text-zinc-400">Calorías</div>
            <div className="text-2xl font-bold">{kcal}</div>
          </div>
          <div className="rounded-xl border border-zinc-800 p-4">
            <div className="text-sm text-zinc-400">Puntos sugeridos</div>
            <div className="text-2xl font-bold">{Math.max(1, Math.round(distanceKm * 10))}</div>
          </div>
          <div className="rounded-xl border border-zinc-800 p-4">
            <div className="text-sm text-zinc-400">Paradas</div>
            <div className="text-2xl font-bold">{plan.waypointsCoords?.length ?? 0}</div>
          </div>
        </div>

        <div className="flex gap-3">
          <button onClick={save} className="px-4 py-2 rounded-lg bg-emerald-800 text-white">Guardar ruta</button>
          <button onClick={reset} className="px-4 py-2 rounded-lg bg-zinc-800">Reiniciar</button>
          {savedId && <span className="text-emerald-400 self-center">✔ Guardado</span>}
        </div>
      </div>
    </section>
  )
}
