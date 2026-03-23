import Link from 'next/link'
import Image from 'next/image'
import { getPayloadClient } from '@/lib/payload'
import styles from './Header.module.scss'

export default async function Header() {
  const payload = await getPayloadClient()

  const headerData = await payload.findGlobal({
    slug: 'header',
  })

  const navLinks = headerData?.navLinks || []
  const logoImage = headerData?.logoImage?.url
  const logoText = headerData?.logoText || 'LaslesVPN'
  const signInText = headerData?.signInText || 'Sign In'
  const signUpText = headerData?.signUpText || 'Sign Up'

  return (
    <header className={styles.header}>
      <div className={styles.container}>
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
          <span className={styles.logoText}>{logoText}</span>
        </div>

        <nav className={styles.nav}>
          {navLinks.map((link: any) => (
            <Link
              key={link.label}
              href={link.url}
              className={styles.navLink}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className={styles.auth}>
          <Link href="#" className={styles.signIn}>
            {signInText}
          </Link>
          <Link href="#" className={styles.signUp}>
            {signUpText}
          </Link>
        </div>
      </div>
    </header>
  )
}