import { z } from "astro/zod"

import { link, sectionId, text } from "./fields"

const seasonStats = z.object({
  teams: text,
  teamsLabel: text,
  events: text,
  eventsLabel: text,
  awards: text,
  awardsLabel: text,
})

export const sectionSeasonsSchema = () =>
  z.object({
    type: z.literal("seasons"),
    id: sectionId,
    currentHeading: text,
    current: z.object({
      title: text,
      period: text,
      status: text,
      games: z.array(text).min(1).max(4),
      stats: seasonStats,
      highlightsHeading: text,
      highlights: z.array(text).min(1).max(8),
    }),
    cta: link.optional(),
    previousHeading: text,
    previousNote: text.optional(),
    previous: z
      .array(
        z.object({
          title: text,
          status: text,
          period: text,
          games: z.array(text).min(1).max(4),
          stats: seasonStats,
          highlightsHeading: text,
          highlights: z.array(text).min(1).max(8),
          cta: link.optional(),
        }),
      )
      .min(1)
      .max(12),
  })
