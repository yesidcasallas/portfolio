import rss from '@astrojs/rss'
import type { APIContext } from 'astro'
import { SITE } from '../data/site'
import { getPosts } from '../lib/blog'

export async function GET(context: APIContext) {
  const posts = await getPosts()
  return rss({
    title: `Blog de ${SITE.name}`,
    description: 'Desarrollo web FullStack, rendimiento, accesibilidad y lo que aprendo construyendo productos.',
    site: context.site ?? 'https://yesidcasallas.com',
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: `/blog/${post.id}`,
      categories: post.data.tags,
    })),
    customData: '<language>es-co</language>',
    trailingSlash: false,
  })
}
