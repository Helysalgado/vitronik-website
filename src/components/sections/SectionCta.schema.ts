import { z } from "astro/zod"

import { link, sectionId, text } from "./fields"

export const sectionCtaSchema = () =>
  z.object({
    type: z.literal("cta"),
    id: sectionId,
    /** band: bloque oscuro centrado. panel: invitación en dos columnas. */
    variant: z.enum(["band", "panel"]).default("band"),
    eyebrow: text.optional(),
    heading: text,
    body: text.optional(),
    email: z.email().optional(),
    location: text.optional(),
    cta: link,
  })
