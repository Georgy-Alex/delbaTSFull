import type { GlobalConfig } from 'payload'

export const Header: GlobalConfig = {
  slug: 'header',
  label: 'Header',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'logoImage',
      type: 'upload',
      relationTo: 'media',
      label: 'Логотип (изображение)',
      admin: {
        description: 'Рекомендуемый размер: 160×40 px. Формат PNG или SVG с прозрачным фоном.',
      },
    },
    {
      name: 'logoText',
      type: 'text',
      required: true,
      defaultValue: 'LaslesVPN',
    },
    {
      name: 'navLinks',
      type: 'array',
      label: 'Меню навигации',
      minRows: 1,
      maxRows: 8,
      fields: [
        {
          name: 'label',
          type: 'text',
          required: true,
        },
        {
          name: 'url',
          type: 'text',
          required: true,
          defaultValue: '#',
        },
      ],
      defaultValue: [
        { label: 'About', url: '#about' },
        { label: 'Features', url: '#features' },
        { label: 'Pricing', url: '#pricing' },
        { label: 'Testimonials', url: '#testimonials' },
        { label: 'Help', url: '#help' },
      ],
    },
    {
      name: 'signInText',
      type: 'text',
      defaultValue: 'Sign In',
    },
    {
      name: 'signUpText',
      type: 'text',
      defaultValue: 'Sign Up',
    },
  ],
}