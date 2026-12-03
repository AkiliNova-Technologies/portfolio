import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getBlogPosts } from "@/lib/queries";
import { FadeIn } from "@/components/FadeIn";
import { SectionLabel } from "@/components/SectionLabel";
import { BlogGrid } from "@/components/BlogGrid";
import { Footer, Navbar } from "@/components";

export const revalidate = 60;

export default async function BlogPage() {
  const posts = await getBlogPosts();

  return (
    <>
      <Navbar />

      {/* ═══════════ Hero Header ═══════════ */}
      <section className="relative pt-36 pb-20 px-6 bg-surface-bg overflow-hidden">
        <div
          className="absolute -top-48 -right-48 w-[500px] h-[500px] rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(232,81,26,0.12) 0%, transparent 70%)",
            filter: "blur(80px)",
          }}
        />
        <div
          className="absolute -bottom-32 -left-32 w-[350px] h-[350px] rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(232,81,26,0.06) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />

        <div className="max-w-[1200px] mx-auto relative z-10">
          <FadeIn>
            <SectionLabel>Insights &amp; Articles</SectionLabel>
            <h1 className="text-5xl lg:text-6xl font-extrabold tracking-tighter mb-5">
              From My{" "}
              <span className="font-display italic text-brand-orange font-semibold">
                Blog
              </span>
            </h1>
            <p className="text-lg text-content-secondary max-w-2xl leading-relaxed">
              Thoughts, insights, and experiences from my journey in software
              engineering. I write about architecture, platform engineering, and
              building scalable systems.
            </p>
          </FadeIn>
        </div>
      </section>

      <BlogGrid posts={posts} />

      {/* ═══════════ CTA ═══════════ */}
      <section className="py-24 px-6 bg-surface-dark">
        <div className="max-w-[800px] mx-auto text-center">
          <FadeIn>
            <h2 className="text-3xl lg:text-4xl font-extrabold tracking-tighter mb-5 text-content-light">
              Want to discuss{" "}
              <span className="font-display italic text-brand-orange font-semibold">
                scalable systems?
              </span>
            </h2>
            <p className="text-white/[0.5] mb-10 max-w-lg mx-auto leading-relaxed">
              I&apos;m always open to discussing software architecture, platform
              engineering, or potential collaborations.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-brand-orange text-white rounded-full text-[15px] font-semibold hover:bg-brand-orange-light transition-all duration-300 hover:-translate-y-0.5 shadow-[0_4px_20px_rgba(232,81,26,0.25)] hover:shadow-[0_8px_30px_rgba(232,81,26,0.35)]"
            >
              Let&apos;s Talk <ArrowRight size={18} />
            </Link>
          </FadeIn>
        </div>
      </section>

      <Footer />
    </>
  );
}
