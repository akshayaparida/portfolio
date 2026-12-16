import type { Metadata, Viewport } from "next";
import { Eczar, Inter } from "next/font/google";
import "./globals.css";
import "@/styles/search.css";
import StructuredData from "@/components/StructuredData";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { ThemeProvider } from "@/components/ThemeProvider";
import { SearchProvider } from "@/components/SearchContext";
import LazySearchModal from "@/components/LazySearchModal";

const eczar = Eczar({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-eczar",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#fafafa",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://akshayaparida.vercel.app"),
  title: {
    default: "Akshaya Parida",
    template: "%s | Akshaya Parida",
  },
  description:
    "AI Engineer focused on building intelligent systems and open-source tools. Bridging machine learning, software engineering, and real-world problem solving.",
  keywords: [
    "AI Engineer",
    "Portfolio",
    "Next.js",
    "TypeScript",
    "Machine Learning",
    "Web Development",
    "Software Engineer",
    "AI Engineering",
    "Full Stack Developer",
  ],
  authors: [
    { name: "Akshaya Parida", url: "https://github.com/akshayaparida" },
  ],
  creator: "Akshaya Parida",
  publisher: "Akshaya Parida",
  alternates: {
    canonical: "./",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://akshayaparida.vercel.app/",
    title: "Akshaya Parida",
    description:
      "AI Engineer focused on building intelligent systems and open-source tools. Bridging machine learning, software engineering, and real-world problem solving.",
    siteName: "Akshaya Parida Portfolio",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Akshaya Parida Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Akshaya Parida",
    description:
      "AI Engineer focused on building intelligent systems and open-source tools. Bridging machine learning, software engineering, and real-world problem solving.",
    images: ["/og-image.jpg"],
    creator: "@akshaya_parida_",
  },
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Akshaya Parida",
  },
  icons: {
    apple: "/icon-192x192.png",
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
  verification: {
    google: "zuI8RIRSltBbPN6GylhQSxA4mTxjT05V-BQUnwYzIPQ",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme');
                  if (theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
                    document.documentElement.classList.add('dark');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className={`${eczar.variable} ${inter.variable} preload`}>
        <ThemeProvider>
          <SearchProvider>
            <StructuredData />
            {children}
            <LazySearchModal />
          </SearchProvider>
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
        {/* Remove preload class after hydration to re-enable transitions */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.addEventListener('load', function() {
                setTimeout(function() {
                  document.documentElement.classList.remove('preload');
                  document.body.classList.remove('preload');
                }, 0);
              });
              if (location.hostname === 'localhost' || location.hostname === '127.0.0.1') {
                if ('serviceWorker' in navigator) {
                  navigator.serviceWorker.getRegistrations().then(function(regs) {
                    for (var r of regs) { r.unregister(); }
                  });
                }
                if ('caches' in window) {
                  caches.keys().then(function(names) {
                    for (var n of names) { caches.delete(n); }
                  });
                }
              }
            `,
          }}
        />
      </body>
    </html>
  );
}
