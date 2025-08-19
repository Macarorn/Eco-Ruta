import { Link, NavLink, Outlet } from "react-router-dom"

export default function AdminLayout() {
  return (
    <div className="min-h-screen">
      <header className="border-b border-zinc-800 bg-zinc-950">
        <div className="container flex items-center justify-between py-4">
          <Link to="/admin" className="font-bold text-xl">EcoRuta · Admin</Link>
          <nav className="flex gap-4 text-sm">
            <NavLink to="/admin" className="hover:text-emerald-400">Dashboard</NavLink>
            <NavLink to="/admin/reports" className="hover:text-emerald-400">Informes</NavLink>
          </nav>
        </div>
      </header>
      <main className="container py-6">
        <Outlet />
      </main>
    </div>
  )
}
