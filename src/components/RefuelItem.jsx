export default function RefuelItem({ refuel, onDelete }) {
  return (
    <div className="bg-surface rounded-xl p-3 flex justify-between items-center">
      <div>
        <p className="font-medium">
          {new Date(refuel.date).toLocaleDateString('es-AR')} · {refuel.liters} L · ${refuel.amount_paid}
        </p>
        <p className="text-sm opacity-70">
          {refuel.station_brand || 'Sin marca'} · {refuel.fuel_type} · {refuel.odometer_km.toLocaleString()} km
          {refuel.litersPer100km != null && (
            <> · <span className="text-accent font-medium">{refuel.litersPer100km.toFixed(1)} L/100km</span></>
          )}
        </p>
      </div>
      <button onClick={() => onDelete(refuel.id)} className="text-danger text-sm font-medium ml-3">
        Eliminar
      </button>
    </div>
  )
}