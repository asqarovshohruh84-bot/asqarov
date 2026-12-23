'use client'

import Image from 'next/image'
import { useMemo, useState } from 'react'
import { Check, Plus, Search, X } from 'lucide-react'
import { menu } from '@/lib/menu-data'
import { formatPrice, useBooking } from './booking-context'

export function MenuSection() {
  const [activeId, setActiveId] = useState(menu[0].id)
  const [query, setQuery] = useState('')
  const { dishes, toggleDish } = useBooking()

  const selectedCount = Object.values(dishes).reduce((a, b) => a + b, 0)
  const trimmed = query.trim().toLowerCase()

  const visible = useMemo(() => {
    if (trimmed) {
      return menu
        .map((c) => ({ ...c, items: c.items.filter((i) => i.name.toLowerCase().includes(trimmed)) }))
        .filter((c) => c.items.length > 0)
    }
    return menu.filter((c) => c.id === activeId)
  }, [activeId, trimmed])

  const resultCount = visible.reduce((a, c) => a + c.items.length, 0)

  return (
    <section id="menyu" className="scroll-mt-16 py-20 md:py-28">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 md:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="flex max-w-2xl flex-col gap-4">
            <p className="text-xs uppercase tracking-[0.35em] text-primary">Did bilan tayyorlangan</p>
            <h2 className="text-balance font-serif text-4xl font-medium leading-tight text-foreground md:text-6xl">
              Har bir taom — <em className="text-primary">bir hikoya.</em>
            </h2>
            <p className="text-pretty leading-relaxed text-muted-foreground">
              To‘liq menyu: 17 bo‘lim, rasmlari va narxlari bilan. Sevimli taomingizni belgilang — u bron so‘rovingizga
              qo‘shiladi.
            </p>
          </div>
          <label className="relative flex w-full items-center md:w-80">
            <span className="sr-only">Taom qidirish</span>
            <Search className="pointer-events-none absolute left-4 size-4 text-muted-foreground" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Taom qidirish..."
              className="h-12 w-full rounded-full border border-border bg-card pl-11 pr-10 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Qidiruvni tozalash"
                className="absolute right-3 flex size-7 items-center justify-center rounded-full text-muted-foreground hover:text-foreground"
              >
                <X className="size-4" />
              </button>
            )}
          </label>
        </div>

        <div className="-mx-4 overflow-x-auto px-4 pb-2 md:-mx-8 md:px-8" role="tablist" aria-label="Menyu bo‘limlari">
          <div className="flex w-max gap-3">
            {menu.map((c) => {
              const active = !trimmed && c.id === activeId
              return (
                <button
                  key={c.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setQuery('')
                    setActiveId(c.id)
                  }}
                  className={`group relative h-28 w-44 shrink-0 overflow-hidden rounded-xl border-2 text-left transition-colors md:h-32 md:w-52 ${
                    active ? 'border-primary' : 'border-transparent hover:border-border'
                  }`}
                >
                  <Image
                    src={c.image || '/placeholder.svg'}
                    alt=""
                    fill
                    sizes="208px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
                  <span className="absolute inset-x-3 bottom-2.5 flex flex-col">
                    <span className="text-sm font-semibold leading-tight text-foreground">{c.name}</span>
                    <span className="text-xs text-muted-foreground">{c.items.length} ta</span>
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {trimmed && (
          <p className="text-sm text-muted-foreground" aria-live="polite">
            {resultCount > 0 ? `“${query}” bo‘yicha ${resultCount} ta natija` : `“${query}” bo‘yicha hech narsa topilmadi`}
          </p>
        )}

        <div className="flex flex-col gap-14">
          {visible.map((c) => (
            <div key={c.id} className="flex flex-col gap-6" role="tabpanel" aria-label={c.name}>
              <div className="flex items-baseline justify-between gap-4 border-b border-border pb-4">
                <h3 className="font-serif text-3xl text-foreground">{c.name}</h3>
                <span className="text-sm text-muted-foreground">{c.items.length} ta taom</span>
              </div>
              <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {c.items.map((item) => {
                  const selected = Boolean(dishes[item.id])
                  return (
                    <li
                      key={item.id}
                      className={`group flex flex-col overflow-hidden rounded-2xl border bg-card transition-colors ${
                        selected ? 'border-primary' : 'border-border'
                      }`}
                    >
                      <div className="relative aspect-[5/2] overflow-hidden">
                        <Image
                          src={item.image || '/placeholder.svg'}
                          alt={item.name}
                          fill
                          sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                          className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                        />
                        {item.isNew && (
                          <span className="absolute left-3 top-3 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                            Yangi
                          </span>
                        )}
                      </div>
                      <div className="flex flex-1 items-center justify-between gap-4 p-4">
                        <div className="flex flex-col gap-1">
                          <p className="font-medium leading-snug text-foreground">{item.name}</p>
                          <p className="text-sm text-primary">{formatPrice(item.price)} so‘m</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleDish(item.id)}
                          aria-pressed={selected}
                          aria-label={selected ? `${item.name} — tanlovdan olib tashlash` : `${item.name} — tanlash`}
                          className={`flex size-10 shrink-0 items-center justify-center rounded-full border transition-colors ${
                            selected
                              ? 'border-primary bg-primary text-primary-foreground'
                              : 'border-border text-foreground hover:border-primary hover:text-primary'
                          }`}
                        >
                          {selected ? <Check className="size-4" /> : <Plus className="size-4" />}
                        </button>
                      </div>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-border bg-card p-5 text-sm text-muted-foreground sm:flex-row sm:items-center">
          <p>Narxlar so‘mda. Allergiyangiz bo‘lsa, ofitsiantga ayting.</p>
          <p className="flex items-center gap-4">
            Tanlangan taomlar: <strong className="text-foreground">{selectedCount}</strong>
            {selectedCount > 0 && (
              <a href="#bron" className="font-semibold text-primary underline-offset-4 hover:underline">
                Bronga o‘tish
              </a>
            )}
          </p>
        </div>
      </div>
    </section>
  )
}
