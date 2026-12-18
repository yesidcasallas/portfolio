---
diagram: 'geovisor'
flow:
  - label: 'Fuentes'
    title: 'Formularios y capas'
    detail: 'Casos registrados en KoboToolbox, capas oficiales de ANM, ANH, UPME, Parques Nacionales y ANT, y los municipios del DANE.'
  - label: 'Servidor'
    title: 'Adaptadores y dominio'
    detail: 'Un adaptador por fuente; el dominio agrupa los registros en casos, los ubica en su municipio y calcula las cifras.'
  - label: 'Protección'
    title: 'BFF'
    detail: 'La única puerta del navegador: valida, guarda en caché y quita los datos personales. Si detecta uno, no publica nada.'
  - label: 'Consulta'
    title: 'Mapa y tablero'
    detail: 'Mapa con casos agrupados y capas, tablero con indicadores y gráficas, y la ficha de cada caso, con los filtros en la URL.'
---

## El problema

Una entidad del Gobierno de Colombia hace seguimiento a los **conflictos socioambientales** y a las **alertas tempranas** alrededor de proyectos de minería, energía e hidrocarburos. Los casos se registran en formularios de KoboToolbox, y la información que les da contexto (títulos mineros, áreas de hidrocarburos, infraestructura eléctrica, parques nacionales, territorios étnicos y campesinos) está repartida en los portales de varias entidades.

El visor anterior, hecho en Dash con Python, no cumplía los lineamientos de **GOV.CO** ni de accesibilidad. Además, los formularios guardan datos personales que no se pueden publicar.

## La solución

Un visor web que reúne todo en un mapa y un tablero:

- **Mapa:** los casos agrupados por subsector, con una ficha lateral, sobre **9 capas oficiales** que se pueden superponer.
- **Tablero:** indicadores, seis gráficas y una tabla que se puede descargar en CSV.
- **Ficha del caso:** el caso completo, desde el registro inicial hasta sus seguimientos y su cierre.
- **Filtros en la URL:** departamento, municipio, año, subsector y tipo de reporte. Un enlace comparte exactamente la misma vista.

## Datos personales

Los formularios traen nombres, correos, coordenadas exactas y textos libres. La protección está en la arquitectura, no en la buena voluntad:

- **Solo los campos necesarios:** el servidor le pide a KoboToolbox únicamente los campos que usa el visor.
- **Nunca la ubicación exacta:** cada caso se ubica en la cabecera de su municipio, con la tabla de municipios del DANE.
- **Falla cerrado:** antes de responder, cada ruta revisa la respuesta y, si detecta un dato personal, no publica nada. Las pruebas de seguridad lo verifican en todas las rutas.
- **El token nunca sale del servidor:** el navegador no llama a KoboToolbox ni a los servicios de mapas de las entidades.

## Accesibilidad y GOV.CO

- **WCAG 2.1 AA,** con modo de alto contraste y navegación completa con teclado.
- **Alternativa en lista para el mapa,** para quien no puede usarlo.
- **Lineamientos GOV.CO,** con un sistema de diseño propio en Figma y tokens en CSS.
- **Pruebas de accesibilidad automáticas** con axe.

## Arquitectura

Arquitectura por capas con un **BFF** (backend for frontend), una variante ligera de puertos y adaptadores:

- **Adaptadores:** un cliente por fuente (KoboToolbox, nueve servicios ArcGIS y la tabla del DANE), con tiempo límite, reintentos y errores tipados.
- **Dominio:** tipos y esquemas **zod**, y funciones puras que agrupan los registros en casos, filtran y cuentan. Los indicadores, las gráficas y la tabla salen de las mismas funciones, así que nunca se contradicen.
- **BFF:** las rutas de la API son la única puerta del navegador; validan, quitan los datos personales y guardan en caché cada fuente según cuánto cambia, de 15 minutos a 7 días.
- **Interfaz:** **Next.js** con **React** y **TypeScript** estricto, Server Components por defecto y **MapLibre GL** para el mapa.
- **Docker:** imagen independiente con verificación de salud, lista para desplegarse detrás del proxy de la entidad.

## Calidad

- **Más de 2.200 pruebas** con Vitest: unitarias, de contrato, de seguridad y de componentes, con una cobertura mínima del 90 % en el dominio.
- **Pruebas de punta a punta** con Playwright, en escritorio y en móvil, más pruebas visuales y de accesibilidad.
- **Suite optimizada:** las pruebas pasaron a correr un 37 % más rápido con un 47 % menos de memoria, aun con más pruebas.
- **Desarrollo con agentes de IA:** un equipo de agentes con roles definidos, un tablero de tareas y las decisiones documentadas.

## Estado

El mapa, el tablero, la ficha del caso, las capas y los controles de datos personales están listos. Falta el mapeo de actores, que depende de un formulario que todavía no existe.
