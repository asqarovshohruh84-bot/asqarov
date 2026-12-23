'use client'

import { useState } from 'react'
import { demoBookedTables, floors } from '@/lib/floor-data'
import { useBooking } from './booking-context'
import { useI18n } from './i18n'

function pct(value: number, total: number) {
  return `${(value / total) * 100}%`
}

export function FloorPlan() {
  const [floorId, setFloorId] = useState(floors[0].id)
  const { tableId, setTableId } = useBooking()
  const { locale, t: translate } = useI18n()
  const floor = floors.find((f) => f.id === floorId) ?? floors[0]
  const floorName = floorId === 'etaj-1' ? translate('floor.levelOne') : translate('floor.levelTwo')
  const floorSummary = floorId === 'etaj-1' ? translate('floor.summaryOne') : translate('floor.summaryTwo')
  const steps = [
    { title: translate('floor.steps1Title'), text: translate('floor.steps1Text') },
    { title: translate('floor.steps2Title'), text: translate('floor.steps2Text') },
    { title: translate('floor.steps3Title'), text: translate('floor.steps3Text') },
  ]
  const zoneLabel = (label: string) => {
    const labels: Record<string, Record<string, string>> = {
      Zina: { ru: 'Лестница', en: 'Stairs' },
      '3-etaj yo‘li': { ru: 'Проход на 3-й этаж', en: 'Path to floor 3' },
      '2-etaj yo‘li': { ru: 'Проход на 2-й этаж', en: 'Path to floor 2' },
      Bar: { ru: 'Бар', en: 'Bar' },
      '555 stol': { ru: 'Стол 555', en: 'Table 555' },
      '777 stol': { ru: 'Стол 777', en: 'Table 777' },
      'Foto zona': { ru: 'Фотозона', en: 'Photo area' },
      Kassa: { ru: 'Касса', en: 'Cashier' },
      Kirish: { ru: 'Вход', en: 'Entrance' },
      Reception: { ru: 'Ресепшен', en: 'Reception' },
      'Pirojniy va konditer': { ru: 'Кондитерская', en: 'Pastry counter' },
      Sahna: { ru: 'Сцена', en: 'Stage' },
      'Ochiq maydon': { ru: 'Открытая зона', en: 'Open area' },
      WC: { ru: 'WC', en: 'WC' },
    }
    return locale === 'uz' ? label : labels[label]?.[locale] ?? label
  }

  const choose = (id: number) => {
    if (demoBookedTables.has(id)) return
    setTableId(tableId === id ? null : id)
  }

  return (
    <section id="zal" className="scroll-mt-16 border-y border-border bg-card/40 py-20 md:py-28">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 md:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="flex max-w-2xl flex-col gap-4">
            <p className="text-xs uppercase tracking-[0.35em] text-primary">{translate('floor.eyebrow')}</p>
            <h2 className="text-balance font-serif text-4xl font-medium leading-tight text-foreground md:text-6xl">
              {translate('floor.title')} <em className="text-primary">{translate('floor.titleEmphasis')}</em>
            </h2>
            <p className="text-pretty leading-relaxed text-muted-foreground">
              {translate('floor.description')}
            </p>
          </div>
          <div className="flex rounded-full border border-border bg-card p-1" role="tablist" aria-label={translate('floor.levels')}>
            {floors.map((f) => (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={f.id === floorId}
                onClick={() => setFloorId(f.id)}
                className={`rounded-full px-6 py-2.5 text-sm font-semibold transition-colors ${
                  f.id === floorId ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {f.id === 'etaj-1' ? translate('floor.levelOne') : translate('floor.levelTwo')}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 text-sm">
          <div className="flex flex-wrap items-center gap-5 text-muted-foreground">
            <span className="flex items-center gap-2">
              <span className="size-4 rounded border border-foreground/40 bg-secondary" aria-hidden="true" /> {translate('floor.free')}
            </span>
            <span className="flex items-center gap-2">
              <span className="size-4 rounded bg-primary" aria-hidden="true" /> {translate('floor.selected')}
            </span>
            <span className="flex items-center gap-2">
              <span className="size-4 rounded border border-dashed border-muted-foreground/50 bg-background opacity-60" aria-hidden="true" /> {translate('floor.booked')}
            </span>
          </div>
          <p className="font-medium text-foreground">
            {floorName} · {floorSummary}
          </p>
        </div>

        <div className="-mx-4 overflow-x-auto px-4 md:mx-0 md:px-0">
          <div
            className="relative min-w-[720px] overflow-hidden rounded-2xl border-2 border-foreground/70 bg-background"
            style={{ aspectRatio: `${floor.width} / ${floor.height}` }}
            role="tabpanel"
            aria-label={`${floorName} ${translate('floor.eyebrow').toLowerCase()}`}
          >
            {floor.zones.map((z, i) => (
              <div
                key={`${z.label}-${i}`}
                className={`absolute flex items-center justify-center border border-border bg-muted/60 px-1 text-center font-semibold leading-tight text-muted-foreground ${
                  z.size === 'lg' ? 'text-xl' : z.size === 'sm' ? 'text-[11px]' : 'text-sm'
                }`}
                style={{
                  left: pct(z.x, floor.width),
                  top: pct(z.y, floor.height),
                  width: pct(z.w, floor.width),
                  height: pct(z.h, floor.height),
                }}
              >
                {zoneLabel(z.label)}
              </div>
            ))}

            {floor.tables.map((t) => {
              const booked = demoBookedTables.has(t.id)
              const selected = tableId === t.id
              const seatsLabel = t.seats
                ? `${t.seats} ${locale === 'en' ? 'seats' : locale === 'ru' ? 'мест' : 'kishi'}`
                : translate('floor.seatUnknown')
              return (
                <button
                  key={t.id}
                  type="button"
                  disabled={booked}
                  onClick={() => choose(t.id)}
                  aria-pressed={selected}
                  aria-label={`${translate('floor.table')} ${t.id}, ${seatsLabel}${booked ? `, ${translate('floor.booked').toLowerCase()}` : ''}`}
                  className={`absolute flex flex-col items-center justify-center gap-0.5 text-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                    t.round ? 'rounded-full' : 'rounded-lg'
                  } ${
                    booked
                      ? 'cursor-not-allowed border border-dashed border-muted-foreground/50 bg-background text-muted-foreground opacity-60'
                      : selected
                        ? 'bg-primary text-primary-foreground shadow-lg'
                        : 'border border-foreground/40 bg-secondary text-foreground hover:border-primary hover:text-primary'
                  }`}
                  style={{
                    left: pct(t.x, floor.width),
                    top: pct(t.y, floor.height),
                    width: pct(t.w, floor.width),
                    height: pct(t.h, floor.height),
                  }}
                >
                  <span className="font-serif text-lg font-semibold leading-none">{t.id}</span>
                  <span className="text-[10px] leading-none">{seatsLabel}</span>
                </button>
              )
            })}
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <p className="text-sm font-semibold text-foreground">{translate('floor.selectFromList')}</p>
          <ul className="flex flex-wrap gap-2">
            {floor.tables
              .slice()
              .sort((a, b) => a.id - b.id)
              .map((t) => {
                const booked = demoBookedTables.has(t.id)
                const selected = tableId === t.id
                return (
                  <li key={t.id}>
                    <button
                      type="button"
                      disabled={booked}
                      onClick={() => choose(t.id)}
                      aria-pressed={selected}
                      className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                        booked
                          ? 'cursor-not-allowed border-dashed border-border text-muted-foreground line-through opacity-60'
                          : selected
                            ? 'border-primary bg-primary text-primary-foreground'
                            : 'border-border text-foreground hover:border-primary'
                      }`}
                    >
                      №{t.id} · {t.seats
                        ? `${t.seats} ${locale === 'en' ? 'seats' : locale === 'ru' ? 'мест' : 'kishi'}`
                        : translate('floor.seatUnknown')}
                    </button>
                  </li>
                )
              })}
          </ul>
          <p className="text-xs leading-relaxed text-muted-foreground">
            {translate('floor.demo')}
          </p>
        </div>

        <ol className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} className="flex items-start gap-4 rounded-2xl border border-border bg-card p-5">
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-primary font-serif text-lg text-primary">
                {i + 1}
              </span>
              <div className="flex flex-col gap-1">
                <p className="font-semibold text-foreground">{s.title}</p>
                <p className="text-sm leading-relaxed text-muted-foreground">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
