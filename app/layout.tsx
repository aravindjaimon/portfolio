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
  title: "Aravind Jaimon | Senior Software Engineer",
  description: personalInfo.tagline,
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
    title: "Aravind Jaimon | Senior Software Engineer",
    description: personalInfo.tagline,
    url: baseUrl,
    siteName: "Aravind Jaimon",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aravind Jaimon | Senior Software Engineer",
    description: personalInfo.tagline,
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
  themeColor: "#faf9f3",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Aravind Jaimon",
  url: baseUrl,
  jobTitle: "Senior Software Engineer",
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

// Install once for the document, including fragment traversals before hydration.
// WebKit can restore the old scroll offset after a disclosure above the target
// has expanded. Never toggle details or change the browser's history policy.
const disclosureHistory = `
  window.addEventListener("hashchange", (event) => {
    const selector = "#work details[open] > :is(#skills, a[id])";
    const target = document.querySelector(selector + ":target");
    if (!target || event.newURL !== location.href) return;

    // Chromium can leave focus on the previous fragment on Forward.
    // Never take focus from a summary or another user-selected control.
    const active = document.activeElement;
    if (active !== target) {
      if (!active?.matches(selector) || new URL(event.oldURL).hash !== "#" + active.id) return;
      target.focus({ preventScroll: true });
    }

    // On small screens the list itself may be taller than the viewport.
    // In that case keep at least its first group in view.
    const rect = target.getBoundingClientRect();
    const bottom = rect.height > innerHeight
      ? target.firstElementChild.getBoundingClientRect().bottom
      : rect.bottom;
    if (rect.top < -1 || bottom > innerHeight + 1) {
      target.scrollIntoView({ block: "start", behavior: "instant" });
    }
  });
`;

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
          id="disclosure-history"
          dangerouslySetInnerHTML={{ __html: disclosureHistory }}
        />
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
