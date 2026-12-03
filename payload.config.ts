import sharp from 'sharp'
import { buildConfig } from 'payload'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'

import { Users } from './src/collections/Users'
import { Media } from './src/collections/Media'
import { Projects } from './src/collections/Projects'
import { BlogPosts } from './src/collections/BlogPosts'
import { generatePreviewPath } from './src/lib/generatePreviewPath'

export default buildConfig({
  admin: {
    user: Users.slug,
    livePreview: {
      collections: ['projects', 'blog-posts'],
      url: ({ data, collectionConfig }) => {
        if (!collectionConfig) return ''
        return generatePreviewPath({
          collection: collectionConfig.slug as 'projects' | 'blog-posts',
          slug: typeof data?.slug === 'string' ? data.slug : '',
        })
      },
      breakpoints: [
        { label: 'Mobile', name: 'mobile', width: 375, height: 667 },
        { label: 'Tablet', name: 'tablet', width: 768, height: 1024 },
      ],
    },
  },

  collections: [Users, Media, Projects, BlogPosts],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',

  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL || '',
      ssl: { rejectUnauthorized: false },
    },
    idType: 'uuid',
  }),

  sharp,
})