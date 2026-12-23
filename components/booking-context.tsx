'use client'

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { menu as baseMenu, type MenuCategory } from '@/lib/menu-data'

export type MenuOverride = {
  name?: string
  ruName?: string
  enName?: string
  price?: number
}

export type SiteConfig = {
  phone: string
  address: string
  hours: string
}

const defaultSiteConfig: SiteConfig = {
  phone: '+998 94 557 11 70',
  address: 'Qo‘qon shahri, Zilol mahalla',
  hours: 'Har kuni 10:00 dan 00:00 gacha',
}

type BookingState = {
  tableId: number | null
  setTableId: (id: number | null) => void
  dishes: Record<string, number>
  toggleDish: (id: string) => void
  changeQty: (id: string, delta: number) => void
  clearDishes: () => void
  menu: MenuCategory[]
  siteConfig: SiteConfig
}

const BookingContext = createContext<BookingState | null>(null)

export function BookingProvider({ children }: { children: React.ReactNode }) {
  const [tableId, setTableId] = useState<number | null>(null)
  const [dishes, setDishes] = useState<Record<string, number>>({})
  const [menu, setMenu] = useState<MenuCategory[]>(baseMenu)
  const [siteConfig, setSiteConfig] = useState<SiteConfig>(defaultSiteConfig)

  useEffect(() => {
    const refresh = () => {
      const menuOverrides = JSON.parse(
        window.localStorage.getItem('di-largo-menu-overrides') ?? '{}',
      ) as Record<string, MenuOverride>
      setMenu(
        baseMenu.map((category) => ({
          ...category,
          items: category.items.map((item) => {
            const override = menuOverrides[item.id]
            return override
              ? {
                  ...item,
                  name: override.name ?? item.name,
                  ruName: override.ruName,
                  enName: override.enName,
                  price: override.price ?? item.price,
                }
              : item
          }),
        })),
      )

      const storedConfig = JSON.parse(
        window.localStorage.getItem('di-largo-site-config') ?? '{}',
      ) as Partial<SiteConfig>
      setSiteConfig({ ...defaultSiteConfig, ...storedConfig })
    }
    refresh()
    window.addEventListener('di-largo-data-updated', refresh)
    window.addEventListener('storage', refresh)
    return () => {
      window.removeEventListener('di-largo-data-updated', refresh)
      window.removeEventListener('storage', refresh)
    }
  }, [])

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
    () => ({ tableId, setTableId, dishes, toggleDish, changeQty, clearDishes, menu, siteConfig }),
    [tableId, dishes, toggleDish, changeQty, clearDishes, menu, siteConfig],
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
