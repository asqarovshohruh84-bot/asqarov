'use client'

import Image from 'next/image'
import { Clock, MapPin, Star, UtensilsCrossed, Users } from 'lucide-react'
import { useI18n } from './i18n'
import { useBooking } from './booking-context'

export function Hero() {
  const { t } = useI18n()
  const { siteConfig } = useBooking()
  const highlights = [
    { icon: Users, title: t('hero.familyTitle'), text: t('hero.familyText') },
    { icon: UtensilsCrossed, title: t('hero.foodTitle'), text: t('hero.foodText') },
    { icon: Clock, title: t('hero.hoursTitle'), text: siteConfig.hours },
    { icon: MapPin, title: t('hero.locationTitle'), text: siteConfig.address },
  ]

  return (
    <section id="top" className="relative overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/dilargo-exterior.png"
          alt={t('hero.imageAlt')}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-background/65" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-background to-transparent" />
      </div>

      <div className="relative mx-auto flex min-h-[86vh] max-w-7xl flex-col justify-end gap-12 px-4 pb-12 pt-28 md:px-8 md:pb-16">
        <div className="flex max-w-3xl flex-col gap-6">
          <p className="text-xs uppercase tracking-[0.35em] text-primary">{t('hero.eyebrow')}</p>
          <h1 className="text-balance font-serif text-5xl font-medium leading-[1.05] text-foreground md:text-7xl">
            {t('hero.title')} <em className="text-primary">{t('hero.titleEmphasis')}</em>
          </h1>
          <p className="max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            {t('hero.description')}
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#zal"
              className="rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              {t('hero.chooseTable')}
            </a>
            <a
              href="#menyu"
              className="rounded-full border border-foreground/30 px-7 py-3.5 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              {t('hero.seeMenu')}
            </a>
            <p className="flex items-center gap-2 text-sm text-muted-foreground">
              <span className="flex text-primary" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4 fill-current" />
                ))}
              </span>
              <strong className="text-foreground">5.0</strong> · {t('hero.rating')}
            </p>
          </div>
        </div>

        <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex items-start gap-4 bg-card/90 p-5 backdrop-blur">
              <Icon className="mt-0.5 size-5 shrink-0 text-primary" aria-hidden="true" />
              <div className="flex flex-col gap-1">
                <p className="font-semibold text-foreground">{title}</p>
                <p className="text-sm leading-relaxed text-muted-foreground">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
