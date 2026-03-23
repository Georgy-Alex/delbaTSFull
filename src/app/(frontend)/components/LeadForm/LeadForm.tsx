'use client'

import { useState } from 'react'
import { submitLead } from '../../../../lib/server-actions'
import styles from './LeadForm.module.scss'

export default function LeadForm({ 
  planName, 
  onClose 
}: { 
  planName: string; 
  onClose: () => void 
}) {
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setLoading(true)

    const formData = new FormData(e.currentTarget)
    formData.append('plan', planName)

    const res = await submitLead(formData)

    if (res.success) {
      setSuccess(true)
      setTimeout(onClose, 1500)
    } else {
      alert('Ошибка отправки')
    }
    setLoading(false)
  }

  if (success) {
    return <div className={styles.success}>Заявка отправлена! Мы свяжемся с вами.</div>
  }

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <h3>Оставить заявку на <span>{planName}</span></h3>

      <input name="name" type="text" placeholder="Ваше имя" required />
      <input name="phone" type="tel" placeholder="+7 (___) ___-__-__" required />
      <textarea name="message" placeholder="Дополнительные пожелания (необязательно)" rows={4} />

      <button type="submit" disabled={loading}>
        {loading ? 'Отправляем...' : 'Отправить заявку'}
      </button>
    </form>
  )
}