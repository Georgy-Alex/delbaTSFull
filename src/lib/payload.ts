import { getPayload } from 'payload'
import configPromise from '../payload/payload.config'

let cached = (global as any).payload

if (!cached) {
  cached = (global as any).payload = { client: null }
}

export const getPayloadClient = async () => {
  if (cached.client) {
    return cached.client
  }

  const config = await configPromise

  const payload = await getPayload({ config })

  cached.client = payload

  return payload
}