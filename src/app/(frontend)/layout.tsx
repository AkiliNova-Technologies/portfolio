import type { Metadata } from "next";
import { DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import StructuredData from "./seo/structured-data";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://albertwatbin.vercel.app"),

  title: {
    default:
      "Albert Watbin — Software Engineer & Technology Founder",
    template: "%s | Software Engineer Portfolio",
  },

  description:
    "Albert Watbin is a software engineer and technology founder building scalable web platforms, business systems, SaaS products, and AI-powered automation.",

  keywords: [
    "Albert Watbin",
    "Software Engineer Uganda",
    "Software Engineer Africa",
    "Full Stack Software Engineer",
    "Platform Engineer",
    "Backend Engineer",
    "SaaS Developer",
    "AI Automation",
    "AI Agents",
    "Business Automation",
    "Web Platform Development",
    "Software Development Uganda",
  ],

  authors: [
    {
      name: "Albert Watbin",
      url: "https://albertwatbin.vercel.app/",
    },
  ],
  creator: "Albert Watbin",
  publisher: "Albert Watbin",

  openGraph: {
    title: "Albert Watbin — Software Engineer & Technology Founder",
    description:
      "Building scalable digital platforms, business systems, SaaS products, and AI-powered automation.",
    url: "https://albertwatbin.vercel.app/",
    siteName: "Albert Watbin",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Albert Watbin — Software Engineer & Technology Founder",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Albert Watbin — Software Engineer & Technology Founder",
    description:
      "Building scalable digital platforms, business systems, SaaS products, and AI-powered automation.",
    images: ["/og-image.png"],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  alternates: {
    canonical: "https://albertwatbin.vercel.app",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${dmSans.variable} ${playfair.variable}`}>
      <body className="font-sans bg-surface-bg text-content-primary antialiased">
        <StructuredData />

        <div className="grain-overlay" />
        {children}
      </body>
    </html>
  );
}
