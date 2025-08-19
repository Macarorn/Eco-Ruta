import { NavLink, Outlet, Link } from "react-router-dom"
import PointsBadge from "../components/ui/PointsBadge"

export default function AppLayout() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100">
      <header className="sticky top-0 z-40 border-b border-zinc-900/80 bg-zinc-950/70 backdrop-blur">
        <div className="mx-auto max-w-6xl px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <Link to="/app" className="text-emerald-400 font-bold">EcoRuta</Link>
            <nav className="hidden sm:flex items-center gap-4 text-sm">
              <NavLink to="/app" className={({isActive}) => `px-2 py-1 rounded ${isActive?"text-white":"text-zinc-400 hover:text-zinc-200"}`}>Inicio</NavLink>
              <NavLink to="/app/route/mode" className={({isActive}) => `px-2 py-1 rounded ${isActive?"text-white":"text-zinc-400 hover:text-zinc-200"}`}>Crear ruta</NavLink>
              <NavLink to="/app/history" className={({isActive}) => `px-2 py-1 rounded ${isActive?"text-white":"text-zinc-400 hover:text-zinc-200"}`}>Historial</NavLink>
              <NavLink to="/app/stats" className={({isActive}) => `px-2 py-1 rounded ${isActive?"text-white":"text-zinc-400 hover:text-zinc-200"}`}>Estadísticas</NavLink>
              <NavLink to="/app/ranking" className={({isActive}) => `px-2 py-1 rounded ${isActive?"text-white":"text-zinc-400 hover:text-zinc-200"}`}>Ranking</NavLink>
            </nav>
          </div>
          <div className="flex items-center gap-3">
            <PointsBadge />
            <Link to="/app/achievements" className="px-3 py-1.5 rounded-lg bg-emerald-700 text-white text-sm">Logros</Link>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-6">
        <Outlet />
      </main>
    </div>
  )
}
