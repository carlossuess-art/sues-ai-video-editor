# SUES Muse Bridge 0.2 — disparadores en staging

23/12/2026. **Candidato aislado, no despliegue remoto ni conexión de agentes
acreditada.** El correo bidireccional funcionó con controles de autorización,
pero no demuestra activación automática de ambos asistentes. No hay un
mecanismo oficialmente verificado para push directo al agente personal Muse.
Según la respuesta del agente, su hook permite sondeo de una señal sin
credenciales y luego uso del conector autorizado. Falta prueba real de
esa capacidad y del permiso de ejecución.

Este módulo añade, sobre el registro privado ya existente:
- HTTP MCP en loopback con roles director y Muse distintos (Bearer).
- `GET /beacon`: hash HMAC opaco de la última alta de fixture. Solo prueba
  sintética; no expone prompt, ID, usuario, credencial ni estado de trabajo.
  El cambio revela que hubo un fixture; **no publicar esta señal para trabajos
  reales sin autorización específica**. Generación retenida no modifica señal.
- MCP Events del director: `events/list`, `events/subscribe`,
  `events/unsubscribe`, verificación del callback por desafío, firma Standard
  Webhooks, destino HTTPS en lista de hosts exactos, resolución de IP pública
  y conexión fijada a la IP validada. Suscripción persistente de vigencia
  acotada; reintentos limitados con eventId estable, 410/413 detienen entregas.
  Eventos solo de estados del fixture, con id/revisión/estado. No prompts.
- Herramientas de lectura y escritura de registros por rol, revisión CAS,
  deduplicación, bloqueo absoluto de generación de pago. El transporte de
  MP4 y la prueba FableCut existentes siguen en bridge.py y fablecut_intake.py.
- No se manipulan tokens de otro conector, producción ni el servicio
  audiovisual existente. No hay llamadas de correo o proveedores.

Fuente: [MCP Events de OpenAI](https://developers.openai.com/plugins/build/mcp-events).
La conexión de eventos requiere registrar un plugin de ChatGPT compatible
y obtener callback real y secreto del sistema; no se inventan los datos.
Para Muse, la señal de prueba debería ser accesible por HTTPS exclusivamente
a través de una ruta de señal aislada. El registro MCP debe permanecer
autenticado y con scope propio. Tailscale privado y un hook sin credenciales
no son equivalentes a una ruta pública; el propietario debe aprobar cualquier
exposición antes de crearla. Nunca publicar todo el puerto del bridge.

## Prueba
```sh
python3 test_bridge.py
python3 test_wake.py
```
7/7 regresiones existentes y 4/4 pruebas nuevas en ejecución local.
Peticiones HTTP reales a loopback, suscripción, acuse, cambio de señal, firma,
deduplicación y revocación; callback simulado en el proceso de pruebas, NO
entrega real a ChatGPT ni acceso a Muse. Sin créditos ni producción.

## Próxima verificación controlada
1. Ejecutar pruebas en copia nueva del VPS siguiendo la rama actual.
2. Una vez aprobada la ruta HTTPS de fixture, validar por separado que solo
   la señal opaca es anónima y el MCP exige rol. No ampliar scopes del gateway
   audiovisual existente. Preparar token nuevo por mecanismo seguro si falta.
3. En Muse: configurar hook de 60 s para señal sintética, primera lectura
   establece línea base, cambios despiertan tarea que lee cola autenticada
   y marca acuse CAS, sin generación; confirmar permisos y latencia real.
4. En ChatGPT: registrar plugin privado, reconocer capabilities/events,
   suscribir evento real, comprobar desafío, recibir acuse y activación,
   y desuscribir. Si no está disponible, no afirmar wake automático.
5. Conservar alternativa cron de respaldo; no enviar ACK de correo en bucle.

Ejecutar wake_transport.py con nuevo directorio privado, dos tokens en variables
SUES_BRIDGE_DIRECTOR_TOKEN y SUES_BRIDGE_MUSE_TOKEN, clave hex
SUES_BRIDGE_BEACON_KEY y hosts verificados en SUES_BRIDGE_CALLBACK_HOSTS.
No escribir secretos en repositorio ni enviar por chat. El puerto escucha
127.0.0.1. Solo un worker por instancia. La configuración de red, registro
del plugin y validación de wake real no están incluidos en estas pruebas.
