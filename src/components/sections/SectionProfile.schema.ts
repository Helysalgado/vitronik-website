import type { SchemaContext } from "astro:content"
import { z } from "astro/zod"

import { imageWithAlt, link, sectionId, text } from "./fields"

export const sectionProfileSchema = (ctx: SchemaContext) =>
  z.object({
    type: z.literal("profile"),
    id: sectionId,
    crumb: text,
    badge: text,
    heading: text,
    level: text,
    image: imageWithAlt(ctx),
    metrics: z
      .array(
        z.object({
          value: text,
          label: text,
          icon: z
            .enum(["users", "calendar-days", "trophy", "award"])
            .optional(),
        }),
      )
      .min(1)
      .max(4),
    aboutHeading: text,
    aboutBody: text,
    facts: z
      .array(z.object({ label: text, value: text }))
      .min(1)
      .max(6),
    orgHeading: text.optional(),
    orgEyebrow: text.optional(),
    coaches: z
      .array(z.object({ name: text, role: text }))
      .max(6)
      .optional(),
    groups: z
      .array(
        z.object({
          area: text,
          name: text,
          people: z.array(text).min(1).max(12),
        }),
      )
      .max(8)
      .optional(),
    robotsHeading: text.optional(),
    robots: z
      .array(
        z.object({
          name: text,
          season: text,
          systems: text,
          body: text,
          tags: z.array(text).min(1).max(6),
        }),
      )
      .max(6)
      .optional(),
    seasonsHeading: text,
    seasons: z
      .array(
        z.object({
          year: text,
          status: text.optional(),
          detail: text,
          award: text.optional(),
        }),
      )
      .min(1)
      .max(10),
    postsHeading: text.optional(),
    postsLink: link.optional(),
    posts: z
      .array(
        z.object({
          status: text,
          team: text,
          title: text,
          body: text,
          author: text,
          date: text,
        }),
      )
      .max(6)
      .optional(),
  })
