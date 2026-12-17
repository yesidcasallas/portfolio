import { getCollection, type CollectionEntry } from 'astro:content'
import { PROJECTS, type Project } from '../data/site'

export interface ProjectPage {
  project: Project
  entry: CollectionEntry<'proyectos'>
}

/**
 * Proyectos que tienen página propia (/proyectos/<id>).
 *
 * Cada archivo de src/content/proyectos/ se une a su proyecto de src/data/site.ts
 * por el campo `proyecto` del frontmatter; si no lo tiene, por el nombre del archivo.
 * La URL siempre usa el `id` del proyecto, así que el archivo puede llamarse como sea.
 */
export async function getProjectPages(): Promise<Map<string, ProjectPage>> {
  const pages = new Map<string, ProjectPage>()

  for (const entry of await getCollection('proyectos')) {
    const id = entry.data.proyecto ?? entry.id
    const project = PROJECTS.find((p) => p.id === id)

    if (!project) {
      const ids = PROJECTS.map((p) => p.id).join(', ')
      throw new Error(
        `src/content/proyectos/${entry.id}.md apunta al proyecto "${id}", que no existe en src/data/site.ts. ` +
          `Pon en su frontmatter \`proyecto:\` con uno de estos ids: ${ids}.`,
      )
    }
    if (pages.has(id)) {
      throw new Error(`Hay dos archivos en src/content/proyectos/ para el proyecto "${id}".`)
    }

    pages.set(id, { project, entry })
  }

  return pages
}
