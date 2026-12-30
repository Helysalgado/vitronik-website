import { z } from "astro/zod"

import { link, sectionIcon, sectionId, text } from "./fields"

export const sectionCardsSchema = () =>
  z.object({
    type: z.literal("cards"),
    id: sectionId,
    eyebrow: text.optional(),
    heading: text,
    body: text.optional(),
    /**
     * directory: tarjetas en dos columnas (equipos).
     * impact: tres tarjetas con icono (proyectos).
     * resources: filas con icono y área (comunidad).
     * posts: tres notas con la acción en la cabecera (blog).
     */
    layout: z
      .enum(["directory", "impact", "resources", "posts"])
      .default("directory"),
    items: z
      .array(
        z.object({
          badge: text.optional(),
          icon: sectionIcon.optional(),
          title: text,
          body: text,
          meta: text.optional(),
          author: text.optional(),
          note: text.optional(),
        }),
      )
      .min(1)
      .max(12),
    cta: link.optional(),
    secondaryCta: link.optional(),
    footnote: text.optional(),
    note: text.optional(),
    noteCta: link.optional(),
  })
