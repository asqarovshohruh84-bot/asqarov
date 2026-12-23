import { BatteryCharging, Car, Coffee, CreditCard, Users, Wifi } from 'lucide-react'

const amenities = [
  { icon: Car, title: 'Avtoturargoh', text: 'Restoran yonida mashina qo‘yish joyi bor.' },
  { icon: Wifi, title: 'Wi-Fi', text: 'Zalda bepul internet.' },
  { icon: CreditCard, title: 'Qulay to‘lov', text: 'Naqd, karta yoki bank o‘tkazmasi.' },
  { icon: Coffee, title: 'Choy va qahva', text: 'Zalda va olib ketish uchun.' },
  { icon: BatteryCharging, title: 'Zaryadlash', text: 'Telefonni zaldan chiqmay zaryadlang.' },
  { icon: Users, title: 'Oilaviy stollar', text: '6 va 8 kishilik stollarni bron qilish mumkin.' },
]

export function Amenities() {
  return (
    <section id="qulaylik" className="scroll-mt-16 py-20 md:py-28">
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-4 md:px-8">
        <div className="flex max-w-2xl flex-col gap-4">
          <p className="text-xs uppercase tracking-[0.35em] text-primary">Har bir detalda g‘amxo‘rlik</p>
          <h2 className="text-balance font-serif text-4xl font-medium leading-tight text-foreground md:text-6xl">
            Siz uchun <em className="text-primary">barcha qulayliklar.</em>
          </h2>
          <p className="text-pretty leading-relaxed text-muted-foreground">
            Oila, do‘stlar va ish uchrashuvlari uchun kerakli narsalar bir joyda.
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
