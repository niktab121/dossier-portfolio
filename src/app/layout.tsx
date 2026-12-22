import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Newsreader } from "next/font/google";
import Sidebar from "@/components/Sidebar";
import Footer from "@/components/Footer";
import TerrainBackgroundLoader from "@/components/TerrainBackgroundLoader";
import { siteConfig } from "@/config";
import "./globals.css";
import "katex/dist/katex.min.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

const newsreader = Newsreader({
  variable: "--font-serif",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.author.name, url: siteConfig.url }],
  creator: siteConfig.author.name,
  keywords: siteConfig.seo.keywords,
  alternates: {
    canonical: "/",
    ...(siteConfig.features.rss && {
      types: {
        "application/rss+xml": "/rss.xml",
      },
    }),
  },
  openGraph: {
    type: "website",
    locale: siteConfig.seo.locale,
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
  },
  twitter: {
    card: siteConfig.seo.twitterCard,
    title: siteConfig.title,
    description: siteConfig.description,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      // suppressHydrationWarning because the inline script below toggles the
      // theme class before React hydrates.
      lang={siteConfig.lang}
      className={`${inter.variable} ${jetbrainsMono.variable} ${newsreader.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <meta name="color-scheme" content="light dark" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  const theme = localStorage.getItem('theme');
                  const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
                  if (theme === 'light' || (!theme && prefersLight)) {
                    document.documentElement.classList.add('light');
                  } else {
                    document.documentElement.classList.remove('light');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-full bg-background text-foreground transition-colors duration-300">
        <div className="grid-bg min-h-screen w-full flex flex-col md:flex-row relative">
          {siteConfig.features.terrainBackground && <TerrainBackgroundLoader />}
          <div className="glow-overlay absolute inset-0 pointer-events-none z-0" />

          {/* Lateral navigation */}
          <Sidebar />

          {/* Main content area */}
          <div className="flex-1 flex flex-col z-10 relative md:ml-64 min-h-screen">
            <main className="flex-grow flex flex-col relative">
              {children}
            </main>
            <Footer />
          </div>
        </div>
      </body>
    </html>
  );
}
