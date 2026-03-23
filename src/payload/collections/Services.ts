import type { CollectionConfig } from 'payload'

export const Services: CollectionConfig = {
  slug: 'services',
  labels: {
    singular: 'Тариф (услуга)',
    plural: 'Тарифы',
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'price', 'isPopular'],
  },
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      label: 'Название тарифа',
    },
    {
      name: 'subtitle',
      type: 'text',
      label: 'Подзаголовок (необязательно)',
    },
    {
      name: 'features',
      type: 'array',
      label: 'Список преимуществ',
      minRows: 3,
      maxRows: 8,
      fields: [
        {
          name: 'feature',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'price',
      type: 'text',
      required: true,
      label: 'Цена (например: Free / $9 / mo / $12 / mo)',
    },
    {
      name: 'isPopular',
      type: 'checkbox',
      label: 'Популярный план (красная рамка)',
      defaultValue: false,
    },
    {
      name: 'buttonText',
      type: 'text',
      defaultValue: 'Select',
    },
    {
      name: 'icon',
      type: 'upload',
      relationTo: 'media',
      label: 'Иконка сверху (коробка с конфетти)',
    },
  ],
}