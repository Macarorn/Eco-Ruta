import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import { getPlan, setPlan } from "../../store/plan"
import { ModeBadge } from "../../components/ui/ModeBadge"

const Places = () => {
  const navigate = useNavigate()
  const plan = getPlan()
  const [origin, setOrigin] = useState(plan.origin ?? "")
  const [destination, setDestination] = useState(plan.destination ?? "")

  useEffect(() => {
    if (!plan.mode) navigate("/app/route/mode")
  }, [])

  const swap = () => {
    setOrigin(destination)
    setDestination(origin)
  }

  const next = () => {
    setPlan({ origin, destination })
    navigate("/app/route/map")
  }

  return (
    <section>
      <div className="mb-4 flex items-center gap-3">
        <h2 className="text-3xl font-bold">¿A dónde quieres ir?</h2>
        <ModeBadge mode={plan.mode} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4 rounded-xl border border-zinc-800 p-6">
          <label className="block">
            <span className="text-sm">Inicio</span>
            <input
              value={origin}
              onChange={e => setOrigin(e.target.value)}
              className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2"
              placeholder="Ej: Parque central"
            />
          </label>
          <label className="block">
            <span className="text-sm">Destino</span>
            <input
              value={destination}
              onChange={e => setDestination(e.target.value)}
              className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2"
              placeholder="Ej: Biblioteca municipal"
            />
          </label>
          <div className="flex gap-2">
            <button onClick={swap} className="px-4 py-2 rounded-lg bg-zinc-800">Intercambiar</button>
            <button onClick={next} className="px-4 py-2 rounded-lg bg-emerald-700 text-white">Continuar</button>
          </div>
        </div>

        <div className="rounded-xl bg-zinc-800 h-64 grid place-items-center text-zinc-400">
          (Aquí pondremos sugerencias / autocompletado más adelante)
        </div>
      </div>
    </section>
  )
}

export default Places
