import { defineCollection } from "astro:content";
import { z } from "astro/zod";

const stringList = z.array(z.string());

const caseStudies = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    intro: z.string(),
    order: z.number(),
    featured: z.boolean().default(false),
    ongoing: z.boolean().default(false),
    proofPoints: stringList,
    context: stringList,
    problem: stringList,
    myRole: stringList,
    engineersOwned: stringList,
    constraints: stringList,
    actions: stringList,
    process: stringList,
    outcomes: stringList,
    shows: stringList,
    artifacts: z
      .array(
        z.object({
          label: z.string(),
          href: z.string(),
          description: z.string()
        })
      )
      .default([]),
    safetyNote: z.string()
  })
});

export const collections = { "case-studies": caseStudies };
