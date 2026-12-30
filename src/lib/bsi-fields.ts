/**
 * Campos BSI de cada tipo de sección: qué campo del YAML se marca en el HTML
 * y con qué `kind`. Lo usan los componentes (vía bf()) y `pnpm bsi:sync`,
 * que genera binflow/surface-inventory.yaml a partir del contenido.
 *
 * Este archivo lo importa Node directamente (type stripping), así que no
 * debe importar nada ni usar sintaxis TypeScript no borrable.
 *
 * Al crear una sección nueva, agrega aquí su entrada (skill `nueva-seccion`).
 */
export type BfKind =
  | "copy"
  | "style_target"
  | "image"
  | "chrome_denied"
  | "catalog_bound"
  | "video"
  | "overlay"
  | "container"

/**
 * `shell` es el contenedor de la sección; siempre existe. Los títulos son
 * `style_target` (Binflow puede aplicarles estilos tipográficos) y los textos
 * corridos `copy` (Binflow los reemplaza completos con edit_text).
 */
export const SECTION_BSI_FIELDS = {
  hero: {
    shell: "container",
    eyebrow: "copy",
    heading: "style_target",
    body: "copy",
    image: "image",
    caption: "copy",
    cta: "chrome_denied",
    secondaryCta: "chrome_denied",
  },
  features: {
    shell: "container",
    eyebrow: "copy",
    heading: "style_target",
    body: "copy",
  },
  split: {
    shell: "container",
    eyebrow: "copy",
    heading: "style_target",
    body: "copy",
    image: "image",
    caption: "copy",
    cta: "chrome_denied",
  },
  cta: {
    shell: "container",
    eyebrow: "copy",
    heading: "style_target",
    body: "copy",
    email: "copy",
    location: "copy",
    cta: "chrome_denied",
    secondaryCta: "chrome_denied",
  },
  faq: {
    shell: "container",
    eyebrow: "copy",
    heading: "style_target",
    intro: "copy",
  },
  prose: {
    shell: "container",
    heading: "style_target",
    body: "copy",
  },
  contact: {
    shell: "container",
    heading: "style_target",
    body: "copy",
    addressLabel: "copy",
    emailLabel: "copy",
    socialLabel: "copy",
  },
  newsletter: {
    shell: "container",
    heading: "style_target",
    body: "copy",
  },
  metrics: {
    shell: "container",
  },
  cards: {
    shell: "container",
    eyebrow: "copy",
    heading: "style_target",
    body: "copy",
    cta: "chrome_denied",
    secondaryCta: "chrome_denied",
    footnote: "copy",
    note: "copy",
    noteCta: "chrome_denied",
  },
  points: {
    shell: "container",
    eyebrow: "copy",
    heading: "style_target",
    body: "copy",
    cta: "chrome_denied",
  },
  logos: {
    shell: "container",
    heading: "style_target",
  },
  teams: {
    shell: "container",
  },
  catalog: {
    shell: "container",
    eyebrow: "copy",
    heading: "style_target",
    body: "copy",
    initiativesEyebrow: "copy",
    initiativesHeading: "style_target",
    initiativesBody: "copy",
    timelineEyebrow: "copy",
    timelineHeading: "style_target",
    timelineBody: "copy",
    reachHeading: "style_target",
    reachBody: "copy",
  },
  seasons: {
    shell: "container",
    currentHeading: "style_target",
    previousHeading: "style_target",
    previousNote: "copy",
    cta: "chrome_denied",
  },
  library: {
    shell: "container",
    categoryLabel: "copy",
    areaLabel: "copy",
    subareaLabel: "copy",
    countLabel: "copy",
    actionLabel: "copy",
  },
  profile: {
    shell: "container",
    crumb: "copy",
    heading: "style_target",
    level: "copy",
    image: "image",
    aboutHeading: "style_target",
    aboutBody: "copy",
    orgHeading: "style_target",
    orgEyebrow: "copy",
    robotsHeading: "style_target",
    seasonsHeading: "style_target",
    postsHeading: "style_target",
    postsLink: "chrome_denied",
  },
} as const satisfies Record<string, Record<string, BfKind>>

export type SectionType = keyof typeof SECTION_BSI_FIELDS

/**
 * Campos BSI que viven anidados en el YAML: el pie de foto se escribe junto a
 * su imagen (`image.caption`), no al nivel de la sección.
 */
export const NESTED_BSI_FIELDS = {
  caption: "image.caption",
} as const satisfies Record<string, string>
