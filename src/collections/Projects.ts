import { generatePreviewPath } from '@/lib/generatePreviewPath'
import type { CollectionConfig } from 'payload'

// Generates a URL-safe slug from the title if the user leaves the slug field blank
const formatSlug = (val: string) =>
  val
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)+/g, '')

export const Projects: CollectionConfig = {
  slug: 'projects',
  admin: {
  useAsTitle: 'title',
  defaultColumns: ['title', 'category', 'year', 'updatedAt'],
  preview: (doc) =>
    generatePreviewPath({ collection: 'projects', slug: typeof doc?.slug === 'string' ? doc.slug : '' }),
},
  access: {
    read: () => true,
  },
  versions: {
    drafts: true,
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'slug',
      type: 'text',
      unique: true,
      index: true,
      admin: {
        position: 'sidebar',
        description: 'Auto-generated from title if left blank.',
      },
    },
    {
      name: 'desc',
      label: 'Short Description',
      type: 'textarea',
      required: true,
      admin: {
        description: 'Shown on the project card in the grid.',
      },
    },
    {
      name: 'longDescription',
      label: 'Long Description',
      type: 'textarea',
      required: true,
      admin: {
        description: 'Shown in the Overview section of the case study.',
      },
    },
    {
      name: 'challenge',
      type: 'textarea',
      required: true,
    },
    {
      name: 'solution',
      type: 'textarea',
      required: true,
    },
    {
      name: 'results',
      type: 'array',
      labels: { singular: 'Result', plural: 'Results' },
      fields: [{ name: 'value', type: 'text', required: true }],
    },
    {
      name: 'tags',
      type: 'array',
      fields: [{ name: 'value', type: 'text', required: true }],
    },
    {
      name: 'iconName',
      label: 'Icon (lucide-react name)',
      type: 'text',
      required: true,
      admin: {
        description:
          'Must match a key in the iconMap on the frontend, e.g. ShoppingCart, Building2, Monitor.',
      },
    },
    {
      name: 'category',
      type: 'text',
      required: true,
      index: true,
    },
    {
      name: 'year',
      type: 'text',
      required: true,
    },
    {
      name: 'client',
      type: 'text',
    },
    {
      name: 'role',
      type: 'text',
      required: true,
    },
    {
      name: 'duration',
      type: 'text',
      required: true,
    },
    {
      name: 'features',
      type: 'array',
      fields: [{ name: 'value', type: 'text', required: true }],
    },
    {
      name: 'techStack',
      type: 'group',
      fields: [
        {
          name: 'frontend',
          type: 'array',
          fields: [{ name: 'value', type: 'text', required: true }],
        },
        {
          name: 'backend',
          type: 'array',
          fields: [{ name: 'value', type: 'text', required: true }],
        },
        {
          name: 'database',
          type: 'array',
          fields: [{ name: 'value', type: 'text', required: true }],
        },
        {
          name: 'devops',
          type: 'array',
          fields: [{ name: 'value', type: 'text', required: true }],
        },
      ],
    },
    {
      name: 'links',
      type: 'group',
      fields: [
        { name: 'live', type: 'text' },
        { name: 'github', type: 'text' },
        { name: 'caseStudy', type: 'text' },
      ],
    },
    {
      name: 'images',
      type: 'group',
      fields: [
        {
          name: 'main',
          type: 'upload',
          relationTo: 'media',
        },
        {
          name: 'gallery',
          type: 'array',
          fields: [
            {
              name: 'image',
              type: 'upload',
              relationTo: 'media',
              required: true,
            },
          ],
        },
      ],
    },
    {
      name: 'relatedBlogPosts',
      type: 'relationship',
      relationTo: 'blog-posts',
      hasMany: true,
    },
  ],
  hooks: {
    beforeValidate: [
      ({ data }) => {
        if (data && !data.slug && data.title) {
          data.slug = formatSlug(data.title)
        }
        return data
      },
    ],
  },
}
