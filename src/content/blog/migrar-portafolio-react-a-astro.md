---
title: 'Migré mi portafolio de React a Astro: qué cambió y qué aprendí'
description: 'Pasé mi portafolio de una SPA en React a un sitio estático con Astro. Estos fueron los problemas de SEO, accesibilidad y rendimiento que encontré y cómo los resolví.'
pubDate: 2026-12-14
tags: ['Astro', 'SEO', 'Accesibilidad', 'Rendimiento']
---

Mi portafolio era una aplicación de una sola página hecha con React y Vite. Funcionaba, se veía bien y tenía animaciones, pero cuando lo revisé con calma encontré varios problemas que no se notaban a simple vista. Esta es la historia de por qué lo migré a [Astro](https://astro.build) y qué arreglé en el camino.

## El punto de partida

Un portafolio es, casi siempre, contenido estático: quién eres, qué has hecho y cómo contactarte. Aun así, el mío enviaba unos 65 kB de JavaScript comprimido solo para pintar texto e imágenes. Todo el contenido se generaba en el navegador, así que sin JavaScript la página llegaba vacía.

Eso por sí solo no es grave, pero se sumaba a otros detalles.

## Lo que encontré al revisarlo

### Un `robots.txt` que bloqueaba el sitio

Tenía estas líneas, pensadas para "no indexar archivos innecesarios":

```txt
Disallow: /assets/*.js$
Disallow: /assets/*.css$
```

En una SPA, eso es justo lo contrario de lo que quieres: Google necesita ejecutar el JavaScript para ver el contenido. Al bloquearlo, el buscador veía una página en blanco. Fue el error de SEO más grave y el más fácil de pasar por alto.

### Parpadeo del tema

El tema claro u oscuro se aplicaba en un `useEffect`, es decir, después de que React cargaba. Durante unos milisegundos la página aparecía sin colores y luego "saltaba" al tema correcto.

### Títulos con palabras partidas

Para evitar que los títulos grandes se salieran de la pantalla, había usado `word-break: break-word`. El desborde desaparecía, pero a cambio aparecían cosas como "resultado / s reales" o "Construya / mos". La solución correcta era ajustar el tamaño de la letra, no esconder el problema.

### Sin navegación en móvil

Por debajo de 900 px, los enlaces de la barra se ocultaban y no había un menú que los reemplazara.

## Por qué Astro

Astro genera HTML estático en el build y solo envía JavaScript donde hace falta. Para un portafolio eso encaja perfecto: el contenido llega completo en el HTML, Google no necesita ejecutar nada para leerlo y la página carga rápido incluso con mala conexión.

Además, quería tener páginas reales para proyectos y artículos, con su propia URL, y eso en Astro es simplemente crear un archivo en `src/pages/`.

## Cómo resolví cada problema

### El tema, antes del primer pintado

En lugar de esperar a JavaScript del lado del framework, un pequeño script en el `<head>` decide el tema antes de que el navegador pinte nada:

```html
<script is:inline>
  (function () {
    var theme = localStorage.getItem('yc-theme')
    if (theme !== 'light' && theme !== 'dark') {
      theme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
    }
    document.documentElement.setAttribute('data-theme', theme)
  })()
</script>
```

Respeta la preferencia del sistema la primera vez y recuerda la elección del usuario después.

### Tamaños de letra que caben

Cada título grande usa `clamp()` calculado para que la palabra más larga quepa en una pantalla de 360 px. Nada de cortar palabras: si "Construyamos" tiene 12 letras, el tamaño máximo se calcula para que entren las 12.

### Un menú móvil con la Popover API

El menú móvil usa el atributo `popover` de HTML. El navegador se encarga de abrirlo, cerrarlo con Escape o al tocar fuera, y de ponerlo por encima de todo. Casi no necesité JavaScript.

### Contraste de verdad

El nuevo diseño usa un verde muy vivo, `#58cc02`. Se ve genial como relleno, pero como texto sobre blanco tiene un contraste de 2,1:1, muy lejos del 4,5:1 que pide WCAG. Lo mantuve para botones y fondos, y para el texto uso tonos más oscuros que sí cumplen.

### Movimiento con respeto

El sitio tiene bastantes animaciones: títulos que aparecen línea por línea, líneas que se dibujan, un carrusel de tecnologías. Todas se desactivan si el sistema tiene activada la opción de reducir movimiento, y el contenido nunca depende de ellas para verse.

## El resultado

Después de la migración, Lighthouse le da al sitio 100 en SEO, 100 en accesibilidad y 100 en buenas prácticas. El HTML llega completo, hay un sitemap generado automáticamente, datos estructurados para Google y URLs limpias como `/proyectos` y `/blog`.

Lo más valioso no fue la puntuación, sino lo que aprendí: varios de estos problemas los había introducido yo mismo intentando arreglar otros. Revisar con herramientas reales (Lighthouse, el lector de contraste, distintos tamaños de pantalla) encuentra cosas que a simple vista no se ven.

Si tienes un portafolio en una SPA, vale la pena preguntarte si de verdad necesita ser una aplicación. Muchas veces, una página estática bien hecha es más rápida, más accesible y más fácil de encontrar.
