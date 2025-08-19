import { Link } from "react-router-dom"

export default function Landing() {
  return (
    <section className="min-h-screen bg-[url('https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1920&auto=format&fit=crop')] bg-cover bg-center">
      <div className="min-h-screen bg-black/55">
        <div className="container py-16">
          <span className="text-white/90 font-bold text-xl">EcoRuta</span>
          <h1 className="mt-6 text-5xl sm:text-6xl font-extrabold leading-tight text-white max-w-2xl">
            Tu ruta, <br/> el futuro del <span className="text-emerald-300">planeta</span>
          </h1>
          <div className="mt-8 flex gap-3">
            <Link to="/app" className="inline-flex items-center gap-2 bg-white text-zinc-900 px-5 py-3 rounded-xl hover:bg-zinc-100">
              Entrar <span>🧭</span>
            </Link>
            <Link to="/admin" className="inline-flex items-center gap-2 bg-zinc-900/70 text-white px-5 py-3 rounded-xl hover:bg-zinc-800 border border-white/20">
              Admin
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
