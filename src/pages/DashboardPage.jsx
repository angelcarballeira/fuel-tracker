import { useState } from 'react'
import { useAuth } from '../context/AuthContext.jsx'
import { useVehicles } from '../hooks/useVehicles.js'
import VehicleForm from '../components/VehicleForm.jsx'
import VehicleCard from '../components/VehicleCard.jsx'
import ThemeToggle from '../components/ThemeToggle.jsx'


export default function DashboardPage() {
  const { user, signOut } = useAuth()
  const { vehicles, loading, addVehicle, deleteVehicle } = useVehicles()
  const [showForm, setShowForm] = useState(false)

  const handleAdd = async (vehicleData) => {
    const { error } = await addVehicle(vehicleData)
    if (!error) setShowForm(false)
  }

  const handleDelete = async (id) => {
    if (confirm('¿Eliminar este vehículo y todas sus recargas?')) {
      await deleteVehicle(id)
    }
  }

  return (
    <div className="min-h-screen bg-bg text-text p-4 max-w-2xl mx-auto">
      <div className="flex justify-between items-center mb-6">

        <div>
          <h1 className="font-(--font-display) text-2xl font-bold text-primary">Fuel Tracker</h1>
          <p className="text-sm opacity-60">{user.email}</p>
        </div>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button onClick={signOut} className="text-sm text-danger font-medium">Cerrar sesión</button>
        </div>


      </div>

      {
        showForm ? (
          <VehicleForm onSubmit={handleAdd} onCancel={() => setShowForm(false)} />
        ) : (
          <button
            onClick={() => setShowForm(true)}
            className="w-full bg-accent text-bg rounded-xl py-3 font-medium mb-4 hover:opacity-90 transition"
          >
            + Agregar vehículo
          </button>
        )
      }

      <div className="flex flex-col gap-3 mt-4">
        {loading && <p className="opacity-60">Cargando vehículos...</p>}
        {!loading && vehicles.length === 0 && (
          <p className="opacity-60 text-center py-8">
            Todavía no cargaste ningún vehículo.
          </p>
        )}
        {vehicles.map((v) => (
          <VehicleCard key={v.id} vehicle={v} onDelete={handleDelete} />
        ))}
      </div>
    </div >
  )
}