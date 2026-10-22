import { z } from "astro/zod"

import { link, sectionIcon, sectionId, text } from "./fields"

export const sectionPointsSchema = () =>
  z.object({
    type: z.literal("points"),
    id: sectionId,
    eyebrow: text.optional(),
    heading: text,
    body: text.optional(),
    cta: link.optional(),
    points: z
      .array(
        z.object({
          icon: sectionIcon.optional(),
          title: text,
          body: text,
        }),
      )
      .min(1)
      .max(6),
  })
