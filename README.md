# Portafolio — Yesid Casallas

Sitio personal construido con [Astro](https://astro.build) y TypeScript. Es estático: no usa React ni otro framework en el cliente, solo unos scripts pequeños para el tema, el menú móvil y las animaciones.

## Requisitos

- Node.js **26.15.0 LTS**: la versión está fijada en `.nvmrc`, `.node-version` y `engines` de `package.json`. Con [fnm](https://github.com/Schniz/fnm): `fnm install 26.15.0` y luego `fnm use` (lee `.node-version`).
- pnpm 11

## Comandos

| Comando        | Qué hace                                                  |
| -------------- | --------------------------------------------------------- |
| `pnpm install` | Instala dependencias                                      |
| `pnpm dev`     | Servidor de desarrollo en `http://localhost:4321`         |
| `pnpm check`   | Revisión de tipos (`astro check`)                         |
| `pnpm build`   | Revisión de tipos + build de producción en `dist/`        |
| `pnpm preview` | Sirve `dist/` localmente                                  |

`pnpm-workspace.yaml` autoriza los scripts de instalación de `esbuild` y `sharp`, que pnpm 11 bloquea por defecto.

## Dónde editar

- **Textos, proyectos, habilidades y redes:** `src/data/site.ts`. El correo de contacto (`SITE.email`) se muestra solo cuando tiene valor.
- **Colores, tipografías y radios de cada tema:** `src/styles/tokens.css`.
- **Estilos compartidos (botones, pills, animaciones):** `src/styles/global.css`.
- **Secciones:** `src/components/`.
- **Dominio canónico:** `site` en `astro.config.mjs` (`https://yesidcasallas.com`). Los dominios `.online` y `www.yesidcasallas.com` redirigen con 301 desde `vercel.json`. El sitemap se genera en el build.
- **Páginas:** `src/pages/` (`/`, `/proyectos` y `/blog`). Los proyectos se editan en `src/data/site.ts` y se muestran en `/proyectos`.

## Página de un proyecto

Para que un proyecto tenga su propia página (`/proyectos/<id>`), crea
`src/content/proyectos/<id>.md`, donde `<id>` es el `id` del proyecto en `src/data/site.ts`.
Ejemplo: `radar-ofertas.md` → `https://yesidcasallas.com/proyectos/radar-ofertas`.

El nombre del archivo es lo que lo une con su proyecto. Si quieres que el archivo se llame
distinto, indica el proyecto con `proyecto: '<id>'` en el frontmatter. La URL siempre usa el `id`.

El título, el resumen, las tecnologías y la ilustración salen de `site.ts`. En el Markdown va el
detalle; el bloque `flow` (opcional) arma la sección "Cómo funciona":

```md
---
diagram: 'radar'   # opcional: diagrama de arquitectura ('radar', 'ips', 'geovisor', 'iga' o 'ciberfamilias', en src/components/diagrams/)
flow:
  - label: 'Fuentes'
    title: 'Operadores'
    detail: 'De dónde salen los datos.'
---

## El problema

Texto en Markdown…
```

En `/proyectos`, el proyecto enlaza solo a su página en cuanto el archivo existe.

## Blog

Cada artículo es un archivo Markdown en `src/content/blog/`. El nombre del archivo es la URL:
`mi-articulo.md` → `https://yesidcasallas.com/blog/mi-articulo`.

```md
---
title: 'Título del artículo'
description: 'Resumen de 120–160 caracteres para la lista, Google y redes.'
pubDate: 2026-12-14
updatedDate: 2026-12-20   # opcional
tags: ['Astro', 'SEO']    # opcional
draft: true               # opcional: se ve en `pnpm dev` pero no se publica
---

Contenido en Markdown. Los bloques de código se resaltan solos.
```

Se generan automáticamente la lista en `/blog`, el feed `/rss.xml`, el sitemap y los datos
estructurados (`BlogPosting`). El esquema está en `src/content.config.ts`.

## Temas

- **Claro:** estilo "storybook": blanco, tipografía redonda (Nunito), verde de marca y componentes tipo sticker.
- **Oscuro:** editorial monocromo: negro, Inter en pesos ligeros, esquinas rectas, botones píldora y un fondo líquido iridiscente solo en el hero.

El tema inicial sigue la preferencia del sistema; el botón de la barra lo cambia y lo guarda en `localStorage`. Todas las animaciones respetan `prefers-reduced-motion`.
