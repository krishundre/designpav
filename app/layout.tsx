import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import MotionProvider from "@/components/MotionProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const SITE_URL = "https://www.designpav.in";
const TITLE = "Web Design & Development Agency in India | DesignPav";
const DESCRIPTION =
  "DesignPav is a creative studio crafting bespoke websites, scalable web applications, and digital brand assets for forward-thinking brands.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s | DesignPav",
  },
  description: DESCRIPTION,
  keywords: [
    "DesignPav",
    "web design",
    "web development",
    "web applications",
    "UI/UX design",
    "brand identity",
    "digital agency",
    "creative studio",
  ],
  authors: [{ name: "Krish Undre", url: "https://krishundre.vercel.app/" }],
  creator: "Krish Undre",
  publisher: "Krish Undre",
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  /* Share images come from app/opengraph-image.tsx. */
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: "DesignPav",
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    creator: "@designpav",
  },
  icons: {
    icon: [{ url: "/DesignPavLogo-02.svg", type: "image/svg+xml" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${inter.variable} h-full`}>
      <body className="min-h-full flex flex-col antialiased">
        {/* Skip to content – accessibility */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[9999] focus:bg-[#A01EF4] focus:text-white focus:px-4 focus:py-2 focus:rounded-lg focus:text-sm focus:font-medium"
        >
          Skip to content
        </a>
        <MotionProvider>{children}</MotionProvider>
        {/* Cookieless page views and real-user Core Web Vitals (production only) */}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
