import type { Metadata } from "next";

export interface RestaurantSchemaInput {
  siteUrl: string;
  name?: string;
  description?: string;
  image?: string;
}

export interface MetadataInput {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
}

const defaultTitle = "Green Park";
const defaultDescription =
  "Experience a century of Indian dining rooted in nature, stone, and ceremony.";

export function generateMetadata(input: MetadataInput = {}): Metadata {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://greenpark.com";
  const baseUrl = new URL(siteUrl);
  const canonicalPath = input.path ?? "/";
  const canonicalUrl = new URL(canonicalPath, baseUrl).toString();
  const title = input.title ?? defaultTitle;
  const description = input.description ?? defaultDescription;
  const image = input.image ?? "/og-image.jpg";

  return {
    metadataBase: baseUrl,
    title: {
      default: defaultTitle,
      template: "%s | Green Park - A Living Tradition",
    },
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: defaultTitle,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: "Green Park heritage dining sanctuary",
        },
      ],
      locale: "en_IN",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
    robots: {
      index: true,
      follow: true,
    },
    other: {
      "og:type": "restaurant",
    },
  };
}

export function generateRestaurantSchema(input: RestaurantSchemaInput): Record<string, unknown> {
  const name = input.name ?? defaultTitle;
  const description = input.description ?? defaultDescription;
  const image = new URL(input.image ?? "/og-image.jpg", input.siteUrl).toString();

  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name,
    description,
    image,
    url: input.siteUrl,
    servesCuisine: ["Indian", "Seasonal", "Vegetarian"],
    priceRange: "INR 800-9500",
    hasMenu: new URL("/#experience", input.siteUrl).toString(),
    telephone: "+91-80-2244-1924",
    address: {
      "@type": "PostalAddress",
      streetAddress: "18 Temple Courtyard Road",
      addressLocality: "Bengaluru",
      addressRegion: "Karnataka",
      postalCode: "560001",
      addressCountry: "IN",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "07:00",
        closes: "23:00",
      },
    ],
  };
}
