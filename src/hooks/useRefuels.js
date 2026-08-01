import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../lib/supabaseClient'

export function useRefuels(vehicleId) {
  const [refuels, setRefuels] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchRefuels = useCallback(async () => {
    setLoading(true)
    const { data, error } = await supabase
      .from('refuels')
      .select('*')
      .eq('vehicle_id', vehicleId)
      .order('date', { ascending: false })
      .order('odometer_km', { ascending: false })

    if (error) setError(error.message)
    else setRefuels(data)
    setLoading(false)
  }, [vehicleId])

  useEffect(() => {
    if (vehicleId) fetchRefuels()
  }, [vehicleId, fetchRefuels])

  const addRefuel = async (refuel) => {
    const { data, error } = await supabase
      .from('refuels')
      .insert([{ ...refuel, vehicle_id: vehicleId }])
      .select()
      .single()

    if (error) return { error }
    // Reinsertamos manteniendo el orden por fecha (no simplemente al principio)
    setRefuels((prev) =>
      [data, ...prev].sort((a, b) => new Date(b.date) - new Date(a.date))
    )
    return { data }
  }

  const deleteRefuel = async (id) => {
    const { error } = await supabase.from('refuels').delete().eq('id', id)
    if (!error) setRefuels((prev) => prev.filter((r) => r.id !== id))
    return { error }
  }

  return { refuels, loading, error, addRefuel, deleteRefuel }
}