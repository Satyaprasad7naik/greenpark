import { defineField, defineType } from "sanity";

export const offeringSchema = defineType({
  name: "offering",
  title: "Offering",
  type: "document",
  fields: [
    defineField({ name: "name", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "description", type: "text", rows: 2 }),
    defineField({
      name: "category",
      type: "string",
      options: {
        list: ["vegetarian", "seasonal", "signature"],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "priceRange", type: "string" }),
    defineField({ name: "featured", type: "boolean", initialValue: false }),
    defineField({ name: "image", type: "image", options: { hotspot: true } }),
  ],
});
