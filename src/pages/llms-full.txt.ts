import { buildLlmsFullTxt } from '../lib/llms'

/** /llms-full.txt: el sitio en Markdown para asistentes de IA (ver src/lib/llms.ts). */
export async function GET() {
  return new Response(await buildLlmsFullTxt(), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  })
}
