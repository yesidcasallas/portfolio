---
diagram: 'ips'
flow:
  - label: 'Autorización'
    title: 'Preautorizaciones'
    detail: 'La IPS crea cada preautorización, le asigna de uno a tres profesionales y la asocia a la autorización de la EPS.'
  - label: 'Radicación'
    title: 'Cuenta de cobro'
    detail: 'El profesional agrega a sus pacientes, que se llenan solos con la preautorización, y carga los soportes en PDF.'
  - label: 'Validación'
    title: 'Lectura con IA'
    detail: 'Claude lee los PDF, incluso escaneados, y las reglas del sistema deciden si los soportes están completos.'
  - label: 'Auditoría'
    title: 'Facturación y pago'
    detail: 'Facturación revisa cada servicio y reporta novedades; Contabilidad paga las cuentas aprobadas.'
---

## El problema

En una IPS, cada atención pasa por muchas manos. La IPS consigue la autorización de la EPS, asigna a los profesionales que atienden al paciente, ellos cobran sus servicios con soportes como la historia clínica y la planilla de firmas, y Facturación revisa que todo cuadre antes de cobrarle a la EPS.

Cuando eso se lleva por correo, hojas de cálculo y carpetas compartidas, la información llega incompleta o no coincide: un día cobrado sin firma, un paciente con otro documento, más sesiones de las autorizadas. Cada error se descubre tarde y retrasa la facturación y el pago.

## La solución

Una plataforma web para una **IPS en Colombia** que lleva todo el proceso en un solo lugar, con **seis roles** y lo que cada uno puede ver y hacer:

- **IPS:** crea las preautorizaciones con un número que se genera solo, asigna los profesionales (con turnos cuando son cuidadores) y carga las autorizaciones de la EPS.
- **Profesional de la salud:** arma su cuenta de cobro con las preautorizaciones que le asignaron. El paciente se llena solo y el sistema no le deja cobrar más sesiones de las que le quedan.
- **Facturación:** audita cada servicio radicado y reporta novedades, que el profesional subsana.
- **Contabilidad:** paga las cuentas de cobro aprobadas.
- **Administración y Recursos Humanos:** gestionan los usuarios.

El dashboard muestra el avance del mes, y los avisos llegan por correo y en una campana de notificaciones.

## Validación de soportes con IA

Revisar soportes a mano es lento y propenso a errores. La plataforma los valida antes de que la cuenta se radique:

- **El modelo extrae, el código decide.** Claude Haiku lee cada página de los PDF, incluso escaneados, y responde en JSON con salida estructurada: las firmas de cada día, las fechas de la historia clínica, los datos del paciente. Las reglas que deciden si los soportes están completos viven en el código, no en el modelo.
- **Elegido con pruebas.** Antes de decidir se comparó con un modelo local de 8B sobre documentos sintéticos. El modelo local dio por firmado un día sin firma y leyó mal el documento de un paciente, justo los errores que más importan.
- **Evaluable sin datos reales.** Los documentos sintéticos y sus respuestas esperadas permiten medir la lectura cada vez que cambia algo, sin enviar documentos de pacientes.

## Datos de salud

La plataforma maneja historias clínicas y datos personales, así que la seguridad está en la arquitectura:

- **Permisos en la base de datos:** PostgreSQL con **Row Level Security**, para que cada rol solo pueda leer lo suyo, con pruebas automáticas de esos permisos.
- **El navegador nunca habla con Supabase:** la web inicia sesión con cookies httpOnly y entrega los PDF desde su servidor, guardados en buckets privados.
- **Datos sensibles cifrados,** como las cuentas bancarias de los profesionales.

## Arquitectura

- **Next.js** con **TypeScript** hace de aplicación web (una PWA responsive) y de API, organizada en módulos (identidad, autorizaciones, radicación, soportes y lectura) con capas de dominio, aplicación e infraestructura.
- **Supabase autohospedado** aporta la autenticación, PostgreSQL y el almacenamiento de archivos.
- **Redis con BullMQ** guarda los borradores de las cuentas de cobro y la cola de validaciones con IA.
- **Resend** envía los avisos por correo.
- **Docker Compose** levanta todos los contenedores.

## Cómo se construyó

- **Requerimientos con el cliente:** más de 500 requerimientos funcionales numerados, con casos de uso y modelo de datos.
- **Decisiones documentadas:** 11 registros de decisiones de arquitectura (ADR) y diagramas C4.
- **Pruebas y migraciones:** más de 100 archivos de pruebas y la base de datos versionada con migraciones.
- **Estado:** MVP en pruebas con usuarios reales.
