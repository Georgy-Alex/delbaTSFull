'use client'

import Image from 'next/image'
import { useState } from 'react'
import Modal from '../Modal/Modal'
import LeadForm from '../LeadForm/LeadForm'
import styles from './ServicesSection.module.scss'

export default function ServiceCard({ service }: { service: any }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <div className={`${styles.card} ${service.isPopular ? styles.popular : ''}`}>
        {service.icon?.url && (
          <div className={styles.iconWrapper}>
            <Image src={service.icon.url} alt={service.title} width={120} height={120} />
          </div>
        )}

        <h3 className={styles.title}>{service.title}</h3>
        {service.subtitle && <p className={styles.subtitle}>{service.subtitle}</p>}

        <ul className={styles.features}>
          {service.features?.map((item: any, i: number) => (
            <li key={i}>✓ {item.feature}</li>
          ))}
        </ul>

        <div className={styles.price}>{service.price}</div>

        <button onClick={() => setIsOpen(true)} className={styles.btn}>
          {service.buttonText || 'Select'}
        </button>
      </div>

      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
        <LeadForm planName={service.title} onClose={() => setIsOpen(false)} />
      </Modal>
    </>
  )
}