'use client'

import Image from 'next/image'
import { CakeSlice, BriefcaseBusiness, Heart } from 'lucide-react'
import { useI18n } from './i18n'

export function VipSection() {
  const { t } = useI18n()

  const occasions = [
    {
      icon: CakeSlice,
      title: t('vip.birthdayTitle'),
      text: t('vip.birthdayText'),
      image: '/menu/chudo-torti.jpg',
      alt: t('vip.birthdayTitle'),
    },
    {
      icon: BriefcaseBusiness,
      title: t('vip.corporateTitle'),
      text: t('vip.corporateText'),
      image: '/menu/gosht-assorti-4-kishilik.jpg',
      alt: t('vip.corporateTitle'),
    },
    {
      icon: Heart,
      title: t('vip.romanticTitle'),
      text: t('vip.romanticText'),
      image: '/menu/di-largo-salati.jpg',
      alt: t('vip.romanticTitle'),
    },
  ]

  return (
    <section id="vip-zal" className="scroll-mt-16 border-y border-border bg-card/40 py-20 md:py-28">
      <div className="mx-auto flex max-w-7xl flex-col gap-10 px-4 md:px-8">
        <div className="flex max-w-3xl flex-col gap-4">
          <p className="text-xs uppercase tracking-[0.35em] text-primary">{t('vip.eyebrow')}</p>
          <h2 className="text-balance font-serif text-4xl font-medium leading-tight text-foreground md:text-6xl">
            {t('vip.title')} <em className="text-primary">{t('vip.titleEmphasis')}</em>
          </h2>
          <p className="text-pretty leading-relaxed text-muted-foreground">{t('vip.description')}</p>
        </div>

        <ul className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {occasions.map(({ icon: Icon, title, text, image, alt }) => (
            <li key={title} className="group overflow-hidden rounded-2xl border border-border bg-background">
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={image}
                  alt={alt}
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-background/70 to-transparent" />
              </div>
              <div className="flex flex-col gap-3 p-6">
                <Icon className="size-6 text-primary" aria-hidden="true" />
                <h3 className="font-serif text-2xl text-foreground">{title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{text}</p>
              </div>
            </li>
          ))}
        </ul>

        <div>
          <a
            href="#bron"
            className="inline-flex rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
          >
            {t('vip.book')}
          </a>
        </div>
      </div>
    </section>
  )
}
