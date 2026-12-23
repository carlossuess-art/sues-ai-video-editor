# SUES Muse Bridge · candidato 0.1 · 23/12/2026

**Estado: implementación aislada; no activada para Muse remoto ni producción.**
Se parte de la rama del protocolo maestro de producción y de su ruta nativa
FableCut (RUT-01). Conservar originales, permisos, vínculo proyecto/revisión,
preflight y doble QA. No publicar. GitHub es público: no guardar aquí credenciales,
medios reales, prompts privados, direcciones privadas ni datos personales.

## Vías verificadas

- [Muse Video 2 API oficial](https://dev.meta.ai/docs/muse-video):
  modelo `muse-video-2.0`, POST /v1/videos, consulta asíncrona y descarga de MP4;
  vídeo de 4–30 s con audio, referencias y correcciones.
  [Tarifa](https://dev.meta.ai/docs/pricing-rate-limits) por segundo en API;
  no equivale automáticamente a la cuota del agente Muse que usa el titular.
  No se ha configurado clave ni se ha solicitado generación.
- [Muse Code](https://dev.meta.ai/docs/muse-code) tiene ejecución sin interfaz,
  MCP y protocolo de sesión versionado (`muse serve`, `@muse-code/sdk`).
  [Autenticación](https://dev.meta.ai/docs/muse-code/auth) y
  [uso de vídeo](https://dev.meta.ai/docs/muse-code/video-generation) distinguen
  cuota de suscripción y pago por uso. No se ha probado que la cuenta actual
  tenga ese mismo derecho fuera de su aplicación. No se ha instalado ni iniciado sesión.
- Se ha comprobado que están activos el VPS y su pasarela audiovisual staging
  existente. Preferimos esa pasarela privada y la carpeta de coordinación ya
  creada a automatizaciones de navegador no oficiales o intermediarios de pago.
  La carpeta permite traspaso asíncrono, pero no demuestra que despierte a Muse.
  No se han modificado scopes, credenciales, puertos, proxy ni producción.

## Ejecutar pruebas sin créditos
Python >=3.12 y ffmpeg/ffprobe. Sin dependencias pip.
```sh
cd integrations/muse-bridge
python3 test_bridge.py
```
Genera cuatro segundos de patrón sintético mediante FFmpeg. Prueba llamadas
HTTP reales en loopback, dos roles y tokens separados, SQLite, concurrencia,
revisiones CAS, archivo MP4 y SHA-256, corrupción de archivo, descarga y corrección
vinculada. No demuestra una generación de Muse.

## Interfaces
`bridge.py DIRECTORIO_PRIVADO_NUEVO PUERTO` escucha solo en 127.0.0.1.
Dos tokens aleatorios independientes mediante variables de entorno secretas
`SUES_BRIDGE_DIRECTOR_TOKEN` y `SUES_BRIDGE_MUSE_TOKEN`; jamás imprimir ni subir.
Usar un usuario de servicio no privilegiado y directorio privado.
El servicio no admite URLs arbitrarias, shell, generación, publicación ni
escritura en proyecto activo. Para acceso remoto se necesita una pasarela
privada autenticada con TLS y scopes por agente; **aún no habilitada**.

- Director POST /v1/jobs (idempotency_key,prompt,duration,mode,aspect,parent_id?).
- Muse GET /v1/inbox, POST /v1/jobs/{id}/state {rev,state,note?}.
  Cola → reclamado → en curso; fallido o envío incierto son terminales.
- Muse PUT /v1/jobs/{id}/artifact, cabecera X-Job-Revision, MP4 ≤50 MB.
  Valida tamaño, duración, proporción y hash; subida idéntica no duplica.
- Ambos roles GET /v1/jobs/{id}, GET /v1/jobs/{id}/artifact.
- Las correcciones son nuevos trabajos con parent_id de un trabajo completo.
  No se sustituye el recurso anterior; mismo contenido no se encola de nuevo.
- Adaptador MCP stdio expone instrucciones y estados por rol; HTTP transfiere
  archivos. Solo para un programa local de confianza. La identidad/rol no debe
  ser indicado por el solicitante remoto.
- Costes: modo fixture significa **recurso sintético o existente ya autorizado**,
  nunca llamada de generación. Todos los trabajos mode=generation quedan
  retenidos en held_no_credit_authorization. No hay, en esta revisión, ruta
  de liberación, SDK ni clave de proveedor, ni reintento automático de un
  envío incierto. El futuro adaptador real debe exigir autorización específica,
  presupuesto máximo, reserva transaccional, ID real, reconciliación y coste
  comprobado antes de liberar reserva. No usar una API de pago con la suposición
  de que consume la cuota de la aplicación.

## Importación nativa FableCut (aislada)
`python3 fablecut_intake.py MP4_APROBADO MCP_SERVER_JS_EXISTENTE DIRECTORIO_QA_PRIVADO`
crea un directorio nuevo y proyecto vacío, llama a la importación MCP nativa,
relee el proyecto y compara SHA-256 de los bytes importados. Escribe recibo.
No acepta el proyecto de producción ni modifica una línea de tiempo real.
Reutiliza el patrón de importación nativa ya existente. Cuando se autorice
integración real, usar el wrapper nativo con objetivo, CAS, snapshot y controles
del protocolo. Importación no equivale a aprobación artística.

## Continuación exacta
1. Ejecutar pruebas aisladas en VPS y el MP4 sintético.
2. Verificar importación nativa contra el MCP existente en espacio desechable.
3. Solo si se autoriza el enrutamiento privado, añadir herramientas de puente
   a un scope staging separado; no habilitar shell, rotar secretos ni ampliar
   permisos genéricos. Verificar catálogo y prueba de ping/acuse del Muse real.
   Comprobar sesión y cuota; no copiar credenciales. Si no despierta de forma
   automática, conservar la bandeja compartida hasta acreditar un mecanismo
   compatible.
4. Con autorización expresa del coste o del recurso ya creado, probar vídeo real
   y corrección, conservar su ID y coste, importar en copia aislada de FableCut
   y verificar duración, hash y QA.
5. Actualizar estado y resultados con pruebas. Una ejecución sintética no
   acredita conexión al agente real ni autoriza producción.

## Resultados de prueba del 23/12/2026
- Entorno de desarrollo: 7/7 pruebas HTTP con MP4 sintético; comprobaciones
  de protocolo MCP stdio entre procesos de los dos roles, 5/5.
- VPS Hostinger: servidor nativo FableCut MCP localizado; prueba de importación
  en directorio temporal nuevo, usuario no privilegiado. Resultado real:
  ISOLATED_NATIVE_MEDIA_IMPORTED, 119007 bytes, revisión 1. SHA-256
  79ea2ec306711346d956b1890998c556d68f7dfc7f55a0afa78ea583f07d234d.
  Hash exacto del archivo de entrada e importado. No publicación ni cambios de
  producción. El test no realizó inferencia ni generación de vídeo externa.
- Pendiente: desplegar la bandeja HTTP/MCP en staging aislado, autenticar al
  agente real y validar un acuse. La bandeja privada de Drive se ha preparado;
  pendiente un acuse auténtico de Muse. No se registra su ubicación pública.
