import type { SchemaContext } from "astro:content"
import { z } from "astro/zod"

import { imageWithAlt, sectionId, text } from "./fields"

export const sectionLogosSchema = (ctx: SchemaContext) =>
  z.object({
    type: z.literal("logos"),
    id: sectionId,
    heading: text,
    layout: z.enum(["row", "grid"]).default("row"),
    items: z.array(imageWithAlt(ctx)).min(1).max(12),
  })
