import { z } from "astro/zod"

import { link, sectionIcon, sectionId, text } from "./fields"

export const sectionCtaSchema = () =>
  z.object({
    type: z.literal("cta"),
    id: sectionId,
    /** band: bloque oscuro centrado. panel: invitación en dos columnas. card: recuadro con borde. */
    variant: z.enum(["band", "panel", "card"]).default("band"),
    eyebrow: text.optional(),
    icon: sectionIcon.optional(),
    heading: text,
    body: text.optional(),
    email: z.email().optional(),
    location: text.optional(),
    cta: link,
    secondaryCta: link.optional(),
  })
