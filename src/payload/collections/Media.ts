import type { CollectionConfig } from 'payload'

export const Media: CollectionConfig = {
  slug: 'media',
  access: {
    read: () => true,         
    create: ({ req }) => !!req.user,  
    update: ({ req }) => !!req.user,
    delete: ({ req }) => !!req.user,
  },
  upload: {
    staticDir: 'media',                  
                                 
    adminThumbnail: 'thumbnail', 
    mimeTypes: ['image/*'],   
    imageSizes: [
      {
        name: 'thumbnail',
        width: 400,
        height: 300,
        crop: 'center',        
      },
      {
        name: 'card',
        width: 768,
        height: 500,
        crop: 'center',
      },
    ],
  },
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
      label: 'Alt текст (для SEO и доступности)',
    },
  ],
}