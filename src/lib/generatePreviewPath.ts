type Props = {
  collection: 'projects' | 'blog-posts'
  slug: string
}

export const generatePreviewPath = ({ collection, slug }: Props) => {
  const path = collection === 'projects' ? `/projects/${slug}` : `/blog/${slug}`

  const params = new URLSearchParams({
    slug,
    collection,
    path,
    previewSecret: process.env.PREVIEW_SECRET || '',
  })

  return `/preview?${params.toString()}`
}