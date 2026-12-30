import { z } from "astro/zod"

import { sectionId, text } from "./fields"

export const sectionMetricsSchema = () =>
  z.object({
    type: z.literal("metrics"),
    id: sectionId,
    /** strip: cifra y etiqueta en fila. cards: tarjetas centradas, con detalle. */
    variant: z.enum(["strip", "cards"]).default("strip"),
    /** Sube las tarjetas sobre la portada, como en Temporadas y Proyectos. */
    overlap: z.boolean().optional(),
    items: z
      .array(
        z.object({
          value: text,
          label: text.optional(),
          detail: text.optional(),
          tone: z.enum(["brand", "success", "warning"]).optional(),
        }),
      )
      .min(1)
      .max(6),
  })
