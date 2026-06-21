'use client'
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabaseClient'

export default function Home() {
  const [items, setItems] = useState([])

  useEffect(() => {
    async function loadItems() {
      const { data, error } = await supabase.from('test_items').select('*')
      console.log('data:', data)
      console.log('error:', error)
      if (error) console.error(error)
      else setItems(data)
    }
    loadItems()
  }, [])

  return (
    <main className="min-h-screen flex items-center justify-center">
      <div>
        <h1 className="text-3xl font-bold text-emerald-700 mb-4">Kamay-Aral</h1>
        {items.map(item => (
          <p key={item.id}>{item.name}</p>
        ))}
      </div>
    </main>
  )
}