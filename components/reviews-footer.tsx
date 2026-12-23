'use client'

import Image from 'next/image'
import { MapPin, Phone, Star } from 'lucide-react'
import { useI18n } from './i18n'
import { useBooking } from './booking-context'

const footerDishes = [
  { src: '/menu/gosht-assorti-4-kishilik.jpg', alt: 'Go‘sht assorti' },
  { src: '/menu/qoy-goshti-shashlik-140-g.jpg', alt: 'Qo‘y go‘shti shashlik' },
  { src: '/menu/olot-somsa.jpg', alt: 'Olot somsasi' },
  { src: '/menu/beshbarmoq.jpg', alt: 'Beshbarmoq' },
]

export function Reviews() {
  const { t } = useI18n()

  return (
    <section id="fikr" className="scroll-mt-16 py-20 md:py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 md:px-8 lg:grid-cols-2">
        <div className="flex flex-col gap-4">
          <p className="text-xs uppercase tracking-[0.35em] text-primary">{t('reviews.eyebrow')}</p>
          <h2 className="text-balance font-serif text-4xl font-medium leading-tight text-foreground md:text-6xl">
            {t('reviews.title')} <em className="text-primary">{t('reviews.titleEmphasis')}</em>
          </h2>
          <p className="leading-relaxed text-muted-foreground">{t('reviews.description')}</p>
          <div className="mt-4 flex gap-10">
            <p className="flex flex-col">
              <strong className="font-serif text-5xl font-medium text-primary">100%</strong>
              <span className="text-sm text-muted-foreground">{t('reviews.environment')}</span>
            </p>
            <p className="flex flex-col">
              <strong className="font-serif text-5xl font-medium text-primary">92%</strong>
              <span className="text-sm text-muted-foreground">{t('reviews.food')}</span>
            </p>
          </div>
        </div>
        <figure className="flex flex-col justify-between gap-8 rounded-2xl border border-border bg-card p-8 md:p-10">
          <div className="flex text-primary" aria-label={t('reviews.fiveStars')}>
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="size-5 fill-current" aria-hidden="true" />
            ))}
          </div>
          <blockquote className="text-pretty font-serif text-3xl leading-snug text-foreground md:text-4xl">
            {t('reviews.quote')}
          </blockquote>
          <figcaption className="flex flex-wrap items-center justify-between gap-4 text-sm text-muted-foreground">
            <span>{t('reviews.author')}</span>
            <a
              href="https://yandex.com/maps/org/di_largo/235037739968/reviews/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-primary underline-offset-4 hover:underline"
            >
              {t('reviews.all')}
            </a>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}

export function SiteFooter() {
  const { t } = useI18n()
  const { siteConfig } = useBooking()
  const telHref = `tel:${siteConfig.phone.replace(/[^\d+]/g, '')}`

  return (
    <footer className="border-t border-border bg-card/40">
      <div className="relative isolate overflow-hidden border-b border-border">
        <div className="absolute inset-0 grid grid-cols-2 md:grid-cols-4">
          {footerDishes.map((dish) => (
            <div key={dish.src} className="relative">
              <Image src={dish.src} alt="" fill sizes="33vw" className="object-cover" />
            </div>
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/75 to-background/90" />
        <div className="relative mx-auto flex max-w-7xl flex-col justify-between gap-8 px-4 py-16 md:flex-row md:items-end md:px-8">
          <div className="flex flex-col gap-3">
            <p className="text-xs uppercase tracking-[0.35em] text-primary">{t('footer.brand')}</p>
            <h2 className="font-serif text-4xl font-medium text-foreground md:text-6xl">
              {t('footer.welcome')} <em className="text-primary">{t('footer.welcomeEmphasis')}</em>
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a href={telHref} className="flex items-center gap-2 text-foreground">
              <Phone className="size-4 text-primary" aria-hidden="true" /> {siteConfig.phone}
            </a>
            <a href="#bron" className="rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground">
              {t('footer.book')}
            </a>
          </div>
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-4 py-16 md:px-8">
        <div className="grid grid-cols-1 gap-8 border-t border-border pt-10 text-sm sm:grid-cols-2">
          <div className="flex flex-col gap-2">
            <h3 className="font-semibold text-foreground">{t('footer.address')}</h3>
            <p className="flex items-center gap-2 text-muted-foreground">
              <MapPin className="size-4 text-primary" aria-hidden="true" /> {siteConfig.address}
            </p>
            <a
              href="https://yandex.com/maps/org/di_largo/235037739968/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary underline-offset-4 hover:underline"
            >
              {t('footer.map')}
            </a>
            <p className="text-muted-foreground">{siteConfig.hours}</p>
          </div>
          <div className="flex flex-col gap-2">
            <h3 className="font-semibold text-foreground">{t('footer.social')}</h3>
            <div className="flex gap-4">
              <a
                href="https://instagram.com/dilargo_restaurant"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary"
              >
                Instagram
              </a>
              <a
                href="https://www.facebook.com/dilargokokand/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary"
              >
                Facebook
              </a>
            </div>
          </div>
        </div>
        <p className="text-xs text-muted-foreground">{t('footer.copyright')}</p>
      </div>
    </footer>
  )
}
