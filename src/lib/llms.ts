/**
 * Contenido de /llms.txt y /llms-full.txt (https://llmstxt.org): un resumen del sitio
 * en Markdown para asistentes de IA y otros bots. Se arma con los mismos datos que las
 * páginas, así que se actualiza solo al agregar proyectos o artículos.
 */
import { PROJECTS, SITE, SKILLS, SOCIALS } from '../data/site'
import { getPosts, isoDate } from './blog'
import { getProjectPages } from './proyectos'

const SITE_URL = 'https://yesidcasallas.com'
const url = (path: string) => new URL(path, SITE_URL).href.replace(/\/$/, '')

function header(): string {
  return [
    `# ${SITE.name}`,
    '',
    `> ${SITE.degree} y ${SITE.role.charAt(0).toLowerCase() + SITE.role.slice(1)} en ${SITE.location}. Construye aplicaciones web de punta a punta: interfaces, APIs, bases de datos, despliegue con Docker e integraciones con IA.`,
    '',
    `Sitio en español. ${SITE.available ? 'Disponible para nuevos proyectos.' : ''}`.trim(),
    '',
    `Tecnologías: ${SKILLS.map((g) => `${g.category}: ${g.items.join(', ')}`).join('. ')}.`,
  ].join('\n')
}

/** Índice del sitio: /llms.txt */
export async function buildLlmsTxt(): Promise<string> {
  const pages = await getProjectPages()
  const posts = await getPosts()

  const projects = PROJECTS.map((p) => {
    const link = pages.has(p.id) ? url(`/proyectos/${p.id}`) : url('/proyectos')
    return `- [${p.title}](${link}): ${p.description}${p.demo ? ` En línea: ${p.demo}` : ''}`
  })

  const blog = posts.map((post) => `- [${post.data.title}](${url(`/blog/${post.id}`)}): ${post.data.description}`)

  return [
    header(),
    '',
    '## Proyectos',
    '',
    ...projects,
    '',
    '## Blog',
    '',
    ...(blog.length ? blog : ['- Todavía no hay artículos.']),
    '',
    '## Perfil',
    '',
    `- [Inicio](${url('/')}): presentación, sobre mí y contacto`,
    `- [Proyectos](${url('/proyectos')}): todos los proyectos`,
    `- [Blog](${url('/blog')}): artículos`,
    ...SOCIALS.map((s) => `- [${s.label}](${s.href})`),
    '',
    '## Optional',
    '',
    `- [Texto completo](${url('/llms-full.txt')}): las páginas de los proyectos y los artículos completos`,
    `- [RSS del blog](${url('/rss.xml')})`,
    `- [Sitemap](${url('/sitemap-index.xml')})`,
    '',
  ].join('\n')
}

/** Todo el contenido en un solo archivo: /llms-full.txt */
export async function buildLlmsFullTxt(): Promise<string> {
  const pages = await getProjectPages()
  const posts = await getPosts()

  const projects = PROJECTS.map((p) => {
    const page = pages.get(p.id)
    const parts = [`## ${p.title}`, '', `${p.kicker}${p.tech.length ? ` · ${p.tech.join(', ')}` : ''}`, '', p.description]
    if (page) {
      parts.splice(2, 0, `URL: ${url(`/proyectos/${p.id}`)}${p.demo ? ` · En línea: ${p.demo}` : ''}`, '')
      const { flow } = page.entry.data
      if (flow.length) {
        parts.push('', '### Cómo funciona', '', ...flow.map((s, i) => `${i + 1}. **${s.label} — ${s.title}:** ${s.detail}`))
      }
      // Los títulos del cuerpo bajan un nivel para quedar dentro del proyecto.
      parts.push('', (page.entry.body ?? '').trim().replace(/^(#{2,5}) /gm, '#$1 '))
    }
    return parts.join('\n')
  })

  const articles = posts.map((post) =>
    [
      `## ${post.data.title}`,
      '',
      `URL: ${url(`/blog/${post.id}`)} · ${isoDate(post.data.pubDate)}`,
      '',
      post.data.description,
      '',
      (post.body ?? '').trim().replace(/^(#{2,5}) /gm, '#$1 '),
    ].join('\n'),
  )

  return [
    header(),
    '',
    `Índice corto: ${url('/llms.txt')}`,
    '',
    '# Proyectos',
    '',
    projects.join('\n\n'),
    '',
    '# Blog',
    '',
    articles.length ? articles.join('\n\n') : 'Todavía no hay artículos.',
    '',
  ].join('\n')
}
