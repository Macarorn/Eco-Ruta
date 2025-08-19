import { useNavigate } from "react-router-dom"
import { setPlan, resetPlan } from "../../store/plan"

const options = [
  { mode: "walk" as const, title: "Caminar", icon: "🚶" },
  { mode: "bike" as const, title: "Bicicleta", icon: "🚴" },
  { mode: "transit" as const, title: "Transporte público", icon: "🚌" },
]

const Mode = () => {
  const navigate = useNavigate()

  const onPick = (m: "walk" | "bike" | "transit") => {
    resetPlan()
    setPlan({ mode: m })
    navigate("/app/route/places")
  }

  return (
    <section>
      <h2 className="text-3xl font-bold mb-6">
        ¿Cómo quieres iniciar tu <span className="text-emerald-400">ruta</span>?
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {options.map(o => (
          <button
            key={o.mode}
            onClick={() => onPick(o.mode)}
            className="rounded-xl border border-emerald-700/40 bg-zinc-900/60 p-6 hover:ring-2 hover:ring-emerald-600 transition flex items-center justify-between text-left"
          >
            <div>
              <div className="text-sm text-zinc-400">Hoy quiero</div>
              <div className="text-xl font-semibold">{o.title}</div>
            </div>
            <div className="text-4xl">{o.icon}</div>
          </button>
        ))}
      </div>
    </section>
  )
}

export default Mode
