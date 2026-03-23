'use server'

import { getPayloadClient } from './payload'

export async function submitLead(formData: FormData) {
  const payload = await getPayloadClient()

  try {
    await payload.create({
      collection: 'submissions',
      data: {
        name: formData.get('name'),
        phone: formData.get('phone'),
        message: formData.get('message'),
        plan: formData.get('plan'),
      },
    })

    return { success: true }
  } catch (e) {
    console.error(e)
    return { success: false }
  }
}