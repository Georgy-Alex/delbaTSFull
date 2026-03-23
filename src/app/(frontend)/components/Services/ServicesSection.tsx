import { getPayloadClient } from '@/lib/payload'
import ServiceCard from './ServiceCard'
import styles from './ServicesSection.module.scss'


type Service = {
  id: string
  title: string
  subtitle?: string
  price: string
  buttonText?: string
  isPopular?: boolean
  icon?: {
    url: string
  }
  features?: Array<{
    feature: string
  }>
}

export default async function ServicesSection() {
  const payload = await getPayloadClient()

  const { docs: services } = await payload.find({
    collection: 'services',
    depth: 1,
  })

  return (
    <section className={styles.services}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2>Choose Your Plan</h2>
          <p>Let's choose the package that is best for you and explore it happily and cheerfully.</p>
        </div>

        <div className={styles.grid}>
          {services.map((service: Service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </div>
    </section>
  )
}