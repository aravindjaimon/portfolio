import type { Metadata, Viewport } from "next";
import { Funnel_Display, Funnel_Sans, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { siteConfig } from "@/lib/config";
import { personalInfo } from "@/lib/data";
import Header from "@/components/sections/header";
import Footer from "@/components/sections/footer";
import "./globals.css";

const funnelDisplay = Funnel_Display({
  subsets: ["latin"],
  variable: "--font-funnel-display",
  display: "swap",
});

const funnelSans = Funnel_Sans({
  subsets: ["latin"],
  variable: "--font-funnel-sans",
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const { baseUrl } = siteConfig;

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: "Aravind Jaimon | Lead Software Engineer",
  description:
    "I was engineer number one at RaftLabs. Now there are thirty of us, and more than a million people have used things I built.",
  keywords: [
    "Aravind Jaimon",
    "Software Engineer",
    "RaftLabs",
    "React",
    "Node.js",
    "TypeScript",
    "Full Stack Developer",
    "Technical Lead",
  ],
  authors: [{ name: "Aravind Jaimon", url: baseUrl }],
  creator: "Aravind Jaimon",
  openGraph: {
    title: "Aravind Jaimon | Lead Software Engineer",
    description:
      "I was engineer number one at RaftLabs. Now there are thirty of us, and more than a million people have used things I built.",
    url: baseUrl,
    siteName: "Aravind Jaimon",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aravind Jaimon | Lead Software Engineer",
    description:
      "I was engineer number one at RaftLabs. Now there are thirty of us, and more than a million people have used things I built.",
  },
  icons: {
    icon: [{ url: "/icon", sizes: "32x32", type: "image/png" }],
    apple: [{ url: "/apple-icon", sizes: "180x180", type: "image/png" }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: baseUrl,
  },
};

export const viewport: Viewport = {
  themeColor: "#eef2f5",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Aravind Jaimon",
  url: baseUrl,
  jobTitle: "Lead Software Engineer",
  worksFor: {
    "@type": "Organization",
    name: "RaftLabs",
  },
  sameAs: [
    "https://github.com/aravindjaimon",
    "https://linkedin.com/in/aravindjaimon",
  ],
  knowsAbout: [
    "React",
    "Node.js",
    "TypeScript",
    "Full Stack Development",
    "Technical Leadership",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${funnelDisplay.variable} ${funnelSans.variable} ${jetBrainsMono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:bg-foreground focus:text-background focus:rounded-full"
        >
          Skip to content
        </a>
        <Header />
        {children}
        <Footer profile={personalInfo} />
        <Analytics />
      </body>
    </html>
  );
}
