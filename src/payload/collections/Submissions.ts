import type { CollectionConfig } from 'payload'

export const Submissions: CollectionConfig = {
  slug: 'submissions',
  labels: {
    singular: 'Заявка',
    plural: 'Заявки',
  },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'phone', 'plan', 'createdAt'],
  },
  access: {
    read: ({ req: { user } }) => !!user,   
    create: () => true,                    
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      name: 'phone',
      type: 'text',
      required: true,
    },
    {
      name: 'message',
      type: 'textarea',
    },
    {
      name: 'plan',
      type: 'text',
      label: 'Выбранный тариф',
    },
    {
      name: 'createdAt',
      type: 'date',
      admin: { readOnly: true },
    },
  ],
}