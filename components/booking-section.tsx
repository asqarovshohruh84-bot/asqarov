'use client'

import { useMemo, useState } from 'react'
import { Copy, Minus, Phone, Plus, Trash2 } from 'lucide-react'
import { findTable, floors } from '@/lib/floor-data'
import { calculateServiceFee, formatPrice, useBooking } from './booking-context'
import { localizeDishName, useI18n } from './i18n'

const times = Array.from({ length: 27 }, (_, i) => {
  const minutes = 10 * 60 + i * 30
  return `${String(Math.floor(minutes / 60)).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`
})
const inputClass =
  'h-12 w-full rounded-xl border border-border bg-background px-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none'

export function BookingSection() {
  const { tableId, setTableId, dishes, changeQty, clearDishes, menu, siteConfig } = useBooking()
  const telHref = `tel:${siteConfig.phone.replace(/[^\d+]/g, '')}`
  const { locale, t } = useI18n()
  const [date, setDate] = useState('')
  const [time, setTime] = useState('19:00')
  const [guests, setGuests] = useState(2)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [note, setNote] = useState('')
  const [request, setRequest] = useState('')
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)

  const selected = useMemo(
    () => {
      const allItems = new Map(menu.flatMap((category) => category.items.map((item) => [item.id, item] as const)))
      return Object.entries(dishes)
        .map(([id, qty]) => ({ item: allItems.get(id), qty }))
        .filter((d): d is { item: NonNullable<typeof d.item>; qty: number } => Boolean(d.item))
    },
    [dishes, menu],
  )
  const total = selected.reduce((sum, d) => sum + d.item.price * d.qty, 0)
  const { subtotal, serviceFee, grandTotal } = calculateServiceFee(total)
  const tableInfo = tableId ? findTable(tableId) : null

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || phone.replace(/\D/g, '').length < 9 || !date) {
      setError(t('booking.error'))
      setRequest('')
      return
    }
    setError('')
    const lines = [
      t('booking.requestTitle'),
      `${t('booking.requestName')}: ${name.trim()}`,
      `${t('booking.requestPhone')}: ${phone.trim()}`,
      `${t('booking.requestDate')}: ${date}, ${time}`,
      `${t('booking.requestGuests')}: ${guests} ${t('booking.guest')}`,
      `${t('booking.requestTable')}: ${
        tableInfo
          ? `№${tableInfo.table.id} (${tableInfo.floor.id === 'etaj-1' ? t('floor.levelOne') : t('floor.levelTwo')}${tableInfo.table.seats ? `, ${tableInfo.table.seats} ${t('booking.seatCount')}` : ''})`
          : t('booking.restaurantChoice')
      }`,
    ]
    if (selected.length) {
      lines.push(`${t('booking.requestDishes')}:`)
      selected.forEach((d) =>
        lines.push(`  • ${localizeDishName(d.item.name, d.item.ruName, d.item.enName, locale)} × ${d.qty} — ${formatPrice(d.item.price * d.qty)} ${t('booking.currency')}`),
      )
      lines.push(`${t('booking.requestSubtotal')}: ${formatPrice(subtotal)} ${t('booking.currency')}`)
      lines.push(`${t('booking.requestServiceFee')}: ${formatPrice(serviceFee)} ${t('booking.currency')}`)
      lines.push(`${t('booking.requestGrandTotal')}: ${formatPrice(grandTotal)} ${t('booking.currency')}`)
    }
    if (note.trim()) lines.push(`${t('booking.requestNote')}: ${note.trim()}`)
    setRequest(lines.join('\n'))
    setCopied(false)
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(request)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section id="bron" className="scroll-mt-16 border-y border-border bg-card/40 py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 md:px-8 lg:grid-cols-[1fr_1.1fr]">
        <div className="flex flex-col gap-6">
          <p className="text-xs uppercase tracking-[0.35em] text-primary">{t('booking.eyebrow')}</p>
          <h2 className="text-balance font-serif text-4xl font-medium leading-tight text-foreground md:text-6xl">
            {t('booking.title')} <em className="text-primary">{t('booking.titleEmphasis')}</em>
          </h2>
          <p className="text-pretty leading-relaxed text-muted-foreground">
            {t('booking.description')}
          </p>

          <div className="flex flex-col gap-4 rounded-2xl border border-border bg-background p-5">
            <div className="flex items-center justify-between gap-4">
              <p className="text-sm font-semibold text-foreground">{t('booking.selected')}</p>
              {selected.length > 0 && (
                <button
                  type="button"
                  onClick={clearDishes}
                  className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground"
                >
                  <Trash2 className="size-3.5" aria-hidden="true" /> {t('booking.clear')}
                </button>
              )}
            </div>
            {selected.length === 0 ? (
              <p className="text-sm leading-relaxed text-muted-foreground">
                {t('booking.none')}{' '}
                <a href="#menyu" className="text-primary underline-offset-4 hover:underline">
                  {t('booking.fromMenu')}
                </a>
                .
              </p>
            ) : (
              <ul className="flex flex-col divide-y divide-border">
                {selected.map(({ item, qty }) => (
                  <li key={item.id} className="flex items-center justify-between gap-3 py-2.5">
                    <div className="flex flex-col">
                      <span className="text-sm text-foreground">
                        {localizeDishName(item.name, item.ruName, item.enName, locale)}
                      </span>
                      <span className="text-xs text-muted-foreground">{formatPrice(item.price * qty)} {t('booking.currency')}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => changeQty(item.id, -1)}
                        aria-label={`${localizeDishName(item.name, item.ruName, item.enName, locale)} — ${locale === 'en' ? 'decrease quantity' : locale === 'ru' ? 'уменьшить количество' : 'sonini kamaytirish'}`}
                        className="flex size-8 items-center justify-center rounded-full border border-border text-foreground hover:border-primary"
                      >
                        <Minus className="size-3.5" />
                      </button>
                      <span className="w-6 text-center text-sm text-foreground" aria-live="polite">
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => changeQty(item.id, 1)}
                        aria-label={`${localizeDishName(item.name, item.ruName, item.enName, locale)} — ${locale === 'en' ? 'increase quantity' : locale === 'ru' ? 'увеличить количество' : 'sonini oshirish'}`}
                        className="flex size-8 items-center justify-center rounded-full border border-border text-foreground hover:border-primary"
                      >
                        <Plus className="size-3.5" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
            {selected.length > 0 && (
              <div className="flex flex-col gap-2 border-t border-border pt-3 text-sm">
                <p className="flex justify-between">
                  <span className="text-muted-foreground">{t('booking.subtotal')}</span>
                  <strong className="text-foreground">{formatPrice(subtotal)} {t('booking.currency')}</strong>
                </p>
                <p className="flex justify-between">
                  <span className="text-muted-foreground">{t('booking.serviceFee')}</span>
                  <strong className="text-foreground">{formatPrice(serviceFee)} {t('booking.currency')}</strong>
                </p>
                <p className="flex justify-between border-t border-border pt-2">
                  <span className="font-semibold text-foreground">{t('booking.grandTotal')}</span>
                  <strong className="text-primary">{formatPrice(grandTotal)} {t('booking.currency')}</strong>
                </p>
              </div>
            )}
          </div>
        </div>

        <form onSubmit={submit} className="flex flex-col gap-5 rounded-2xl border border-border bg-background p-6 md:p-8" noValidate>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            <label className="flex flex-col gap-2 text-sm text-muted-foreground">
              {t('booking.date')}
              <input type="date" required value={date} onChange={(e) => setDate(e.target.value)} className={inputClass} />
            </label>
            <label className="flex flex-col gap-2 text-sm text-muted-foreground">
              {t('booking.time')}
              <select value={time} onChange={(e) => setTime(e.target.value)} className={inputClass}>
                {times.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </label>
            <label className="flex flex-col gap-2 text-sm text-muted-foreground">
              {t('booking.guests')}
              <select value={guests} onChange={(e) => setGuests(Number(e.target.value))} className={inputClass}>
                {Array.from({ length: 20 }, (_, i) => i + 1).map((n) => (
                  <option key={n} value={n}>
                    {n} {t('booking.guest')}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="flex flex-col gap-2 text-sm text-muted-foreground">
            {t('booking.table')}
            <select
              value={tableId ?? ''}
              onChange={(e) => setTableId(e.target.value ? Number(e.target.value) : null)}
              className={inputClass}
            >
              <option value="">{t('booking.restaurantChoice')}</option>
              {floors.map((f) => (
                <optgroup key={f.id} label={f.id === 'etaj-1' ? t('floor.levelOne') : t('floor.levelTwo')}>
                  {f.tables
                    .slice()
                    .sort((a, b) => a.id - b.id)
                    .map((table) => (
                      <option key={table.id} value={table.id}>
                        №{table.id} — {table.seats ? `${table.seats} ${t('booking.seatCount')}` : t('booking.seatUnknown')}
                      </option>
                    ))}
                </optgroup>
              ))}
            </select>
          </label>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <label className="flex flex-col gap-2 text-sm text-muted-foreground">
              {t('booking.name')}
              <input
                required
                maxLength={60}
                autoComplete="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t('booking.name')}
                className={inputClass}
              />
            </label>
            <label className="flex flex-col gap-2 text-sm text-muted-foreground">
              {t('booking.phone')}
              <input
                required
                type="tel"
                maxLength={20}
                autoComplete="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+998 __ ___ __ __"
                className={inputClass}
              />
            </label>
          </div>

          <label className="flex flex-col gap-2 text-sm text-muted-foreground">
            {t('booking.note')}
            <textarea
              maxLength={300}
              rows={3}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={t('booking.notePlaceholder')}
              className="w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
            />
          </label>

          {error && (
            <p role="alert" className="text-sm text-destructive">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="h-12 rounded-full bg-primary text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            {t('booking.submit')}
          </button>

          {request && (
            <div className="flex flex-col gap-4 rounded-xl border border-primary/50 bg-card p-5" aria-live="polite">
              <p className="font-serif text-2xl text-foreground">{t('booking.requestReady')}</p>
              <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-muted-foreground">{request}</pre>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={copy}
                  className="flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-semibold text-foreground hover:border-primary"
                >
                  <Copy className="size-4" aria-hidden="true" />
                  {copied ? t('booking.copied') : t('booking.copy')}
                </button>
                <a
                  href={telHref}
                  className="flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
                >
                  <Phone className="size-4" aria-hidden="true" /> {t('booking.call')}
                </a>
              </div>
            </div>
          )}
        </form>
      </div>
    </section>
  )
}
