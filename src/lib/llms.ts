import type { SectionData } from "~/components/sections/registry"

/**
 * Texto plano de una sección para llms-full.txt (respuestas de IA / GEO).
 * Si agregas un tipo de sección con texto, inclúyelo aquí.
 */
export function sectionToText(section: SectionData): string {
  switch (section.type) {
    case "hero":
    case "split":
      return [section.heading, section.body].filter(Boolean).join("\n\n")
    case "features":
      return [
        section.heading,
        section.body,
        ...section.items.map((item) => `- ${item.title}: ${item.body}`),
      ]
        .filter(Boolean)
        .join("\n")
    case "faq":
      return [
        section.heading,
        ...section.items.map((item) =>
          [`P: ${item.question}`, `R: ${item.answer}`, item.link?.label]
            .filter(Boolean)
            .join("\n"),
        ),
      ].join("\n\n")
    case "cta":
    case "contact":
    case "newsletter":
      return [section.heading, section.body].filter(Boolean).join("\n\n")
    case "prose":
      return [section.heading, section.body].filter(Boolean).join("\n\n")
    case "metrics":
      return section.items
        .map((item) =>
          [item.value, item.label, item.detail].filter(Boolean).join(" "),
        )
        .join("\n")
    case "cards":
      return [
        section.heading,
        section.body,
        ...section.items.map((item) =>
          [item.badge, item.title, item.body, item.meta, item.author]
            .filter(Boolean)
            .join(" — "),
        ),
        section.footnote,
      ]
        .filter(Boolean)
        .join("\n")
    case "points":
      return [
        section.heading,
        section.body,
        ...section.points.map((point) => `- ${point.title}: ${point.body}`),
      ]
        .filter(Boolean)
        .join("\n")
    case "logos":
      return section.heading
    case "catalog":
      return [
        section.heading,
        section.body,
        ...section.pillars.map((item) => `- ${item.title}: ${item.body}`),
        section.initiativesHeading,
        ...section.initiatives.map((item) => `- ${item.title}: ${item.body}`),
        section.timelineHeading,
        ...section.timeline.map((item) => `- ${item.when}: ${item.body}`),
        section.reachHeading,
        section.reachBody,
      ]
        .filter(Boolean)
        .join("\n")
    case "seasons":
      return [
        section.currentHeading,
        section.current.title,
        section.current.period,
        ...section.current.highlights,
        section.previousHeading,
        ...section.previous.flatMap((season) => [
          season.title,
          season.period,
          ...season.highlights,
        ]),
      ].join("\n")
    case "library":
      return [
        section.countLabel,
        ...section.items.map((item) => item.title),
      ].join("\n")
    case "profile":
      return [
        section.heading,
        section.level,
        section.aboutBody,
        ...(section.robots ?? []).map(
          (robot) => `${robot.name}: ${robot.body}`,
        ),
      ].join("\n\n")
    case "teams":
      return section.items
        .map((item) =>
          [
            item.badge,
            item.title,
            item.meta,
            item.season,
            item.body,
            ...(item.facts ?? []).map((fact) => `${fact.label}: ${fact.value}`),
            item.awards
              ? `${item.awards.label}: ${item.awards.items.join("; ")}`
              : "",
            item.imageNote,
            item.link.label,
          ]
            .filter(Boolean)
            .join("\n"),
        )
        .join("\n\n")
  }
}
