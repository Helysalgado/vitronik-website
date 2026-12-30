import type { SchemaContext } from "astro:content"
import { z } from "astro/zod"

import { imageWithAlt, link, sectionIcon, sectionId, text } from "./fields"

export const sectionHeroSchema = (ctx: SchemaContext) =>
  z.object({
    type: z.literal("hero"),
    id: sectionId,
    /** inverse: fondo azul y texto blanco, cuando la portada no lleva foto. */
    tone: z.enum(["default", "inverse"]).default("default"),
    /** banner: foto de fondo corta, para páginas internas. */
    layout: z.enum(["default", "banner"]).default("default"),
    /** start: el texto queda arriba para dejar sitio a filtros superpuestos. */
    align: z.enum(["start", "end"]).optional(),
    /** tall: banner de 312 px, como Proyectos sociales en Figma. */
    tall: z.boolean().optional(),
    /** Circuito decorativo del frame de Figma. */
    circuit: z
      .enum([
        "home",
        "equipos",
        "profile",
        "contact",
        "temporadas",
        "proyectos",
        "comunidad",
      ])
      .optional(),
    eyebrow: text.optional(),
    eyebrowIcon: sectionIcon.optional(),
    heading: text,
    body: text.optional(),
    image: imageWithAlt(ctx).optional(),
    cta: link.optional(),
    secondaryCta: link.optional(),
  })
