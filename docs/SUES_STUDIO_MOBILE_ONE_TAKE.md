# SUES Studio móvil · candidato de carga única

31/12/2026 · Base ec85d718 · FableCut 1.18 y capa móvil V1.1. Sin despliegue, publicación, gasto ni aprobación artística.

## Alcance

La extensión se monta en el mismo servidor, dentro del filtro de peticiones de FableCut. La entrada es un diálogo táctil de la página nativa. «Editor» devuelve al lienzo y los controles avanzados. «Mis reels» vuelve a la revisión. La lista guarda en el navegador identificadores opacos y fechas, nunca palabras ni archivos. El historial del equipo y el proyecto activo delimitan las operaciones.

1. El cliente crea un UUID por intención y envía el cuerpo una vez. El servidor transmite a un temporal privado, calcula SHA-256 sin remux y verifica la autorización de ese medio antes de registrarlo. Se admite vídeo con audio de 0,5 a 120 s, sujeto al límite de bytes privado. Se conserva el bruto. El mapa de edición acepta intervalos retenidos y se cuantiza a 30 fps. El recorte opcional de pausas conserva la voz detectada. El descarte automático de tomas habladas fallidas sigue pendiente.
2. La transcripción de FableCut y el análisis persistido se reutilizan por fuente, proyecto y versión de política. El adaptador privado puede ejecutar faster-whisper local y el detector de ojos existente de MediaPipe, sin descarga de modelos. La geometría muestreada sirve para proponer una posición y un acercamiento. Requiere revisión sobre el vídeo final.
3. El director agrupa frases por palabras y pausas, detecta marcadores de giro, moraleja, citas y CTA, y da prioridad a las etiquetas de selección confirmada o delegada por ocurrencia. Es una heurística, puede omitir una moraleja implícita. Las tres recetas v2 cambian el agrupamiento, la entrada, la permanencia y el acercamiento. La moraleja recibe tipografía cinética según 158623. Solo se reutiliza un render MG-27 registrado cuya duración, texto, fuente, estilo y eventos coincidan. El candidato calcula dos tramos asimétricos, sin modificar la plantilla del VPS. No genera nuevos activos de pago.
4. Cada versión es una secuencia hermana. Los cambios son operaciones de FableCut. Se comprueban contexto TAV-01, identidad del proyecto, revisión y huella, recursos y FIRST-PASS sobre copia, autorización privada y lectura posterior de la escritura MCP. Una respuesta perdida se reconcilia por las huellas exactas previa y posterior. Una edición externa detiene la ejecución. No se vuelve a aplicar a ciegas. La edición rápida conserva el número de palabras y reexporta solo esa variante. Para otra duración utilizar las capas nativas.
5. La cola del editor procesa las versiones en serie. Con el render en pestaña la página tiene que seguir abierta. En modo headless se puede cerrar la interfaz después de terminar la carga. La extensión comprueba decodificación HD, tiempos y todos los fotogramas. Produce la revisión 540 mediante FFmpeg y verifica paridad SSIM, AAC, tamaño y HTTP 206 con la compuerta existente. Permite consultar y descargar el borrador de revisión. La acción HD requiere las dos auditorías perceptuales y la revisión móvil ligadas a las huellas. El control de la interfaz no sustituye a la protección del directorio de exportación por el host. Nunca publica.

## Reproducir en un checkout desechable

Usar Node 24, Python con Playwright, Chromium con H.264, FFmpeg y ffprobe. No instalar otro editor en el servidor. Desde la raíz de esta rama, con el puerto 7797 local libre, usar un directorio de pruebas vacío. El script QA modifica solo esa copia del código nativo y crea datos temporales independientes. No apuntar a un árbol instalado ni usar datos, claves o modelos de un propietario.

```sh
node scripts/check.mjs
node --test tests/engine-next/studio-take.test.js tests/engine-next/sues-delivery-gate.test.js tests/fablecut-autonomous-batch-plan.test.js tests/master-director-autonomous-preflight.test.js

# Si el origen local es el repositorio SUES
git fetch --depth=1 origin refs/pull/27/head
test "$(git rev-parse FETCH_HEAD)" = 79b376671ba96ea7fb761aaeba8b9ab954356dda || exit 1
qa=$(mktemp -d)
git clone --depth 1 --branch v1.18.0 https://github.com/ronak-create/FableCut.git "$qa/native"
git archive FETCH_HEAD ops/fablecut/mobile-v1_1 | tar -x -C "$qa/native" --strip-components=3
CHROMIUM_BIN=/usr/bin/chromium python3 scripts/fablecut/browser-studio-take.py "$qa/native"
```

La prueba local usa el compositor, API, secuencias, MCP y cola de exportación reales de la versión MIT fijada, con el módulo móvil del PR27 y el guard de la rama incorporado en la copia de prueba. La fuente son tres segundos de barras y señal de control. Palabras con tiempos prefijados, clasificación de B-roll y dos señales de ruido como sustitutos técnicos de las pistas. No es un ensayo de reconocimiento de voz, dirección sobre una persona, musicalización ni consentimiento. Nunca se inventan revisiones perceptuales.

## Conexión privada pendiente

- Usar una copia autorizada de staging con el MCP de Director ya presente, datos aislados, loopback 7797 o 17898 y autenticación del propietario. El preparador rechaza instalaciones sin marcador privado `.sues-isolated-qa`. Comprobar las anclas de server.js e index.html sobre esa copia antes de aplicar `node scripts/fablecut/prepare-studio-take.mjs RUTA_COPIA`. Referencia al código de la rama por ruta absoluta. No reutilizar el adaptador sintético.
- El host proporciona `SUES_TAKE_ISOLATED=1`, `FABLECUT_DATA_DIR` y `SUES_TAKE_POLICY` con ruta absoluta de un módulo privado 0600 fuera del árbol servido. Exportar por defecto el resultado de `privatePolicy` en `src/engine-next/studio/private-policy.js`. Proporcionar proyecto, SHA de una carga expresamente autorizada, versión de política, rutas a intérpretes y modelos ya disponibles y los adaptadores de confianza. No hay permisos predeterminados ni rutas para aprobar desde el cliente.
- `allow` debe autenticar acceso y vincular cada operación al proyecto, versión, fuente, caducidad y alcance real, incluida autorización creativa y técnica al escribir. `select` devuelve delegación verificable o selección existente por palabras. `catalog` entrega solo medios disponibles y registrados con ID, tipo, rol, URL nativa local, duración, SHA, derechos comerciales y alcance. `authorizedMotion` es opcional. `reviewProvider` aporta los dictámenes independientes y la revisión del móvil con sus huellas. Ninguna función sustituye a la autorización de la instalación.
- Probar una sola carga autorizada desde Pixel. Contrastar el SHA, comprobar palabras, rostro, planos, música y transiciones, reabrir las tres secuencias y descargar en el dispositivo. Contar rescates técnicos y correcciones. Meta de cero rescates y máximo tres correcciones. No promover si faltan evidencias.

## Operación y reversión

Una instancia privada por directorio de trabajo. Estados y recibos se guardan en `.sues-runs` con escritura atómica. Reanudar desde el mismo identificador. Si el servidor perdió un trabajo en memoria o no puede comprobar su salida, conciliar el recibo antes de reintentar. La carga interrumpida debe seleccionarse de nuevo. Si cambia el proyecto, conservar la edición humana y volver a leer. Las versiones de trabajo y las evidencias son privadas.

Para revertir el ensayo, cerrar la copia desechable y conservar su directorio de resultados para revisión. En una futura copia de staging, respaldar los ficheros nativos y los datos antes de aplicar. Para retirar la extensión deshabilitar las variables y restaurar server.js e index.html de la misma versión, retirando solo el script añadido. Recuperar una versión nativa previa únicamente con permiso y previa comprobación de revisión. No borrar medios ni tocar la instancia en servicio. Para revertir código sin desplegar, cerrar la PR candidata.

## Recibo de la candidata 114fcd76

Prueba local con Chromium 156 en emulación táctil. Capturas de entrada y resultados a 360, 393, 430 y 820 px. El recorrido interactivo principal se ejecutó a 393 px. Una carga de control produjo tres secuencias nativas y tres MP4 de 90 frames, 1080×1920 a 30 fps. Se reprodujo y descargó la vista previa. Tras recargar se rechazó un cambio con otra cantidad de palabras (HTTP 422 previsto), se corrigió un texto en Editorial y se abrió la secuencia en la línea de tiempo nativa. Revisiones de render 1, 2, 3 y 4. Las otras dos variantes conservaron sus archivos. Un segundo recorrido con estilo elegido reutilizó el análisis. Todas las vistas previas verificadas devolvieron 206 y el SSIM medio mínimo por versión vigente fue 0,99724. Pasaron las 40 pruebas dirigidas y el control sintáctico. La prueba no demuestra reinicio de servidor a mitad del render, QA humana, integración física ni funcionamiento con un bruto real.

## Piloto real y contrato de edición v2

El ingreso móvil de una grabación vertical autorizada expuso dos fallos reales. La extracción de audio del contenedor fallaba en el decodificador del modelo y el encuadre necesitaba subir la franja de texto. El adaptador extrae PCM mono local a 16 kHz y mide el espacio sobre la frente. El margen de pelo es una estimación que se debe contrastar con el vídeo.

- `select` conserva la autorización privada por huella. Los campos `anchors` y `corrections` corrigen tiempos de origen y errores de reconocimiento por ID. `joins` une dos fragmentos reconocidos como palabras distintas. `hold` conserva una pausa dentro de la frase. `breaks`, `roles` y `emphasis` dirigen el texto. Ni la interfaz ni los enlaces externos conceden derechos.
- `cuts` contiene intervalos conservados en segundos del bruto. Sin lista explícita, `trimSilence: true` intersecta silencios acústicos y huecos de ASR, dejando márgenes de respiración. Se rechazan cortes que pierdan una palabra o invadan su intervalo. Para cada tramo, V1 y A1 usan el mismo tiempo de origen y grupo de enlace. V1 queda silenciada. A2, A3 y A4 contienen música y efectos autorizados.
- Una placa de vídeo opcional `authorizedMotion(...).grade` conserva el reloj del bruto. Se verifica contra catálogo y huella como cualquier activo. Las tarjetas de moraleja se vinculan al texto, tema y fotogramas de entrada y salida. Las filas siguen siendo clips editables. La ilustración y la corrección de imagen de una placa preparada son parte del medio.
- «Aplicar cortes revisados» consulta al director de confianza, conserva el montaje anterior y recalcula las versiones con los mismos datos de voz y rostro. Se bloquea ante una escritura pendiente, un render activo o ediciones locales. Para cambiar el análisis base de futuras cargas, versionar la política.
- «Estilos y referencias» traduce instrucciones breves en español o estima cambios de plano y distribución de contraste en un vídeo propio. Se muestrean hasta 36 segundos, sin sonido. Un enlace requiere HTTPS directo, autorización, CORS, tamaño conocido y 256 MB como máximo. El navegador contacta con el servidor de origen y no sigue redirecciones. Se almacenan tres categorías locales. Solo estas categorías viajan al director. Es una aproximación, sin entrenamiento de modelos ni identificación de planos por IA.
- Para continuar al cerrar el móvil, configurar `exportWhere: 'headless'` y el Chromium compatible de FableCut mediante `FABLECUT_CHROME`. Mantener vivo el servidor. Ante la pérdida de la cola, comprobar el directorio y la revisión antes de cualquier reintento. El operador privado puede aportar `reconcile` con constancia verificable de ausencia de salida, identificador exacto del trabajo, revisión, huellas de proyecto y bruto y evidencia. Sin coincidencia, el flujo se detiene. El navegador carece de acceso a ese permiso.

### Verificación y límites

Una carga real en el navegador táctil de 393 × 852, con transcripción y medición facial locales, produjo tres secuencias nativas de 111 clips. Se probaron las instrucciones de estilo, la referencia local del mismo vídeo, la reanudación tras cerrar la pestaña y dos revisiones de selección. Una pausa ante la última palabra reveló un corte incorrecto que se corrigió por escucha. Un fallo del controlador de pruebas interrumpió el servidor. Se verificó la ausencia de salida y se reanudó la misma revisión sin repetir la escritura. Las comprobaciones dirigidas cubren también cortes intrapalabra, silencio fraccional al final, anclas, rechazo de referencias ajenas al esquema y persistencia de las filas de la moraleja.

La selección, los recursos originales y la revisión se prepararon con intervención del director. El ensayo no certifica autonomía completa, URL remota de terceros, teléfono físico ni doble auditoría independiente. Los activos privados, las URLs y los recibos del propietario quedan fuera del repositorio. Para revertir esta iteración en la candidata, revertir el commit de v2 y conservar datos y recibos privados. El servidor vivo y su configuración no forman parte del ensayo.
