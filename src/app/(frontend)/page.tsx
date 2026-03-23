import { getPayloadClient } from '@/lib/payload'
import Hero from './components/Hero/Hero'
import ServicesSection from './components/Services/ServicesSection'
import Testimonials from './components/Testimonials/Testimonials'


export default async function Home() {
  const payload = await getPayloadClient()
  const { docs: testimonials } = await payload.find({
  collection: 'testimonials',
  depth: 1,
  limit: 10,
})

  return (
    <>
      <Hero />
      <ServicesSection />
      <Testimonials items={testimonials} />
    </>
  )
}