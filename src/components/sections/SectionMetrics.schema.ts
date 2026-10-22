import { z } from "astro/zod"

import { sectionId, text } from "./fields"

export const sectionMetricsSchema = () =>
  z.object({
    type: z.literal("metrics"),
    id: sectionId,
    items: z
      .array(
        z.object({
          value: text,
          label: text,
        }),
      )
      .min(1)
      .max(6),
  })
