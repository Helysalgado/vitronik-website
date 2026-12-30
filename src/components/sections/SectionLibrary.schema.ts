import { z } from "astro/zod"

import { sectionId, text } from "./fields"

export const sectionLibrarySchema = () =>
  z.object({
    type: z.literal("library"),
    id: sectionId,
    categoryLabel: text,
    categories: z.array(text).min(1).max(8),
    areaLabel: text,
    areas: z.array(text).min(1).max(8),
    subareaLabel: text,
    subareas: z.array(text).min(1).max(8),
    countLabel: text,
    actionLabel: text,
    items: z
      .array(
        z.object({
          title: text,
          kind: text,
          tags: z.array(text).min(1).max(6),
        }),
      )
      .min(1)
      .max(24),
  })
