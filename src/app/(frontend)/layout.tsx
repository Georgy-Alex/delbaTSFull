import './styles.css'

import Header from '../(frontend)/components/Header/Header'
import Footer from '../(frontend)/components/Footer/Footer'

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}