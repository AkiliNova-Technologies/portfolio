import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getProjects } from "@/lib/queries";
import { FadeIn } from "@/components/FadeIn";
import { SectionLabel } from "@/components/SectionLabel";
import { ProjectsGrid } from "@/components/ProjectsGrid";
import { Footer, Navbar } from "@/components";

// Revalidate this page's data every 60s so admin edits show up without a full redeploy.
// Swap this out for on-demand revalidation via a Payload afterChange hook later if you want instant updates.
export const revalidate = 60;

export default async function ProjectsPage() {
  const projects = await getProjects();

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
            <SectionLabel>Portfolio</SectionLabel>
            <h1 className="text-5xl lg:text-6xl font-extrabold tracking-tighter mb-5">
              Featured{" "}
              <span className="font-display italic text-brand-orange font-semibold">
                Projects
              </span>
            </h1>
            <p className="text-lg text-content-secondary max-w-2xl leading-relaxed">
              Real-world applications I&apos;ve built — from e-commerce
              platforms to IoT systems. Each project solved specific problems and
              delivered measurable results.
            </p>
          </FadeIn>
        </div>
      </section>

      <ProjectsGrid projects={projects} />

      {/* ═══════════ CTA ═══════════ */}
      <section className="py-24 px-6 bg-surface-dark">
        <div className="max-w-[800px] mx-auto text-center">
          <FadeIn>
            <h2 className="text-3xl lg:text-4xl font-extrabold tracking-tighter mb-5 text-content-light">
              Have a{" "}
              <span className="font-display italic text-brand-orange font-semibold">
                project
              </span>{" "}
              in mind?
            </h2>
            <p className="text-white/[0.5] mb-10 max-w-lg mx-auto leading-relaxed">
              I&apos;m always interested in hearing about new challenges and
              opportunities to build scalable software solutions.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-brand-orange text-white rounded-full text-[15px] font-semibold hover:bg-brand-orange-light transition-all duration-300 hover:-translate-y-0.5 shadow-[0_4px_20px_rgba(232,81,26,0.25)] hover:shadow-[0_8px_30px_rgba(232,81,26,0.35)]"
            >
              Let&apos;s Work Together <ArrowRight size={18} />
            </Link>
          </FadeIn>
        </div>
      </section>

      <Footer />
    </>
  );
}
