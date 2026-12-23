# SUES Muse Bridge — canal de retorno privado (2026-12-24)

Estado: candidato aislado; **no conectado al servicio de túneles ni activado**.
No hubo generación, gasto de créditos, llamadas a modelos, cambios de
producción ni nuevas rutas públicas. El entorno temporal anterior ya se retiró.

## Arquitectura

Freya registra un estado de un fixture mediante su MCP autenticado, como en
la prueba real de ida (37 s). El propio VPS emite un evento MCP firmado a
ChatGPT, de forma independiente de Muse Mail o de publicar un comentario
GitHub. La prueba anterior del disparador GitHub (3,419 s) demuestra que la
recepción de eventos puede despertar el Dot, pero requirió confirmación
individual de Muse y no es una solución permanente.

Para no publicar el MCP del puente, se ha preparado **Secure MCP Tunnel**:
https://developers.openai.com/api/docs/guides/secure-mcp-tunnels .
El túnel sale por HTTPS desde la red privada; no abre firewall de entrada.
El proxy `event_only_proxy.py` es independiente y restringido. Su único tool
es una comprobación de salud; no permite leer encargos, crear trabajos ni
acceder a medios. El token de director nunca sale del entorno privado.
Los métodos de suscripción usan el registro y firma existentes:
https://developers.openai.com/plugins/build/mcp-events .
Los eventos fixture contienen solo ID opaco, estado y revisión. Se rechazan
destinos de callback no aprobados, y los reintentos conservan eventId.

## Validación del candidato

- Suite de 15 pruebas locales: 7 puente, 4 transporte de eventos, 4 proxy.
- Pruebas reales HTTP loopback: roles separados, rechazo de token
  incorrecto, bloqueo de herramientas privadas, descubrimiento legacy y
  MCP 2.0, verificación simulada del callback, un único aviso, unsubscribe,
  confirmación de estado y ausencia de texto de encargo en el aviso.
- Callback de ChatGPT real: todavía no verificado. El callback de pruebas
  es simulado, no se debe confundir con un aviso real.

Cliente oficial OpenAI v0.0.23 instalado en una carpeta aislada del VPS.
SHA-256 del archivo de release verificado contra metadatos oficiales de
GitHub: efec9415c4a565f569d93cb535782428bf53d0ec9566afbb80a352e8525c192f.
Comando `--version` devuelve v0.0.23 (commit 72a71696e39463b60e1b9a9eb87fe98d75c3aec1).
Se verificaron las opciones de cabeceras estáticas mediante referencia a
archivo/variable de entorno y health loopback; UI administrativa desactivada.

## Activación (no realizada)

1. Confirmar que el servicio de transporte seleccionado no genera cargos
   adicionales. La documentación pública no especifica una tarifa de túnel;
   no asumir gratuidad por omisión. No hacer llamadas Responses API.
2. En la organización Platform del usuario, crear o reutilizar un túnel
   vinculado a su workspace ChatGPT. Requiere Tunnels Read + Manage.
   Obtener una credencial de ejecución exclusiva, Tunnels Read + Use;
   nunca permiso general de modelos ni clave de administración persistente.
3. Guardar credenciales mediante entrada segura y archivo protegido en el
   VPS. Conservar director y entrada del proxy separados. Usar referencias
   `env:` o `file:` del binario; no valores en argumentos, GitHub ni logs.
4. Ejecutar backend privado y proxy loopback en namespace aislado; verificar
   que sus puertos no son accesibles desde Internet. Configurar túnel con
   URL privada del proxy y cabeceras de descubrimiento y transporte estáticas
   mediante referencias a secretos. Mantener health en loopback; admin UI
   deshabilitada. Verificar `doctor` y `readyz`.
5. Crear plugin privado mediante ChatGPT > Plugins > Añadir servidor MCP
   personalizado > Tunnel; asociar identidad y permiso del usuario.
   Verificar tool health y suscripción nativa de eventos. El hostname real
   de callback requiere validación/allowlist exacta; no aceptar arbitrarios.
6. Repetir fixture de principio a fin: Enky encola, hook de Freya reclama
   con su identidad autorizada, VPS envía un único evento firmado, Enky
   despierta sin intervención y lee estado. Registrar latencia y recibos.
   Si el cliente/plugin no admite eventos, parar y no afirmar autonomía.
7. Solo tras prueba real y autorización de despliegue estable dentro del
   alcance acordado, supervisar servicios con rollback y verificar que
   no afectan a producción. Los trabajos de pago continúan bloqueados.

El registro de continuidad privado conserva el estado operativo. Este
documento no incluye credenciales, URLs privadas ni datos del usuario.
