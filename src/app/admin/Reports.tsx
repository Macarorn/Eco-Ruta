export default function Reports() {
  return (
    <section className="max-w-2xl">
      <h2 className="text-3xl font-bold mb-6">Informes</h2>
      <div className="grid sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="text-sm">Rango de fechas</span>
          <input type="date" className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2"/>
        </label>
        <label className="block">
          <span className="text-sm">Modo</span>
          <select className="mt-1 w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2">
            <option>Todos</option><option>Caminata</option><option>Bicicleta</option><option>Transporte</option>
          </select>
        </label>
      </div>
      <div className="mt-4 flex gap-2">
        <button className="px-4 py-2 rounded-lg bg-zinc-800">Exportar Excel</button>
        <button className="px-4 py-2 rounded-lg bg-zinc-800">Exportar PDF</button>
      </div>
    </section>
  )
}
