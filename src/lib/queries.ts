import { getPayloadClient } from './payload'

// ── Normalized frontend types (mirrors your original lib/data.ts shapes) ──

export interface NormalizedProject {
  slug: string
  title: string
  desc: string
  longDescription: string
  challenge: string
  solution: string
  results: string[]
  tags: string[]
  iconName: string
  category: string
  year: string
  client?: string
  role: string
  duration: string
  features: string[]
  techStack: {
    frontend: string[]
    backend: string[]
    database: string[]
    devops: string[]
  }
  links?: { live?: string; github?: string; caseStudy?: string }
  images: { main?: string; gallery: string[] }
  relatedBlogPosts: string[] // slugs
}

export interface NormalizedBlogPost {
  slug: string
  title: string
  excerpt: string
  content: unknown // Lexical JSON — rendered with <RichText /> in BlogContent.tsx
  date: string
  readTime: string
  category: string
  tags: string[]
  image?: string
  author: { name: string; role: string }
  relatedProjects: string[] // slugs
}

// ── Helpers ──

const arrToStrings = (arr?: { value: string }[] | null) =>
  (arr ?? []).map((item) => item.value)

const mediaUrl = (media: unknown): string | undefined => {
  if (media && typeof media === 'object' && 'url' in media) {
    return (media as { url?: string }).url ?? undefined
  }
  return undefined
}

// relationTo fields resolve to full docs at depth >= 1, or just IDs at depth 0.
const relatedSlugs = (rel: unknown): string[] => {
  if (!Array.isArray(rel)) return []
  return rel
    .map((item) => (typeof item === 'object' && item && 'slug' in item ? (item as { slug: string }).slug : null))
    .filter((slug): slug is string => Boolean(slug))
}

function normalizeProject(doc: any): NormalizedProject {
  return {
    slug: doc.slug,
    title: doc.title,
    desc: doc.desc,
    longDescription: doc.longDescription,
    challenge: doc.challenge,
    solution: doc.solution,
    results: arrToStrings(doc.results),
    tags: arrToStrings(doc.tags),
    iconName: doc.iconName,
    category: doc.category,
    year: doc.year,
    client: doc.client ?? undefined,
    role: doc.role,
    duration: doc.duration,
    features: arrToStrings(doc.features),
    techStack: {
      frontend: arrToStrings(doc.techStack?.frontend),
      backend: arrToStrings(doc.techStack?.backend),
      database: arrToStrings(doc.techStack?.database),
      devops: arrToStrings(doc.techStack?.devops),
    },
    links: doc.links ?? undefined,
    images: {
      main: mediaUrl(doc.images?.main),
      gallery: (doc.images?.gallery ?? []).map((g: any) => mediaUrl(g.image)).filter(Boolean),
    },
    relatedBlogPosts: relatedSlugs(doc.relatedBlogPosts),
  }
}

function normalizeBlogPost(doc: any): NormalizedBlogPost {
  return {
    slug: doc.slug,
    title: doc.title,
    excerpt: doc.excerpt,
    content: doc.content,
    date: doc.date,
    readTime: doc.readTime,
    category: doc.category,
    tags: arrToStrings(doc.tags),
    image: mediaUrl(doc.image),
    author: doc.author,
    relatedProjects: relatedSlugs(doc.relatedProjects),
  }
}

// ── Public query functions ──

export async function getProjects(): Promise<NormalizedProject[]> {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'projects',
    depth: 2, // resolves relatedBlogPosts + media relations
    limit: 100,
    sort: '-year',
    draft: false,
  })
  return docs.map(normalizeProject)
}

export async function getProjectBySlug(slug: string, draft = false): Promise<NormalizedProject | null> {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'projects',
    depth: 2,
    where: { slug: { equals: slug } },
    limit: 1,
    draft,
    overrideAccess: draft,
  })
  return docs[0] ? normalizeProject(docs[0]) : null
}

export async function getRelatedProjects(currentSlug: string, limit = 3): Promise<NormalizedProject[]> {
  const all = await getProjects()
  const current = all.find((p) => p.slug === currentSlug)
  if (!current) return []
  return all
    .filter((p) => p.slug !== currentSlug)
    .filter((p) => p.category === current.category || p.tags.some((t) => current.tags.includes(t)))
    .slice(0, limit)
}

export async function getBlogPosts(): Promise<NormalizedBlogPost[]> {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'blog-posts',
    depth: 2,
    limit: 100,
    sort: '-date',
    draft: false,
  })
  return docs.map(normalizeBlogPost)
}

export async function getBlogPostBySlug(slug: string, draft = false): Promise<NormalizedBlogPost | null> {
  const payload = await getPayloadClient()
  const { docs } = await payload.find({
    collection: 'blog-posts',
    depth: 2,
    where: { slug: { equals: slug } },
    limit: 1,
    draft,
    overrideAccess: draft,
  })
  return docs[0] ? normalizeBlogPost(docs[0]) : null
}
