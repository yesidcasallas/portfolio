import { defineCollection } from 'astro:content'
import { glob } from 'astro/loaders'
import { z } from 'astro/zod'

/**
 * Artículos del blog: un archivo .md por artículo en src/content/blog/.
 * El nombre del archivo es la URL: mi-articulo.md → /blog/mi-articulo
 */
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string().max(90),
    /** Resumen para la lista, Google y redes (ideal: 120–160 caracteres). */
    description: z.string().max(200),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    /** Los borradores se ven en `pnpm dev` pero no se publican. */
    draft: z.boolean().default(false),
  }),
})

/**
 * Páginas de proyecto: un .md por proyecto en src/content/proyectos/.
 * `proyecto` es el `id` del proyecto en src/data/site.ts y define la URL
 * (proyecto: 'radar' → /proyectos/radar). Si falta, se usa el nombre del archivo.
 * Título, resumen y tecnologías salen de site.ts; aquí va el detalle.
 */
const proyectos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/proyectos' }),
  schema: z.object({
    proyecto: z.string().optional(),
    /** Diagrama de arquitectura a mostrar en "Cómo funciona". */
    diagram: z.enum(['radar', 'ips', 'geovisor', 'iga', 'ciberfamilias']).optional(),
    /** Pasos del flujo "Cómo funciona", en orden. */
    flow: z
      .array(
        z.object({
          label: z.string(),
          title: z.string(),
          detail: z.string(),
        }),
      )
      .default([]),
  }),
})

export const collections = { blog, proyectos }
