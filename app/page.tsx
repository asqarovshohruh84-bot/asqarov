import { Amenities } from '@/components/amenities'
import { BookingProvider } from '@/components/booking-context'
import { BookingSection } from '@/components/booking-section'
import { FloorPlan } from '@/components/floor-plan'
import { Hero } from '@/components/hero'
import { MenuSection } from '@/components/menu-section'
import { Reviews, SiteFooter } from '@/components/reviews-footer'
import { SiteHeader } from '@/components/site-header'

export default function Page() {
  return (
    <BookingProvider>
      <SiteHeader />
      <main>
        <Hero />
        <MenuSection />
        <FloorPlan />
        <Amenities />
        <BookingSection />
        <Reviews />
      </main>
      <SiteFooter />
    </BookingProvider>
  )
}
