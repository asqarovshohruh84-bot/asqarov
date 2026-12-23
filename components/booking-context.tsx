'use client'

import { createContext, useCallback, useContext, useMemo, useState } from 'react'

type BookingState = {
  tableId: number | null
  setTableId: (id: number | null) => void
  dishes: Record<string, number>
  toggleDish: (id: string) => void
  changeQty: (id: string, delta: number) => void
  clearDishes: () => void
}

const BookingContext = createContext<BookingState | null>(null)

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [tableId, setTableId] = useState<number | null>(null)
  const [dishes, setDishes] = useState<Record<string, number>>({})

  const toggleDish = useCallback((id: string) => {
    setDishes((prev) => {
      const next = { ...prev }
      if (next[id]) delete next[id]
      else next[id] = 1
      return next
    })
  }, [])

  const changeQty = useCallback((id: string, delta: number) => {
    setDishes((prev) => {
      const qty = (prev[id] ?? 0) + delta
      const next = { ...prev }
      if (qty <= 0) delete next[id]
      else next[id] = Math.min(qty, 20)
      return next
    })
  }, [])

  const clearDishes = useCallback(() => setDishes({}), [])

  const value = useMemo(
    () => ({ tableId, setTableId, dishes, toggleDish, changeQty, clearDishes }),
    [tableId, dishes, toggleDish, changeQty, clearDishes],
  )

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>
}

export function useBooking() {
  const ctx = useContext(BookingContext)
  if (!ctx) throw new Error('useBooking must be used inside BookingProvider')
  return ctx
}

export function formatPrice(value: number) {
  return value.toLocaleString('ru-RU').replace(/,/g, ' ')
}

export function calculateServiceFee(subtotal: number) {
  const serviceFee = Math.round(subtotal * 0.1)
  return {
    subtotal,
    serviceFee,
    grandTotal: subtotal + serviceFee,
  }
}
