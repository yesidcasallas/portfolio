---
diagram: 'iga'
flow:
  - label: 'Carga'
    title: 'Asistente paso a paso'
    detail: 'Editores y administradores registran los valores de cada indicador y año; el asistente valida antes de guardar y admite guardados parciales.'
  - label: 'Cálculo'
    title: '51 calculadoras'
    detail: 'El backend calcula las variables derivadas de cada indicador, las normaliza de 0 a 1 y agrega el índice general y el de cada dimensión.'
  - label: 'Contexto'
    title: 'Interpretaciones y fichas'
    detail: 'Cada indicador lleva su interpretación cualitativa del año y su ficha técnica en PDF, para que el número no se lea solo.'
  - label: 'Consulta'
    title: 'Tableros públicos'
    detail: 'Medidor del índice, barras por dimensión e indicador, distribución por objetivos e histórico de cada indicador, sin iniciar sesión.'
---

## El problema

Una entidad del Gobierno de Colombia necesitaba medir **qué tan bien se gobierna lo ambiental en el sector minero-energético** y cómo cambia año a año. La metodología ya existía: **51 indicadores** en **11 dimensiones** (normativa, social, económica, transición energética, entre otras). Pero los datos vivían en hojas de cálculo y cada indicador tenía su propia fórmula, con bandas de puntaje, comparaciones con el período anterior y casos sin datos.

Calcular el índice a mano era lento, difícil de repetir y fácil de equivocar.

## La solución

Una plataforma web que convierte esa metodología en un sistema:

- **Asistente de carga:** guía paso a paso la captura de los valores de cada indicador y año, con validación antes de guardar y la marca explícita **Sin datos** cuando aplica.
- **Cálculo en el backend:** las 51 calculadoras producen cada indicador, lo normalizan y agregan el índice general y el de cada dimensión. Los tableros solo muestran lo que el servidor calcula.
- **Tableros públicos:** medidor del índice, barras por dimensión e indicador, distribución por objetivos e histórico de cada indicador.
- **Contexto:** interpretaciones cualitativas por año y fichas técnicas en PDF por indicador.
- **Administración:** usuarios con tres roles (público, editor y administrador), años disponibles y recuperación de contraseña por correo.

## Arquitectura

Tres capas con responsabilidades separadas:

- **Frontend:** SPA en **React 19** y **TypeScript**, organizada por *features*, con TanStack Router, Query y Table, Zustand, Zod, Tailwind CSS y ECharts para las gráficas.
- **API:** **Django 6** con **Django Ninja**: 79 endpoints documentados en OpenAPI, autenticación con JWT y reglas de autorización por rol.
- **Datos:** **PostgreSQL**; el esquema se crea y evoluciona solo con migraciones.

La sesión no guarda nada sensible en el navegador: el token de acceso dura 15 minutos y vive en memoria, y el de renovación va en una cookie `HttpOnly`.

## Calidad

Antes del paso a producción, el sistema pasó por una **revisión técnica externa**. Respondí sus hallazgos uno por uno:

- **Pruebas:** más de 340 pruebas de Django, más de 300 en el frontend con Vitest, 20 recorridos E2E y 33 pruebas de humo sobre el stack en Docker.
- **Oráculos de cálculo:** 246 pruebas comparan cada una de las 51 calculadoras con valores esperados obtenidos a mano, incluidos los bordes de cada banda de puntaje.
- **Seguridad:** dependencias actualizadas sin vulnerabilidades conocidas, protección para no quedarse nunca sin administradores, HTTPS y HSTS configurables, y un backend que no arranca en producción con una configuración de correo insegura.
- **Integración continua:** cada *merge request* ejecuta pruebas con cobertura, *build* y auditoría de dependencias.

## Despliegue

Corre en **Docker**: el backend con waitress detrás de **Nginx**, las migraciones se aplican en cada arranque y los datos iniciales se cargan solo en la primera instalación.

## Estado

Entregado con su documentación técnica, manual de usuario, plan de pruebas y casos de aceptación. Falta la validación final en la infraestructura de la entidad.
