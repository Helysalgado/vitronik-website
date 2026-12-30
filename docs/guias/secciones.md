# Secciones

Cada página es una lista de secciones. Cada sección tiene un `type` (qué bloque es), un `id`
estable y sus campos. La razón de este modelo está en la
[ADR 0002](../adr/0002-paginas-como-secciones-yaml.md).

Lo que el template aporta es **el modelo**: cómo se define un bloque, cómo se valida y cómo
queda disponible para Binflow. Los tipos que trae son **bloques de arranque**. Muestran el
patrón completo y dan al build algo que validar, pero no son un catálogo que haya que respetar.
Cada sitio los reutiliza si encajan con su diseño, los modifica, los quita o crea los suyos con
`/nueva-seccion` (ver [ADR 0009](../adr/0009-stack-no-contenido.md)). Esta guía documenta los
tipos que existen en el proyecto: cuando un sitio agrega, cambia o quita uno, la actualiza en
el mismo cambio.

## Campos comunes

| Campo  | Formato                          | Nota                                                            |
| ------ | -------------------------------- | --------------------------------------------------------------- |
| `type` | un tipo registrado en el sitio   | Obligatorio                                                     |
| `id`   | kebab-case: `nuestros-servicios` | Obligatorio, único en la página, no se cambia una vez publicado |
| enlace | `{ label, href }`                | `href` empieza con `/`, `#`, `https://`, `mailto:` o `tel:`     |
| imagen | `{ src, alt }`                   | `src` relativo a `src/assets/`; `alt` obligatorio               |

Los textos largos aceptan párrafos separados por una línea en blanco (con `>-` en YAML).

La primera sección de la página lleva el `<h1>`; las demás usan `<h2>`. Por eso cada página
tiene exactamente un H1 sin que tengas que pensarlo.

## Tipos de arranque

Los ocho tipos que trae el template. Los ejemplos muestran el formato de los campos, no textos
ni estructuras sugeridas.

### `hero` — Portada

Bloque principal al inicio de la página.

| Campo          | Obligatorio | Descripción                                                         |
| -------------- | ----------- | ------------------------------------------------------------------- |
| `eyebrow`      | no          | Texto corto sobre el título                                         |
| `eyebrowIcon`  | no          | Icono junto al eyebrow                                              |
| `align`        | no          | En banner: `start` o `end`                                          |
| `tall`         | no          | En banner: `true` sube la foto a 312 px                             |
| `circuit`      | no          | Circuito decorativo: `home`, `temporadas`, `proyectos`, `comunidad` |
| `heading`      | sí          | Título                                                              |
| `body`         | no          | Texto de apoyo                                                      |
| `image`        | no          | Imagen a un lado (`src`, `alt` y `caption` opcional)                |
| `tone`         | no          | `default` o `inverse` (fondo con degradado radial, sin foto)        |
| `cta`          | no          | Botón principal                                                     |
| `secondaryCta` | no          | Botón secundario                                                    |

```yaml
- type: hero
  id: hero
  eyebrow: Texto corto sobre el título
  heading: Título principal de la página
  body: Una o dos frases de apoyo.
  image:
    src: ../../../assets/images/portada.jpg
    alt: Descripción de lo que muestra la imagen
  cta:
    label: Texto del botón
    href: "#id-de-otra-seccion"
```

### `features` — Lista de beneficios o servicios

| Campo     | Obligatorio  | Descripción                 |
| --------- | ------------ | --------------------------- |
| `eyebrow` | no           | Texto corto sobre el título |
| `heading` | sí           | Título                      |
| `body`    | no           | Introducción                |
| `items`   | sí (1 o más) | Lista de `{ title, body }`  |

### `split` — Texto con imagen

| Campo           | Obligatorio | Descripción                                |
| --------------- | ----------- | ------------------------------------------ |
| `eyebrow`       | no          | Texto corto sobre el título                |
| `heading`       | sí          | Título                                     |
| `body`          | sí          | Texto (admite varios párrafos)             |
| `image`         | sí          | Imagen (`src`, `alt` y `caption` opcional) |
| `imagePosition` | no          | `left` o `right` (por defecto `right`)     |
| `cta`           | no          | Botón                                      |

### `faq` — Preguntas frecuentes

Genera también los datos estructurados `FAQPage` para Google.

| Campo     | Obligatorio  | Descripción                     |
| --------- | ------------ | ------------------------------- |
| `heading` | sí           | Título                          |
| `intro`   | no           | Introducción                    |
| `items`   | sí (1 o más) | Lista de `{ question, answer }` |

### `prose` — Texto corrido

| Campo     | Obligatorio | Descripción                     |
| --------- | ----------- | ------------------------------- |
| `heading` | no          | Título                          |
| `body`    | sí          | Texto (admite varios párrafos)  |
| `variant` | no          | `default` o `note` (nota breve) |

### `cta` — Llamado a la acción

| Campo          | Obligatorio | Descripción                                      |
| -------------- | ----------- | ------------------------------------------------ |
| `heading`      | sí          | Título                                           |
| `icon`         | no          | Icono centrado en la variante `card`             |
| `body`         | no          | Texto                                            |
| `cta`          | sí          | Botón                                            |
| `secondaryCta` | no          | Botón secundario                                 |
| `variant`      | no          | `band` (oscuro), `panel` (dos columnas) o `card` |

La variante `panel` usa el fondo azul oscuro de marca. La variante `card` usa el
degradado de superficie; con icono `heart` o `trophy` usa el degradado radial de
Proyectos o Temporadas.

### `contact` — Formulario de contacto

Muestra el formulario del proveedor configurado. Sin configuración, el mismo formulario abre
el correo del visitante hacia el email de `src/content/site/es.yaml`. Ver
[Formularios y email](formularios-y-email.md).

| Campo     | Obligatorio | Descripción |
| --------- | ----------- | ----------- |
| `heading` | sí          | Título      |
| `body`    | no          | Texto       |

### `newsletter` — Suscripción

Solo se muestra si `PUBLIC_NEWSLETTER_ENABLED=true` (MailerLite). Si está desactivado, la
sección no aparece y no deja huecos.

| Campo     | Obligatorio | Descripción |
| --------- | ----------- | ----------- |
| `heading` | sí          | Título      |
| `body`    | no          | Texto       |

### `metrics` — Cifras

Franja de indicadores. `strip` los pone en fila; `cards` los pone en tarjetas centradas.

| Campo     | Obligatorio | Descripción                         |
| --------- | ----------- | ----------------------------------- |
| `variant` | no          | `strip` (por defecto) o `cards`     |
| `overlap` | no          | Sube las tarjetas sobre la portada  |
| `items`   | sí (1 a 6)  | `{ value, label?, detail?, tone? }` |

### `cards` — Cuadrícula de tarjetas

Equipos, proyectos, recursos o publicaciones con el mismo patrón visual.

| Campo          | Obligatorio | Descripción                      |
| -------------- | ----------- | -------------------------------- |
| `eyebrow`      | no          | Etiqueta de sección              |
| `heading`      | sí          | Título                           |
| `body`         | no          | Introducción                     |
| `items`        | sí (1 a 12) | `{ badge?, title, body, meta? }` |
| `cta`          | no          | Botón principal                  |
| `secondaryCta` | no          | Botón secundario                 |
| `footnote`     | no          | Nota al pie del bloque           |

### `points` — Texto con lista de puntos

Columna de texto (y botón) junto a una lista de `{ title, body }`.

| Campo     | Obligatorio | Descripción                |
| --------- | ----------- | -------------------------- |
| `eyebrow` | no          | Etiqueta de sección        |
| `heading` | sí          | Título                     |
| `body`    | no          | Introducción               |
| `cta`     | no          | Botón                      |
| `points`  | sí (1 a 6)  | Lista de `{ title, body }` |

### `logos` — Franja de logotipos

| Campo     | Obligatorio | Descripción                  |
| --------- | ----------- | ---------------------------- |
| `heading` | sí          | Título                       |
| `layout`  | no          | `row` (por defecto) o `grid` |
| `items`   | sí (1 a 12) | Imágenes `{ src, alt }`      |

### `catalog` — Proyectos e iniciativas

Pilares, iniciativas documentadas y una línea de tiempo. Lo usa la página de
proyectos sociales.

| Campo         | Obligatorio | Descripción                          |
| ------------- | ----------- | ------------------------------------ |
| `heading`     | sí          | Título de los pilares                |
| `pillars`     | sí          | `{ index, title, body }`             |
| `initiatives` | sí          | `{ badge, title, body, highlight? }` |
| `timeline`    | sí          | `{ when, body }`                     |

### `seasons` — Archivo de temporadas

Temporada actual y temporadas anteriores, con cifras y logros.

### `library` — Biblioteca de recursos

Filtros visuales y lista de recursos. El botón de descarga se muestra como
etiqueta mientras no haya un archivo publicado.

### `profile` — Perfil de un equipo

Portada con foto, cifras, presentación y temporadas (hasta 10). El
organigrama, los robots y las publicaciones son opcionales: si no hay datos,
no se muestran.
El organigrama usa retratos de relleno recortados del collage de Figma
mientras no haya fotos individuales.

### `teams` — Fichas de equipo

Foto, programa, datos y un enlace por equipo. Toda la ficha lleva a la página
del equipo (`link.href`). El degradado de la ficha sale del programa (`frc`,
`ftc`, `fll-challenge`, `fll-explore`); el borde es el de las demás tarjetas.

| Campo   | Obligatorio | Descripción                                                           |
| ------- | ----------- | --------------------------------------------------------------------- |
| `items` | sí (1 a 8)  | Fichas con `id`, `program`, `badge`, `title`, `meta`, `body` y `link` |

Cada ficha puede llevar `season`, `facts` (`{ label, value }`), `awards` (`{ label, items }`)
e `image` (`src` y `alt`). Si no hay foto, `imageNote` explica que está pendiente.

## Cómo está construida una sección

Este es el patrón que el template aporta y que siguen tanto los tipos de arranque como los que
cree cada sitio. En `src/components/sections/`:

- `SectionX.schema.ts`: los campos y sus reglas (Zod).
- `SectionX.astro`: el componente que la dibuja.
- Una línea en `registry.ts` que une el `type` con su schema, y otra en `AnySection.astro` que
  lo une con su componente.

Fuera de esa carpeta, `src/lib/bsi-fields.ts` declara qué campos puede editar Binflow y
`src/lib/llms.ts` cómo se resume el bloque en `llms-full.txt`. Cada campo visible lleva un
marcador BSI (`bf()`), y `pnpm check:sections` comprueba que las piezas y los marcadores estén
completos y coincidan con `src/lib/bsi-fields.ts`.

## Crear, cambiar o quitar tipos

- **Crear:** pide `/nueva-seccion` a tu agente (por ejemplo, _"crea una sección de
  testimonios"_ o _"crea el bloque del frame 12-4 de Figma"_). La skill crea las piezas,
  registra los campos BSI, actualiza esta guía y corre las revisiones. Es el camino normal
  cuando el diseño pide un bloque que no existe, aunque se parezca a uno de arranque.
- **Cambiar:** un tipo de arranque se puede rediseñar o cambiar de campos. Si cambian los
  campos, actualiza `src/lib/bsi-fields.ts`, esta guía y el contenido que lo usa, y corre
  `pnpm bsi:sync`.
- **Quitar:** si ningún contenido lo usa, borra su componente y su schema, y sácalo de
  `registry.ts`, `AnySection.astro`, `src/lib/bsi-fields.ts`, `src/lib/llms.ts` y esta guía.
  `pnpm check:sections` y `pnpm typecheck` avisan si queda alguna pieza suelta. Algunas
  pruebas del template usan tipos de arranque como ejemplo (`tests/unit/section-schemas.test.ts`
  y los casos de `tests/integration/`): si quitas uno, ajústalas en el mismo cambio.

Cualquier alta, cambio o baja de un tipo **debe** documentarse aquí en el mismo cambio.
