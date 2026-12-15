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

export const collections = { blog }
