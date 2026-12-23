'use client'

import Image from 'next/image'
import { useMemo, useState } from 'react'
import { Check, Plus, Search, X } from 'lucide-react'
import { calculateServiceFee, formatPrice, useBooking } from './booking-context'
import { localizeDishName, useI18n } from './i18n'

const englishCategories: Record<string, string> = {
  'issiq-ichimliklar': 'Hot drinks',
  qahva: 'Coffee',
  kokteyllar: 'Cocktails and drinks',
  'yangi-salatlar': 'Fresh salads',
  shashliklar: 'Uzbek kebabs',
  'yum-cha': 'Yum Cha desserts',
  salatlar: 'Salads',
  shorvalar: 'Soups',
  'asosiy-taomlar': 'Main courses',
  osiyo: 'Asian cuisine',
  pitsa: 'Pizza and pide',
  steyklar: 'Steaks',
  assorti: 'Meat platters',
  pirojniylar: 'Pastries',
  vaflilar: 'Belgian waffles',
  dasturxon: 'For the table',
  'sovuq-gazaklar': 'Cold appetizers',
}

export function MenuSection() {
  const { locale, t } = useI18n()
  const { dishes, toggleDish, menu } = useBooking()
  const [activeId, setActiveId] = useState(menu[0]?.id ?? '')
  const [query, setQuery] = useState('')

  const selectedCount = Object.values(dishes).reduce((a, b) => a + b, 0)
  const selectedSubtotal = menu
    .flatMap((category) => category.items)
    .reduce((sum, item) => sum + item.price * (dishes[item.id] ?? 0), 0)
  const { subtotal, serviceFee, grandTotal } = calculateServiceFee(selectedSubtotal)
  const trimmed = query.trim().toLowerCase()

  const visible = useMemo(() => {
    if (trimmed) {
      return menu
        .map((c) => ({
          ...c,
          items: c.items.filter(
            (i) =>
              i.name.toLowerCase().includes(trimmed) ||
              localizeDishName(i.name, i.ruName, i.enName, locale).toLowerCase().includes(trimmed) ||
              (locale === 'ru' && c.ru.toLowerCase().includes(trimmed)) ||
              (locale === 'en' && englishCategories[c.id]?.toLowerCase().includes(trimmed)),
          ),
        }))
        .filter((c) => c.items.length > 0)
    }
    return menu.filter((c) => c.id === activeId)
  }, [activeId, trimmed, locale])

  const resultCount = visible.reduce((a, c) => a + c.items.length, 0)
  const categoryName = (category: (typeof menu)[number]) =>
    locale === 'ru' ? category.ru : locale === 'en' ? englishCategories[category.id] ?? category.name : category.name
  const categoryCount = (count: number) => {
    if (locale !== 'ru') return `${count} ${t('menu.categoryCount')}`
    const lastTwoDigits = count % 100
    const lastDigit = count % 10
    const unit = lastTwoDigits >= 11 && lastTwoDigits <= 14
      ? 'позиций'
      : lastDigit === 1
        ? 'позиция'
        : lastDigit >= 2 && lastDigit <= 4
          ? 'позиции'
          : 'позиций'
    return `${count} ${unit}`
  }

  return (
    <section id="menyu" className="scroll-mt-16 py-20 md:py-28">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 md:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="flex max-w-2xl flex-col gap-4">
            <p className="text-xs uppercase tracking-[0.35em] text-primary">{t('menu.eyebrow')}</p>
            <h2 className="text-balance font-serif text-4xl font-medium leading-tight text-foreground md:text-6xl">
                {t('menu.title')} <em className="text-primary">{t('menu.titleEmphasis')}</em>
            </h2>
            <p className="text-pretty leading-relaxed text-muted-foreground">
                {t('menu.description')}
            </p>
          </div>
          <label className="relative flex w-full items-center md:w-80">
            <span className="sr-only">{t('menu.searchLabel')}</span>
            <Search className="pointer-events-none absolute left-4 size-4 text-muted-foreground" aria-hidden="true" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('menu.search')}
              className="h-12 w-full rounded-full border border-border bg-card pl-11 pr-10 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label={t('menu.clearSearch')}
                className="absolute right-3 flex size-7 items-center justify-center rounded-full text-muted-foreground hover:text-foreground"
              >
                <X className="size-4" />
              </button>
            )}
          </label>
        </div>

        <div className="-mx-4 overflow-x-auto px-4 pb-2 md:-mx-8 md:px-8" role="tablist" aria-label={t('menu.categories')}>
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
                    <span className="text-sm font-semibold leading-tight text-foreground">{categoryName(c)}</span>
                    <span className="text-xs text-muted-foreground">{categoryCount(c.items.length)}</span>
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {trimmed && (
          <p className="text-sm text-muted-foreground" aria-live="polite">
            {resultCount > 0
              ? `“${query}” ${resultCount} ${t('menu.resultCount')}`
              : `“${query}” ${t('menu.noResults')}`}
          </p>
        )}

        <div className="flex flex-col gap-14">
          {visible.map((c) => (
            <div key={c.id} className="flex flex-col gap-6" role="tabpanel" aria-label={categoryName(c)}>
              <div className="flex items-baseline justify-between gap-4 border-b border-border pb-4">
                <h3 className="font-serif text-3xl text-foreground">{categoryName(c)}</h3>
                <span className="text-sm text-muted-foreground">{c.items.length} {t('menu.dishes')}</span>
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
                          alt={localizeDishName(item.name, item.ruName, item.enName, locale)}
                          fill
                          sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                          className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                        />
                        {item.isNew && (
                          <span className="absolute left-3 top-3 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                            {t('menu.new')}
                          </span>
                        )}
                      </div>
                      <div className="flex flex-1 items-center justify-between gap-4 p-4">
                        <div className="flex flex-col gap-1">
                          <p className="font-medium leading-snug text-foreground">
                            {localizeDishName(item.name, item.ruName, item.enName, locale)}
                          </p>
                          <p className="text-sm text-primary">{formatPrice(item.price)} {t('menu.currency')}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleDish(item.id)}
                          aria-pressed={selected}
                          aria-label={
                            selected
                              ? `${item.name} — ${locale === 'en' ? 'remove from selection' : locale === 'ru' ? 'убрать из выбранного' : 'tanlovdan olib tashlash'}`
                              : `${item.name} — ${locale === 'en' ? 'select' : locale === 'ru' ? 'выбрать' : 'tanlash'}`
                          }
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
          <p>{t('menu.priceNote')}</p>
          <div className="flex flex-col items-end gap-1">
            <p className="flex items-center gap-4">
              {t('menu.selectedDishes')} <strong className="text-foreground">{selectedCount}</strong>
              {selectedCount > 0 && (
                <a href="#bron" className="font-semibold text-primary underline-offset-4 hover:underline">
                  {t('menu.goBooking')}
                </a>
              )}
            </p>
            {selectedCount > 0 && (
              <div className="min-w-64 text-right">
                <p>{t('booking.subtotal')}: <strong className="text-foreground">{formatPrice(subtotal)} {t('menu.currency')}</strong></p>
                <p>{t('booking.serviceFee')}: <strong className="text-foreground">{formatPrice(serviceFee)} {t('menu.currency')}</strong></p>
                <p className="mt-1 font-semibold">{t('booking.grandTotal')}: <strong className="text-primary">{formatPrice(grandTotal)} {t('menu.currency')}</strong></p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
