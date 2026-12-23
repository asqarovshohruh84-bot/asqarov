import { Amenities } from '@/components/amenities'
import { BookingProvider } from '@/components/booking-context'
import { BookingSection } from '@/components/booking-section'
import { FloorPlan } from '@/components/floor-plan'
import { Hero } from '@/components/hero'
import { MenuSection } from '@/components/menu-section'
import { Reviews, SiteFooter } from '@/components/reviews-footer'
import { SiteHeader } from '@/components/site-header'
import { I18nProvider } from '@/components/i18n'
import { VipSection } from '@/components/vip-section'

export default function Page() {
  return (
    <I18nProvider>
      <BookingProvider>
        <SiteHeader />
        <main>
          <Hero />
          <MenuSection />
          <FloorPlan />
          <VipSection />
          <Amenities />
          <BookingSection />
          <Reviews />
        </main>
        <SiteFooter />
      </BookingProvider>
    </I18nProvider>
  )
}
