import Link from 'next/link'
import Image from 'next/image'
import { getPayloadClient } from '@/lib/payload'
import styles from './Footer.module.scss'

export default async function Footer() {
  const payload = await getPayloadClient()

  const footerData = await payload.findGlobal({ slug: 'footer', })



  const logoText = footerData?.logoText || 'LaslesVPN'
  const logoImage = footerData?.logoImage?.url
  const description = footerData?.description || ''
  const copyright = footerData?.copyright || '©2020LaslesVPN'

  const socials = footerData?.socialLinks || []
  const columns = footerData?.columns || []

  return (
    <footer className={styles.footer}>  
      <div className={styles.container}>
        <div className={styles.left}>
          <div className={styles.logo}>
            <Link href="/" className={styles.logoLink}>
            {logoImage && (
              <Image
                src={logoImage}
                alt="LaslesVPN Logo"
                width={40} 
                height={40}
                priority
                className={styles.logoImage}
              />
            )}
          </Link>
            <span>{logoText}</span>
          </div>

          <p className={styles.desc}>{description}</p>

          <div className={styles.socials}>
            {socials.map((s: any, index: number) => (
              <a
                key={index}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialIcon}
                aria-label={s.platform || 'Social network'}
              >
                {s.icon?.url ? (
                  <Image
                    src={s.icon.url}
                    alt={s.platform || 'Social icon'}
                    width={110}
                    height={110}
                    className={styles.socialImage}
                  />
                ) : (
                  <span>{s.platform?.charAt(0) || '?'}</span>
                )}
              </a>
            ))}
          </div>

          <p className={styles.copyright}>{copyright}</p>
        </div>

        <div className={styles.columns}>
          {columns.map((col: any) => (
            <div key={col.title} className={styles.column}>
              <h4>{col.title}</h4>
              <ul>
                {col.links.map((link: any) => (
                  <li key={link.label}>
                    <Link href={link.url}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </footer>
  )
}