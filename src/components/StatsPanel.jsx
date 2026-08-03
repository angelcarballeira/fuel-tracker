import {
  getDaysSinceLastRefuel,
  getTotalKmDriven,
  getTotalLiters,
  getTotalSpent,
  getAvgPricePerLiter,
  getAvgEfficiency,
  getPriceDifference,
  getCostPerKm,
  getSpendingByPaymentMethod,
} from '../utils/stats.js'

const PAYMENT_LABELS = { efectivo: 'Efectivo', debito: 'Débito', credito: 'Crédito' }

function StatCard({ label, value, accent }) {
  return (
    <div className="bg-surface rounded-xl p-3 flex flex-col gap-1">
      <p className="text-xs opacity-60">{label}</p>
      <p className={`font-(--font-display) text-xl font-bold ${accent ? 'text-accent' : 'text-primary'}`}>
        {value}
      </p>
    </div>
  )
}

export default function StatsPanel({ refuels }) {
  if (refuels.length === 0) return null

  const daysSince = getDaysSinceLastRefuel(refuels)
  const totalKm = getTotalKmDriven(refuels)
  const totalLiters = getTotalLiters(refuels)
  const totalSpent = getTotalSpent(refuels)
  const avgPrice = getAvgPricePerLiter(refuels)
  const avgEfficiency = getAvgEfficiency(refuels)
  const priceDiff = getPriceDifference(refuels)
  const costPerKm = getCostPerKm(refuels)
  const byPayment = getSpendingByPaymentMethod(refuels)

  return (
    <div className="mb-4">
      <h2 className="font-(--font-display) text-lg font-bold text-primary mb-2">Estadísticas</h2>

      <div className="grid grid-cols-2 gap-3">
        <StatCard label="Días desde la última carga" value={daysSince ?? '—'} />
        <StatCard
          label="Precio/L vs carga anterior"
          value={priceDiff ? `${priceDiff.diff > 0 ? '+' : ''}$${priceDiff.diff.toFixed(2)} (${priceDiff.percentage.toFixed(1)}%)` : '—'}
          accent={priceDiff?.direction === 'up'}
        />
        <StatCard label="Kms recorridos (total)" value={totalKm != null ? totalKm.toLocaleString() : '—'} />
        <StatCard label="Rendimiento promedio" value={avgEfficiency ? `${avgEfficiency.toFixed(1)} L/100km` : '—'} />
        <StatCard label="Gasto total" value={`$${totalSpent.toLocaleString()}`} />
        <StatCard label="Costo por km" value={costPerKm ? `$${costPerKm.toFixed(2)}` : '—'} />
        <StatCard label="Litros cargados (total)" value={`${totalLiters.toFixed(1)} L`} />
        <StatCard label="Precio/L promedio" value={avgPrice ? `$${avgPrice.toFixed(2)}` : '—'} />
      </div>

      {Object.keys(byPayment).length > 0 && (
        <div className="bg-surface rounded-xl p-3 mt-3">
          <p className="text-xs opacity-60 mb-2">Gasto por método de pago</p>
          <div className="flex flex-col gap-1">
            {Object.entries(byPayment).map(([method, amount]) => (
              <div key={method} className="flex justify-between text-sm">
                <span>{PAYMENT_LABELS[method] || method}</span>
                <span className="font-medium">${amount.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}