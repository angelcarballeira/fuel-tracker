import { Link } from 'react-router-dom'

export default function VehicleCard({ vehicle, onDelete }) {
  return (
    <div className="bg-surface rounded-xl p-4 flex justify-between items-center">
      <Link to={`/vehicles/${vehicle.id}`} className="flex-1">
        <p className="font-(--font-display) font-bold text-lg text-primary">
          {vehicle.alias || `${vehicle.brand} ${vehicle.model}`}
        </p>
        <p className="text-sm opacity-70">
          {vehicle.brand} {vehicle.model} {vehicle.year ? `· ${vehicle.year}` : ''} {vehicle.engine ? `· ${vehicle.engine}` : ''}
        </p>
      </Link>
      <button
        onClick={() => onDelete(vehicle.id)}
        className="text-danger text-sm font-medium ml-3"
      >
        Eliminar
      </button>
    </div>
  )
}