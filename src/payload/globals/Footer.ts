import type { GlobalConfig } from 'payload'

export const Footer: GlobalConfig = {
  slug: 'footer',
  label: 'Footer',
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
      defaultValue: 'LaslesVPN',
      required: true,
    },
    {
      name: 'description',
      type: 'textarea',
      defaultValue: 'LaslesVPN is a private virtual network that has unique features and has high security.',
      label: 'Описание под логотипом',
    },
    {
      name: 'copyright',
      type: 'text',
      defaultValue: '©2020LaslesVPN',
    },
    {
      name: 'socialLinks',
      type: 'array',
      label: 'Социальные сети',
      minRows: 0,
      fields: [
        {
          name: 'icon',
          type: 'upload',
          relationTo: 'media',
          required: true,
          label: 'Иконка социальной сети',
          admin: {
            description: 'Загрузите изображение иконки (рекомендуемый размер: 32×32 px, PNG/SVG)',
          },
        },
        {
          name: 'url',
          type: 'text',
          required: true,
          label: 'Ссылка',
        },
        {
          name: 'platform',
          type: 'text',
          label: 'Название платформы (для админки и доступности)',
          admin: {
            description: 'Например: Facebook, Twitter, Instagram',
          },
        },
      ],
      defaultValue: [
        { url: '#', platform: 'Facebook' },
        { url: '#', platform: 'Twitter' },
        { url: '#', platform: 'Instagram' },
      ],
    },
    {
      name: 'columns',
      type: 'array',
      label: 'Колонки ссылок',
      minRows: 3,
      maxRows: 3,
      fields: [
        {
          name: 'title',
          type: 'text',
          required: true,
        },
        {
          name: 'links',
          type: 'array',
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
            },
          ],
        },
      ],
      defaultValue: [
        {
          title: 'Product',
          links: [
            { label: 'Download', url: '#' },
            { label: 'Pricing', url: '#' },
            { label: 'Locations', url: '#' },
            { label: 'Server', url: '#' },
            { label: 'Countries', url: '#' },
            { label: 'Blog', url: '#' },
          ],
        },
        {
          title: 'Engage',
          links: [
            { label: 'LaslesVPN ?', url: '#' },
            { label: 'FAQ', url: '#' },
            { label: 'Tutorials', url: '#' },
            { label: 'About Us', url: '#' },
            { label: 'Privacy Policy', url: '#' },
            { label: 'Terms of Service', url: '#' },
          ],
        },
        {
          title: 'Earn Money',
          links: [
            { label: 'Affiliate', url: '#' },
            { label: 'Become Partner', url: '#' },
          ],
        },
      ],
    },
  ],
}