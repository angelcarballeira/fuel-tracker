import { useState } from 'react'

const FUEL_TYPES = ['Nafta', 'Nafta Premium', 'Diesel', 'GNC']

export default function VehicleForm({ onSubmit, onCancel }) {
  const [form, setForm] = useState({
    brand: '',
    model: '',
    year: '',
    engine: '',
    alias: '',
    default_fuel_type: FUEL_TYPES[0],
  })
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    await onSubmit({ ...form, year: form.year ? Number(form.year) : null })
    setLoading(false)
  }

  return (
    <form onSubmit={handleSubmit} className="bg-surface rounded-xl p-4 flex flex-col gap-3">
      <div className="grid grid-cols-2 gap-3">
        <input
          name="brand"
          placeholder="Marca"
          value={form.brand}
          onChange={handleChange}
          required
          className="bg-bg border border-primary/20 rounded-lg px-3 py-2 outline-none focus:border-primary"
        />
        <input
          name="model"
          placeholder="Modelo"
          value={form.model}
          onChange={handleChange}
          required
          className="bg-bg border border-primary/20 rounded-lg px-3 py-2 outline-none focus:border-primary"
        />
        <input
          name="year"
          type="number"
          placeholder="Año"
          value={form.year}
          onChange={handleChange}
          className="bg-bg border border-primary/20 rounded-lg px-3 py-2 outline-none focus:border-primary"
        />
        <input
          name="engine"
          placeholder="Motor (ej: 1.6 Nafta)"
          value={form.engine}
          onChange={handleChange}
          className="bg-bg border border-primary/20 rounded-lg px-3 py-2 outline-none focus:border-primary"
        />
        <input
          name="alias"
          placeholder="Apodo (opcional)"
          value={form.alias}
          onChange={handleChange}
          className="bg-bg border border-primary/20 rounded-lg px-3 py-2 outline-none focus:border-primary"
        />
        <select
          name="default_fuel_type"
          value={form.default_fuel_type}
          onChange={handleChange}
          className="bg-bg border border-primary/20 rounded-lg px-3 py-2 outline-none focus:border-primary"
        >
          {FUEL_TYPES.map((f) => (
            <option key={f} value={f}>{f}</option>
          ))}
        </select>
      </div>

      <div className="flex gap-2 justify-end">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 rounded-lg text-sm font-medium"
        >
          Cancelar
        </button>
        <button
          type="submit"
          disabled={loading}
          className="bg-primary text-bg px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 disabled:opacity-50"
        >
          {loading ? 'Guardando...' : 'Guardar vehículo'}
        </button>
      </div>
    </form>
  )
}