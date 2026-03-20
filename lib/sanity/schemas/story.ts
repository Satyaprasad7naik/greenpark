import { defineField, defineType } from "sanity";

export const storySchema = defineType({
  name: "story",
  title: "Story",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "narrative", title: "Narrative", type: "array", of: [{ type: "block" }] }),
    defineField({ name: "quote", type: "string" }),
    defineField({ name: "image", type: "image", options: { hotspot: true } }),
    defineField({
      name: "timeline",
      type: "array",
      of: [
        {
          type: "object",
          fields: [defineField({ name: "year", type: "string" }), defineField({ name: "label", type: "string" })],
        },
      ],
    }),
  ],
});
