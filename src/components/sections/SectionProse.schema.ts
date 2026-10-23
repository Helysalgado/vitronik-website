import { z } from "astro/zod"

import { sectionId, text } from "./fields"

export const sectionProseSchema = () =>
  z.object({
    type: z.literal("prose"),
    id: sectionId,
    /** note: nota breve, sin el aire de un texto largo. */
    variant: z.enum(["default", "note"]).default("default"),
    heading: text.optional(),
    /** Párrafos separados por una línea en blanco. */
    body: text,
  })
