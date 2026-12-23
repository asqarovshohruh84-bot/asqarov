'use client'

import { useState } from 'react'
import { Menu, Phone, X } from 'lucide-react'

const links = [
  { href: '#menyu', label: 'Menyu' },
  { href: '#zal', label: 'Zal sxemasi' },
  { href: '#qulaylik', label: 'Qulayliklar' },
  { href: '#fikr', label: 'Mehmonlar fikri' },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 md:px-8">
        <a href="#top" className="flex flex-col leading-none">
          <span className="font-serif text-2xl font-semibold tracking-wide text-foreground">Di Largo</span>
          <span className="text-[10px] uppercase tracking-[0.3em] text-primary">Family restaurant</span>
        </a>

        <nav aria-label="Asosiy menyu" className="hidden items-center gap-8 lg:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-5 md:flex">
          <a href="tel:+998945571170" className="flex items-center gap-2 text-sm text-foreground">
            <Phone className="size-4 text-primary" aria-hidden="true" />
            +998 94 557 11 70
          </a>
          <a
            href="#bron"
            className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            Joy band qilish
          </a>
        </div>

        <button
          type="button"
          className="flex size-10 items-center justify-center rounded-full border border-border text-foreground md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? 'Menyuni yopish' : 'Menyuni ochish'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobil menyu" className="border-t border-border bg-background px-4 pb-6 pt-2 md:hidden">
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
            <a href="tel:+998945571170" className="flex items-center gap-2 text-sm text-muted-foreground">
              <Phone className="size-4 text-primary" aria-hidden="true" />
              +998 94 557 11 70
            </a>
            <a
              href="#bron"
              onClick={() => setOpen(false)}
              className="rounded-full bg-primary px-5 py-3 text-center text-sm font-semibold text-primary-foreground"
            >
              Joy band qilish
            </a>
          </div>
        </nav>
      )}
    </header>
  )
}
