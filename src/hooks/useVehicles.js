import { useState, useEffect, useCallback } from 'react'
import { supabase } from '../lib/supabaseClient'
import { useAuth } from '../context/AuthContext.jsx'

export function useVehicles() {
  const { user } = useAuth()
  const [vehicles, setVehicles] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const fetchVehicles = useCallback(async () => {
    setLoading(true)
    const { data, error } = await supabase
      .from('vehicles')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) setError(error.message)
    else setVehicles(data)
    setLoading(false)
  }, [])

  useEffect(() => {
    if (user) fetchVehicles()
  }, [user, fetchVehicles])

  const addVehicle = async (vehicle) => {
    const { data, error } = await supabase
      .from('vehicles')
      .insert([{ ...vehicle, user_id: user.id }])
      .select()
      .single()

    if (error) return { error }
    setVehicles((prev) => [data, ...prev])
    return { data }
  }

  const deleteVehicle = async (id) => {
    const { error } = await supabase.from('vehicles').delete().eq('id', id)
    if (!error) setVehicles((prev) => prev.filter((v) => v.id !== id))
    return { error }
  }

  return { vehicles, loading, error, addVehicle, deleteVehicle }
}