import Image from 'next/image'
import { getPayloadClient } from '@/lib/payload'
import styles from './Hero.module.scss'

type StatItem = {
  iconImage?: { url: string }
  value: string
  label: string
}

type HeroData = {
  title?: string
  highlightedPart?: string
  subtitle?: string
  ctaText?: string
  image?: { url: string }
  stats?: StatItem[]
}

export default async function Hero() {
  const payload = await getPayloadClient()

  const heroData = await payload.findGlobal({
    slug: 'hero',
    depth: 1,
  }) as HeroData | null

  const title = heroData?.title || 'Want anything to be easy with LaslesVPN.'
  const highlighted = heroData?.highlightedPart || 'LaslesVPN'
  const subtitle =
    heroData?.subtitle ||
    'Provide a network for all your needs with ease and fun using LaslesVPN discover interesting features from us.'
  const ctaText = heroData?.ctaText || 'Get Started'
  const imageUrl = heroData?.image?.url || '/images/hero.png'

  const stats: StatItem[] = heroData?.stats || [
    { value: '90+', label: 'Users' },
    { value: '30+', label: 'Locations' },
    { value: '50+', label: 'Servers' },
  ]

  return (
    <section className={styles.hero}>
      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.left}>
            <h1 className={styles.title}>
              {title.split(highlighted)[0]}
              <span>{highlighted}</span>
              {title.split(highlighted)[1] || '.'}
            </h1>

            <p className={styles.description}>{subtitle}</p>

            <button className={styles.cta}>{ctaText}</button>
          </div>

          <div className={styles.right}>
            <Image
              src={imageUrl}
              alt="LaslesVPN illustration"
              priority
              className={styles.illustration}
              width={555}
              height={500}
            />
          </div>
        </div>

        <div className={styles.stats}>
          {stats.map((stat, i) => (
            <div key={i} className={styles.stat}>
              <div className={styles.statIcon}>
                {stat.iconImage?.url ? (
                  <Image
                    src={stat.iconImage.url}
                    alt={stat.label}
                    width={60}
                    height={60}
                    className={styles.statImage}
                  />
                ) : (
                  <span>?</span>
                )}
              </div>
              <div className={styles.statContent}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}