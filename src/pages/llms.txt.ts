import { buildLlmsTxt } from '../lib/llms'

/** /llms.txt: el sitio en Markdown para asistentes de IA (ver src/lib/llms.ts). */
export async function GET() {
  return new Response(await buildLlmsTxt(), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
