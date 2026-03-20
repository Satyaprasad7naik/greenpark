import { defineField, defineType } from "sanity";

export const metricSchema = defineType({
  name: "metric",
  title: "Metric",
  type: "document",
  fields: [
    defineField({ name: "label", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "value", type: "number", validation: (rule) => rule.required() }),
    defineField({ name: "suffix", type: "string" }),
    defineField({ name: "description", type: "string" }),
  ],
});
