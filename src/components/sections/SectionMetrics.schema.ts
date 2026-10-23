import { z } from "astro/zod"

import { sectionId, text } from "./fields"

export const sectionMetricsSchema = () =>
  z.object({
    type: z.literal("metrics"),
    id: sectionId,
    /** strip: cifra y etiqueta en fila. cards: tarjetas centradas, con detalle. */
    variant: z.enum(["strip", "cards"]).default("strip"),
    items: z
      .array(
        z.object({
          value: text,
          label: text.optional(),
          detail: text.optional(),
        }),
      )
      .min(1)
      .max(6),
  })
