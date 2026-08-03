// Todas estas funciones esperan refuels ordenados por odometer_km ascendente
// (el mismo formato que devuelve withEfficiency() del archivo calculations.js)

export function getDaysSinceLastRefuel(refuels) {
  if (refuels.length === 0) return null
  const lastDate = refuels[refuels.length - 1].date
  const diffMs = new Date() - new Date(lastDate)
  return Math.floor(diffMs / (1000 * 60 * 60 * 24))
}

export function getTotalKmDriven(refuels) {
  if (refuels.length < 2) return null
  const first = refuels[0].odometer_km
  const last = refuels[refuels.length - 1].odometer_km
  return last - first
}

export function getTotalLiters(refuels) {
  return refuels.reduce((sum, r) => sum + r.liters, 0)
}

export function getTotalSpent(refuels) {
  return refuels.reduce((sum, r) => sum + r.amount_paid, 0)
}

export function getAvgPricePerLiter(refuels) {
  if (refuels.length === 0) return null
  const sum = refuels.reduce((acc, r) => acc + r.price_per_liter, 0)
  return sum / refuels.length
}

export function getAvgEfficiency(refuels) {
  const withData = refuels.filter((r) => r.litersPer100km != null)
  if (withData.length === 0) return null
  const sum = withData.reduce((acc, r) => acc + r.litersPer100km, 0)
  return sum / withData.length
}

// Compara el precio/litro de la última carga contra la anterior
export function getPriceDifference(refuels) {
  if (refuels.length < 2) return null
  const last = refuels[refuels.length - 1].price_per_liter
  const previous = refuels[refuels.length - 2].price_per_liter
  const diff = last - previous
  const percentage = (diff / previous) * 100
  return { diff, percentage, direction: diff > 0 ? 'up' : diff < 0 ? 'down' : 'same' }
}

export function getCostPerKm(refuels) {
  const totalKm = getTotalKmDriven(refuels)
  const totalSpent = getTotalSpent(refuels)
  if (!totalKm || totalKm <= 0) return null
  return totalSpent / totalKm
}

// Cuánto gastaste con cada método de pago — útil para ver de un vistazo
// si estás usando más crédito de lo que pensabas, por ejemplo
export function getSpendingByPaymentMethod(refuels) {
  const grouped = {}
  for (const r of refuels) {
    grouped[r.payment_method] = (grouped[r.payment_method] || 0) + r.amount_paid
  }
  return grouped
}

// La carga más y menos eficiente registrada, para detectar anomalías
// (ej: una carga con rendimiento pésimo puede indicar tráfico pesado,
// un problema mecánico, o simplemente un error de carga de datos)
export function getEfficiencyExtremes(refuels) {
  const withData = refuels.filter((r) => r.litersPer100km != null)
  if (withData.length === 0) return null
  const best = withData.reduce((a, b) => (a.litersPer100km < b.litersPer100km ? a : b))
  const worst = withData.reduce((a, b) => (a.litersPer100km > b.litersPer100km ? a : b))
  return { best, worst }
}