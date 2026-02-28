import type { Metadata } from "next";
import { Manrope, Syne } from "next/font/google";

import "./globals.css";

import { SITE } from "@/lib/constants/site";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.siteUrl),
  title: SITE.siteTitle,
  description: SITE.siteDescription,
  openGraph: {
    title: SITE.siteTitle,
    description: SITE.siteDescription,
    type: "website",
    url: SITE.siteUrl,
    siteName: "Itsan2 Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE.siteTitle,
    description: SITE.siteDescription,
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE.name,
    jobTitle: SITE.role,
    url: SITE.siteUrl,
    sameAs: [SITE.whatsappUrl],
  };

  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${syne.variable} ${manrope.variable} bg-bg text-fg antialiased`}>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      </body>
    </html>
  );
}

