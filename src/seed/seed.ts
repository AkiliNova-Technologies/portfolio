/**
 * One-time migration script: reads your existing hardcoded PROJECTS and
 * BLOG_POSTS arrays from src/lib/data.ts and creates matching documents in
 * Payload.
 *
 * Run it with:
 *   npx payload run ./src/seed/seed.ts
 */

import { getPayload } from "payload";
// Import config directly instead of using @payload-config alias
import config from "@payload-config";
import { PROJECTS, BLOG_POSTS, type ContentBlock } from "../lib/data";

console.log('🔍 Debug: Starting script...');
console.log('🔍 Debug: PROJECTS loaded?', Array.isArray(PROJECTS) ? `${PROJECTS.length} items` : 'NOT AN ARRAY');
console.log('🔍 Debug: BLOG_POSTS loaded?', Array.isArray(BLOG_POSTS) ? `${BLOG_POSTS.length} items` : 'NOT AN ARRAY');

const toArrayField = (items: string[]) => items.map((value) => ({ value }));

function buildLexicalDoc(blocks: ContentBlock[]): Record<string, unknown> {
  const children = blocks.map((block) => {
    if (block.type === "heading") {
      return {
        type: "heading",
        tag: "h2",
        children: [
          { type: "text", text: block.content, format: 0, version: 1 },
        ],
        direction: "ltr",
        format: "",
        indent: 0,
        version: 1,
      };
    }

    if (block.type === "list" && block.items) {
      const text = block.items.map((item) => `• ${item}`).join("\n");
      return {
        type: "paragraph",
        children: [{ type: "text", text, format: 0, version: 1 }],
        direction: "ltr",
        format: "",
        indent: 0,
        version: 1,
      };
    }

    if (block.type === "code") {
      return {
        type: "paragraph",
        children: [
          {
            type: "text",
            text: `[${block.language ?? "code"}]\n${block.content}`,
            format: 16,
            version: 1,
          },
        ],
        direction: "ltr",
        format: "",
        indent: 0,
        version: 1,
      };
    }

    return {
      type: "paragraph",
      children: [{ type: "text", text: block.content, format: 0, version: 1 }],
      direction: "ltr",
      format: "",
      indent: 0,
      version: 1,
    };
  });

  return {
    root: {
      type: "root",
      children,
      direction: "ltr",
      format: "",
      indent: 0,
      version: 1,
    },
  };
}

async function run() {
  console.log("🚀 Starting Payload seed...");
  console.log(`📦 Projects: ${PROJECTS.length}`);
  console.log(`📝 Blog posts: ${BLOG_POSTS.length}`);
  console.log("⏳ Initializing Payload...");

  try {
    console.log('🔄 Calling getPayload with config...');
    const startTime = Date.now();
    const payload = await getPayload({ config });
    const endTime = Date.now();
    console.log(`✅ Payload initialized in ${endTime - startTime}ms`);

    const projectIdBySlug = new Map<string, string>();
    const postIdBySlug = new Map<string, string>();

    // ── Pass 1: create projects (without relationships) ──
    console.log('📂 Creating projects...');
    for (const project of PROJECTS) {
      try {
        const existing = await payload.find({
          collection: "projects",
          where: { slug: { equals: project.slug } },
          limit: 1,
        });
        if (existing.docs[0]) {
          projectIdBySlug.set(project.slug, existing.docs[0].id as string);
          payload.logger.info(`Skipping existing project: ${project.slug}`);
          continue;
        }

        const doc = await payload.create({
          collection: "projects",
          data: {
            title: project.title,
            slug: project.slug,
            desc: project.desc,
            longDescription: project.longDescription,
            challenge: project.challenge,
            solution: project.solution,
            results: toArrayField(project.results),
            tags: toArrayField(project.tags),
            iconName: project.iconName,
            category: project.category,
            year: project.year,
            client: project.client,
            role: project.role,
            duration: project.duration,
            features: toArrayField(project.features),
            techStack: {
              frontend: toArrayField(project.techStack.frontend),
              backend: toArrayField(project.techStack.backend),
              database: toArrayField(project.techStack.database),
              devops: toArrayField(project.techStack.devops),
            },
            links: project.links,
          },
        });
        projectIdBySlug.set(project.slug, doc.id as string);
        payload.logger.info(`✅ Created project: ${project.slug}`);
      } catch (error) {
        console.error(`❌ Error creating project ${project.slug}:`, error);
        throw error;
      }
    }

    // ── Pass 2: create blog posts (without relationships) ──
    console.log('📝 Creating blog posts...');
    for (const post of BLOG_POSTS) {
      try {
        const existing = await payload.find({
          collection: "blog-posts",
          where: { slug: { equals: post.slug } },
          limit: 1,
        });
        if (existing.docs[0]) {
          postIdBySlug.set(post.slug, existing.docs[0].id as string);
          payload.logger.info(`Skipping existing post: ${post.slug}`);
          continue;
        }

        const doc = await payload.create({
          collection: "blog-posts",
          data: {
            title: post.title,
            slug: post.slug,
            excerpt: post.excerpt,
            content: buildLexicalDoc(post.blocks) as never,
            date: new Date(post.date).toISOString(),
            category: post.category,
            tags: toArrayField(post.tags),
            author: post.author,
          },
        });
        postIdBySlug.set(post.slug, doc.id as string);
        payload.logger.info(`✅ Created post: ${post.slug}`);
      } catch (error) {
        console.error(`❌ Error creating post ${post.slug}:`, error);
        throw error;
      }
    }

    // ── Pass 3: wire up relationships ──
    console.log('🔗 Setting up relationships...');
    for (const project of PROJECTS) {
      const id = projectIdBySlug.get(project.slug);
      if (!id || !project.relatedBlogPosts?.length) continue;
      const relatedIds = project.relatedBlogPosts
        .map((slug) => postIdBySlug.get(slug))
        .filter(
          (relatedId): relatedId is string => typeof relatedId === "string",
        );
      if (relatedIds.length) {
        await payload.update({
          collection: "projects",
          id,
          data: { relatedBlogPosts: relatedIds },
        });
      }
    }

    for (const post of BLOG_POSTS) {
      const id = postIdBySlug.get(post.slug);
      if (!id || !post.relatedProjects?.length) continue;
      const relatedIds = post.relatedProjects
        .map((slug) => projectIdBySlug.get(slug))
        .filter(
          (relatedId): relatedId is string => typeof relatedId === "string",
        );
      if (relatedIds.length) {
        await payload.update({
          collection: "blog-posts",
          id,
          data: { relatedProjects: relatedIds },
        });
      }
    }

    console.log("✅ Seed complete!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Seed failed:");
    console.error(error);
    if (error instanceof Error) {
      console.error('Message:', error.message);
      console.error('Stack:', error.stack);
    }
    process.exit(1);
  }
}

run();