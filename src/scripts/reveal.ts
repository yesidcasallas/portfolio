/**
 * Revela elementos con [data-reveal] al entrar en pantalla.
 * Retraso opcional: data-delay="120" (ms). Se ejecuta una sola vez por elemento.
 */
export function initReveal(): void {
  const items = document.querySelectorAll<HTMLElement>('[data-reveal]')
  if (!items.length) return

  items.forEach((el) => {
    const delay = el.dataset.delay
    if (delay) el.style.setProperty('--delay', `${delay}ms`)
    el.querySelectorAll<HTMLElement>('.line > span').forEach((span, i) => {
      span.style.setProperty('--i', String(i))
    })
  })

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduced || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-in'))
    return
  }

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add('is-in')
        io.unobserve(entry.target)
      }
    },
    { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
  )

  items.forEach((el) => io.observe(el))
}
