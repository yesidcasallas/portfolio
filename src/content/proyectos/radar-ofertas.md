---
diagram: 'radar'
flow:
  - label: 'Fuentes'
    title: 'Operadores'
    detail: 'Unos 80 operadores de Colombia, de Claro, Movistar y Tigo a cableras regionales, en internet fijo y móvil, más ofertas de ciberseguridad y cloud.'
  - label: 'Extracción'
    title: 'Python'
    detail: 'Un adaptador por operador, con arquitectura hexagonal, validación de datos y un plan de respaldo cuando un sitio cambia.'
  - label: 'Datos'
    title: 'PostgreSQL'
    detail: 'Fuente única de verdad: ofertas normalizadas, ubicación según el catálogo del DANE y sin duplicados.'
  - label: 'Consulta'
    title: 'Next.js'
    detail: 'Tableros, análisis competitivo, exportación a Excel y un agente con IA, con acceso según el rol de cada usuario.'
---

## El problema

Para competir hay que saber qué ofrece la competencia: qué planes, a qué precio, con qué velocidad y en qué ciudades. Pero cada operador publica sus ofertas en su propio sitio, a su manera, por separado para hogares, pymes y empresas, y las cambia sin avisar.

Con decenas de operadores, entre nacionales y regionales, y cientos de municipios, seguir el mercado a mano no es posible.

## La solución

El radar es una plataforma de **inteligencia competitiva**. Recoge automáticamente las ofertas de unos **80 operadores** de Colombia en **internet fijo y móvil**, y también ofertas de **ciberseguridad** y **cloud**. Las normaliza a un mismo formato y las guarda en una sola base de datos.

Sobre esos datos se trabaja de varias formas:

- **Aplicación web** para consultar, filtrar, analizar y exportar las ofertas.
- **Informe en Power BI** con la misma información, para análisis y presentaciones.
- **Alertas por Telegram** cuando aparece una oferta nueva o cambia un precio.

## Por qué arquitectura hexagonal

Cada operador es una fuente distinta, y cada sitio cambia cuando quiere. Con la arquitectura hexagonal (puertos y adaptadores), el núcleo del radar no sabe nada de HTTP ni de SQL: define qué necesita y cada operador tiene su propio adaptador que se lo entrega.

- **Cambios aislados:** si un operador rediseña su sitio, se ajusta solo su adaptador; sumar un operador nuevo no toca el resto.
- **Respaldo en tres niveles:** cada adaptador intenta primero la API o los datos estructurados del sitio, luego selectores de la página y, como último recurso, una lectura heurística. Si tiene que llegar al último nivel, avisa por Telegram que el sitio cambió.
- **Fallos contenidos:** los operadores se procesan en paralelo y con tiempo límite; si uno falla, la corrida sigue con los demás.
- **Datos validados:** cada oferta se valida contra el modelo del dominio antes de guardarse, y las que no cumplen se descartan.

## La aplicación web

Hecha en **Next.js** con **TypeScript** y organizada con **Clean Architecture** por funcionalidad. El scraper y la aplicación no se hablan directamente: se comunican solo a través de PostgreSQL.

- **Tableros y análisis competitivo** de precios, velocidades, tecnologías y cobertura.
- **Exportación a Excel** y **carga manual** de ofertas desde Excel.
- **Mis ofertas:** cada usuario puede registrar sus propias ofertas, con detección de duplicados.
- **Agente con IA:** un chat que responde preguntas sobre el mercado a partir de un resumen estadístico de las ofertas, y que puede trabajar con distintos proveedores de modelos de lenguaje.
- **Acceso por roles:** inicio de sesión con JWT y permisos por ruta, administrados desde la propia aplicación.

## Datos e infraestructura

- **PostgreSQL 16:** al guardar una oferta, la base de datos ubica su ciudad y departamento según el catálogo del DANE, y no guarda dos veces la misma oferta del mismo día.
- **Power BI:** las reglas de negocio, como qué cuenta como oferta nueva o como cambio de precio, viven en vistas SQL que el propio scraper mantiene al día, así el informe no las duplica.
- **Docker Compose:** la base de datos, la aplicación y el scraper corren en contenedores.

## Cobertura

- **Operadores:** unos 80, entre ellos Claro, Movistar, Tigo, ETB, WOM, Somos y Liwa, además de muchos operadores regionales.
- **Servicios:** internet fijo, planes móviles, ciberseguridad y cloud.
- **Segmentos:** hogares (masivo), pymes y empresas.
