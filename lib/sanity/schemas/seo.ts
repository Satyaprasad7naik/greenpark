import { defineField, defineType } from "sanity";

export const seoSchema = defineType({
  name: "seo",
  title: "SEO",
  type: "document",
  fields: [
    defineField({ name: "defaultTitle", title: "Default Title", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "description", title: "Description", type: "text", rows: 3, validation: (rule) => rule.required() }),
    defineField({ name: "ogImage", title: "OG Image", type: "image", options: { hotspot: true } }),
    defineField({ name: "schemaMarkup", title: "Schema Markup", type: "text", rows: 8 }),
  ],
});
