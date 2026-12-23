'use client'

import { BatteryCharging, Car, Coffee, CreditCard, Users, Wifi } from 'lucide-react'
import { useI18n } from './i18n'

export function Amenities() {
  const { t } = useI18n()
  const amenities = [
    { icon: Car, title: t('amenities.parking'), text: t('amenities.parkingText') },
    { icon: Wifi, title: t('amenities.wifi'), text: t('amenities.wifiText') },
    { icon: CreditCard, title: t('amenities.payment'), text: t('amenities.paymentText') },
    { icon: Coffee, title: t('amenities.tea'), text: t('amenities.teaText') },
    { icon: BatteryCharging, title: t('amenities.charging'), text: t('amenities.chargingText') },
    { icon: Users, title: t('amenities.family'), text: t('amenities.familyText') },
  ]

  return (
    <section id="qulaylik" className="scroll-mt-16 py-20 md:py-28">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-4 md:px-8">
        <div className="flex max-w-2xl flex-col gap-4">
          <p className="text-xs uppercase tracking-[0.35em] text-primary">{t('amenities.eyebrow')}</p>
          <h2 className="text-balance font-serif text-4xl font-medium leading-tight text-foreground md:text-6xl">
            {t('amenities.title')} <em className="text-primary">{t('amenities.titleEmphasis')}</em>
          </h2>
          <p className="text-pretty leading-relaxed text-muted-foreground">
            {t('amenities.description')}
          </p>
        </div>
        <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {amenities.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex flex-col gap-4 bg-background p-7">
              <Icon className="size-6 text-primary" aria-hidden="true" />
              <div className="flex flex-col gap-1.5">
                <p className="font-serif text-2xl text-foreground">{title}</p>
                <p className="text-sm leading-relaxed text-muted-foreground">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
