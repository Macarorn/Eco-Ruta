import Card from "../../components/ui/Card"

export default function AdminDashboard() {
  return (
    <section>
      <h2 className="text-3xl font-bold mb-6">Admin · Dashboard</h2>
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <Card>Usuarios activos: 120</Card>
        <Card>Rutas: 1,245</Card>
        <Card>Km totales: 9,842</Card>
        <Card>CO₂ total: 1.3 t</Card>
      </div>
    </section>
  )
}
