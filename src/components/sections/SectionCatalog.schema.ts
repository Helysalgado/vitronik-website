import { z } from "astro/zod"

import { sectionId, text } from "./fields"

export const sectionCatalogSchema = () =>
  z.object({
    type: z.literal("catalog"),
    id: sectionId,
    eyebrow: text.optional(),
    heading: text,
    body: text.optional(),
    pillars: z
      .array(
        z.object({
          index: text,
          title: text,
          body: text,
        }),
      )
      .min(1)
      .max(6),
    initiativesEyebrow: text.optional(),
    initiativesHeading: text,
    initiativesBody: text.optional(),
    initiatives: z
      .array(
        z.object({
          badge: text,
          title: text,
          body: text,
          highlight: text.optional(),
        }),
      )
      .min(1)
      .max(24),
    timelineEyebrow: text.optional(),
    timelineHeading: text,
    timelineBody: text.optional(),
    timeline: z
      .array(
        z.object({
          when: text,
          body: text,
        }),
      )
      .min(1)
      .max(16),
    reachHeading: text.optional(),
    reachBody: text.optional(),
  })
