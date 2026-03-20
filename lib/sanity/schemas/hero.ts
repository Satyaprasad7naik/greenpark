import { defineField, defineType } from "sanity";

export const heroSchema = defineType({
  name: "hero",
  title: "Hero",
  type: "document",
  fields: [
    defineField({ name: "headline", title: "Headline", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "subheadline", title: "Subheadline", type: "text", rows: 2 }),
    defineField({
      name: "ctaPrimary",
      title: "Primary CTA",
      type: "object",
      fields: [defineField({ name: "label", type: "string" }), defineField({ name: "href", type: "string" })],
    }),
    defineField({
      name: "ctaSecondary",
      title: "Secondary CTA",
      type: "object",
      fields: [defineField({ name: "label", type: "string" }), defineField({ name: "href", type: "string" })],
    }),
    defineField({
      name: "orbConfig",
      title: "3D Orb Config",
      type: "object",
      fields: [
        defineField({ name: "enabled", type: "boolean", initialValue: true }),
        defineField({ name: "rotationSpeed", type: "number", initialValue: 1 }),
        defineField({ name: "particleDensity", type: "number", initialValue: 200 }),
      ],
    }),
  ],
});
