import type { SchemaContext } from "astro:content"
import { z } from "astro/zod"

import { imageWithAlt, link, sectionId, text } from "./fields"

const program = z.enum(["frc", "ftc", "fll-challenge", "fll-explore"])

export const sectionTeamsSchema = (ctx: SchemaContext) =>
  z.object({
    type: z.literal("teams"),
    id: sectionId,
    items: z
      .array(
        z.object({
          id: sectionId,
          program,
          badge: text,
          title: text,
          meta: text,
          season: text.optional(),
          body: text,
          facts: z
            .array(z.object({ label: text, value: text }))
            .max(6)
            .optional(),
          awards: z
            .object({
              label: text,
              items: z.array(text).min(1).max(8),
            })
            .optional(),
          image: imageWithAlt(ctx).optional(),
          imageNote: text.optional(),
          link: link,
        }),
      )
      .min(1)
      .max(8),
  })
