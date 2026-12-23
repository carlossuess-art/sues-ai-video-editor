# Validación HTTPS del puente — 23/12/2026

Estado: staging temporal, no producción. No se ha generado contenido ni consumido créditos.
- 11/11 pruebas del puente y transporte pasaron también en VPS.
- Servicio del puente activo con usuario dinámico, estado privado (0700), namespace de red existente de staging y credenciales aleatorias distintas; tiempo máximo 3 horas. Los dos roles devolvieron catálogos diferentes y sin credencial el MCP devolvió 401.
- Se aisló la baliza en un segundo proceso: solo GET / o /beacon, valida formato opaco, rechaza GET y POST de /mcp. No accede a base de datos ni credenciales.
- Tailscale Serve, puerto alternativo privado, MCP autenticado. Tailscale Funnel, otro puerto, exclusivamente baliza. La ruta original del gateway sigue tailnet-only; servicios de gateway y ejecución activos. Desde el host fuera de la red del contenedor y desde el ordenador de Enky, la baliza HTTPS respondió 200. Desde el host externo, GET y POST /mcp en el puerto público respondieron 404. Desde el ordenador Enky el puerto MCP privado devolvió 503: no se acredita acceso de su plugin.
- Timer de retirada de 3 horas que apaga solo las dos rutas si coinciden exactamente con los destinos del ensayo, no hace reset ni toca 443 ni servicios existentes. No es un despliegue permanente.
- Se comunicó la baliza y el catálogo de herramientas a Muse por el hilo autorizado, sin credenciales. Pendiente comprobar hook nativo, conexión MCP de Muse con credencial propia vía formulario seguro, y un evento que despierte realmente a Enky. No dar por terminada la comunicación de punta a punta. El callback de OpenAI sigue sin host verificado, no se abre el allowlist a cualquier dominio.
- Nunca enviar tokens por correo, incluirlos en repositorio, permitir MCP sin autenticación, ni modificar producción. No exponer tareas reales por la señal sin permiso.

El nombre del host y las rutas privadas se conservan en el registro privado del proyecto, no en este repositorio público.
