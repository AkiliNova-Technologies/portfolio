import Link from "next/link";
import { draftMode } from "next/headers";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Clock,
  Briefcase,
  User,
  Calendar,
  CheckCircle2,
  Layers,
} from "lucide-react";
import { getProjectBySlug, getRelatedProjects, getBlogPosts } from "@/lib/queries";
import { FadeIn } from "@/components/FadeIn";
import { SectionLabel } from "@/components/SectionLabel";
import { Tag } from "@/components/Tag";
import { Footer, Navbar } from "@/components";
import { RefreshRouteOnSave } from "@/components/RefreshRouteOnSave";

export const revalidate = 60;

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { isEnabled: isDraftMode } = await draftMode();
  const project = await getProjectBySlug(slug, isDraftMode);

  if (!project) {
    notFound();
  }

  const [relatedProjects, allBlogPosts] = await Promise.all([
    getRelatedProjects(project.slug, 2),
    getBlogPosts(),
  ]);
  const relatedBlogPosts = allBlogPosts.filter((post) =>
    project.relatedBlogPosts.includes(post.slug)
  );

  return (
    <>
     {isDraftMode && <RefreshRouteOnSave />}
      <Navbar />

      {/* ═══════════ Hero Header ═══════════ */}
      <section className="relative pt-36 pb-16 px-6 bg-surface-bg overflow-hidden">
        <div
          className="absolute -top-48 -right-48 w-[500px] h-[500px] rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(232,81,26,0.1) 0%, transparent 70%)",
            filter: "blur(80px)",
          }}
        />

        <div className="max-w-[1000px] mx-auto relative z-10">
          <FadeIn>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-content-secondary hover:text-brand-orange transition-colors mb-10 group text-sm font-medium"
            >
              <ArrowLeft
                size={16}
                className="group-hover:-translate-x-1 transition-transform"
              />
              Back to Projects
            </Link>

            <div className="flex items-center gap-3 mb-5">
              <Tag>{project.category}</Tag>
              <span className="text-sm text-content-muted font-medium">
                {project.year}
              </span>
            </div>

            <h1 className="text-4xl lg:text-5xl font-extrabold tracking-tighter mb-8 leading-[1.1]">
              {project.title}
            </h1>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 py-6 border-y border-black/[0.08]">
              {project.client && (
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-brand-orange-tint flex items-center justify-center">
                    <Briefcase size={18} className="text-brand-orange" />
                  </div>
                  <div>
                    <div className="text-xs text-content-muted uppercase tracking-wider font-medium">
                      Client
                    </div>
                    <div className="font-semibold text-sm">{project.client}</div>
                  </div>
                </div>
              )}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-brand-orange-tint flex items-center justify-center">
                  <User size={18} className="text-brand-orange" />
                </div>
                <div>
                  <div className="text-xs text-content-muted uppercase tracking-wider font-medium">
                    My Role
                  </div>
                  <div className="font-semibold text-sm">{project.role}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-brand-orange-tint flex items-center justify-center">
                  <Calendar size={18} className="text-brand-orange" />
                </div>
                <div>
                  <div className="text-xs text-content-muted uppercase tracking-wider font-medium">
                    Duration
                  </div>
                  <div className="font-semibold text-sm">{project.duration}</div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ═══════════ Project Image ═══════════ */}
      <section className="px-6 -mt-2">
        <div className="max-w-[1000px] mx-auto">
          <FadeIn delay={0.1}>
            <div className="relative h-[380px] rounded-[24px] bg-surface-dark overflow-hidden border border-black/[0.08]">
              {project.images.main ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={project.images.main}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
              ) : (
                <>
                  <div
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full pointer-events-none"
                    style={{
                      background:
                        "radial-gradient(circle, rgba(232,81,26,0.1) 0%, transparent 70%)",
                    }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-brand-orange/[0.12] flex items-center justify-center border border-brand-orange/[0.15]">
                        <Layers size={32} className="text-brand-orange" />
                      </div>
                      <p className="text-white/30 text-sm font-medium">
                        Project Preview
                      </p>
                      <p className="text-white/20 text-xs mt-1">{project.title}</p>
                    </div>
                  </div>
                </>
              )}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ═══════════ Overview ═══════════ */}
      <section className="py-20 px-6">
        <div className="max-w-[800px] mx-auto">
          <FadeIn>
            <SectionLabel>Overview</SectionLabel>
            <p className="text-lg text-content-secondary leading-[1.85] mb-12">
              {project.longDescription}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-16">
              <div className="p-7 bg-surface-bg rounded-[20px] border border-black/[0.08] transition-all duration-400 hover:-translate-y-1 hover:shadow-lg">
                <div className="w-10 h-10 rounded-xl bg-brand-orange-tint flex items-center justify-center mb-4">
                  <span className="text-brand-orange font-bold text-sm">?</span>
                </div>
                <h3 className="text-lg font-bold mb-3">The Challenge</h3>
                <p className="text-content-secondary text-[15px] leading-relaxed">
                  {project.challenge}
                </p>
              </div>

              <div className="p-7 bg-surface-dark rounded-[20px] transition-all duration-400 hover:-translate-y-1 hover:shadow-lg">
                <div className="w-10 h-10 rounded-xl bg-brand-orange/[0.12] flex items-center justify-center mb-4">
                  <CheckCircle2 size={18} className="text-brand-orange" />
                </div>
                <h3 className="text-lg font-bold mb-3 text-content-light">
                  The Solution
                </h3>
                <p className="text-white/[0.55] text-[15px] leading-relaxed">
                  {project.solution}
                </p>
              </div>
            </div>

            <div className="mb-16">
              <h3 className="text-2xl font-extrabold tracking-tight mb-6">
                Key Features
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {project.features.map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 px-5 py-3.5 rounded-xl bg-surface-bg border border-black/[0.06] transition-all duration-300 hover:border-brand-orange/20"
                  >
                    <CheckCircle2
                      size={16}
                      className="text-brand-orange flex-shrink-0"
                    />
                    <span className="text-sm text-content-secondary font-medium">
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mb-16">
              <h3 className="text-2xl font-extrabold tracking-tight mb-6">
                Key Results
              </h3>
              <div className="flex flex-col gap-2">
                {project.results.map((result, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-5 p-5 bg-surface-bg rounded-xl border border-black/[0.08] transition-all duration-300 hover:border-brand-orange/20"
                  >
                    <span className="text-sm font-bold text-brand-orange min-w-[28px]">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="text-content-secondary text-[15px] leading-relaxed">
                      {result}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mb-16">
              <h3 className="text-2xl font-extrabold tracking-tight mb-8">
                Tech Stack
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  { label: "Frontend", items: project.techStack.frontend },
                  { label: "Backend", items: project.techStack.backend },
                  { label: "Database", items: project.techStack.database },
                  {
                    label: "DevOps & Infrastructure",
                    items: project.techStack.devops,
                  },
                ].map((group) => (
                  <div key={group.label}>
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-5 h-0.5 bg-brand-orange rounded-sm" />
                      <span className="text-xs font-semibold text-content-muted uppercase tracking-wider">
                        {group.label}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {group.items.map((tech) => (
                        <Tag key={tech}>{tech}</Tag>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ═══════════ Related Projects ═══════════ */}
      {relatedProjects.length > 0 && (
        <section className="py-20 px-6 bg-surface-bg-alt">
          <div className="max-w-[1200px] mx-auto">
            <FadeIn>
              <SectionLabel>Explore More</SectionLabel>
              <h2 className="text-3xl lg:text-4xl font-extrabold tracking-tighter mb-10">
                Similar{" "}
                <span className="font-display italic text-brand-orange font-semibold">
                  Projects
                </span>
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {relatedProjects.map((relatedProject) => (
                  <Link
                    key={relatedProject.slug}
                    href={`/projects/${relatedProject.slug}`}
                    className="block group"
                  >
                    <div className="p-7 rounded-[20px] bg-white border border-black/[0.08] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:shadow-lg">
                      <h3 className="text-xl font-bold mb-2.5 group-hover:text-brand-orange transition-colors duration-300">
                        {relatedProject.title}
                      </h3>
                      <p className="text-content-secondary mb-5 line-clamp-2 text-sm leading-relaxed">
                        {relatedProject.desc}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {relatedProject.tags.slice(0, 3).map((tag) => (
                          <Tag key={tag}>{tag}</Tag>
                        ))}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </FadeIn>
          </div>
        </section>
      )}

      {/* ═══════════ Related Blog Posts ═══════════ */}
      {relatedBlogPosts.length > 0 && (
        <section className="py-20 px-6 bg-surface-bg">
          <div className="max-w-[1200px] mx-auto">
            <FadeIn>
              <SectionLabel>Read More</SectionLabel>
              <h2 className="text-3xl lg:text-4xl font-extrabold tracking-tighter mb-10">
                Related{" "}
                <span className="font-display italic text-brand-orange font-semibold">
                  Articles
                </span>
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {relatedBlogPosts.map((post) => (
                  <Link
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    className="block group"
                  >
                    <div className="p-7 rounded-[20px] bg-white border border-black/[0.08] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1.5 hover:shadow-lg">
                      <div className="flex items-center gap-3 mb-3">
                        <Tag>{post.category}</Tag>
                        <span className="flex items-center gap-1 text-xs text-content-muted">
                          <Clock size={12} />
                          {post.readTime}
                        </span>
                      </div>
                      <h3 className="text-lg font-bold mb-2 group-hover:text-brand-orange transition-colors duration-300">
                        {post.title}
                      </h3>
                      <p className="text-sm text-content-secondary mb-4 line-clamp-2 leading-relaxed">
                        {post.excerpt}
                      </p>
                      <span className="flex items-center gap-1.5 text-brand-orange text-sm font-semibold">
                        Read Article{" "}
                        <ArrowUpRight
                          size={14}
                          className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                        />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </FadeIn>
          </div>
        </section>
      )}

      {/* ═══════════ CTA ═══════════ */}
      <section className="py-24 px-6 bg-surface-dark">
        <div className="max-w-[800px] mx-auto text-center">
          <FadeIn>
            <h2 className="text-3xl lg:text-4xl font-extrabold tracking-tighter mb-5 text-content-light">
              Interested in a{" "}
              <span className="font-display italic text-brand-orange font-semibold">
                similar project?
              </span>
            </h2>
            <p className="text-white/[0.5] mb-10 max-w-lg mx-auto leading-relaxed">
              Let&apos;s discuss how we can build something great together.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-brand-orange text-white rounded-full text-[15px] font-semibold hover:bg-brand-orange-light transition-all duration-300 hover:-translate-y-0.5 shadow-[0_4px_20px_rgba(232,81,26,0.25)] hover:shadow-[0_8px_30px_rgba(232,81,26,0.35)]"
            >
              Start a Conversation <ArrowRight size={18} />
            </Link>
          </FadeIn>
        </div>
      </section>

      <Footer />
    </>
  );
}
