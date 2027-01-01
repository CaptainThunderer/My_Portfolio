import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Bangers, Inter, Space_Grotesk } from "next/font/google";
import { Footer } from "@/components/footer/Footer";
import { Navbar } from "@/components/navigation/Navbar";
import { WebBackgroundCanvas } from "@/components/effects/WebBackgroundCanvas";
import { WebCursor } from "@/components/effects/WebCursor";
import { WebShooterCanvas } from "@/components/effects/WebShooterCanvas";
import { profile } from "@/data/profile";
import { SkillHighlightProvider } from "@/providers/SkillHighlightProvider";
import { ThemeProvider } from "@/providers/ThemeProvider";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const bangers = Bangers({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-bangers",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
const title = `${profile.name} | EARTH-616 Portfolio`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: title, template: "%s | EARTH-616" },
  description: `${profile.positioning}. ${profile.tagline}`,
  keywords: [
    "Sai Phaneendhra Gaddam",
    "EARTH-616",
    "AI Developer",
    "Software Engineer",
    "Data Science",
    "NEUROVERSE",
    "AI Suite",
    "Python",
    "FastAPI",
    "Next.js",
  ],
  authors: [{ name: profile.name, url: profile.links.github || undefined }],
  openGraph: {
    title,
    description: `${profile.positioning}. ${profile.tagline}`,
    type: "website",
    siteName: "EARTH-616",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: profile.tagline,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#101116" },
    { media: "(prefers-color-scheme: light)", color: "#101116" },
  ],
  width: "device-width",
  initialScale: 1,
};

// Runs synchronously before paint to prevent theme & intro hydration flash.
const preHydrationScript = `
(function(){
  try {
    var t = localStorage.getItem('earth616-theme');
    if (t === '616' || t === '42' || t === '1610') {
      document.documentElement.dataset.theme = t;
    } else {
      document.documentElement.dataset.theme = '616';
    }
    var seen = sessionStorage.getItem('earth616-intro');
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!seen && !reduce && window.location.pathname === '/') {
      document.documentElement.dataset.intro = 'pending';
    } else {
      document.documentElement.dataset.intro = 'done';
    }
  } catch (e) {
    document.documentElement.dataset.theme = '616';
    document.documentElement.dataset.intro = 'done';
  }
})();
`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      data-theme="616"
      data-scroll-behavior="smooth"
      className={`${spaceGrotesk.variable} ${inter.variable} ${bangers.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: preHydrationScript }} />
      </head>
      <body className="antialiased selection:bg-(--accent) selection:text-white">
        <ThemeProvider>
          <SkillHighlightProvider>
            <div aria-hidden="true" className="film-grain pointer-events-none fixed inset-0 z-[5] opacity-[0.04]" />
            <WebBackgroundCanvas />
            <a
              href="#main"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:border-2 focus:border-(--accent) focus:bg-(--bg) focus:px-4 focus:py-2 focus:font-bold focus:text-(--fg)"
            >
              Skip to content
            </a>
            <div id="site-shell" className="relative z-10 flex min-h-screen flex-col">
              <Navbar />
              <main id="main" className="flex-1">
                {children}
              </main>
              <Footer />
            </div>
            <WebShooterCanvas />
            <WebCursor />
          </SkillHighlightProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
