import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useVehicles } from '../hooks/useVehicles.js'
import { useRefuels } from '../hooks/useRefuels.js'
import { withEfficiency } from '../utils/calculations.js'
import RefuelForm from '../components/RefuelForm.jsx'
import RefuelItem from '../components/RefuelItem.jsx'
import StatsPanel from '../components/StatsPanel.jsx'
import ThemeToggle from '../components/TehemToggle.jsx'



export default function VehicleDetailPage() {
  const { id } = useParams()
  const { vehicles } = useVehicles()
  const { refuels, loading, addRefuel, deleteRefuel } = useRefuels(id)
  const [showForm, setShowForm] = useState(false)

  const vehicle = vehicles.find((v) => v.id === id)
  const refuelsWithEfficiency = withEfficiency(refuels)
    .sort((a, b) => b.odometer_km - a.odometer_km) // más reciente primero para mostrar

  const handleAdd = async (data) => {
    const { error } = await addRefuel(data)
    if (!error) setShowForm(false)
  }

  return (
    <div className="min-h-screen bg-bg text-text p-4 max-w-2xl mx-auto">
      <div className="flex justify-between items-center">
        <Link to="/" className="text-sm text-primary font-medium">← Volver</Link>
        <ThemeToggle />
      </div>

      <h1 className="font-(--font-display) text-2xl text-primary mt-2">
        {vehicle ? (vehicle.alias || `${vehicle.brand} ${vehicle.model}`) : 'Cargando...'}
      </h1>
      <StatsPanel refuels={refuelsWithEfficiency} />

      {showForm ? (
        <div className="mt-4">
          <RefuelForm
            defaultFuelType={vehicle?.default_fuel_type}
            onSubmit={handleAdd}
            onCancel={() => setShowForm(false)}
          />
        </div>
      ) : (
        <button
          onClick={() => setShowForm(true)}
          className="w-full bg-accent text-bg rounded-xl py-3 font-medium my-4 hover:opacity-90 transition"
        >
          + Cargar combustible
        </button>
      )}

      <div className="flex flex-col gap-2 mt-4">
        {loading && <p className="opacity-60">Cargando recargas...</p>}
        {!loading && refuels.length === 0 && (
          <p className="opacity-60 text-center py-8">Todavía no hiciste ninguna recarga.</p>
        )}
        {refuelsWithEfficiency.map((r) => (
          <RefuelItem key={r.id} refuel={r} onDelete={deleteRefuel} />
        ))}
      </div>
    </div>
  )
}