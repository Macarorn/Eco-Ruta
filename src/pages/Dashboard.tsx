import { Link } from "react-router-dom"
import LocationMap from "../components/maps/LocationMap"

export default function Dashboard() {
  const tiles = [
    { to: "/app/route/mode", label: "Crear ruta", icon: "🌍", hint: "Planifica tu recorrido" },
    { to: "/app/history", label: "Historial", icon: "🗓️", hint: "Revisa tus recorridos" },
    { to: "/app/achievements", label: "Logros", icon: "🏅", hint: "Medallas y metas" },
    { to: "/app/ranking", label: "Ranking", icon: "🥇", hint: "Compara tus puntos" },
    { to: "/app/stats", label: "Estadísticas", icon: "📊", hint: "Métricas y tendencias" },
  ]
  return (
    <section>
      <h1 className="text-3xl font-bold mb-6">Panel de control</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {tiles.map(t => (
          <Link to={t.to} key={t.label} className="rounded-xl border border-emerald-700/40 bg-zinc-900/60 p-6 hover:ring-2 hover:ring-emerald-600 transition">
            <div className="text-3xl mb-2">{t.icon}</div>
            <div className="font-semibold">{t.label}</div>
            <div className="text-xs text-zinc-400 mt-1">{t.hint}</div>
          </Link>
        ))}
      </div>

      <div className="mt-8 rounded-2xl border border-emerald-700/30 overflow-hidden">
        <LocationMap height={350} zoom={12} />
      </div>
    </section>
  )
}
