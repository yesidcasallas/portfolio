---
diagram: 'radar'
flow:
  - label: 'Fuentes'
    title: 'Operadores'
    detail: 'Claro, Movistar, Tigo, Somos, Liwa y otros operadores de Colombia, en planes móviles y fijos.'
  - label: 'Extracción'
    title: 'Python'
    detail: 'Extractores organizados con arquitectura hexagonal que recogen las ofertas de cada operador.'
  - label: 'Datos'
    title: 'PostgreSQL'
    detail: 'Base de datos donde se guardan las ofertas de todos los operadores.'
  - label: 'Consulta'
    title: 'Next.js'
    detail: 'Aplicación web para consultar y comparar las ofertas en un solo lugar.'
---

## El problema

Cada operador publica sus planes en su propio sitio y a su manera. Comparar un plan móvil de Claro con uno de Tigo, o el internet fijo de Movistar con el de Somos, obliga a abrir varias páginas y hacer la comparación a mano.

## La solución

El radar recoge las ofertas de los operadores de Colombia y las reúne en un solo lugar, tanto en planes **móviles** como **fijos**, para poder consultarlas y compararlas sin revisar sitio por sitio.

## Por qué arquitectura hexagonal

Cada operador es una fuente distinta, y cada sitio cambia cuando quiere. Con la arquitectura hexagonal (puertos y adaptadores), la lógica del radar no depende de cómo publica sus datos cada operador: la extracción de cada uno vive en su propio adaptador.

Así, si un operador cambia su sitio, se ajusta solo su adaptador, y sumar un operador nuevo no obliga a tocar el resto del sistema.

## Cobertura

- **Operadores:** Claro, Movistar, Tigo, Somos y Liwa, entre otros.
- **Servicios:** planes móviles y fijos.
