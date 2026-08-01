import { useState } from 'react'

const FUEL_TYPES = ['Nafta', 'Nafta Premium', 'Diesel', 'GNC']
const PAYMENT_METHODS = [
  { value: 'efectivo', label: 'Efectivo' },
  { value: 'debito', label: 'Débito' },
  { value: 'credito', label: 'Crédito' },
]

export default function RefuelForm({ defaultFuelType, onSubmit, onCancel }) {
  const [form, setForm] = useState({
    date: new Date().toISOString().slice(0, 10),
    liters: '',
    fuel_type: defaultFuelType || FUEL_TYPES[0],
    amount_paid: '',
    price_per_liter: '',
    station_brand: '',
    odometer_km: '',
    payment_method: 'efectivo',
  })
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    const next = { ...form, [name]: value }

    // Autocompletar: si cargás litros + precio/litro, calculamos el monto solo
    // (y viceversa), para no obligarte a hacer la cuenta a mano
    if (name === 'liters' || name === 'price_per_liter') {
      const liters = parseFloat(name === 'liters' ? value : form.liters)
      const price = parseFloat(name === 'price_per_liter' ? value : form.price_per_liter)
      if (liters > 0 && price > 0) {
        next.amount_paid = (liters * price).toFixed(2)
      }
    }

    setForm(next)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    await onSubmit({
      ...form,
      liters: Number(form.liters),
      amount_paid: Number(form.amount_paid),
      price_per_liter: Number(form.price_per_liter),
      odometer_km: Number(form.odometer_km),
    })
    setLoading(false)
  }

  const inputClass =
    'bg-bg border border-primary/20 rounded-lg px-3 py-2 outline-none focus:border-primary w-full'

  return (
    <form onSubmit={handleSubmit} className="bg-surface rounded-xl p-4 flex flex-col gap-3">
      <div className="grid grid-cols-2 gap-3">
        <label className="flex flex-col gap-1 text-sm">
          Fecha
          <input type="date" name="date" value={form.date} onChange={handleChange} required className={inputClass} />
        </label>
        <label className="flex flex-col gap-1 text-sm">
          Kilómetros actuales
          <input type="number" name="odometer_km" value={form.odometer_km} onChange={handleChange} required className={inputClass} />
        </label>
        <label className="flex flex-col gap-1 text-sm">
          Litros
          <input type="number" step="0.01" name="liters" value={form.liters} onChange={handleChange} required className={inputClass} />
        </label>
        <label className="flex flex-col gap-1 text-sm">
          Precio por litro
          <input type="number" step="0.01" name="price_per_liter" value={form.price_per_liter} onChange={handleChange} required className={inputClass} />
        </label>
        <label className="flex flex-col gap-1 text-sm">
          Monto total
          <input type="number" step="0.01" name="amount_paid" value={form.amount_paid} onChange={handleChange} required className={inputClass} />
        </label>
        <label className="flex flex-col gap-1 text-sm">
          Tipo de combustible
          <select name="fuel_type" value={form.fuel_type} onChange={handleChange} className={inputClass}>
            {FUEL_TYPES.map((f) => <option key={f} value={f}>{f}</option>)}
          </select>
        </label>
        <label className="flex flex-col gap-1 text-sm">
          Estación / marca
          <input name="station_brand" placeholder="ej: YPF, Shell" value={form.station_brand} onChange={handleChange} className={inputClass} />
        </label>
        <label className="flex flex-col gap-1 text-sm">
          Método de pago
          <select name="payment_method" value={form.payment_method} onChange={handleChange} className={inputClass}>
            {PAYMENT_METHODS.map((p) => <option key={p.value} value={p.value}>{p.label}</option>)}
          </select>
        </label>
      </div>

      <div className="flex gap-2 justify-end">
        <button type="button" onClick={onCancel} className="px-4 py-2 rounded-lg text-sm font-medium">
          Cancelar
        </button>
        <button type="submit" disabled={loading} className="bg-primary text-bg px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 disabled:opacity-50">
          {loading ? 'Guardando...' : 'Guardar carga'}
        </button>
      </div>
    </form>
  )
}