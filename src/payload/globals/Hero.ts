import type { GlobalConfig } from 'payload'

export const Hero: GlobalConfig = {
  slug: 'hero',
  label: 'Hero Section',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
      defaultValue: 'Want anything to be easy with LaslesVPN.',
      label: 'Главный заголовок',
    },
    {
      name: 'highlightedPart',
      type: 'text',
      defaultValue: 'LaslesVPN',
      label: 'Выделенная часть (красным)',
    },
    {
      name: 'subtitle',
      type: 'textarea',
      required: true,
      defaultValue:
        'Provide a network for all your needs with ease and fun using LaslesVPN discover interesting features from us.',
      label: 'Подзаголовок',
    },
    {
      name: 'ctaText',
      type: 'text',
      required: true,
      defaultValue: 'Get Started',
      label: 'Текст кнопки CTA',
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media', 
      required: true,
      label: 'Иллюстрация справа',
    },
    {
      name: 'stats',
      type: 'array',
      label: 'Блок статистики',
      minRows: 3,
      maxRows: 3,
      fields: [
        {
          name: 'iconImage',
          type: 'upload',
          relationTo: 'media',
          label: 'Иконка (изображение)',
          required: false,
          admin: {
            description: 'Рекомендуемый размер: 60×60 px, PNG с прозрачным фоном',
          },
        },
        {
          name: 'value',
          type: 'text',
          defaultValue: '90+',
        },
        {
          name: 'label',
          type: 'text',
          defaultValue: 'Users',
        },
      ],
    },
  ],
}