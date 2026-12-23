'use client'

import { useState } from 'react'
import { Menu, Phone, X } from 'lucide-react'
import { useI18n } from './i18n'
import { useBooking } from './booking-context'

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const { locale, setLocale, t } = useI18n()
  const { siteConfig } = useBooking()
  const telHref = `tel:${siteConfig.phone.replace(/[^\d+]/g, '')}`
  const links = [
    { href: '#menyu', label: t('header.menu') },
    { href: '#zal', label: t('header.floor') },
    { href: '#vip-zal', label: t('header.vip') },
    { href: '#qulaylik', label: t('header.amenities') },
    { href: '#fikr', label: t('header.reviews') },
  ]

  const languageSelect = (
    <select
      aria-label={t('language.label')}
      value={locale}
      onChange={(event) => {
        const selected = event.currentTarget.value
        if (selected === 'uz' || selected === 'ru' || selected === 'en') setLocale(selected)
      }}
      className="rounded-full border border-border bg-card px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none"
    >
      <option value="uz">O‘zbekcha</option>
      <option value="ru">Русский</option>
      <option value="en">English</option>
    </select>
  )

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 md:px-8">
        <a href="#top" className="flex flex-col leading-none">
          <span className="font-serif text-2xl font-semibold tracking-wide text-foreground">Di Largo</span>
          <span className="text-[10px] uppercase tracking-[0.3em] text-primary">{t('header.family')}</span>
        </a>

        <nav aria-label={t('header.nav')} className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-5 md:flex">
          {languageSelect}
          <a href={telHref} className="flex items-center gap-2 text-sm text-foreground">
            <Phone className="size-4 text-primary" aria-hidden="true" />
            {siteConfig.phone}
          </a>
          <a
            href="#bron"
            className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            {t('header.book')}
          </a>
        </div>

        <button
          type="button"
          className="flex size-10 items-center justify-center rounded-full border border-border text-foreground md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? t('header.closeMenu') : t('header.openMenu')}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label={t('header.nav')} className="border-t border-border bg-background px-4 pb-6 pt-2 md:hidden">
          <ul className="flex flex-col">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)} className="block py-3 text-base text-foreground">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex flex-col gap-3 pt-3">
            {languageSelect}
            <a href={telHref} className="flex items-center gap-2 text-sm text-muted-foreground">
              <Phone className="size-4 text-primary" aria-hidden="true" />
              {siteConfig.phone}
            </a>
            <a
              href="#bron"
              onClick={() => setOpen(false)}
              className="rounded-full bg-primary px-5 py-3 text-center text-sm font-semibold text-primary-foreground"
            >
              {t('header.book')}
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}
