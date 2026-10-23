import type { SchemaContext } from "astro:content"
import { z } from "astro/zod"

import { imageWithAlt, link, sectionId, text } from "./fields"

export const sectionHeroSchema = (ctx: SchemaContext) =>
  z.object({
    type: z.literal("hero"),
    id: sectionId,
    /** inverse: fondo azul y texto blanco, cuando la portada no lleva foto. */
    tone: z.enum(["default", "inverse"]).default("default"),
    eyebrow: text.optional(),
    heading: text,
    body: text.optional(),
    image: imageWithAlt(ctx).optional(),
    cta: link.optional(),
    secondaryCta: link.optional(),
  })
