import type { HistoryItem } from "../store/history"
import { modeLabel } from "./i18n"

const pad = (n: number) => String(n).padStart(2, "0")
const fmtDate = (iso: string) => {
  const d = new Date(iso)
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`
}

export const exportHistoryCSV = (items: HistoryItem[]) => {
  const header = ["id","fecha","nombre","modo","origen","destino","distancia_km","duracion_min","co2_kg","kcal"].join(",")
  const rows = items.map(h => [
    h.id,
    fmtDate(h.dateISO),
    `"${(h.name ?? "").replace(/"/g,'""')}"`,
    modeLabel(h.mode),
    `"${(h.origin ?? "").replace(/"/g,'""')}"`,
    `"${(h.destination ?? "").replace(/"/g,'""')}"`,
    h.distanceKm.toFixed(2),
    h.durationMin,
    h.co2Kg.toFixed(2),
    h.kcal
  ].join(","))
  const csv = [header, ...rows].join("\n")
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" })
  const url = URL.createObjectURL(blob)
  const a = document.createElement("a")
  a.href = url
  a.download = `ecoruta_historial_${Date.now()}.csv`
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(url)
}

export const exportHistoryPDF = (items: HistoryItem[]) => {
  const w = window.open("", "_blank", "width=900,height=700")
  if (!w) return
  const style = `
    <style>
      body { font-family: system-ui, -apple-system, Segoe UI, Roboto, Arial; margin: 24px; color: #111; }
      h1 { font-size: 20px; margin: 0 0 12px; }
      table { width: 100%; border-collapse: collapse; font-size: 12px; }
      th, td { border: 1px solid #ddd; padding: 6px 8px; text-align: left; }
      th { background: #f3f3f3; }
      tfoot td { font-weight: bold; }
    </style>
  `
  const header = `<h1>EcoRuta · Historial</h1>`
  const rows = items.map(h => `
    <tr>
      <td>${fmtDate(h.dateISO)}</td>
      <td>${h.name}</td>
      <td>${modeLabel(h.mode)}</td>
      <td>${h.origin ?? ""}</td>
      <td>${h.destination ?? ""}</td>
      <td>${h.distanceKm.toFixed(2)}</td>
      <td>${h.durationMin}</td>
      <td>${h.co2Kg.toFixed(2)}</td>
      <td>${h.kcal}</td>
    </tr>
  `).join("")
  const totals = {
    km: items.reduce((a,b)=>a+b.distanceKm,0),
    min: items.reduce((a,b)=>a+b.durationMin,0),
    co2: items.reduce((a,b)=>a+b.co2Kg,0),
    kcal: items.reduce((a,b)=>a+b.kcal,0),
  }
  const tfoot = `
    <tfoot>
      <tr>
        <td colspan="5">Totales</td>
        <td>${totals.km.toFixed(2)}</td>
        <td>${totals.min}</td>
        <td>${totals.co2.toFixed(2)}</td>
        <td>${totals.kcal}</td>
      </tr>
    </tfoot>
  `
  const html = `
    ${style}
    ${header}
    <table>
      <thead>
        <tr>
          <th>Fecha</th><th>Nombre</th><th>Modo</th><th>Origen</th><th>Destino</th>
          <th>Km</th><th>Min</th><th>CO₂</th><th>Kcal</th>
        </tr>
      </thead>
      <tbody>${rows}</tbody>
      ${tfoot}
    </table>
    <script>window.addEventListener("load",()=>setTimeout(()=>window.print(),200))</script>
  `
  w.document.open()
  w.document.write(html)
  w.document.close()
}
