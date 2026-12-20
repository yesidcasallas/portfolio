---
diagram: 'ciberfamilias'
flow:
  - label: 'Ruta'
    title: 'Estudiantes o familias'
    detail: 'Cada persona sigue su ruta: la de estudiantes de 10.° y 11.° o la de padres, madres y cuidadores, con módulos cortos.'
  - label: 'Lección'
    title: 'Poca lectura'
    detail: 'Micro-lecciones de pocos minutos sobre huella digital, phishing, malware, redes sociales o control parental.'
  - label: 'Juego'
    title: 'Calificado en la base de datos'
    detail: 'Quiz, verdadero o falso o sopa de letras. Postgres califica el intento; el navegador nunca ve la respuesta correcta.'
  - label: 'Panel'
    title: 'Lo que ve el docente'
    detail: 'El avance de cada estudiante, las actividades con mejores resultados y los conceptos con más errores.'
---

## El problema

El contenido de un semillero escolar de ciberseguridad vivía en Google Classroom como **tareas estáticas**: lecturas y formularios. Los estudiantes se aburrían y los docentes no tenían forma de saber qué tema se entendió, cuál no gustó ni dónde fallaban los estudiantes o sus familias.

Además, los riesgos digitales no solo tocan a los jóvenes: los padres y cuidadores también necesitan aprender a acompañarlos.

## La solución

Una plataforma web **minimalista y gamificada**, con una acción principal por pantalla y nunca más de dos pantallas seguidas de lectura:

- **Dos rutas:** una para estudiantes de grado 10.° y 11.° (huella digital, protección digital, redes sociales, malware…) y otra para padres, madres y cuidadores (noticias falsas, identidad digital, control parental…).
- **Juegos en cada lección:** quiz, verdadero o falso y sopa de letras, con puntaje de aprobación.
- **Panel docente:** avance por estudiante, resultados por actividad y los conceptos con más errores, para saber qué reforzar.

## Seguridad y privacidad

Los usuarios son **menores de edad**, así que la seguridad está en la base de datos y no solo en la aplicación:

- **Seguridad por fila (RLS):** cada consulta pasa por Supabase con el token del usuario, y Postgres decide qué filas puede ver.
- **Calificación en el servidor:** una función de Postgres califica cada intento. La columna que marca la respuesta correcta no es legible para los usuarios, ni siquiera consultando la API directamente.
- **Sesión en cookies `httpOnly`:** el navegador no habla con Supabase; el inicio de sesión pasa por Server Actions de Next.js.
- **Límite de peticiones** en el inicio de sesión y en el envío de intentos, con Valkey.
- **Datos mínimos:** de cada persona solo se guarda el nombre, el rol y el grado.

## Arquitectura

- **Web:** **Next.js 16** con App Router, Server Components, Server Actions y React Compiler, y **Tailwind CSS 4**. El backend va en capas: repositorios, *mappers* a tipos de dominio, servicios y acciones.
- **Datos y autenticación:** **Supabase autohospedado**: Postgres 17, GoTrue, PostgREST y un gateway Envoy.
- **Caché:** **Valkey 8** guarda el catálogo de cursos y aplica los límites de peticiones.
- **Infraestructura:** todo se levanta con **Docker Compose**: la base de datos aplica las migraciones y el contenido de los cursos en el primer arranque.

Las decisiones importantes quedaron documentadas en registros de arquitectura (ADR): Supabase autohospedado, Valkey, autenticación con Server Actions y calificación en la base de datos.

## Estado

MVP funcional con los cursos cargados, los tres tipos de juego y el panel docente. Lo siguiente: más mecánicas de juego (parejas, ordenar pasos, cazador de phishing), las aulas con código para que cada docente agrupe a sus estudiantes y el vínculo entre acudiente y estudiante para ver el progreso.
