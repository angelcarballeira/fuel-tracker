// Calcula litros/100km entre dos cargas consecutivas (ordenadas por odómetro)
export function calculateEfficiency(currentRefuel, previousRefuel) {
  if (!previousRefuel) return null
  const kmDriven = currentRefuel.odometer_km - previousRefuel.odometer_km
  if (kmDriven <= 0) return null
  const litersPer100km = (currentRefuel.liters / kmDriven) * 100
  return { kmDriven, litersPer100km }
}

// Recorre la lista (ya ordenada de más nueva a más vieja) y le agrega
// el cálculo de rendimiento a cada carga, comparándola con la anterior en el tiempo
export function withEfficiency(refuels) {
  // Ordenamos ascendente por odómetro para comparar cada una con la que la precede
  const sorted = [...refuels].sort((a, b) => a.odometer_km - b.odometer_km)

  return sorted.map((refuel, index) => {
    const previous = index > 0 ? sorted[index - 1] : null
    const efficiency = calculateEfficiency(refuel, previous)
    return { ...refuel, ...efficiency }
  })
}