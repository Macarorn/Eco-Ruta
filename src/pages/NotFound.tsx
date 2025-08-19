import { Link } from "react-router-dom"
export default function NotFound(){
  return (
    <div className="min-h-[60vh] grid place-items-center text-center">
      <div>
        <h1 className="text-4xl font-extrabold mb-3">404</h1>
        <p className="text-zinc-400 mb-6">Página no encontrada</p>
        <Link to="/" className="px-4 py-2 rounded-lg bg-emerald-700 text-white">Volver al inicio</Link>
      </div>
    </div>
  )
}
