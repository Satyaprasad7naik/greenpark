import { defineField, defineType } from "sanity";

export const testimonialSchema = defineType({
  name: "testimonial",
  title: "Testimonial",
  type: "document",
  fields: [
    defineField({ name: "quote", type: "text", validation: (rule) => rule.required() }),
    defineField({ name: "guestName", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "occasion", type: "string" }),
    defineField({ name: "rating", type: "number", validation: (rule) => rule.min(1).max(5) }),
    defineField({ name: "date", type: "date" }),
  ],
});
