'use client'

import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination, Autoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

import Image from 'next/image'
import { useRef } from 'react'
import styles from './Testimonials.module.scss'

type Testimonial = {
  id: string
  name: string
  country: string
  rating: number
  avatar?: { url: string }
  text: string
}

export default function Testimonials({ items }: { items: Testimonial[] }) {
  if (!items?.length) return null

  const paginationRef = useRef<HTMLDivElement>(null)
  const prevRef = useRef<HTMLButtonElement>(null)
  const nextRef = useRef<HTMLButtonElement>(null)

  const enableLoop = items.length >= 3

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h2>Trusted by Thousands of Happy Customers</h2>
        <p>
          These are the stories of our customers who have joined us with great pleasure using this crazy feature.
        </p>

        <Swiper
          modules={[Navigation, Pagination]}
          spaceBetween={40}
          slidesPerView={1}
          loop={enableLoop}
          pagination={{
            clickable: true,
            bulletClass: styles.bullet,
            bulletActiveClass: styles.bulletActive,
          }}
          navigation={{
            prevEl: prevRef.current,
            nextEl: nextRef.current,
          }}
          onSwiper={(swiper) => {
            setTimeout(() => {
              if (
                swiper.params.navigation &&
                typeof swiper.params.navigation !== 'boolean'
              ) {
                swiper.params.navigation.prevEl = prevRef.current
                swiper.params.navigation.nextEl = nextRef.current

                swiper.navigation.destroy()
                swiper.navigation.init()
                swiper.navigation.update()
              }

              if (
                swiper.params.pagination &&
                typeof swiper.params.pagination !== 'boolean'
              ) {
                swiper.params.pagination.el = paginationRef.current

                swiper.pagination.destroy()
                swiper.pagination.init()
                swiper.pagination.render()
                swiper.pagination.update()
              }
            })
          }}
          breakpoints={{
            768: { slidesPerView: 2, spaceBetween: 30 },
            1024: { slidesPerView: 3, spaceBetween: 40 },
          }}
        >
          {items.map((item) => (
            <SwiperSlide key={item.id}>
              <div className={styles.card}>
                <div className={styles.topRow}>
                  <div className={styles.user}>
                    <Image
                      src={item.avatar?.url || '/images/confetti-box.png'}
                      alt=""
                      width={50}
                      height={50}
                      className={styles.avatar}
                    />
                    <div>
                      <h4>{item.name}</h4>
                      <span>{item.country}</span>
                    </div>
                  </div>

                  <div className={styles.rating}>
                    {item.rating.toFixed(1)} ★
                  </div>
                </div>

                <p className={styles.text}>"{item.text}"</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className={styles.controls}>
          <div ref={paginationRef} className={styles.pagination} />

          <div className={styles.arrows}>
            <button ref={prevRef} className={styles.arrow}>←</button>
            <button ref={nextRef} className={styles.arrow}>→</button>
          </div>
        </div>
      </div>
    </section>
  )
}