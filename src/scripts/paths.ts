/** Ruta limpia, sin ".html" ni "/index" ni barra final: "/", "/proyectos". */
export function cleanPath(pathname: string): string {
  const p = pathname.replace(/\.html$/, '').replace(/\/index$/, '').replace(/\/+$/, '')
  return p === '' ? '/' : p
}
