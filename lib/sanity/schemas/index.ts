import type { SchemaTypeDefinition } from "sanity";
import { heroSchema } from "@/lib/sanity/schemas/hero";
import { metricSchema } from "@/lib/sanity/schemas/metric";
import { offeringSchema } from "@/lib/sanity/schemas/offering";
import { seoSchema } from "@/lib/sanity/schemas/seo";
import { siteSettingsSchema } from "@/lib/sanity/schemas/siteSettings";
import { storySchema } from "@/lib/sanity/schemas/story";
import { testimonialSchema } from "@/lib/sanity/schemas/testimonial";

export const schemaTypes: SchemaTypeDefinition[] = [
  siteSettingsSchema,
  seoSchema,
  heroSchema,
  storySchema,
  offeringSchema,
  testimonialSchema,
  metricSchema,
];
