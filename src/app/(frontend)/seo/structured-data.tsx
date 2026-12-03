import Script from "next/script";

export default function StructuredData() {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": "https://albertwatbin.vercel.app/#person",

    name: "Albert Watbin",
    url: "https://albertwatbin.vercel.app/",
    image: {
      "@type": "ImageObject",
      url: "https://albertwatbin.vercel.app/og-image.png",
    },

    jobTitle: "Software Engineer & Technology Founder",

    description:
      "Software engineer and technology founder building scalable web platforms, business systems, AI-powered automation, and digital products.",

    sameAs: [
      "https://github.com/albert2Moon",
      "https://www.linkedin.com/in/albert-watbin-968282272",
    ],

    knowsAbout: [
      "Software Engineering",
      "Full Stack Development",
      "Web Application Development",
      "Platform Engineering",
      "Backend Engineering",
      "API Architecture",
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "Prisma ORM",
      "Docker",
      "AI Automation",
      "AI Agents",
      "Workflow Automation",
      "Content Management Systems",
      "Business Software",
      "SaaS",
      "Dashboard Systems",
      "Digital Platforms",
    ],

    hasOccupation: {
      "@type": "Occupation",
      name: "Software Engineer",
      occupationLocation: {
        "@type": "Country",
        name: "Uganda",
      },
      skills:
        "Full-stack development, backend engineering, platform engineering, AI automation, SaaS development",
    },
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://albertwatbin.vercel.app/#website",

    name: "Albert Watbin",
    alternateName: "Albert Watbin — Software Engineer & Technology Founder",

    url: "https://albertwatbin.vercel.app/",

    description:
      "The personal portfolio of Albert Watbin, a software engineer and technology founder building web platforms, business systems, AI automation, and digital products.",

    publisher: {
      "@id": "https://albertwatbin.vercel.app/#person",
    },

    creator: {
      "@id": "https://albertwatbin.vercel.app/#person",
    },

    inLanguage: "en",
  };

  const profilePageSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    "@id": "https://albertwatbin.vercel.app/#profile",

    url: "https://albertwatbin.vercel.app/",

    name: "Albert Watbin — Software Engineer & Technology Founder",

    description:
      "Portfolio and professional profile of Albert Watbin, a software engineer building scalable platforms, business systems, AI automation, and digital products.",

    mainEntity: {
      "@id": "https://albertwatbin.vercel.app/#person",
    },

    isPartOf: {
      "@id": "https://albertwatbin.vercel.app/#website",
    },

    inLanguage: "en",
  };

  return (
    <>
      <Script
        id="person-schema"
        type="application/ld+json"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personSchema),
        }}
      />

      <Script
        id="website-schema"
        type="application/ld+json"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteSchema),
        }}
      />

      <Script
        id="profile-page-schema"
        type="application/ld+json"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(profilePageSchema),
        }}
      />
    </>
  );
}