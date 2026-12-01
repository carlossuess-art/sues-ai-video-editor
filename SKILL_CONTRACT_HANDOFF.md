## 01/12/2026 · FIRST-PASS-01 · Aprendizaje consolidado y preflight de primera entrega

Carlos confirma la referencia artística y mezcla de Presencia rev973/v57 (autosave974) y solicita que el siguiente Reel llegue al nivel aprobado sin depender de sus correcciones. [Norma consolidada obligatoria](docs/SUES_REEL_FIRST_PASS_20261201.md). Film Director/Producción Autónoma privado **1.8.3**, release `pluginrel_6b0f4fe100688191b0b4d2770515dab0`, 23 archivos conservados; QA_ENTREGA_TOTAL_20261201.md contiene FIRST-PASS-01 y fue leído de vuelta. Config `sues-production-policy.json` 2026.12.01.2: CAM-CAP-02 posición adaptativa, agrupación, proporción tipográfica, referencia nativa de sombra negra, zoom ocular, matte, recursos idóneos, MG y nivel AAC. La norma posterior prevalece sobre preferencia fija bajo barbilla; no imponer audio, objetos ni frases de Presencia a otro Reel.

**Contrato de ejecución en rama:** antes de escribir en FableCut, compilar el plan nativo sobre una copia del proyecto; incorporar `firstPassRoles` al `native-plan.json` con `projectFingerprint=SHA256(JSON.stringify(snapshot))`, roles explícitos para cada texto y vídeo (IDs con prefijo compId/ si anidados), frase/zona de cada caption, evidencia y ancla ocular de cada presenter, `mattePairs` vinculados a subject/presenter/matte y evidencia de alineación. Ejecutar `node scripts/engine-next/sues-native-delivery-gate.mjs preflight PRIVATE_QA_DIR` con `native-preflight-project.json` y `native-plan.json` (archivos 0600, directorio 0700). Exit 2 = corregir, 0 = control estructural superado, nunca aprobación artística. Tras ejecución CAS y readback, actualizar la vinculación al snapshot real solo después de comprobar correspondencia, y pasar prepare/verify/preview/deliver con el mismo plan y SHA; no inventar clasificación, evidencias ni aprobación. El entrypoint existente rechaza manifest obsoleto o defectuoso; `preview` admite media o exports privados, verifica nivel AAC final ≤−1 dBTP y LUFS medidos. Los 116 controles anteriores pasan a **126 por cada pasada** (R01–R20, D01–D77 y 29 adicionales); 252 decisiones con evidencia, más la cobertura visual íntegra independiente. La evidencia perceptual sigue siendo necesaria; la comprobación de propiedades no ve/escucha por sí sola el Reel.

**Pruebas verificadas en copia aislada VPS:** 16/16 tests unitarios del gate (incluidos rechazos por deformación, sombra/caja, media faltante, frase dispersa, zoom, matte, evidencia, AAC); CLI con snapshots auténticos: rev957 exit2, cinco defectos (AR-01/03 sin push-in, CAP-001/015/016 deformados); rev973 exit0, cero incidencias estructurales. Las clasificaciones retrospectivas proceden del plan real `cta-plan-final.json` y la evidencia de matte, no son doble QA. Código `68da52a1cc312e047086dc4a5a4f7d9ebcc89724`, tests `c9361c77e114adbfc1a5406d55922e621b9035b0`, CLI `3d77ac9faa5c6bcf37ace369bc4d508b1a9abe98`, política `354e669d554ef389c3586765855583b3e59243e9`. Sin merge/despliegue de producción ni integración E2E del editor vivo; seguir usando ruta nativa autorizada RUT-01, ejecutar este preflight explícitamente desde el operador. Límite de gate actual 3600 frames; no omitir evidencia en vídeos más largos: ampliar o segmentar con continuidad comprobada antes de entregar. La publicación del Reel Presencia está autorizada pero sigue bloqueada por transferencia privada a Metricool; no fue publicada. No abrir el editor ni cambiar proxy/DNS/producción. Próxima producción: cargar reglas vigentes, preparar recursos antes de montaje, validar composiciones críticas, corregir por ID/frame antes de enviar, dos auditorías perceptuales reales, MP4 ligero directo primero. 

## 25/11/2026 · RUT-01 · Producción nativa operativa primero

Decisión de Carlos: usar la vía MCP nativa móvil existente para editar el Reel autorizado, sin convertir el orquestador experimental Master Director/ledger en requisito de la edición nativa. Separar producción de desarrollo. Mantener la tabla A/V, preproducción esencial, SEL-01, TAV-01, alcance autorizado, CAS, snapshot, lotes, recibos, lectura posterior y doble QA. No simular aprobación humana, usar force ni eludir controles efectivos de la herramienta elegida. Fuente prioritaria: [Protocolo Maestro RUT-01](docs/SUES_PROTOCOLO_MAESTRO_PRODUCCION_AUTONOMA_20261124.md), commit b6cfc0a5. Skills publicadas y verificadas: Film Director 1.7.9, Continuidad 1.0.3, HyperFrames 1.0.2, Server Console 1.0.2. Roadmap y registro privado sincronizados. Precedente móvil manifestación p_ac513f2e6a rev521/147 clips. Respiración p_09711868a5 rev527/31 medios/14 pistas/1 clip original; 33 ocurrencias confirmadas, no montaje creativo acreditado todavía. Reutilizar sin duplicar. La rama contiene experimentos de delegación exact-proof no desplegados y no necesarios para este flujo; no modificar más infraestructura salvo bloqueo real. Los contratos y controles del servicio con ledger siguen vigentes cuando se utilice esa ruta.

# SUES MASTER DIRECTOR · Contrato de entrega de la skill

Fecha: 2026-11-05. Fuente revisada: rama feat/master-director-story-orchestration-20261104, commit 0c1ded0cc49f0027d81504c705657764586c40d3. Las 20 reglas aprobadas son requisitos de producto, no prueba de implementación. Este documento fija el objetivo de integración; **no afirma que la pantalla actual lo acepte ni que el sistema ya ejecute todo lo descrito**. No modificar la skill para emitir extensiones como si estuvieran operativas: preservar la información y bloquear la ejecución hasta conectar y validar.

## ACTUALIZACIÓN OPERATIVA · 11/11/2026

Esta sección prevalece sobre las descripciones de estado históricas de 05/11, sin relajar el contrato ni las reglas creativas. Skill privada 1.7.1 publicada y releída mediante Plugin Creator, política 10/11 conservada y referencia obligatoria FABLECUT_NATIVE_HANDOFF_20261111.md añadida. Una sesión antigua puede seguir mostrando 1.7.0. Consultar [flujo nativo privado y pruebas](docs/engine-next/FABLECUT_STORY_AUTOMATION_20261110.md) y [checkpoint activo](docs/SUES_MASTER_DIRECTOR_CHECKPOINT_ACTIVO.md).

- El flujo privado nativo ya conecta story canónica, MasterDirectorProjectStore, decisión/fingerprint, ledger de un solo uso, prepareStoryBatch, patch MCP atómico con CAS, readback y recibos. El runner scripts/engine-next/fablecut-story-run.mjs admite prepare/execute/run/render; el staging verifica fuente CFR30/H264 y prepara pistas. No es una interfaz productiva ni autorización para ejecutar prosa arbitraria.
- Catálogo nativo documentado: 24 comandos; títulos, captions progresivos con anclas, zoom, disolución, forma animada, máscaras rect/ellipse/bezier y matte ligado a prueba de fuente/intervalo. Los parámetros exactos se consultan en el código y capacidades vigentes, no se deducen de esta enumeración. La ruta Remotion estricta histórica sigue separada. No declarar rotoscopia automática, integración mixta completa ni edición integral de V29.
- Preflight reforzado en commit cd35e52884e776b7c777fb97863baf1cb364b8b5: antes de autorizar escritura, exigir correspondencia exacta 1:1 de IDs de operaciones de la story y recibos previstos, sin duplicados ni ausencias, incluso cuando las cantidades coincidan. Regresión posterior al cambio pendiente; no afirmar que ha pasado.
- Supervisor nativo conectado en rama, commit 87e4244d92d60f771dcabda6306a90178bdc8912: `qa-prepare` genera muestras reales y `qa-verify` verifica dos informes completos vinculados a los mismos hashes/revisión/decisión. 11/11 pruebas unitarias locales del nuevo módulo, hashes idénticos en GitHub. No verifica por sí mismo calidad estética; ejecución VPS pendiente, sin autonomía creativa ni publicación. Ver [manual](docs/engine-next/FABLECUT_NATIVE_SUPERVISOR_20261111.md).
- QA histórica: 63/63 pruebas dirigidas en instalación de project-ops, exportaciones privadas y pruebas de matte sintético. No son QA artística de un nuevo bruto. La aceptación requiere un nuevo original auténtico, transcripción y evidencia visual, aprobación humana vinculada a revisión, edición en clon, recibos completos, exportación y dos auditorías audiovisuales. Derechos de masters antiguos pendientes. Sin merge, despliegue ni publicación.

## 1. Una entrada común, dos procedencias

ChatGPT + aprobación de Carlos y futuro generador IA alimentan el mismo cerebro, contrato, motores y supervisor. La procedencia nunca acredita por sí misma una aprobación. Emitir un objeto JSON UTF-8 `sues-master-story/v1`; no emitir Markdown dentro del JSON, código ejecutable, URLs como comandos, datos secretos, ni reglas o aprobaciones fingidas. El servidor incorpora de su propio registro las reglas, masters, permisos, capacidades, evidencias, proyecto y decisiones autenticadas. El borrador maestro existente se guarda con un límite de 60.000 bytes tras serialización; el límite HTTP también afecta a la solicitud completa. El proveedor IA futuro deberá producir exactamente el mismo contrato y pasar la misma revisión; no hay un segundo cerebro.

**Estado:** `sues-master-story/v1` y su compilador existen; pegarlo en la pantalla de `sues-edit-plan/v1` no funciona. Falta importación maestra, preservación integral y conexión de ambos caminos. La autorización real se registra fuera del JSON y queda vinculada al fingerprint efectivo.

## 2. Forma exacta actualmente inspeccionada

Raíz obligatoria: `schema`, `sourceSha256`, `timeline`, `visual`, `narrative`, `operations`. `resources` es obligatorio si hay referencias y puede ser `[]` sin ellas. IDs: hasta 80 caracteres, comienzan con alfanumérico y admiten alfanuméricos, punto, guion, guion bajo y dos puntos. SHA-256: 64 hexadecimales minúsculos.

- `schema`: literal `sues-master-story/v1`.
- `sourceSha256`: hash real del original editable facilitado por el proyecto.
- `timeline`: `fingerprint` real de la revisión, `timeSpace:"edit-timeline"`, `fps:30`, `duration` en segundos, >0 y ≤3600. Coincidir con el registro.
- `visual`: `mode` `brand-sues` o `reference-exact`; este último exige `referenceId` autorizado para el ámbito real.
- `narrative`: `centralMessage`, `intendedExperience` (ambos al menos cinco caracteres útiles), `scenes`; opcionales `arc`, `motifs`. El arco puede tener exigencias adicionales según política de servidor: no inventar evidencia, fases o marcas de voz. Escenas: `id,start,end,purpose`; pueden incluir `title,phase`; deben cubrir el montaje desde 0 hasta duración, sin huecos ni solapes. Máximo 300. Motivo: `id,setupSceneId,payoffSceneId,meaning`; setup precede payoff y debe haber operaciones en ambas escenas.
- `resources[]`: ID lógico único `id`; `source:"library"` requiere `assetId,expectedSha256`; `source:"generate"` requiere `kind` de `image,video,motion,sfx,music,graphic` y `creationBrief`; opcional `narrativePurpose`. Recurso generado no queda disponible hasta comprobarlo en biblioteca y verificar derechos. Ubicación, URL de vista previa, versión, licencia y hash provienen del inventario verificado, no de afirmaciones del plan.
- `operations[]`: entre 1 y 1500. Cada operación exige `id,sceneId,start,end,track,renderer,effect,reason,parameters,dependsOn,requiredQA`. Opcionales `resourceRef,motifId,speechAnchor`. Los tiempos deben quedar dentro de la escena; motivo de al menos cinco caracteres. Dependencias: IDs únicos existentes, sin ciclos. `speechAnchor`: `{wordId,offsetFrames}`, palabra verificada, desplazamiento entero ±90 fotogramas y ancla dentro del evento con tolerancia del validador.
- Pistas: `camera,subject,broll,graphics,captions,music,sfx,voice,transition`. Motor y efecto deben estar en las capacidades confiables del servidor: no basta con declarar un nombre. En la ruta Remotion examinada, `renderer:"remotion"`; la ruta nativa usa `native`. Pistas broll, music y sfx requieren `resourceRef`.
- QA posibles: `rendered-frame,motion-playback,audio-playback,time-sync,narrative-review`. Requisitos mínimos: broll/graphics = frame, movimiento y narrativa; sfx/music/voice = audio y sincronía; camera = frame y sincronía; subject = frame y movimiento; captions = frame y sincronía; transition = frame y movimiento. Estos requisitos son solicitudes, no evidencias de QA.

## 3. Espacios, fotogramas y geometría

Segundos en `edit-timeline`: montaje vigente, no reloj del archivo original. Intervalos de capas [entrada, salida); el grafo convierte `startFrame=round(start*30)`, `endFrame=round(end*30)`; salida exclusiva, duración = diferencia de frames. Las operaciones Remotion deben fijar sus tiempos como múltiplos de 1/30: el grafo bloquea desalineaciones superiores a 0,000001 s para evitar redondeos silenciosos. Cambio de rama pendiente de validación. Un cambio de cortes invalida fingerprint, aprobación y anclajes; remapear con mapa verificado antes de proseguir. Los frames de origen de un recurso son independientes de los frames de salida.

Geometría Remotion: `parameters.visual.rect:{x,y,width,height}`, píxeles del lienzo verificado del proyecto, origen superior izquierdo; anchura y altura positivas y rectángulo contenido en el lienzo. `zIndex` entero 0–500 (mayor delante), `opacity` 0–1. Capas simultáneas de la misma escena no comparten zIndex. La geometría nativa puede ser automática: no prometer posición editable exacta por ello.

## 4. Parámetros exactos actualmente compilables para Remotion

El compilador es estricto: rechaza claves extra incluso si el validador narrativo las acepta. La presencia de un efecto en esta tabla no garantiza que todo el flujo de servidor esté conectado ni que el resultado haya pasado QA.

| Pista / efecto | parameters exactos | Condiciones adicionales |
|---|---|---|
| graphics o captions / `text` | `{text,visual}` | texto 1–500 caracteres; fuente verificada `family:weight` y hash. |
| broll o graphics / `image-exact` | `{fit,visual}` | recurso imagen verificado; ID resuelto igual al SHA y derechos comerciales. |
| broll o graphics / `video-exact` | `{fit,visual,sourceInFrame,muted:true}` | vídeo verificado; sourceInFrame entero ≥0 y tramo completo dentro de duración del clip. Audio del B-roll no se usa en esta ruta. |
| music o sfx / `audio-clip-exact` | `{gain,sourceInFrame}` | gain 0–2; fuente audio/SFX verificada; entrada entera y segmento dentro del recurso. |

`visual` admite únicamente `rect,zIndex,opacity,keyframes,mask,dropShadow,glow`, además de `typography` para texto. `typography:{family,sizePx,weight,color}`: tamaño >0 ≤500 px, peso 100–1000, color `#RRGGBB` o `#RRGGBBAA`. `keyframes` es una lista obligatoria para Remotion, incluso vacía: máximo 120, `atFrame` entero relativo al comienzo de la operación, creciente, 0 hasta la duración; claves permitidas `atFrame,easing,x,y,opacity,scale,rotation`. Opacidad 0–1, escala >0–10; x/y y rotación finitos. Curvas ejecutables: `linear,ease-in,ease-out,ease-in-out`. El grafo admite `spring`, pero Remotion lo rechaza: no presentarlo como ejecutable. `mask:{proofId,mode:"alpha-keep"}` exige prueba verificada ligada al hash de fuente y a todo el intervalo y recurso de máscara acreditado. Esto no acredita generación ni tracking de máscaras dinámicas.

En el editor antiguo `sues-edit-plan/v1` hay acciones específicas nativas (por ejemplo caption, zoom, broll, sfx y ELEMENTS) con límites propios; no son equivalentes generales a este contrato. Su importador admite solo schema, sourceSha256, timelineFingerprint y operations, hasta 30.000 caracteres y 200 operaciones y puede rechazar parámetros adicionales. Nunca convertir un plan maestro completo a ese formato si se pierden campos.

### Ajuste de imagen y vídeo en la rama

En las capas Remotion de imagen y vídeo, `fit` es obligatorio: `fill` estira el recurso al rectángulo; `contain` conserva proporciones y deja espacio transparente; `cover` conserva proporciones y recorta el excedente dentro del rectángulo. En `contain` y `cover`, el encuadre está centrado (50 % / 50 %) y no admite un punto de anclaje personalizado. Se han comprobado por píxeles dos fotogramas sintéticos de imagen y uno de vídeo con `cover`; vídeo en movimiento, `contain` en vídeo, máscaras y combinaciones requieren su propia QA. La fuente principal mantiene su `fill` separado.

### Sombra estática opcional en la rama

`visual.dropShadow:{color,offsetX,offsetY,blurPx}` es opcional en `text`, `image-exact` y `video-exact` Remotion. Todas las propiedades del objeto son obligatorias: color `#RRGGBB` o `#RRGGBBAA`; desplazamientos x/y finitos de −500 a 500 píxeles; desenfoque finito de 0 a 200 píxeles. La sombra se calcula en el sistema local de la capa mediante el filtro CSS `drop-shadow`; el lienzo recorta cualquier parte exterior. Se bloquean las claves adicionales y la combinación con `visual.glow`. Admite `visual.mask` únicamente con evidencia verificada para esa fuente e intervalo; la máscara se aplica antes de la sombra. La orquestación mixta sigue bloqueando máscaras que no puedan acreditar la fuente derivada. Se conservan los parámetros en la revisión y en las versiones editables.

Código en rama, no desplegado: compilador y controles probados, y un fotograma sintético con sombra azul sin desenfoque comprobado por píxeles. Eso no acredita QA de todas las variantes, resplandores complejos, sombras animadas, materiales ni integración completa. Solo puede emitirse sombra o resplandor si el servidor confirma la capacidad; no se combinan entre sí. La composición con máscara verificada se ha comprobado en dos fotogramas sintéticos de una imagen y sombra sin blur; no acredita la calidad de otras variantes. La actualización no implica despliegue.

### Resplandor estático opcional en la rama

`visual.glow:{color,radiusPx}` es opcional en `text`, `image-exact` y `video-exact` Remotion. Solo se admiten esas dos claves obligatorias: color `#RRGGBB` o `#RRGGBBAA` y radio finito mayor que 0 y hasta 200 píxeles. Se representa mediante el filtro CSS `drop-shadow(0px 0px radiusPx color)` sobre la silueta de la capa; el lienzo recorta el exterior. Se bloquea la combinación con `dropShadow`, así como cualquier clave adicional. Una máscara verificada puede combinarse con el resplandor; este se aplica después de la máscara. La orquestación mixta mantiene el bloqueo descrito arriba. No admite pulsación, varias intensidades ni degradados complejos.

Validación de rama: pruebas de compilación y edición, y un fotograma sintético con halo azul de radio 10 comprobado por píxeles. No implica despliegue ni QA artística integral. La skill debe emitirlo solo cuando el servidor confirme la capacidad para esa revisión.

## 5. Detalle requerido para capacidades pendientes

Para sombras y resplandores complejos o combinados, materiales, desenfoque localizado, trazos, texturas, jerarquía avanzada, seguimiento, máscaras dinámicas, recortes, trayectorias, velocidades, interpolación arbitraria, fundidos o mezcla/ducking por curvas, el compilador anterior **no ofrece un modelo ejecutable completo**. Debe desarrollarse una extensión versionada y un importador sin pérdida antes de prometer un formato definitivo para esos detalles. Mientras tanto conservar la instrucción original íntegra como documento asociado, marcar cada operación afectada como no soportada e impedir la ejecución completa; no añadir claves al `visual` estricto simulando compatibilidad. Nunca sustituir el acabado o eliminar el efecto silenciosamente.

La especificación a desarrollar deberá concretar, por tipo, unidades, valores, espacio de coordenadas, límites, recursos, compositing y curva exacta, y definir cómo cada motor los interpreta. Música, voz, SFX y anclas de palabra deberán incluir fuente, cortes de origen, volumen y sincronía verificados; la escucha real y la preservación de fonemas siguen pendientes. Cortes de silencio >0,7 s solo con evidencia, sin dañar palabras o intención, y protegiendo inicio/cierre; recalcular tiempos después. No inferir licencias ni inventar URLs.

## 6. Validación y tratamiento sin pérdida

1. Guardar el JSON original íntegro y una huella; comprobar tamaño, JSON, versión, IDs, límites, tiempos, referencias, ciclos y cobertura narrativa.
2. Contrastar original, fingerprint temporal, recursos y derechos con registros confiables del servidor. Los enlaces sirven para revisión, no autorizan lectura arbitraria ni acreditan licencia.
3. Compilar a `sues-master-director/v1`, adjuntar reglas resueltas por servidor y producir fingerprint de aprobación. Después formar `sues-layer-graph/v1` y compilar para motores solo donde exista equivalencia exacta. La función actual copia solo campos concretos: **no preserva por sí sola todos los metadatos ni extensiones**. El almacén de borradores incluye ahora una guardia para bloquear campos desconocidos en la raíz, visual, narrativa, recursos y operaciones antes de preparar la revisión; no constituye un comprobador completo de equivalencia ni de cada parámetro anidado. Cambio pendiente de pruebas.
4. Mantener un manifiesto bidireccional por operación, recurso y dependencia: original, normalizado, motor, parámetros, transformaciones y estado. Toda clave no representada debe conservarse y producir bloqueo explícito; ninguna operación puede desaparecer.
5. Revisar el plan y recursos en interfaz; aprobación/autonomía autenticada vinculada al fingerprint, nunca al texto enviado. Cualquier cambio sustancial invalida aprobación y QA. Si hay recurso ausente, derechos sin verificar, capacidad faltante o máscara sin evidencia, informar y bloquear el tramo/plan afectado. Ofrecer versión parcial solo si Carlos la elige expresamente y etiquetarla provisional; no publicar como completa.
6. Persistir original y versiones editables, fuente, grafo, audios, máscaras y conexiones; no confundir MP4 aplanado con capas editables. Un supervisor independiente debe contrastar evidencias reales de imagen, movimiento, audio, sincronía y narrativa en dos pasadas limpias antes del cierre técnico. Aceptación creativa y publicación son decisiones separadas.

**Estado de implementación:** revisión narrativa y gate existen; revisión autenticada, versiones y tramos nativos y preview Remotion existen parcialmente. Grafo de capas estructurado existe pero declara `editableInWebEditor:false`. Existe código de worker mixto y rutas autenticadas en la rama; su funcionamiento completo y su estado de validación no se han comprobado en esta fase. El checkpoint citado conserva una descripción anterior y no acredita el estado posterior del worker. Falta importación maestra fiel, persistencia integral de extensiones, integración mixta efectiva, máscaras dinámicas reales, edición integral y supervisor audiovisual independiente conectado. No hay garantía actual de importación sin pérdida de un plan completo.

## 7. Ejemplo completo mínimo del contrato existente

Ejemplo ilustrativo con hashes ficticios: no son recursos ni aprobación reales. El servidor debe aportar fuente, masters, capacidades, fuente tipográfica y política narrativa verificadas; puede bloquearlo hasta completar evidencias.

```json
{
  "schema": "sues-master-story/v1",
  "sourceSha256": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
  "timeline": {"fingerprint":"timeline-001","timeSpace":"edit-timeline","fps":30,"duration":2},
  "visual": {"mode":"brand-sues"},
  "narrative": {
    "centralMessage":"Escuchar antes de reaccionar",
    "intendedExperience":"Crear un momento de reflexión",
    "scenes":[{"id":"scene-1","start":0,"end":2,"purpose":"Presentar la idea principal"}],
    "motifs":[]
  },
  "resources": [],
  "operations":[{
    "id":"title-1","sceneId":"scene-1","start":0,"end":2,
    "track":"graphics","renderer":"remotion","effect":"text",
    "reason":"Subrayar la idea principal",
    "parameters":{"text":"ESCUCHA","visual":{
      "rect":{"x":120,"y":600,"width":840,"height":220},
      "zIndex":10,"opacity":1,
      "typography":{"family":"Inter","sizePx":90,"weight":700,"color":"#FFFFFF"},
      "keyframes":[{"atFrame":0,"opacity":0,"easing":"ease-out"},{"atFrame":10,"opacity":1,"easing":"linear"}]
    }},
    "dependsOn":[],
    "requiredQA":["rendered-frame","motion-playback","narrative-review"]
  }]
}
```

Lienzo supuesto 1080×1920; no introducirlo como hecho si el proyecto no lo acredita. El ejemplo describe 60 frames de salida [0,60), no contiene música ni B-roll. Es mínimo, no demuestra la cobertura de las 20 reglas ni representa la futura extensión completa.

## 8. Correspondencia con las reglas aprobadas

| Regla | Traducción y situación |
|---|---|
| 01 | Evidencia de vídeo, voz y discurso: requiere análisis real; narrativa por sí sola no lo demuestra. |
| 02 | Escenas, arco y motivos: existentes; coherencia audiovisual global necesita supervisión real. |
| 03 | `reason` obligatorio; calidad semántica no garantizada. |
| 04 | Grafo y zIndex existentes; oclusión y máscaras dinámicas completas pendientes. |
| 05 | Masters y autoridad desde registro confiable; verificar identidad y derechos. |
| 06 | `visual.mode` y autorización de referencia; sin alterar masters globales. |
| 07 | Recursos biblioteca/generación y solicitudes existentes; búsqueda y comparación real aún por conectar. |
| 08 | IDs/hash en contrato; ubicación, licencias y enlaces desde inventario confiable; interfaz completa pendiente. |
| 09 | Tiempos y geometría parcial; acabados, sincronía y preservación integral pendientes. |
| 10 | Anclas verificadas existentes; cortes seguros y remapeo integral pendientes. |
| 11 | Texto/imagen/vídeo básicos; gráficos artísticos y materiales requieren desarrollo. |
| 12 | Visibilidad nativa parcial; equivalencia semántica y negaciones requieren control. |
| 13 | Audio exacto básico; mezcla, viaje sonoro y escucha independientes pendientes. |
| 14 | Perfiles y ELEMENTS parciales; densidad adecuada no se garantiza por nombre. |
| 15 | Gate bloquea incompatibilidades; catálogo claro y opciones sin pérdida pendientes. |
| 16 | Versiones y grafo parciales; editabilidad total y reversible pendiente. |
| 17 | Contrato de evidencias QA existente; supervisor independiente audiovisual conectado pendiente. |
| 18 | Invalidación y bloqueos parciales; reparación y entrega provisional explícita pendientes. |
| 19 | Protección y rollback antes de producción; pruebas y renders aplazados por Carlos. |
| 20 | Revisión/autonomía parciales; dos entradas por un mismo flujo, segunda entrada aún pendiente. |

El arco, cuando la política del servidor lo exige, contiene hasta ocho elementos con `id,phase,start,end,purpose,evidence`; la evidencia usa referencias verificadas `transcript-word`/`wordId` o `audited-frame`/`frameId`. Las fases admitidas son `hook,development,emotional-fall,transformation,second-fall,second-transformation,moral,cta`, en ese orden; la política observada permite omitir fases sin evidencia. Las escenas y el arco deben cubrir la duración según el validador.\n\nFuentes: `src/external-edit-plan.js`, `master-director-story.js`, `master-director-orchestration.js`, `master-director-gate.js`, `master-director-layer-graph.js`, `master-director-remotion-compiler.js`, `master-director-workflow.js` y reglas aprobadas. No se ejecutaron pruebas ni renders en esta fase.

## Cambios de integración posteriores

En rama: se ha retirado el límite de caracteres del cuadro para evitar que el navegador trunque silenciosamente un pegado; el guardado maestro sigue bloqueando más de 60.000 bytes serializados. El grafo conserva el ancla de voz de cada operación y bloquea límites Remotion no alineados al fotograma. Código pendiente de pruebas; no implica render ni despliegue. El esquema sigue en `sues-master-story/v1`; no se añaden efectos ni se cambia el contrato de las operaciones nativas.

## Integración posterior · dos entradas y trazabilidad

La rama prepara una entrada para un proveedor de generación inyectado desde el servidor, declarado gratuito y con coste máximo cero; no hay proveedor configurado por defecto. Debe producir JSON puro `sues-master-story/v1` y pasa por el mismo almacén, revisión y aprobación que el plan pegado. Las candidaturas del catálogo no acreditan derechos: el servidor las verifica de nuevo. La generación no ejecuta ni aprueba el plan y se bloquea si cambia el proyecto durante la solicitud. No representa un generador operativo ni una nueva arquitectura.

La API de borradores rechaza UTF-8 inválido y claves JSON duplicadas. La revisión bloquea tipos no válidos en colecciones opcionales y comprueba también el puente nativo antes de la aprobación. Un manifiesto inmutable vincula el borrador aprobado con sus operaciones y nodos de grafo; representa **intención y trazabilidad, no ejecución ni calidad**. Estas conexiones se han incorporado sin tests ni renders por indicación de Carlos; quedan pendientes de validación e integración integral. El contrato y sus límites de efectos no cambian por esta actualización.

## Máscaras por fotograma · integración pendiente de validación

La instrucción de la skill sigue siendo `visual.mask:{proofId,mode:"alpha-keep"}`; no se añade una lista de archivos al JSON de la skill. En la rama se prepara una segunda representación interna: un registro de confianza del servidor puede asociar ese `proofId` a una secuencia de imágenes alpha, una por fotograma de salida, en coordenadas locales de la capa. Debe acreditar el SHA de la fuente, la huella del montaje, entrada y salida exactas, 30 fps, evidencia y derechos verificados de cada imagen. Límite actual: 120 fotogramas por operación. Una secuencia incompleta se bloquea; no se interpola ni se inventa segmentación. En el flujo mixto se sigue bloqueando hasta acreditar la máscara sobre el hijo derivado.

El código de compilación, preparación y composición es nuevo y **no ha sido probado ni renderizado**. No hay pruebas reales de máscara ni generador de rotoscopia configurados por esta modificación. Esta posibilidad no acredita tracking automático, calidad de silueta, compatibilidad universal ni cumplimiento del objetivo final.

## Recursos generados y revisión privada · integración posterior

Una solicitud `source:"generate"` sigue sin ser un recurso disponible ni autoriza gastar. El servidor puede resolverla solo si su política confiable ya contiene un registro para ese proyecto, fuente, huella de montaje e ID de recurso; el registro debe coincidir con el SHA del brief exacto, tipo, ID y SHA del archivo. La biblioteca vuelve a comprobar bytes, derechos y uso comercial. En esta conexión se admiten asociaciones verificadas de imagen, vídeo, SFX o música; otros tipos siguen pendientes. Si falta un registro, continúa la solicitud de recurso; si no coincide, se bloquea. No se genera ni licencia material por el hecho de registrar esta posibilidad.

Los recursos verificados de la biblioteca privada pueden abrirse desde la revisión por una ruta autenticada del propio editor derivada del hash. La ruta no se acepta del JSON de la skill. La verificación de identidad y la apertura del archivo no sustituyen la valoración de su calidad narrativa ni una auditoría de derechos independiente.


## TAV-01 · Transición audiovisual entre escenas · 25/11/2026
Decisión expresa de Carlos: cada límite narrativo entre dos escenas contiguas (A-roll, B-roll protagonista, cambio de presentación/acción/emoción) exige transición visual perceptible y SFX específico sincronizado. No exigir transición en cada corte interno ni animación superpuesta ni tras la última escena. Dirección, duración, intensidad, emoción, ganancia y ducking coherentes; voz inteligible. Tabla A/V y plan técnico 1:1 con IDs distintos de operación visual y SFX, escena saliente/entrante, tiempo de montaje y recurso sonoro registrado/licenciado.
Film Director 1.7.7, skill sues-produccion-autonoma y referencia TRANSICIONES_AV_ESCENAS_20261125.md. Master Director preflight exige evidencia sceneTransitions con storyFingerprint y pairs[{fromSceneId,toSceneId,boundaryTime,visualOperationId,sfxOperationId,direction,emotion,syncIntent}]. Cada par debe tocar el límite y estar sincronizado con tolerancia de un fotograma, sin reutilizar IDs en otros límites; pistas transition y sfx; mantener operaciones dentro de su escena según contrato v1. No alterar el schema nativo ni inferir mapping. Fallo SCENE_TRANSITION_AV_PAIR_MISSING bloquea preproducción de la operación; recuperar recursos/ruta soportada sin eludir gates. Verificar percepción real visual y auditiva en doble QA; no confundir control de metadatos con render ni integración desplegada. FableCut lista 16 transiciones nativas, FFmpeg 58 presets; paquete DAEDAL 34 WAV más biblioteca direccional; derechos/registro/mapping/escucha deben verificarse.
