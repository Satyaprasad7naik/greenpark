import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import AppProviders from "@/components/layout/AppProviders";
import PageTransition from "@/components/layout/PageTransition";
import { generateMetadata, generateRestaurantSchema } from "@/lib/utils/seo";
import "./globals.css";

const displayFont = Cormorant_Garamond({
  variable: "--font-display-next",
  subsets: ["latin"],
  weight: ["300", "400", "600"],
  display: "swap",
});

const uiFont = DM_Sans({
  variable: "--font-ui-next",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

const monoFont = JetBrains_Mono({
  variable: "--font-mono-next",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = generateMetadata({
  title: "Green Park",
  description: "Experience a century of Indian dining rooted in nature, stone, and ceremony.",
  path: "/",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://greenpark.com";
  const plausibleDomain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
  const restaurantSchema = generateRestaurantSchema({
    siteUrl,
    name: "Green Park",
    description: "Experience a century of Indian dining rooted in nature, stone, and ceremony.",
  });

  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className={`${displayFont.variable} ${uiFont.variable} ${monoFont.variable} antialiased`}>
        <AppProviders>
          <PageTransition>{children}</PageTransition>
        </AppProviders>
        <Script
          id="restaurant-json-ld"
          type="application/ld+json"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(restaurantSchema),
          }}
        />
        {plausibleDomain ? (
          <Script
            defer
            data-domain={plausibleDomain}
            src="https://plausible.io/js/script.js"
            strategy="afterInteractive"
          />
        ) : null}
      </body>
    </html>
  );
}
