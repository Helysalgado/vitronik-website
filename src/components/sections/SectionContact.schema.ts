import { z } from "astro/zod"

import { sectionId, text } from "./fields"

/**
 * Formulario de contacto. El proveedor sale de PUBLIC_FORMS_PROVIDER; sin
 * configuración el mismo formulario abre el correo del visitante (mailto).
 */
export const sectionContactSchema = () =>
  z.object({
    type: z.literal("contact"),
    id: sectionId,
    heading: text,
    body: text.optional(),
    addressLabel: text.optional(),
    emailLabel: text.optional(),
    socialLabel: text.optional(),
  })
