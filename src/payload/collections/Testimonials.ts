import type { CollectionConfig } from 'payload'

export const Testimonials: CollectionConfig = {
  slug: 'testimonials',
  labels: {
    singular: 'Отзыв',
    plural: 'Отзывы',
  },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'rating', 'country'],
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
      label: 'Имя клиента',
    },
    {
      name: 'country',
      type: 'text',
      required: true,
      label: 'Город / Страна',
    },
    {
      name: 'rating',
      type: 'number',
      min: 1,
      max: 5,
      defaultValue: 4.5,
      label: 'Рейтинг (звёзды)',
    },
    {
      name: 'avatar',
      type: 'upload',
      relationTo: 'media',
      required: true,
      label: 'Аватар (картинка профиля)',
    },
    {
      name: 'text',
      type: 'textarea',
      required: true,
      label: 'Текст отзыва',
    },
  ],
}