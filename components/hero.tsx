import Image from 'next/image'
import { Clock, MapPin, Star, UtensilsCrossed, Users } from 'lucide-react'

const heroDishes = [
  { src: '/menu/gosht-assorti-4-kishilik.jpg', alt: 'Go‘sht assorti' },
  { src: '/menu/qoy-goshti-shashlik-140-g.jpg', alt: 'Qo‘y go‘shti shashlik' },
  { src: '/menu/olot-somsa.jpg', alt: 'Olot somsasi' },
]

const highlights = [
  { icon: Users, title: 'Oila uchun mukammal', text: 'Yaqinlaringiz bilan, xuddi uydagidek' },
  { icon: UtensilsCrossed, title: 'Milliy va zamonaviy taomlar', text: '17 bo‘lim, 149 xil taom va ichimlik' },
  { icon: Clock, title: 'Har kuni ochiq', text: '10:00 dan 00:00 gacha' },
  { icon: MapPin, title: 'Qo‘qon, Zilol mahalla', text: 'Shahringizdagi sevimli maskan' },
]

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src={heroDishes[0].src}
          alt={heroDishes[0].alt}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 grid grid-cols-3">
          {heroDishes.slice(1).map((dish) => (
            <div key={dish.src} className="relative">
              <Image src={dish.src} alt="" fill sizes="33vw" className="object-cover" />
            </div>
          ))}
        </div>
        <div className="absolute inset-0 bg-background/65" />
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-background to-transparent" />
      </div>

      <div className="relative mx-auto flex min-h-[86vh] max-w-7xl flex-col justify-end gap-12 px-4 pb-12 pt-28 md:px-8 md:pb-16">
        <div className="flex max-w-3xl flex-col gap-6">
          <p className="text-xs uppercase tracking-[0.35em] text-primary">Har kuni 10:00 — 00:00 · Qo‘qon</p>
          <h1 className="text-balance font-serif text-5xl font-medium leading-[1.05] text-foreground md:text-7xl">
            Yaxshi taom. Samimiy muhit. <em className="text-primary">Unutilmas lahzalar.</em>
          </h1>
          <p className="max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground">
            Oila va do‘stlar bilan bir dasturxon atrofida. Di Largoda har bir uchrashuv o‘zgacha.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#zal"
              className="rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              Stol tanlash
            </a>
            <a
              href="#menyu"
              className="rounded-full border border-foreground/30 px-7 py-3.5 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              Menyuni ko‘rish
            </a>
            <p className="flex items-center gap-2 text-sm text-muted-foreground">
              <span className="flex text-primary" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-4 fill-current" />
                ))}
              </span>
              <strong className="text-foreground">5.0</strong> · 653 ta mehmon bahosi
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
