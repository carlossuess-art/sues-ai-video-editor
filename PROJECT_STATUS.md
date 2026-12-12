## 12/12/2026 · MATTE-RENDER-01 · V5 rev1291: reparación y relanzamiento

Divorcio y conciencia V5: proyecto p_e901af0cab (workspace p_museav01), seq_3g9fhe, rev1291, 193 clips, nueve pistas V1–V9, 2470 frames. Snapshot SHA256 9779c1e7cf32da7a1287ce80d3a5e8d84c083f44ede383270515ef751dbb9b26 intacto antes/después. Matte registrado m_gx6qd8l, H264 288×512/30fps/2470 frames, 31 clips luma V4 con matte inmediatamente superior V5; no sustituir la composición. Fallo original a5ea39d0d8ad438dad9f3b78 / xs_0d2f87f3eb3c, 5 ventanas hasta frame606, presented frame timeout. Reproducción aislada x_e5imqmej ventana [600,630): fallo en frame620, clip V5-BG-DOG, SUES_DIV_DOG, V2, sourceTime 0.0066667, readyState=0, DEMUXER_ERROR_COULD_NOT_OPEN. Tres clips kind=video referencian media kind=image: V5-BG-DOG, V5-BG-CUPS, V5-BG-PAPERS. No es fallo acreditado del matte. Normalización exclusivamente temporal de estos aliases en compositor WebCodecs, validación de decodificación real de imagen, restauración de kind, sin escritura del montaje. Diagnóstico de seek por clip/media/frame y ventana/child/stage, retención de nativeProgress en recibo fallido; gateway devuelve isError con detalle de ValueError en director_patch/preflight autorizados, sin modificar permisos. Prueba nativa en memoria setMatte {id,matte:'luma',track:'V5'} y updateClip.set.props.matteTrack='V5' aceptadas; updateClip.props sin set no aplica. No se dispone del payload original rechazado ni se ha probado una escritura en vivo; no inventar causa RPC.

Pruebas reales aisladas: [600,650) PASS, [618,626) PASS, [1077,1083) PASS, [1897,1903) PASS, ffprobe y decode completo en todas, snapshot intacto. QA de gateway simulada para ValueError y denegación sin scope. No equivalen a auditoría perceptual integral ni a export completo. Instalación privada comprobada y health/recibo PASS. Backup/candidato/QA en /opt/sues-av-exec-staging/matte-timeout-20261212; evidencias /var/lib/sues-av-exec-staging/matte-timeout-20261212/*-proof.json. Live app.js SHA256 a10885313c050794b39f79b64e83f65af59201ff7e87eb460e2cf2f352c28c4c; sues-segmented-export.js 732c03d035262f1653da52b070d32ce455d5b0e8c9548b8ad511c598f67ddf6c; retention.py 273f26a2af40f625308404b1c6fb0058e4c0b490e97c11dae58b9f60a592f6aa; rpc_ro.py e5984baf7bca34eb0a89247ab4117e527cb3eddb14b70fdd57caa79957e7f830. Límites 512 tareas/4 GiB preservados. Nuevo job d8d067abdc3649a7928e018c / xs_064b0835f324 RUNNING, revisión 1291, 540×960, 2470 frames, snapshot exacto. Caché anterior no migrada a renderer cambiado. Seguimiento programado; no declarar MP4 disponible hasta verificar archivo y SHA. Pepi responsable de doble auditoría artística. Sin publicación, créditos ni cambios de producción ajena.

## 12/12/2026 · ENC-RES-01 · Blindaje encoder SUES AV privado instalado

Export V4 Divorcio y conciencia job `25cfd7491857415d9036419a`, nativo `xs_71416b6da7f5`, rev1267, seq_go7lmn, 160 clips/2470 frames: completado 540×960, 82.333333 s, 8.535.048 bytes, H264/AAC, decode completo. SHA256 MP4 8a00d9b93c4dda0d1b526873d134da9a011a3512ad47f6d737a49d69c77bfaa5, snapshot 4741fdc45b5f45e6e85143d5d7ec181dbbc808db30306e5d64c495838b084de3; ambos intactos antes y después del mantenimiento. QA artística pendiente, no máster V4 publicado.

Motor privado existente `/opt/sues-av-exec-staging/fablecut`: preflight WebCodecs con encode+flush de un frame real en mismo Chromium/configuración; un reintento por ventana ante error de encoder; si persiste, ruta RGBA del mismo compositor → FFmpeg/libx264 sin B-frames, caché separada por encoder y SHA256 por segmento. Se preservan ventanas primarias; no se concatenan bitstreams incompatibles; fallback recompone desde el mismo snapshot. Validación de geometría, frames, AAC, duración y decode completo antes de publicar archivo interno. TasksMax=512, MemoryMax=4 GiB mantenidos.

QA aislada real de 60 frames/30 fps con fuente existente: normal 36,95 s; fallo transitorio inducido en configure del segundo segmento 43,05 s, un reintento sin fallback; fallo persistente 83,42 s, fallback 540×960; repetición 27,40 s, 2 ventanas reutilizadas, MP4 byte-idéntico; fallback 1080×1920 88,50 s. Audio PCM SHA256 idéntico en las cinco pruebas; PTS continuos. SSIM medio 0,97652 transitorio y 0,95532 fallback frente a normal; mínimo 0,96010/0,91898, no igualdad píxel a píxel ni auditoría perceptual integral. Regresión dirigida 7/8; test export-decode falla por marcadores de código ya ausentes en baseline, no regresión nueva. Servicios privados reiniciados sin trabajos activos; hashes live coinciden con candidato, ambos servicios activos, recibo V4 leído correctamente tras corregir omisión projectId en consulta inicial de salud. No repetir V4 ni declarar estabilidad universal.

Evidencia VPS `/var/lib/sues-av-exec-staging/encoder-hardening-20261212/{proof.json,proof-extra.json,visual-metrics.json,deployment-proof.json}`; candidato, QA y backup/rollback en `/opt/sues-av-exec-staging/encoder-hardening-20261212`. Archivos instalados SHA256 app.js 2349978323b1444e34cac654cf6436bfa30218d50114749bce141723964f7118; sues-segmented-export.js 2723952cef31652454dfbda31f7f43584877582c262f563ebd4cae0a45a8272f; encoding-profiles.json df3949881e47eb8121df076a2648ebd4ea14c29dc09ce4834e3600dc3ad4ece5. No tocar producción ajena ni WAC; no créditos; siguiente export real de duración completa debe auditarse. Las pruebas inducen error de configuración real, no reproducen la saturación original de OpenH264.

## 11/12/2026 · Divorcio y conciencia · Comparativa Film Director vs Enki

**Resultado real:** montaje completo en clon nativo `p_e901af0cab`, edición r1011, autosave/readback r1013, 337 clips, 22 medios, 2.315 frames a 30 fps (77,1667 s). Preservado el proyecto Enki `p_a962f66e6a` (r1009, 89 clips) y bruto original. Autorización de edición comparativa y limpieza de voz, no publicación. Sin créditos consumidos ni cambios de infraestructura.

**Producción:** Film Director 1.8.3 y FIRST-PASS-01 explícito. Whisper sobre fuente real, 17 tramos útiles con correspondencia fuente/timeline, recuperación del relato de las dos tazas y descarte de toma fallida. ASR confirma 81.000; rótulo de dato exacto 80.785 divorcios en 2025 y duración media 16,2 años según INE (https://www.ine.es/dyngs/Prensa/ENSD2025.htm). La frase breve del bruto alrededor de 53 s se normalizó por contexto y queda pendiente escucha independiente. 227 palabras de subtítulo progresivo, 18 doradas, fuente mediana 74 px, sombra 40, 26 SFX, 3 motion graphics narrativos y 3 composiciones con profundidad. 2.315 mattes MODNet preparados, anclas oculares aproximadas medidas en muestras auténticas y transformaciones sujeto/matte idénticas. Objetos 3D transparentes propios de documento y rol PAREJA; recursos semánticos reutilizados del proyecto existente. Voz PCM mono 48 kHz tratada -17,9 LUFS/-2,5 dBTP frente a original -20,2/+0,2. Los intentos de codificar por pipe presentaron errores de decodificación: solución verificada WAV a fichero con cabecera válida, decodificación completa y subida nativa. Preflight anterior/posterior a ejecución sin incidencias estructurales. Geometría comprobada para los 2.315 frames, cero colisiones de captions ni huecos de A-roll/voz.

**Exportación móvil real:** job `x_q4bgxgrs` terminado, `SUES_Divorcio_FilmDirector_r1011_540x960.mp4`, 8.439.742 bytes, 540×960, H264/AAC estéreo 48 kHz, -16 LUFS/-1,6 dBTP, 2.315 fotogramas, faststart, Range206 interno, sin avisos de decodificación, negro, congelación o silencio según filtros aplicados. El objetivo de exportación -2,5 dBTP no se alcanzó tras AAC; sí cumple límite de seguridad -1 dBTP. SHA256 `73ed9007cbe518c572840f24e62d651e4ad94c053df1623702b6d04ce0b93857`. Gate `DECODED_ALL_FRAMES_REVIEW_REQUIRED` y `PREVIEW_540_VERIFIED`, manifiesto 2.315 imágenes SHA256 `4fa9027d8f096d83ea6d82e248c86949fba5fabaeb2401456155dbaed7eb1d12`. Inspección visual real de 20 muestras renderizadas; sombra de rótulos en tapiz claro intensa, revisar criterio estético. No afirmar dos auditorías perceptuales íntegras ni escucha humana, no marcar final aprobado; HD de publicación no generado. Estado: edición completa, copia móvil técnicamente verificada para revisión privada. No publicar.

**Acceso:** https://studio.suesholistics.com:8443/exports/SUES_Divorcio_FilmDirector_r1011_540x960.mp4 ; comparación Enki https://studio.suesholistics.com:8443/exports/SUES_Divorcio_r1007_movil.mp4 (sesión privada). Evidencia completa en VPS `/opt/sues-ingest-20261210-124017-director/`: director-plan.json, director-edl.json, voice-proof.json, matte-proof.json, director-assets-proof.json, director-native-receipts.jsonl, director-after-native.json, director-geometry-audit.json, native-readback-1011/first-pass-preflight.json, director-render-technical-qa.json, qa-all-director-r1011/preview-proof.json y contact-0..4.jpg. Mantener original y Enki intactos. Pendiente valoración perceptual independiente y decisión de Carlos; no confundir render con aprobación artística.

## 01/12/2026 · FIRST-PASS-01 · Aprendizaje consolidado y preflight de primera entrega

Carlos confirma la referencia artística y mezcla de Presencia rev973/v57 (autosave974) y solicita que el siguiente Reel llegue al nivel aprobado sin depender de sus correcciones. [Norma consolidada obligatoria](docs/SUES_REEL_FIRST_PASS_20261201.md). Film Director/Producción Autónoma privado **1.8.3**, release `pluginrel_6b0f4fe100688191b0b4d2770515dab0`, 23 archivos conservados; QA_ENTREGA_TOTAL_20261201.md contiene FIRST-PASS-01 y fue leído de vuelta. Config `sues-production-policy.json` 2026.12.01.2: CAM-CAP-02 posición adaptativa, agrupación, proporción tipográfica, referencia nativa de sombra negra, zoom ocular, matte, recursos idóneos, MG y nivel AAC. La norma posterior prevalece sobre preferencia fija bajo barbilla; no imponer audio, objetos ni frases de Presencia a otro Reel.

**Contrato de ejecución en rama:** antes de escribir en FableCut, compilar el plan nativo sobre una copia del proyecto; incorporar `firstPassRoles` al `native-plan.json` con `projectFingerprint=SHA256(JSON.stringify(snapshot))`, roles explícitos para cada texto y vídeo (IDs con prefijo compId/ si anidados), frase/zona de cada caption, evidencia y ancla ocular de cada presenter, `mattePairs` vinculados a subject/presenter/matte y evidencia de alineación. Ejecutar `node scripts/engine-next/sues-native-delivery-gate.mjs preflight PRIVATE_QA_DIR` con `native-preflight-project.json` y `native-plan.json` (archivos 0600, directorio 0700). Exit 2 = corregir, 0 = control estructural superado, nunca aprobación artística. Tras ejecución CAS y readback, actualizar la vinculación al snapshot real solo después de comprobar correspondencia, y pasar prepare/verify/preview/deliver con el mismo plan y SHA; no inventar clasificación, evidencias ni aprobación. El entrypoint existente rechaza manifest obsoleto o defectuoso; `preview` admite media o exports privados, verifica nivel AAC final ≤−1 dBTP y LUFS medidos. Los 116 controles anteriores pasan a **126 por cada pasada** (R01–R20, D01–D77 y 29 adicionales); 252 decisiones con evidencia, más la cobertura visual íntegra independiente. La evidencia perceptual sigue siendo necesaria; la comprobación de propiedades no ve/escucha por sí sola el Reel.

**Pruebas verificadas en copia aislada VPS:** 16/16 tests unitarios del gate (incluidos rechazos por deformación, sombra/caja, media faltante, frase dispersa, zoom, matte, evidencia, AAC); CLI con snapshots auténticos: rev957 exit2, cinco defectos (AR-01/03 sin push-in, CAP-001/015/016 deformados); rev973 exit0, cero incidencias estructurales. Las clasificaciones retrospectivas proceden del plan real `cta-plan-final.json` y la evidencia de matte, no son doble QA. Código `68da52a1cc312e047086dc4a5a4f7d9ebcc89724`, tests `c9361c77e114adbfc1a5406d55922e621b9035b0`, CLI `3d77ac9faa5c6bcf37ace369bc4d508b1a9abe98`, política `354e669d554ef389c3586765855583b3e59243e9`. Sin merge/despliegue de producción ni integración E2E del editor vivo; seguir usando ruta nativa autorizada RUT-01, ejecutar este preflight explícitamente desde el operador. Límite de gate actual 3600 frames; no omitir evidencia en vídeos más largos: ampliar o segmentar con continuidad comprobada antes de entregar. La publicación del Reel Presencia está autorizada pero sigue bloqueada por transferencia privada a Metricool; no fue publicada. No abrir el editor ni cambiar proxy/DNS/producción. Próxima producción: cargar reglas vigentes, preparar recursos antes de montaje, validar composiciones críticas, corregir por ID/frame antes de enviar, dos auditorías perceptuales reales, MP4 ligero directo primero. 

## 01/12/2026 · Segundo ajuste de mezcla · rev973/v57

Carlos solicita naturaleza -30% adicional y música inspiracional +20% adicional. CAS rev972→973, snapshots v56/v57. AMBIENCE-NATURE volumen .44→.308 (35% de rev969), MUSIC-INSPIRATION .15→.18 (150% de rev969), automatizaciones escaladas por .7/1.2. Resto de clips conservados. Audio-only nativo x_yfo0rnrl DONE, 66.6667s PCM 48k stereo. Remux con misma ganancia global -3dB de la preview anterior; imagen bitstream idéntico SHA256 3d4c405941784b9c9cddb7db781f6cfd567e437e95f90dfc3bb5d1eda83b0cf1. MP4 540×960 2000f, 6922935 bytes, SHA256 8198d591541bcc8cf0f92dd77701d86facc5ae409b58183249cb968e925af646, -16.9 LUFS/-3.8 dBTP, decode íntegro y Range206 verificados. Autosave974 sin diferencias explícitas. Preview privada https://studio.suesholistics.com:8443/exports/SUES_Presencia_rev973_MEZCLA_540x960.mp4 . Evidencias audio-plan-972.json, after-audio-adjust2.json, audio-adjust2-receipts.jsonl, audio-adjust2-qa.json. Sin doble auditoría perceptual certificada, sin publicación, sin gasto.

## 01/12/2026 · Mezcla revisada por Carlos · rev971/v54

Solo dos clips modificados por CAS rev970→971: AMBIENCE-NATURE factor 0.5 (0.88→0.44, cierre 1→0.5) y MUSIC-INSPIRATION factor 1.25 (0.12→0.15, cierre 0.20→0.25), incluidos todos los keyframes. Resto de clips íntegros. Snapshot v53 anterior y v54 nueva mezcla. Ruta nativa audio-only job x_v0mdu7bf DONE, WAV estéreo 48 kHz 66.6667 s, 12.800.048 bytes. Remux reutiliza vídeo exacto rev969; primer AAC rechazado +0.4 dBTP, segundo con -3 dB de ganancia global: -16.9 LUFS/-2.0 dBTP. MP4 540×960 2000f, 6.922.666 bytes, SHA256 1b6e7aec5c1d8a134411ff27c063f904af1da5c93f91f91934d53ef1f2c1d0a1; flujo vídeo idéntico SHA256 3d4c405941784b9c9cddb7db781f6cfd567e437e95f90dfc3bb5d1eda83b0cf1. Decode completo y Range206 verificados; permisos de lectura limitados al grupo del servicio existente, sin compartir público. Preview privada https://studio.suesholistics.com:8443/exports/SUES_Presencia_rev971_MEZCLA_540x960_QA1.mp4 . Evidencias `audio-plan-970.json`, `after-audio-adjust.json`, `audio-adjust-receipts.jsonl`, `audio-adjust-qa.json`. Sin doble auditoría perceptual certificada, sin publicación. Ganancia global de copia de revisión, no del proyecto editable. No créditos.

## 01/12/2026 · Export naturaleza/CTA rev969 · preview verificada

Job x_b37pzd26 DONE, MP4 nativo 2000f/30fps/540×960, 66.6667s; 6916519 bytes SHA256 023f8b66af8fb6fd63e218b40e73c59c3b6c1243f4199b1d1f2dd2e523b6d284. QA native rechazó pico AAC +0.4 dBTP; original preservado. Copia de revisión remux faststart con atenuación audio -2.2dB, recodificación AAC y vídeo H264 bitstream idéntico SHA256 3d4c405941784b9c9cddb7db781f6cfd567e437e95f90dfc3bb5d1eda83b0cf1. MP4 revisión 6912817 bytes, SHA256 03dfac46344bb449f2fd0cf54185e4742a6cda8f1bb2e4b50a89e78f91314e5d, decode íntegro, Range206, -16.1 LUFS/-1.4 dBTP, 2000 frames. Manifest del render nativo cfc325979ad8d96081e55952304a8dc033e97498dccab154973c7db427ba4200 y vídeo idéntico en remux. Muestras reales de CTA y captions 1.1/10.4/14.5/18.8/29/31.7/36.5/47.8/63.2/64.1/65.2/66.1 revisadas: sin negación aislada en MG1, posición adaptativa, CTA con reloj y frase. No dos visionados/escuchas completos ni publicación. Film Director 1.8.2 privado actualizado CAM-CAP-02, 23 archivos. Preview privada: https://studio.suesholistics.com:8443/exports/SUES_Presencia_rev969_NATURALEZA_CTA_540x960_REVIEW.mp4 . Proyecto rev970 autosave sin diferencias explícitas, v51. Remux solo de revisión, no ajuste del master editable. Sin gasto.

## 01/12/2026 · Reel Presencia · aceptación rev960 y revisión naturaleza/CTA rev969

Carlos confirma «ahora sí me gusta» sobre rev960, con cambios posteriores autorizados: captions flexibles encima de cabeza si no hay elementos arriba, debajo de barbilla o lateral si los hay; título no cubre facciones; zoom-in lento hacia ojos en A-roll; simplificar MG1 y retirar «sin» del gráfico (conservada voz y palabra al volver a A-roll); sonido audible de río/pájaros con música inspiradora subordinada; motion CTA al final. Base rev962 guardada v45. 281 detecciones sobre proxy auténtico 30fps (ojo detectado o estimado; medianas robustas por escena, no tracking ocular continuo), A-roll escalas aprox. 1.015–1.105 y traslación anclada en ojos, subject y matte iguales en 3 composiciones. 131 captions normales reubicados por frase (62 encima, 43 debajo por elemento arriba, 26 B-roll FULL), 3 términos inferiores MG1 reducidos/reagrupados, «sin» desde frame883. Audio original A1 íntegro; sustituidas 3 bases anteriores por ambiente real CC0 zootook, https://freesound.org/people/zootook/sounds/806656/ (grabado Tyresö, Suecia, no atribuir a Val d’Aran), stereo preview descargada 212.76s/4859520 bytes SHA256 1fd8913c172cfddfa1b6a0ee1380606486ca98bc6d076b9466274b7f5f18e789; derivado 68s filtrado +5dB, prueba y trazabilidad nature-normalized-proof.json. Base inspiradora MUSIC_CALMA existente a volumen subordinado. CTA 108 frames sobre paisaje auténtico, reloj original 3D transparente, «REGÁLATE / 5 MINUTOS / Guarda este Reel», marca/SFX y fundido; decisión editorial delegada, no atribuir texto exacto a Carlos. Total 2000f/66.6667s. CAS 963–966, 228 clips/30 medios, snapshot v49. Render x_r3v4vbt5 cancelado al 28.4% al detectar reentrada por borde al final de tramo fuente; corrección nativa CTA-LANDSCAPE in71.5s, out75.1s, transición out fade.42s, rev969/v51. Export x_b37pzd26 540×960/30 H264 VBR700/AAC96, en curso última verificación 26.3%. Geometría 2000f sin solapes previstos ni recorte horizontal, hook fuera de pantalla 9f intencional; WAV anterior a ajuste visual -14.15 LUFS/-1.38 dBTP. QA postrender worker PID1690025 y `cta-qa-worker.log`, no afirmar salida terminada ni doble QA perceptual. Protocolo CAM-CAP-02 actualizado commit ec354aa21a7524b3cdac4872a8b73c39d602882e. Consola perdió conexión; Desktop Commander srv1841004 online y cuota disponible, usado solo para corrección autorizada, sin cambios de infraestructura ni gasto/publicación. Evidencia `/opt/sues-ingest-20261201-163650/{before-cta-962.json,cta-plan-final.json,cta-receipts.jsonl,after-cta-final.json,nature-proof.json,nature-normalized-proof.json,geometry-audit-cta.json,cta-final-export-receipt.json}`.

## 01/12/2026 · Cierre tipográfico del Reel Presencia · rev960/v42

Proyecto `p_0703bac1e5`. Base rev957/v39, última exportación rev956 mostraba tres deformaciones `textScaleX/Y` (CAP-001,015,016), solape de Hace/dos. 138 operaciones CAS 958–960, 131 captions normales con sombra negra por doble dibujo nativo glow22/color negro, bgOpacity0, escalas X/Y normalizadas; 7 palabras superiores MG1 con contraste Anton dorado (día 186, súper 142) y conectores Montserrat cursiva, medidas reales. 222 clips,29 medios, v42, autosave961 con cero diferencias explícitas. Geometría comprobada en 1892 frames, sin solapes previstos ni recorte horizontal; entrada hook fuera de pantalla intencional. Voz, música, resto de visuales, segundo motion y libreta preservados. Job x_g6aaneux DONE, MP4 nativo 540×960/30 H264/AAC,1892 frames,63.066667 s,6,529,511 bytes, SHA256 89afd30f5b94d8c8282e7d017a595ead21a751ed05acbed72cd8b8360caea7d8. Decode íntegro OK, Range206 verificado, -13.7 LUFS/-0.4 dBTP; freeze detectado 44.1667–45.1667 corresponde a retención gráfica del reloj y texto progresivo (muestras reales). 1892 JPEG y manifest 2a56bfc3a75989b6c1b03d73225b037465e76569daacf2f23525a278b22e043e; portada separada. Pixel-diff de todos los frames fuera del texto: MAE medio1.177/255, p95 2.138, máximo3.059. AAC hashes distintos por reexport; PCM comparado 1009323 muestras, correlación .9995258, no escucha perceptual. Muestras reales 1.15/5.5/9.5/26.4/28.9/44.2/44.7/45.2 verificadas; Hace dos minutos y rodeado de corregidos, jerarquía MG1 visible. QA perceptual doble integral NO acreditada, no aprobación/publicación ni máster HD nuevo. Entrega de revisión ligera autenticada: https://studio.suesholistics.com:8443/exports/SUES_Presencia_rev960_CIERRE_540x960.mp4 . Evidencias privadas `/opt/sues-ingest-20261201-163650/{finish-plan-957.json,finish-receipts.jsonl,after-finish.json,finish-technical-qa.json,qa-all-finish-960,finish-pixel-parity.json,finish-audio-parity.json}`. Norma derivada: títulos arriba, captions progresivos compactos abajo en 1–2 líneas, sombra negra real sin caja, comprobar escalado no deformado y contraste de héroes en MG; conservar selección y no inventar aprobación.

## 01/12/2026 · Revisión creativa MG27 fiel a referencia · rev904/v31

Proyecto `p_0703bac1e5` rev898 rechazado por Carlos (motion comparativo genérico sin estética aprobada, ausencia de elementos originales/tras silueta). Recuperados proyecto respiración rev873, comp `MG-HATHA-R13` y `MG02-MENTE-CUERPO-V2`, frames del máster rev851 y reglas Film Director 1.8.1/MG27/QA-ALL-01, Guiones Heras/Isra (situación, consecuencia, revelación, acción práctica). Mismo relato/voz/EDL 1892f. Preproducción: 3 PNG RGBA originales renderizados por Three.js local (reloj/agenda/presupuestos, source render.html conservado), alpha real y SHA en `assets-v2-proof.json`; tapices auténticos oscuro `SUES_RESP_CITA_TAPIZ_ONDA_540.mp4`, claro `SUES_HATHA_TAPIZ_CALMA_540.mp4` adaptado solo a 120 frames. Fuente WOFF2 Montserrat y Anton, 125 cadenas medidas por Canvas en Chromium. Cara reanalizada en 321 muestras fuente/244 detecciones; y inferior 1530–1710 aprox, posición arriba justificada, caption bajo en B-roll completo cuando cabe. Generación inicial de mattes RECHAZADA por frames repetidos al no reiniciar PTS tras trim; corregido setpts=PTS-STARTPTS + passthrough, exactitud 1892/1892 en seis tramos, variación real SC1–5, SC6 paisaje sin rostro; muestras reales bruto/matte SC2 y SC4 coinciden, no doble auditoría. 5 mattes registrados de escenas visibles. `plan-v2-898.json` contiene 206 operaciones y geometría medida de 157 captions: 131 Montserrat normal/destacado con sombra 40/bgOpacity0 y 26 integradas en motion con Anton 115–165 y Montserrat italic 68–82, colores oscuro #FFF2C9→#D4AB54/#F5F1E9, claro #91611E→#A47629/#29241F. Títulos Montserrat900, degradado #FFF9B0→#B88C32, contorno 8, sombra28; hook/cover 114, cierre 93 por ancho real. Se retiraron 22 clips obsoletos y añadieron 17; 3 composiciones tras silueta (agenda, documentos, reloj vídeo parcial con feather150), MGN1 730–883 agenda/voz, MGN2 1184–1367 reloj y doble tapiz cambio1247, transiciones AV, conservar escritura BR-AGENDA y A1/música. Preflight nativo apply/check OK en copia. CAS 899–904, 222 clips,29 medios, snapshot v31; autosave rev906 con 0 diferencias de campos explícitos y enlaces A/V conservados. Export nativo job `x_6bu3j1jh` 540×960/30 H264 VBR700/AAC96, último estado running18.66%; WAV -13.7 LUFS/-1.37 dBTP. NO entregar como final hasta render y evidencia; pendientes dos pasadas perceptuales integrales y prueba móvil. No nuevos créditos ni cambios de infraestructura/publicación. Evidencia privada `/opt/sues-ingest-20261201-163650/{assets-v2,assets-v2-proof.json,full-matte-sync-proof.json,plan-v2-898.json,v2-preflight-project.json,v2-receipts.jsonl,after-v2.json,v2-export-receipt.json}`.

## 01/12/2026 · Corrección cinematográfica del Reel Presencia · rev894/v22

Proyecto existente `p_0703bac1e5`; base rechazada rev889 guardada v17. Preproducción y prueba de operaciones en copia; seis recursos preparados de biblioteca existente, cinco realmente usados y registrados, incluida imagen derivada del B-roll Pexels reloj. CAS 890→894, 197 operaciones (161 actualizaciones, 36 clips nuevos), 227 clips/19 medios, 1892 frames/30 fps. Rev894 v22 guardada. Autosave posterior rev896 regeneró IDs de seis grupos A/V (12 campos), no cambió contenido, timing, mediaId, propiedades o keyframes explícitos. Correcciones: COVER-F0 1 frame, TITLE-HOOK caída y -1320→-560→-590 con SFX, 157 captions con textShadow40/bgOpacity0 y restauración de siete ocurrencias omitidas, siete barridos screen y un flash real, etalonaje frío→cálido, dos composiciones fotográficas motion editables (cuerpo/mente, reloj/prisa), B-roll entorno auténtico, SFX asociados. Voz, música y duración conservadas. Recursos y recibos privados `/opt/sues-ingest-20261201-163650/{cinematic-plan-889.json,cinematic-assets-proof.json,cinematic-receipts.jsonl,after-cinematic.json}`. Nuevo export nativo `x_yx4hnfxk` configurado 540×960/30fps H264 VBR700/AAC96, estado running último 7.1%; NO enlace hasta MP4 completo. QA-ALL-01 pendiente (no declarar entrega ni aprobación); comprobar job antes de reiniciar, inspeccionar frames y audio reales, corregir incidencias. No se modificó producción, proyectos ajenos, publicación ni créditos.

## 01/12/2026 · QA-ALL-01 / DEL-540-01 · Gate integral de entrega

Film Director privado 1.8.1 publicado y leído de vuelta (23 archivos, conserva entrenamiento anterior). [Norma integral](docs/SUES_QA_ENTREGA_TOTAL_20261201.md) y config de producción 2026.12.01.1. Nuevo módulo `src/engine-next/sues-delivery-gate.js`; integración de `qa-prepare`, `qa-verify`, `qa-deliver` en supervisor existente y entrada `scripts/engine-next/sues-native-delivery-gate.mjs` para ruta MCP nativa. Exige 116 criterios por pasada (20+77+19), 2 coberturas exactas de todos los frames, incidencias por operación, preview 540×960 ≤10 MB con prueba de paridad y Range, y aprobación/publicación separadas. 12/12 tests dirigidos PASS Node22.23.3 en VPS aislado; hash del módulo coincide con GitHub. NO despliegue en servicio productivo ni integración completa del analizador semántico autónomo/corrección MCP automática. El gate acredita evidencia y cobertura declarada, no verdad perceptiva.

Prueba auténtica de la ruta nativa sobre Reel presencia `p_0703bac1e5` rev889/job `x_3948st7p`: 1892/1892 JPEG privados, PTS exactos, manifest SHA256 `eb9802aaef302750bf4bf1a85c1f3bad35ccd8019d8cd6d5876ecf7f5131ae4a`; error inicial de socket al releer tras extracción corregido mediante reintento read-only y reanudación validada (commit 9e13487d15cdf13934bf95f071d9f3a4d1f1bdda). Estado **QA_RECHAZADO_CORREGIR**, `deliveryReady:false`, cero pasadas perceptuales completas, feedback auténtico: título inicial sin caída descendente, faltan luces, motion explicativo, sombra de subtítulos insuficiente sin caja. Evidencia `/opt/sues-ingest-20261201-163650/qa-all-rev889/`, incluida `rejection-user-feedback.json`. No se ha rehecho el montaje ni publicado. Siguiente: conectar analizador visual/audio real para todos los fotogramas, vincular incidencias a operaciones, corrección CAS y re-render/re-auditoría, verificar E2E y desplegar solo con autorización; no simular aprobación.

## 01/12/2026 · Export HD completado, revisión 889

Proyecto `p_0703bac1e5` activo, 191 clips, 14 medios. Job `x_3948st7p` DONE. MP4 nativo: 1080×1920, H.264/AAC, 30 fps, 1892 fotogramas, 63.066667 s, 90.930.583 bytes, SHA256 `dac2b2110d2c20783df7a5d1d8a46ba9479c7356d06ca1ec22948c2bca9543a7`. Decodificación íntegra sin errores ni intervalos negros/congelados detectados; -13.7 LUFS, -1.3 dBTP; HTTP Range 206 local y redirección HTTPS a login verificada. Dos inspecciones visuales dirigidas de muestras reales; ASR de mezcla confirma correcciones propuestas. No se certifica doble reproducción/escucha artística íntegra ni prueba física móvil. No publicado. Proyectos anteriores conservados. Evidencia: `/opt/sues-ingest-20261201-163650/render-technical-qa.json`. Entrega autenticada: https://studio.suesholistics.com:8443/exports/SUES%2020261201%20Presencia%20en%20la%20naturaleza_reel_1080x1920_1.mp4

## 01/12/2026 · Reel Presencia en la naturaleza · edición nativa rev889

Proyecto `p_0703bac1e5`, 191 clips, 14 medios, 63.066667 s, revisión 889/v16; export corregido `x_3948st7p` iniciado. Corrección QA de 150 captions y mezcla nativa -13.7 LUFS/-1.4 dBTP. Original y proyectos anteriores preservados. [Checkpoint y evidencias](docs/SUES_PRESENCIA_NATURALEZA_20261201.md). No afirmar MP4 completo ni aprobación artística sin lectura del estado del job y auditoría.

## 27/11/2026 · MG-27 · Consolidación de entrenamiento narrativo y reutilización

Film Director privado 1.8.0 publicado y leído de vuelta: 22 archivos, ambos SKILL.md anteriores conservados, CVI-01 enlaza obligatoriamente MOTION_GRAPHICS_NARRATIVOS_20261127.md. Nuevas decisiones: tres vías de visualización directa, movimiento semántico y recorrido libre, transiciones AV entrada/salida, doble tapiz oscuro/claro (Impacto/Caligrafía, elección por vídeo si no delegada), óvalo narrativo luminoso con objeto que viaja a lista. La aprobación estética ya dada no se vuelve a solicitar. [Continuidad y reglas](https://docs.google.com/document/d/1Aq4tbP2aw0-O1nxE8PeZXRl41XeSTU-s6nPqhns87xI/edit).

Doble tapiz: recuperado HTML original SUES_Preset_Agitacion_Calma.html de Library, no los dos HTML finales de Impacto/Caligrafía. Candidato sobre ese original, sin duplicar motor: escalado proporcional por fila mediante medición DOM real de fuente, gaps y ancho/alto reservado, rechazo de texto que no cabe a tamaño legible. Chromium local con 3 textos × 2 tapices (6 estados finales sin colisión de cajas de fila). No es QA audiovisual completa, no prueba las dos variantes finales, alternancia de más de dos escenas, entrada/salida AV o sincronía de voz. [Candidato en Drive](https://drive.google.com/file/d/1wLlsbuwXeiFAJeN61f0vzLrRfXiiG4VU/view), SHA256 f609d388f0fa96b756e3ea1e90fa6a43ed59757c5d4ba95609c1da410b1be889. No promover a biblioteca validada hasta recuperar variantes y verificar.

Lista narrativa: no crear otro motor. Reutilizar sues-list-master-v1 y kit nativo existentes, /opt/sues-video-setup/sues-list-master-20261124/compile_list.py, kit de 40 recursos en /var/lib/private/sues-v11-preview/library/elements/SUES_LIST_MASTER. Confirmación actual en VPS: compilación en memoria 3 ítems = 39 clips, 14 medios, 6 campos; 5 ítems = 67 clips, 20 medios, 10 campos. IDs únicos, referencias completas, tiempos dentro de duración, endpoints x/y/scale del BODY coinciden con MINI, persistencia hasta cierre. Anclas sintéticas, no QA visual o de locución. El compilador no registra ni modifica proyectos. Reutilizar familia existente antes de plantear HyperFrames; si se necesita un formato HyperFrames, portar solo la receta sin duplicar biblioteca. No afirmar identidad de píxeles BODY/MINI ni AV renderizado. 

R19 v3.4.6: continuidad documenta diez renders nativos 1080x1920/30, 2575 frames, 10/10 DOM, 120/120 RGB; no equivale a integración de estos presets. Pendiente recuperación de las variantes finales, pruebas con locución real, percepción visual/sonora y registro final operativo. Sin gasto, cambios de producción ni Reel. 

## 26/11/2026 · Subfilas de texto por solape en producción

La V1.1 sirve `229d9e7ec4fa6f024b00baaea9403d8a54c5a55d`. Las subfilas temporales aparecen al seleccionar un grupo solapado en una pista homogénea de títulos o subtítulos y se pliegan al salir. Persistencia/MCP y regresión dirigidas 4/4, suite 374/388, backup y reversión probada. [Evidencia](docs/SUES_TIMELINE_RELEASE_20261126.md). Próximo punto: agrupar entre pistas nativas, expansión inline MG y máscaras direccionales con compositor compartido.

## 26/11/2026 · Subtítulos independientes desde transcripción en producción

V1.1 sirve `0cdace0c2ebe7614efc332b8b18316f1840aef55`. Transcripción → Subtítulos por palabra crea clips de texto independientes preservando el inicio de cada palabra. Pruebas dirigidas de interfaz y MCP 4/4, suite 374/388 con los 14 fallos preexistentes, backup y reversión probada. [Evidencia](docs/SUES_TIMELINE_RELEASE_20261126.md). Continuar por agrupación T/ST y subfilas temporales de solape; MG todavía abre las capas en su composición nativa.

## 26/11/2026 · Texto y capas de Motion Graphics en producción

La V1.1 habitual sirve `715152efda2af7763a7207ddfb44378b9810c976`. Los bloques T/ST muestran el texto y abren el inspector nativo al tocar. Las composiciones MG abren sus capas editables desde el timeline móvil. Validación aislada con toques emulados, persistencia, MCP y MP4, además de regresión filmstrip/voz con AAC. Backup y evidencias en [registro de despliegue](docs/SUES_TIMELINE_RELEASE_20261126.md). Próximo punto de continuidad: clips de subtítulo independientes por palabra con tiempos reales y filas T/ST con subfilas por solape.

## 26/11/2026 · Audio y grabación VS en producción

La V1.1 sirve el commit `4f5c5e80cde8c845246f09689bfda8ba6ccd7eb5`. Menú Audio unificado y grabación de voz superpuesta sincronizada con el reloj nativo. Validación aislada con micrófono simulado, inicio a 0,20 s, forma de onda, persistencia y MP4 descargado con H.264/AAC. Se conservaron los proyectos activos. El [registro de publicación](docs/SUES_TIMELINE_RELEASE_20261126.md) recoge los requisitos abiertos y las tres rutas de reversión.

## 26/11/2026 · Timeline móvil y LUT Creator Club

El estudio V1.1 sirve `a0b1868174481301065cc22755524677d873bd33`. Fotogramas de V a densidad dependiente del zoom con tiempos fuente del clip y caché nativa, comprobados en Chromium. Se mantienen las pruebas de filtros, escalas y exportación. Se aplicaron los 18 LUT Creator Club a un único fotograma Q03 y se compararon visualmente. El [registro de publicación](docs/SUES_TIMELINE_RELEASE_20261126.md) y la [prueba de LUT](docs/SUES_LUT_QA_20261126.md) documentan la evidencia y los requisitos abiertos.

## 26/11/2026 · Timeline móvil · Primer despliegue del mandato

Publicado en el editor V1.1 habitual con el commit de código `52c6970387cd05652fe2863e5022c05d88fcb235`. Siglas, paleta, filtro de familia, contornos por familia, detección de transparencia, control rápido de tamaño y escala desde ocho tiradores. Prueba aislada de gestos táctiles emulados, persistencia, undo/redo, MCP y exportación MP4 descargada. Checksums servidos y acceso exterior protegido verificados. El checklist continúa abierto. Evidencia, límites y ruta de reversión en [Despliegue de timeline móvil](docs/SUES_TIMELINE_RELEASE_20261126.md).

## 26/11/2026 · Incidencia Chromium resuelta (QA aislada)

Reproducción independiente con servidor HTTP Python y HTML mínimo: Chromium como root con --no-sandbox sufrió reinicios de Network Service y net::ERR_ABORTED; mismo binario como usuario sin privilegios y sandbox activo cargó QA_OK. No se ha cambiado configuración de producción, permisos del árbol de producción ni servicio de Chrome existente. Para QA FableCut se copió únicamente la aplicación de desarrollo (sin proyectos ni datos) a /tmp/sues-ux-test.npQjrZ/app, propietario suesnle, HOME temporal aislado y servidor efímero loopback. Se ejecutó node --test test/sues-ux-smoke.test.js con Chromium --headless=new, sin --no-sandbox. HTTP200 y navegación CDP exitosa; viewport 393x852 (CSS móvil, no emulación táctil real). **1/1 PASS**: bordes ST blanco/T amarillo en DOM computado; selección ST muestra control rápido con 50; click + cambia solo ST a 51 y mantiene T a 80. Test reproducible guardado en tests/engine-next/sues-mobile-timeline-browser-20261126.cjs (copiar a app/test/sues-ux-smoke.test.js en copia QA accesible a suesnle; no ejecutar como root). Commit 5da70ad6. Evidencia VPS: /opt/sues-video-setup/timeline-ux-20261126.y7tBvI/browser-nonroot-2.log (1 PASS, duración 10144 ms); probe /tmp/sues-chrome-nonroot.R7de/dom. La primera regresión dirigida previa 36/36 sigue acreditada. Pendiente prueba de toque físico, repetición sostenida, persistencia, todas las familias y resto del checklist. No desplegar; no declarar QA completa.

## 26/11/2026 · TL-01 / TX-01 · Rediseño timeline móvil

Checklist canónico [SUES_TIMELINE_UX_CHECKLIST_20261126.md](docs/SUES_TIMELINE_UX_CHECKLIST_20261126.md), requisitos TL/TX/MR/AU/FX/CE-IL/QA. Reutilizar V1.1 y módulos nativos, no duplicar editor ni modificar producción. Primera copia aislada VPS `/opt/sues-video-setup/timeline-ux-20261126.y7tBvI/app`: parches de clasificación/siglas, paleta, marcas doradas y tamaño rápido de texto (rango nativo 12–250); commits y límites en checklist. 36/36 tests dirigidos antes de parche tamaño; sintaxis posterior PASS. Chromium no validado (navegación abortada); no declarar QA móvil ni integración completa. Pendiente resolver carga de prueba, validación de roles/gestos y continuar bloques restantes; no tocar Reels ni despliegue. Nombres técnicos ingleses con aclaración castellana, MR Máscara Roll, CE/IL separados y reutilizar 35 efectos existentes antes de descargar.

## 26/11/2026 · IL/CE · Investigación de presets de iluminación

Ocho presets ReLight (MIT) recuperados del código original, con parámetros exactos, SHA y licencia, guardados en [checkpoint IL](docs/SUES_ILUMINACION_PRESETS_CHECKPOINT_20261126.md). CE incluye blanco y negro; IL independiente, un toque por preset, intensidad opcional, intervalos y cambios inmediatos/progresivos. Variante lateral derecha propuesta por espejo; superior/frontal/Rembrandt pendientes. DAEDAL CC0 identificado para mono y overlays, no descargado. **Sin integración, ejecución de código externo, pruebas de vídeo ni despliegue**. Siguiente: adaptar al motor existente y validar preview/export y coste CPU. Sin cambios de producción ni proyectos.

## 25/11/2026 · RUT-01 · Producción nativa operativa primero

Decisión de Carlos: usar la vía MCP nativa móvil existente para editar el Reel autorizado, sin convertir el orquestador experimental Master Director/ledger en requisito de la edición nativa. Separar producción de desarrollo. Mantener la tabla A/V, preproducción esencial, SEL-01, TAV-01, alcance autorizado, CAS, snapshot, lotes, recibos, lectura posterior y doble QA. No simular aprobación humana, usar force ni eludir controles efectivos de la herramienta elegida. Fuente prioritaria: [Protocolo Maestro RUT-01](docs/SUES_PROTOCOLO_MAESTRO_PRODUCCION_AUTONOMA_20261124.md), commit b6cfc0a5. Skills publicadas y verificadas: Film Director 1.7.9, Continuidad 1.0.3, HyperFrames 1.0.2, Server Console 1.0.2. Roadmap y registro privado sincronizados. Precedente móvil manifestación p_ac513f2e6a rev521/147 clips. Respiración p_09711868a5 rev527/31 medios/14 pistas/1 clip original; 33 ocurrencias confirmadas, no montaje creativo acreditado todavía. Reutilizar sin duplicar. La rama contiene experimentos de delegación exact-proof no desplegados y no necesarios para este flujo; no modificar más infraestructura salvo bloqueo real. Los contratos y controles del servicio con ledger siguen vigentes cuando se utilice esa ruta.

## 25/11/2026 · TAV-01 · Transiciones audiovisuales por escena

Decisión de Carlos: cada frontera entre escenas narrativas exige transición visual perceptible + SFX correspondiente y sincronizado, no cada corte interno. Film Director privado v1.7.7 publicado y leído de vuelta (21 archivos, conserva skill original y autonomía; añade referencia TRANSICIONES_AV_ESCENAS_20261125.md). Protocolo maestro y SKILL_CONTRACT_HANDOFF.md sincronizados. Master Director preflight incorpora reviewSceneTransitions en commit c9955f72b27a85a2152c22fee822e6bb6624136c, requiere pares transition/sfx por límite con IDs distintos, fingerprint, tiempos y dirección/emoción/intención de sincronía; no cambia schema nativo. 8/8 comprobaciones dirigidas del helper extraído del código GitHub ejecutadas en VPS (par correcto, ausente, SFX inexistente, tiempo incorrecto, fingerprint stale, duplicado, SFX lejano, escena única). Sin regresión integral, sin integración/despliegue móvil, sin render/QA perceptual de transiciones. Inventario del servidor: 16 tipos FableCut, 58 presets xfade FFmpeg, 34 WAV DAEDAL Transition SFX y biblioteca direccional adicional. No equivale a recursos registrados/licenciados en proyecto. Reel respiración: selección personal de palabras todavía no acreditada en esta conversación; recuperar proyecto/estado y continuar preparación independiente, conservar original y no inventar aprobación. No modificación de producción ni publicación.

**Prueba de recuperación ejecutada 24/11:** MODNet recuperado del archivo `editorial-fresh-20261028/modnet.onnx` con SHA histórico coincidente, usando NumPy/ONNX Runtime del venv Whisper y FFmpeg host. Inferencia sobre fotograma real de la fuente histórica a 4 s: PASS, alpha 896×512, mínimo 0, máximo 1, fracción alpha>0.5 0.49255, sin Pillow. No se ha validado contorno perceptualmente, composición ni Reel actual; no cambio de producción. Ruta y hash en protocolo RTA-01.

## 24/11/2026 · RTA-01 · Recuperación técnica autónoma

Plugin privado Film Director **v1.7.6** actualizado y verificado por readback (20 archivos, skill original intacta, CVI-01 conservada). Skill `sues-produccion-autonoma` exige recuperar procedimientos probados, corregir fallos ordinarios en entorno aislado, probar, reanudar y continuar tareas independientes sin eludir gates. Norma canónica en [Protocolo Maestro, sección 11](docs/SUES_PROTOCOLO_MAESTRO_PRODUCCION_AUTONOMA_20261124.md). VPS: PIL ausente en Python global y dos venv inspeccionados; seis archivos matte de Q03 presentes, dos verificados por ffprobe. Registro histórico `/opt/sues-video-setup/nov2-mask-log.txt` acredita recuperación de matte de 2213 frames en noviembre; no equivale a validación actual. Pendiente recuperar intérprete/modelo exactos y nueva prueba real de composición; no se modificó producción ni el Reel. No detener el trabajo por una incidencia ordinaria ni declarar reparación sin evidencia.

## 24/11/2026 · CVI-01 · CLARIDAD VISUAL INMEDIATA (DECISIÓN POSTERIOR DE CARLOS)

Nueva regla expresa: representar de forma directa y reconocible el sentido de la frase, sin obligar al espectador a descifrar metáforas. «Enfado» → persona enfadada; «volar» literal → pájaro volando; «libertad» → pájaro en cielo abierto con sol u otra escena inequívoca según el contexto. B-roll y gestos cotidianos antes que geometría abstracta; conservar fotografía y materiales cinematográficos. La prioridad es claridad semántica, emoción y acabado visual. Nunca forzar literalidad errónea si el sentido es figurado, negativo o está evolucionando.

**Actualizado y leído de vuelta:** plugin privado SUES AI Film Director versión **1.7.5** (`plugins_6ae06835c8c881918d5bbe8294e16dfb`), skill complementaria `sues-produccion-autonoma` + referencia nueva `CLARIDAD_VISUAL_INMEDIATA_20261124.md`, sin sustituir la skill original ni D01–D77. Fuente procedimental `docs/SUES_PROTOCOLO_MAESTRO_PRODUCCION_AUTONOMA_20261124.md` ampliada con CVI-01.

**Código aislado:** `src/master-director-autonomous-preflight.js` exige `semanticVisualProof` por operación protagonista de B-roll/gráficos, con inspección de material real, significado de frase, sujeto/acción reconocible y ausencia de ambigüedad; los adornos solo pueden ser secundarios a un recurso protagonista claro. No finge comprender imágenes: inspección audiovisual con evidencia procedente del host. Tests añadidos rechazan imágenes ambiguas, decoraciones sin apoyo o pruebas no inspeccionadas; **31/31 PASS** (preflight, lotes y Master Story) sobre VPS aislado. **No integrado/desplegado en FableCut móvil**, no es QA perceptual del Reel, Reel p_ac513f2e6a rev396 intacto. Siguiente paso: fuente host-side confiable para pruebas de claridad + conexión de preflight antes de ejecutar y doble QA MP4.

## 24/11/2026 · SKILLS PUBLICADAS + AUTONOMÍA PREPRODUCCIÓN/LOTES EN CÓDIGO (NO DESPLEGADA)

Checkpoint técnico [docs/SUES_AUTONOMIA_AVANCE_TECNICO_20261124.md](docs/SUES_AUTONOMIA_AVANCE_TECNICO_20261124.md) · Procedimiento canónico [docs/SUES_PROTOCOLO_MAESTRO_PRODUCCION_AUTONOMA_20261124.md](docs/SUES_PROTOCOLO_MAESTRO_PRODUCCION_AUTONOMA_20261124.md). Plugin Film Director v1.7.4 (+ skill sues-produccion-autonoma), Continuidad v1.0.2 (+ skill SUES vídeo) y HyperFrames v1.0.1 (+ skill preproducción cinematográfica) **actualizados y verificados con readback**, conservando skills originales. Código en rama: `src/master-director-autonomous-preflight.js` y `src/engine-next/fablecut-autonomous-batch-plan.js`, con controles fail-closed, lotes <=100 y comprobación de recibos. **12/12 tests nuevos, 27/27 con regresión Master Director Story** en VPS aislado; un test adicional de supervisor falló por import a ruta ausente en stage, sin ocultarlo. No están conectados todavía al backend/ledger de ejecución ni al móvil; NO declarar producción autónoma completa. Reel manifestación `p_ac513f2e6a` revision 396 permanece inalterado, exportación móvil / Pixel pendientes. Próximo: conectar preflight al store y lote al ledger autorizado, resolver story>60k y timeout de render, QA perceptual real. No publicación ni cambio de producción.

## 24/11/2026 · AUDITORÍA DEL PROCESO AUTÓNOMO · PROTOCOLO MAESTRO DOCUMENTADO

Fuente canónica procedural: [docs/SUES_PROTOCOLO_MAESTRO_PRODUCCION_AUTONOMA_20261124.md](docs/SUES_PROTOCOLO_MAESTRO_PRODUCCION_AUTONOMA_20261124.md). Auditado V29, Q03 y manifestación con lectura de sus proyectos del VPS, referencias Film Director y código real. FableCut móvil V1.1 **activo**, proyecto manifestación `p_ac513f2e6a` revisión **396**, 177 clips, 10 medios (sin B-roll/objetos cinematográficos registrados); originales, 150 palabras y cuatro músicas conservados; NO se ha editado ni renderizado este proyecto durante la auditoría. Whisper local activo, HyperFrames 0.9.20 encontrado y MCP móvil existente accesible vía wrapper privado. Master Director limita batches aprobados a 100 comandos en el adaptador fuente; la cadena autónoma, el consentimiento delegado en ledger y el soporte de planes >60k **PENDIENTES**. Motor export móvil configurado con caché/ventanas pero Reel real falla según incidencia de usuario «presented frame timeout», pendiente reproducción diagnóstica y QA Pixel. No confundir tests 23/23 relatados con exportación real. No publicar ni modificar V29, Q03, producción, WAC o DNS. Siguiente desarrollo: paquete sellado y preflight obligatorio; QA móvil del render; orquestador de lotes sin bypass; preparación de recursos y máscaras cinematográficas; doble supervisión demostrable.

## Q03 r42 · Máster HD / preview terminados, pendientes QA artística y aprobación · 23/11/2026

**Estado real 23/11/2026:** edición Q03 privada ajustada (r42, autosaves r45 sin diferencias creativas); corazón 53,167–54,200 s a escala 0,65 a la izquierda sin cubrir a Carlos; Soul Brass hasta 12,40 s; agua instrumental de conciencia pico 0,26. Exportación HD 107905215 bytes / preview 10109012 bytes, 1667 frames1080×1920 a 30fps 55,566667s y audio AAC con pico -0,9dBFS. Panel QA activo con enlace y fingerprint de nueva revisión. Fuente del detalle/hashes/QA: **[checkpoint docs/SUES_Q03_R42_AJUSTE_FINAL_20261123.md](docs/SUES_Q03_R42_AJUSTE_FINAL_20261123.md)**. Sin publicación, sin cambios de producción/V29/WAC/DNS; pendiente visionado completo, doble QA artístico y aprobación de Carlos.

## Q03 r39 · Viaje musical SUES actualizado con fuentes originales y remezcla nativa · 23/11/2026

**Alcance:** exclusivamente proyecto de pruebas FableCut existente `/opt/sues-secure-headless-qa-20261122/q03-integrated-stage-20261122`. No se modificó la producción, el editor principal, WAC, DNS ni V29 publicado. La revisión de audio se escribió por API en proyecto Q03 rev36→37; una escritura posterior dejó el proyecto en rev38 **sin cambios semánticos de medios, voz o vídeo**; verificación de contenido, no solo número de revisión. Backup recuperable: `data/analysis/q03-rev36-before-music-identity-r39.json`.

**Recursos verificados en Drive y descargados a biblioteca QA (originales intactos):**
- Soul de apertura: `PRIORITARIA_SUES_FIRMA_SONORA_ENTRADA_SOUL_BRASS_MIDNIGHT_AT_THE_PLAZA.mp3`, Drive `1YMkHGMwP_keW0LFi1wDr-e7xNetGeHVY`, 58,40975 s. Música con trompetas desde el primer fotograma, sin fade-in.
- Reggae/funk de revelación, solución y CTA: `PRIORITARIA_SUES_06-08_SOLUCION_ALEGRIA_CTA_REGGAE_FUNK_GOLD_IN_THE_MIDDAY_HEAT.mp3`, Drive `1pWmn6f3IRpoNzFXwKC9gCKFDkdwNshA1`, 60,05546 s.
- `The Unspoken Hour`, Drive `1X3IA45a79R8XoHda3j4lrTD9iBMvJBHG`, 39,70608 s: **candidata provisional** de tensión/tristeza; tercera canción prioritaria NO elegida definitivamente (la otra candidata es `Stillness Between Breaths`).
- `Meditative · Introspectiva` Drive `1zdcpCUKQom6ZmNPbEBB-RJaemo1Q6SZj`, 188,68 s, registrada como fuente musical disponible, **no colocada en la línea de tiempo de este Reel**.
- `agua instrumental` aportada directamente por Carlos en esta conversación se conserva para la pausa meditativa; archivo en `data/media/SUES_Q03_agua_instrumental_conciencia_9s.m4a` (fuente propia aportada por el usuario).

**Distribución ejecutada (30 fps, voz original sin cambios, fade de niveles por clip):** `MUSIC-01` Soul desde **0,000–8,900 s** (inmediatamente audible; volumen pico0,27; salida desde 7,75); `MUSIC-02` The Unspoken Hour desde **7,750–35,200 s** (entrada0,9s/salida1,7s, pico0,225); `V12-CELESTIAL` Agua desde **34,533–43,333 s** (entrada1,1s/salida1,35s, pico0,175); `MUSIC-03` Gold in the Midday Heat desde **41,967–55,567 s** (entrada0,72s/salida0,98s, pico0,29). Superposiciones de transición controladas; música antigua CTA de A2/A3 sustituida; 37 clips sonoros antiguos/elaboración automática fueron retirados **solo del proyecto activo** (sin borrar archivos); efectos intencionales conservados: `SC02-WHOOSH`, `SC05-HIT`, `SC07-RISER`, `SC10-RESOLVE`, `SC04-DEFLATE` (5). También se retiró el antiguo `SC12-SIGNATURE_SOUND`, un simple POP, que confundía el nuevo sello sonoro. Copia de seguridad permite recuperar todo. IDs de clips y media en `data/analysis/q03-music-identity-r39-report.json`. Cambios de voz: **ninguno**; todas las capas visuales, zoom, máscara, telescopio, corazón y compositions comparadas con rev36 y **exactamente idénticas**.

**Render eficiente real y QA técnica:** En lugar de re-renderizar 1667 fotogramas (10+ minutos en VPS 1vCPU), endpoint FableCut nativo `POST /api/export/audio-only/request` realizó OfflineAudioContext fullmix `x_b5zsjd94`, DONE, `/exports/SUES_fullmix_x_b5zsjd94.wav` 48kHz estéreo, duración55,566688s, 10668848 bytes. Mux FFmpeg de esta mezcla nativa con **vídeo completo rev36 previo verificado** `SUES_export_xs_24bee36ef0c9.mp4` (SHA `909a4a43457fe5cddd1d0fa6e0db2bd4cd9ac2e7d52245552ee67275c97686a0`), procesado con volumen final 0,92 para margen ante picos; H264 vídeo `-c:v copy`, AAC192kbps. Comprobación independiente de flujo elemental vídeo FFmpeg SHA256 en ambos masters **idéntico** `67f2c8eb94bede1b4a04d5b59191d97da3625d7e4930f28882a4d5ed1c4a9348`; 1667 fotogramas 1080×1920 30fps, audio AAC, sin pérdida de vídeo. Nuevo `/exports/SUES_Q03_IDENTIDAD_SONORA_rev38_HD.mp4`, **102906405 bytes**, SHA256 `250e88a0a70a8f1b6be892ed081fbfd0c463e0d9b1c503e488f010bad4a4c225`; `/exports/SUES_Q03_IDENTIDAD_SONORA_rev38_540x960_15fps.mp4` **10147004 bytes**, SHA256 `e3f2ece85d2b6fe742f1b5ea1ec8a309ac9b139d51a22e76dfe0f5a06cf4a8d2`, 834 frames 15fps y 55,6s. Audio-only 112kbps MP3 de 779015 bytes `/exports/SUES_Q03_IDENTIDAD_SONORA_rev38_SOLO_AUDIO.mp3`. Pico máximo por secciones: Soul -0,8dBFS, tensión -1,0dBFS, reflexión -1,9dBFS, reggae -0,8dBFS; medias -19,1/-20,9/-24,5/-21,9dBFS respectivamente. Sin clipping cuantizado después del ajuste lineal.

**Verificación de interfaz y seguridad:** `qa.html` integrado y actualizado en GitHub con fingerprint real del proyecto `fe32c9375ef2770747e5386e030242c3583085a79772d0255818d208db2e6c6f`, auto selecciona nueva preview y enlace HD sin iniciar render largo, limpia antigua clave de sesión r39. Prueba real Chromium/CDP en QA aislada: archivo540×960 abierto y reproducido, reloj avanzó1,04s; botón HD apunta al archivo nuevo, label y revisión38 correctos. `data/analysis/q03-identity-r39-browser-verified.json` PASS. HTTP byte ranges 206/16384 bytes, HTTPS externo anónimo302/login y certificado válido, producción editor200. Servicios transitorios de navegador cerrados.

**URLs probadas:** preview `https://studio.suesholistics.com:8443/q03-export-qa/exports/SUES_Q03_IDENTIDAD_SONORA_rev38_540x960_15fps.mp4`; HD `https://studio.suesholistics.com:8443/q03-export-qa/exports/SUES_Q03_IDENTIDAD_SONORA_rev38_HD.mp4`; audio solo `https://studio.suesholistics.com:8443/q03-export-qa/exports/SUES_Q03_IDENTIDAD_SONORA_rev38_SOLO_AUDIO.mp3`. Repositorio rama `feat/speech-linked-motion-grammar-20261115`, scripts reproducibles en `experiments/export-window-reuse-20261122/integrated/rebuild-music-identity-r39.py`, `make-music-identity-r39.sh`, `qa-identity-browser-check-r39.cjs`, HTML QA versionado.

**Estados:** Q03 audio **IMPLEMENTADO y técnicamente comprobado, pendiente aprobación auditiva/artística de Carlos**. Tercera pista y usos futuros de Meditative por aprobar; no afirmar que se realizó escucha humana de principio a fin ni doble auditoría artística certificada. Las licencias para eventual uso comercial/publicación de creaciones del plan Suno gratuito requieren verificación por el titular. Render frío y velocidad móvil aún son puntos generales de V1 pendientes. No publicar ni modificar producción.

---

## SUES AUDIO DNA · Biblioteca musical 23/11/2026 · SIN CAMBIOS EN Q03 ACTIVO

Carlos confirmó como prioridades de futuros Reels: entrada/firma Soul Brass “Midnight at the Plaza”, cierre liberador Reggae-funk “Gold in the Midday Heat”, tercera base tensión/tristeza a elegir y “Meditative · Introspective” personal como recurso esencial. NO cuota de ocho temas. **9 audios físicos ya importados en el servidor FableCut original** `/srv/sues-fablecut-next/data/media` (21.356.382 bytes, 7 MP3 byte-identical, 2 M4A audio stream identically verified). No alta todavía en la biblioteca `project.media`, no integración/mezcla en el Reel Q03. Mantener Q03 r38 y su música actual intactos; la prioridad musical es una NORMA DE FUTUROS PLANES, no una orden de sustitución de audio. La skill SUES AI Film Director **1.7.3** incluye el contrato musical y pendientes; inventario verificado en GitHub PR27 `docs/engine-next/SUES_AUDIO_DNA_INVENTARIO_IMPORTACION_20261123.json`; Roadmap Maestro Drive `1OUJyWN4Hs580-C6EEyiyBy_lSSWzQwe8vT62eg5cKPQ`. Para registrar recursos en FableCut usar solo un proyecto QA seguro y autorización específica, conservar originales/licencias. No tocar cronología ni exports actuales.

---

## Q03 r38 · 23/11/2026 · Zoom progresivo + música enviada por Carlos, QA EN CURSO

**Editor existente, SOLO copia aislada del VPS** `/opt/sues-secure-headless-qa-20261122/q03-integrated-stage-20261122`, proyecto `SUES QA R14 COMPLETO 55s`, 1080×1920, 30fps, 1667 fotogramas, revisión **36**. No se modificaron producción, V29, WAC, DNS ni otros proyectos.

**Cambio zoom, rev34→35**: 18 clips A-roll `CAM-*` recibieron zoom lento monotónico `scale(start)→min(1.125,scale(start)+min(.045,max(.002,.007*duration)))`, 0.7 puntos porcentuales por segundo, lineal; 12 capas enlazadas `MATTE` y `SUBJECT` copian la misma curva de escala manteniendo offset. Se editaron 30 clips en total, sin modificar los otros ni tiempos de cámara. Script reproducible `experiments/export-window-reuse-20261122/integrated/zoom-progressive-r36.py` commit 23e413ba752b121b4b194196f469e9bcd20e779c; backup stage `data/analysis/q03-before-zoom-r36-rev34.json`; informe `q03-zoom-r36-report.json`.

**Música rev35→36**: usuario aportó `agua instrumental (1).mp3` (190.008 s), origen exacto guardado privado en Drive https://drive.google.com/file/d/1_Q2JpNXQcLcIt-zn2VvZwLo-ROgOVz9M/view, transferido íntegro al VPS mediante URL temporal autenticada de conector sin hacerlo público. Fragmento audio AAC estéreo 48kHz, 9.70s, 121712bytes, SHA256 `30e3d6a0b82486af7b04153159c8a79e460f93d5cd0b96c3b97fe1c59da54f7f`, `/data/media/SUES_Q03_agua_instrumental_conciencia_9s.m4a`. Reutiliza pista `V12-CELESTIAL` con activo nuevo, intervalo **34.533333–44.233333s**, volumen musical máximo0.18, fade in 1.1s/out1.8s, sin apilar celestial antiguo. En el splice VOICE-4→VOICE-5 a34.900s, fundido de salida/entrada de 0.20s, sin mover voz. Script `experiments/export-window-reuse-20261122/integrated/insert-agua-conciencia-r37.py` commit a423ee1fd7115898d5b3e807fde6a4f641a4b7d0; backup `data/analysis/q03-rev35-before-agua-r37.json`, evidencia `q03-agua-r37-report.json`.

**Render**: primer intento job `xs_0bdb8dba98f3` FAILED al 71%, 532s, error `Resident worker: Resident CDP timeout: Runtime.evaluate`. No hubo MP4 válido. Causa asociada a agotamiento del límite 3GiB RAM de stage (memory.events:max770 sin oom_kill), acumulación del compositor residente. Medida QA local reversible: reciclado deliberado de Chromium después de CADA ventana verificada de 180f; parche versionado `experiments/export-window-reuse-20261122/integrated/r38-qa-resident-memory-recycle.patch`, commit 1a10cfc4a8ac0bcb54c9836c4216734e698477d8; flag `SUES_RESIDENT_RECYCLE_PER_WINDOW=1` en start-private-qa.sh, añadido método `recycleWorker` a jobs y `recycle` al worker manteniendo señal `onLost` para fallos verdaderos. JS syntax PASS, tests dirigidos composición/ventana/cache **16/16 PASS**. Segunda ejecución `sues-q03-zoom-agua-recycled-r38-export.service`, job `xs_24bee36ef0c9`, en curso al redactar: primer segmento completó y memoria bajó de >2GB a1.27GB, sin cgroup memory.max hits, progresando. Report vivo `data/analysis/q03-zoom-agua-recycled-r38-export.json`. **NO afirmar exportación completa ni poner enlace a rev33/rev34 como si fuera actual.**

**QA visual adicional**: screenshot real del MP4 rev34 en53.75s demuestra que el corazón alpha 360 aparece pero es enorme y queda cortado por el borde izquierdo/superior. Corrección de tamaño/posición preparada en `fit-heart-r38.py` SOLO en stage, **NO ejecutada aún** hasta terminar la exportación rev36 para conservar identidad de fuentes; objetivo después cambiar clip `SC12-HEART-360-ALPHA` x:-270,y:-610,scale máximo0.86, duración53.167–55.1 inalterada, luego re-render únicamente última ventana. Mantener sticker/corazón animado y frase CORAZÓN visible. Temporalmente Q03 abierto.

**Siguiente paso**: confirmar render con reciclado → aplicar corazón reposicionado rev37 → export incremental última ventana → generar preview ligera 540×960/15fps específica de esa revisión → visualizar 0–55.57s y escuchar voces/música, medir duración/frames/audio, comprobar HTTPS sesión autenticada y dar enlace ACTUAL. Cerrar solo los cambios dirigidos; doble QA artística completa y V1 final aún pendientes.

---

## Q03 r35 · 23/11/2026 · Croma de dos cerebros sincronizado con la narración · QA VERIFICADO

**CAMBIO ACTIVO SOLO EN COPIA QA** `SUES QA R14 COMPLETO 55s`, revisión33. Vídeo `164226.mp4` facilitado por Carlos, original SHA256 `e29dee44c2f4083353a5b523ae7f4ee7016338fee5913e4a214d103ba6ff2c77`, conservado en Google Drive privado https://drive.google.com/file/d/1Hqbp7bR8iujPIKWA817cAcrCbNOjnpYq/view y `data/media/r14-brains-green-original.mp4` del stage.

**Tiempos EXACTOS en la locución:** «DISCUTIR» termina a2,400s, «consigo mismo» comienza2,400s, «y lo CURIOSO» termina4,200s. El título inicial `SC01-TITLE` de V9 termina exactamente2,400s (antes3,900s). Vídeo nuevo `SC01-BRAIN-MIRROR-CHROMA` V9 va2,400–4,200s con `chromaKey:#26C73B`, tolerance32, softness18, escala0,90, x0 y-530, audio0, fade-in/out. Solo se ocultaron captions duplicados V8 durante 2,4–4,2s. **NO poner este vídeo sobre el telescopio**; `SC08-TELESCOPE` intacto32,300–35,100s, se quitó el retículo añadido erróneamente en rev31, título `EL\nOBSERVADOR` posterior intacto.

**Resultado:** API export REAL `xs_42851c3555c6`, 185,7s, 1080×1920/1667f/55,566667s H264/AAC SHA256 `39e2e9d086daeee03cf567960996562c0db684412d72e3d7a4b615b3e86405f9`; versión 540×960/15fps con AAC10.225.193bytes obtenida en31s `SUES_Q03_CEREBROS_preview_rev33_540x960_15fps.mp4`. Croma comprobado en frame2,85s (sin fondo verde, persona no tapada) y salida4,27s (sin recurso). FrameMd5 fuera de dos ventanas modificadas 1307/1307 idénticos, audio apsnr166,085/166,118 dB. Cache resembrada con SHA previo verificado para reutilizar8/10 ventanas; tras reinicio del stage `cached:true` instantáneo. Test headless Chromium reproducción de preview 540p PASS. Acceso privado `https://studio.suesholistics.com:8443/q03-export-qa/qa.html`; master y media separados. Editor real/producción/DNS/V29/WAC intactos.

**Checkpoint técnico y scripts:** `docs/SUES_V1_Q03_CEREBROS_CROMA_NARRACION_R35_20261123.md` y `experiments/export-window-reuse-20261122/integrated/`. **Pendiente:** aprobación visual física del Pixel, rendimiento primer render (frío) y descarga móvil, QA artística global y Q04. No confundir QA aprobada técnicamente con V1 terminada. VPS ~96% utilizado.

---

## Q03 r31 · Ajustes DIRECTOS de tipografía en el editor de pruebas R14, dos tiempos distintos · 23/11/2026

**Solicitud expresa de Carlos:** corregir solo dos defectos observados en las capturas del MP4 descargado: en 0:04 («que puedes») el subtítulo no se lee; en 0:34 el título grande se corta horizontalmente y debe ocupar **dos líneas con una palabra por línea**. Son tiempos/operaciones diferentes. **No usar ImageGen como sustituto de editar el proyecto o el vídeo.**

**Fuente:** FableCut QA existente, `/opt/sues-secure-headless-qa-20261122/q03-integrated-stage-20261122/data/project.json`, proyecto `p_fa692c8119`, nombre «SUES QA R14 COMPLETO 55s», 1080×1920/30fps/1667f, fuente del R14; sin tocar producción, V29, WAC ni DNS. Antes rev27, archivos de copia de seguridad aislada de revisiones 27 y 28 bajo `data/analysis/` (no originales). Se leyó la skill SUES AI Film Director1.7.1 y las referencias de composición, tipografía y QA.

**Corrección A, segundo 33,9667–35,1000, clip original `SC08-QUESTION` en V7:** la prueba previa había dejado texto temporal «SUES Q03 · INTEGRACIÓN PRIVADA VALIDADA» en una única línea de 145px con keyframe de escala máxima1,31. Se corrigió a **`INTEGRACIÓN\nPRIVADA`**, Montserrat dorado existente, `fontSize:100`, `x:0`, `y:-516`, `align:center`, escalado máximo1,08 conservando la secuencia de keyframes. No se tocaron los demás elementos del plano. **Fotograma renderizado 34,43s inspeccionado: ambas palabras enteras, centradas y con margen.**

**Corrección B, segundo 4,5000–5,8000, palabras originales `V5-W-w012` («que») y `V5-W-w013` («puedes»), de composición `comp-V5-SC01-CAP04-0`:** primer intento rev28 mantuvo ambas palabras anidadas, fuente Montserrat blanca, 88px, peso700, contorno4 y sombra15, pero su fotograma exportado seguía oscuro/falto de contraste (QA de imagen **NO APROBADA**). Se detectó y corrigió sin reemplazar resto de la composición: en rev29 se movieron **las mismas dos palabras, sin duplicarlas**, a pistas superiores V9 (el título V9 anterior termina 3,9s), manteniendo tiempos absolutos 4,5000 y 4,633333, duraciones originales 1,3s y 1,166667s, `fontSize:92`, Montserrat, `weight:800`, `color:#FFFFFF`, `strokeWidth:3`/ `strokeColor:#181818`, `textShadow:9`; las palabras se retiraron del comp original y el clip `V5-W-w014` («ESCUCHARLO.») permaneció intacto dentro de él. **Fotograma renderizado 4,78s inspeccionado: «que puedes» blanco sólido y legible sobre fondo real**. Sin cambios al audio, contenido hablado, duración ni otras escenas. API editor `PUT /api/project` con control de revisión CAS y lectura posterior exacta: rev27→28→29, 167 clips raíz/56 composiciones.

**Export QA real 1, correcciones de título y prueba caption rev28:** `SUES_export_xs_33b92fd15193.mp4`, 180,8s, H264/AAC, 1667f/55,566667s, 102904299bytes, SHA256 `5203b9dc0a2470e9ede05f73715b42c02a7e93899543c2eb739b0f82bb4c5799`. No confundir con final porque el subtítulo seguía insuficiente.

**Export QA FINAL rev29:** `/exports/SUES_export_xs_3fb17db578c8.mp4`, 85,4s de export incremental (9/10 ventanas reutilizadas; solo 0–180f renderizados de nuevo), H2641080×1920 30fps/1667f/55,566667s y AAC, 102904680 bytes, SHA256 **`8af02aae83be7f2d5f55d82b9d0d661f10a6e4790ef9f0663ee2cc377953193d`**. Comparación independiente de TODOS los fotogramas rev28↔rev29: **PASS**, 1667/1667 decodifican sin error, **1487/1487 fuera de 0–180 píxel a píxel idénticos**, 42 fotogramas realmente cambiados dentro de la ventana. Frame34,43 del título tiene MD5 idéntico entre rev28 y rev29 (`af0242782f135eb0cba2eb51fa920cba`), sin regresión. Audio apsnr 163,501/163,821dB por canal frente rev28 (evidencia técnica; no es doble escucha creativa). Panel QA: https://studio.suesholistics.com:8443/q03-export-qa/qa.html; final directo con sesión: https://studio.suesholistics.com:8443/q03-export-qa/exports/SUES_export_xs_3fb17db578c8.mp4 . HTTPS de acceso anónimo devuelve302/login, certificado válido, GET Range local206/1024, editor principal HTTPS200. Servicio QA reiniciado y en memoria reposo544MB; después del reinicio `POST /api/export/request` rev29 devuelve **status:done,cached:true** instantáneamente con el MP4 final. Caddy/producción intactos.

**Optimización de caché solo en QA:** `/etc/systemd/system/sues-q03-pixel-qa.service.d/20-comp-scoped-qa.conf` establece `Environment=SUES_COMP_SCOPED_CACHE_QA=1`. Se revalidó SHA del máster anterior y las 10/10 ventanas ANTES de cambiar la huella del manifiesto a composición-por-ventana; tras la primera corrección 8/10 reusables; tras mover el subtítulo 9/10. Tests de ventana/manifest/composición **16/16 PASS**. Se usó `sues-window-cache.cjs` del editor QA y se verificó MP4 hash/ffprobe, sin editar originales. Scripts reproducibles en `experiments/export-window-reuse-20261122/integrated/qa-two-typography-fixes-r30.py`, `qa-caption-visible-r31.py`, `qa-caption-reuse-r31.cjs`. Copias y pruebas en `data/analysis`.

**Estado:** dos defectos puntuales corregidos en el editor QA y verificados en fotogramas reales. **Aprobación estética de Carlos de esta nueva descarga pendiente; Q03 general sigue EN CURSO, render frío 579,5s y descarga móvil lenta pendientes.** No proclamar V1 terminada ni dos pasadas artísticas completas de todo el vídeo por una validación técnica parcial. No subir/republicar contenido ni alterar versión publicada.

---

## Q03 r29 · Diagnóstico de descarga móvil lenta · 23/11/2026

**Observación usuario desde Pixel:** exportar/guardar ~30 segundos (percepción del usuario, NO medición automática de esta operación); descargar MP4 de ~100 MB avanza ~20 MB/min según Chrome. Esto sería ~2,7 Mb/s y ~5 min/100 MB, inaceptable frente a descargas móviles normalmente rápidas. Distinción estricta: exportación y descarga son operaciones diferentes; el MP4 existe una vez terminada la exportación. Última exportación real observada `SUES_export_xs_6fd7e26f2781.mp4` ~102.854.770 bytes; no alterar calidad/bitrate sin prueba.

**Mediciones reales en VPS:** el backend de QA `127.0.0.1:18156` sirvió `Range bytes=0-16777215` (16.777.216 bytes) en **0,168620s, ~99,5 MB/s**, `HTTP206`, TTFB0,008219s. Un segundo Range de 4.194.304 bytes sirvió `HTTP206` en0,010157s. `serveFile` utiliza `fs.createReadStream(...).pipe(res)` y Range valido: sin bloqueo en disco/Node o re-render de MP4 terminado. Se observaron buffers no consumidos entre Node y Caddy (~2,2 MB en Send-Q) con TCP `rwnd_limited ~100%` en una conexión, coherente con contrapresión aguas abajo (sin concluir el punto final preciso). Durante una muestra de 6 segundos, eth0 TX **0,223 MB/s**, aproximadamente el orden de magnitud reportado por el usuario, pero la muestra incluye tráfico de otros servicios y no permite atribución absoluta. Caddy está escuchando en `UDP:8443` (HTTP/3 disponible) y HTTPS local por curl negoció HTTP/2; todavía **no confirmado** qué protocolo concreto utilizó el Pixel. En captura del usuario aparece icono de llave que en Android suele indicar VPN: hipótesis razonable de degradación de UDP/HTTP3 por VPN o ruta de red, **sin demostrar causalidad**.

**Medidas QA sin tocar Caddy ni otros servicios:** modificación `experiments/export-window-reuse-20261122/integrated/qa.html` existente, commit `5e8e9b36e1101b49a743060fa883b9b03c5c8f2f`: botón «Medir velocidad de descarga (4 MB)» que usa petición Range HTTP `206` con cache no-store y muestra Mb/s, MB/s y estimación 100MB. La prueba usa archivo R14 ya validado del QA, no renderiza nada ni sube datos. El visor pasa de `preload=metadata` a `preload=none` para evitar consumo de red de vídeo mientras se descarga. JavaScript compilado y GET HTTP200 al HTML; HEAD de Range verificado. La base GitHub fue comparada byte a byte tras quitar solamente estos cambios antes del commit para evitar sobrescribir otras ediciones de QA.

**Acción de diagnóstico pendiente del usuario:** abrir https://studio.suesholistics.com:8443/q03-export-qa/qa.html desde Chrome; pulsar «Medir velocidad de descarga (4 MB)» con VPN activa y, si es posible, una segunda vez con VPN temporalmente desactivada en la misma red; comunicar los dos valores. Si con VPN desactivada sigue lento, medir con otra conexión Wi-Fi/datos y revisar Caddy TLS/HTTP2 vs HTTP3 desde un cliente autenticado. No deshabilitar HTTP3 de todo 8443 ni saltarse auth sin evidencia. Q03 EN CURSO, Q04 pendiente, producción/V29/WAC/iStudio/DNS sin cambios.

---

## Q03 r28 · Pixel: corregido HTTP403 «bad Host or Origin» · 23/11/2026

Tras abrir la ruta QA https://studio.suesholistics.com:8443/q03-export-qa/qa.html desde el Pixel, el usuario aportó una captura del JSON «prohibido: la solicitud debe provenir de esta máquina (encabezado Host u Origin incorrecto)». El fallo fue reproducido con una petición local usando `Host: studio.suesholistics.com:8443`: **HTTP403** mientras `Host: 127.0.0.1:18156` daba **HTTP200**. Causa exacta: la función existente `requestAllowed` en la copia QA `server.js` restringe tanto `Host` como `Origin` a localhost salvo valores de `FABLECUT_ALLOWED_HOSTS`, y Caddy preserva el nombre del host HTTPS público. **No era un problema de credenciales ni de DNS**.

Corrección de configuración reversible sin modificar código/productivo ni Caddy: drop-in **`/etc/systemd/system/sues-q03-pixel-qa.service.d/10-trusted-studio-origin.conf`** con `[Service]\nEnvironment=FABLECUT_ALLOWED_HOSTS=studio.suesholistics.com`; `systemctl daemon-reload && systemctl restart sues-q03-pixel-qa.service`. Se confía **solo en el host exacto del Studio existente**, se conserva comprobación de Origin (protección CSRF), la escucha QA sigue en 127.0.0.1 y la ruta Caddy en 8443 conserva `forward_auth` y lista cerrada de paths.

**Pruebas después del cambio:** GET /qa.html con `Host: studio.suesholistics.com:8443` → **200**; con `Origin: https://studio.suesholistics.com:8443` → **200**; `Origin: https://example.invalid` → **403**; `Host: example.invalid` → **403**; GET /api/project con cabeceras Studio → **165 clips, HTTP200**; GET de MP4 con `Range: bytes=0-1023` y cabeceras Studio → **206/1024 bytes**. HTTPS público `https://studio.suesholistics.com:8443/q03-export-qa/qa.html` sin sesión → **302** al login, certificado `ssl_verify_result=0`, editor publicado `https://editor.suesholistics.com/` → **200**. QA servicio `active`, `NRestarts=0`; Caddy SHA256 **inalterado** `c0d866d653e699d29767643ea6ab68b1d0a7793935fb71ea8f06d56bdfdf22d6`.

**Validación pendiente:** abrir panel de nuevo desde Pixel con sesión real, comprobar render/descarga desde el navegador. No afirmar que el Pixel ya ve el panel hasta ver la nueva captura. Render incremental QA131s y pixel-parity1487 frames sin cambios de la revisión anterior siguen verificados. Q03 en curso, Q04 pendiente; producción/V29/WAC/DNS intactos.

---

## Q03 · r29 · Diagnóstico frío en dispositivo real preparado y probado en Chromium QA · 22/11/2026

**Apéndice r29, validación final del acceso privado:** el proxy Caddy redirige la raíz `/q03-export-qa/` a `qa.html`; por ello se corrigió el iframe del diagnóstico a `./index.html?q03ColdProbe=1` (commit `386f0883c055cda2dd39b66c81d8a6faa31a9668`). Segundo test íntegro del botón sobre esa ruta explícita: **PASS 36/36 frames**, 17.073ms de sesión en Chromium headless VPS, inicio 3.322ms / máscara 7.377ms / motion 6.322ms, H264 `prefer-hardware=false`, `prefer-software=true` en VPS. Resultado `r29-browser-final.log`. Se cerró el Chrome/CDP temporal (18169) y se dejó activo únicamente el servicio privado Q03; URL anónima sigue HTTP302/login. Pixel físico **todavía sin medir**.

**Estado y alcance:** se continúa el MISMO SUES AI VIDEO EDITOR/FableCut, sin proyectos nuevos ni cambios en producción. Se detectó primero que el checkpoint GitHub ya tenía un hito paralelo posterior a r28: acceso HTTPS autenticado `https://studio.suesholistics.com:8443/q03-export-qa/qa.html`, servicio privado `sues-q03-pixel-qa.service` activo y exportación incremental E2E 131s, con paridad. No duplicar ni deshacerlo. El primer render frío sigue siendo **579,5s** sobre R14 completo, sin mejora acreditada.

**Nuevo diagnóstico r29, en QA solamente:** se creó `app/qa-cold-benchmark.html`, enlazado desde el panel existente `app/qa.html` (nueva sección 4). Ruta autenticada `https://studio.suesholistics.com:8443/q03-export-qa/qa-cold-benchmark.html`. No se tocó Caddy/DNS/prod ni se abrió puerto: la ruta hereda `forward_auth` existente. Carga el FableCut ya existente en un iframe de mismo origen, y SOLO tras clic directo ejecuta 36 fotogramas REALES de R14 (12 en inicio, 12 con máscara, 12 con motion) a 1080×1920, midiendo `seekVideosTo`, `prepareFrameAssets`, `drawFrame` y construcción VideoFrame. Restaura tiempo y estado previo de página, no guarda el proyecto, no exporta MP4, no sube métricas al servidor. También consulta `VideoEncoder.isConfigSupported` con `hardwareAcceleration=prefer-hardware|prefer-software`: **solo son pistas de compatibilidad, NO certificación de GPU**. El informe permanece local; botón de copia para compartir manualmente con Carlos. Protección HTTPS: petición anónima `302 /login`; GET loopback de QA panel y benchmark `200`.

**Prueba automatizada COMPLETA del nuevo botón en Chrome QA aislado:** `r29-mobile-benchmark-headless-check.cjs` abrió la página en Chromium 151 con perfil y CDP aislados, esperó a proyecto 165 clips/56 composiciones, pulsó el botón y terminó con estado 'Prueba terminada'. Informe `r29-mobile-headless-result.json`: total **15.788ms** de ejecución medida; trabajo de dibujo/seek/snapshot, sin render total ni audio. Escenas: inicio12f **2497ms**, fría inicial873ms, hot148ms/f; máscara12f **7228ms**, fría inicial4617ms, hot237ms/f; motion12f **6014ms**, fría inicial3547ms, hot224ms/f. La opción `prefer-hardware` H264 reportó **false** y `prefer-software` **true** EN EL VPS Chromium, consistente con ausencia de `/dev/dri`; no extrapolar a Pixel Android. Comprobados 36/36 de las muestras, sin editar proyecto ni servicios. Revisión previa r28 y sus **90/90 tests** permanecen intactos.

**Archivos QA versionados en la rama actual** `feat/speech-linked-motion-grammar-20261115`: `experiments/export-window-reuse-20261122/integrated/qa-cold-benchmark.html` commit `4a62fc9a05b9248ed7b2ddf45f632b89c257fb68` y panel `experiments/export-window-reuse-20261122/integrated/qa.html` commit `4b464b7d93dbf0ca53a8c203d8628f278afca1eb`. Servicio QA original `sues-q03-pixel-qa.service` continuó ACTIVE, solo 127.0.0.1:18156. Chromiums/CDP temporales de medición deben detenerse al acabar; la prueba en **Pixel físico, aceleración real, render frío, QA audiovisual artística de dos pasadas y Q04 siguen PENDIENTES**. No optimizar la primera exportación usando números de pruebas parciales como si fueran tiempos integrales.

**Siguiente decisión:** abrir el enlace privado en Pixel 10 y ejecutar una medición local (sin cambiar originales); comparar con los 15,788s de Linux y comprobar estabilidad/memoria. Solo si el móvil demuestra ventaja real diseñar y validar una ruta de primer render WebCodecs en dispositivo, con salida/mezcla/paridad verificables, fallback de servidor y sin reducir calidad ni efectos. Si no, continuar diagnóstico CPU por escena y medir mitigaciones en QA antes de desplegar.

---

## Q03 r27 · HTTPS privado para Pixel + render bajo servicio persistente · 22/11/2026

**URL ACTIVA (autenticación SUES Studio):** https://studio.suesholistics.com:8443/q03-export-qa/qa.html . La fuente Caddy host `/opt/sues-video-setup/proxy/Caddyfile` incorpora únicamente la ruta `handle_path /q03-export-qa/*`, `forward_auth` existente en 7781 y upstream QA loopback18156; no DNS ni modificación de los demás vhosts. Backup único host `/opt/sues-video-setup/proxy/Caddyfile.q03-backup`, recarga Caddy verificada. Sin sesión, HTML/API/MP4 → HTTP302 al login, HTTPS certificado válido sin `-k`; preview8443 raíz→302, studio login443→200, editor443→200.

**Hito adicional de prueba REAL sobre el servicio habilitado `sues-q03-pixel-qa.service`** (User=suesnle, CPU75%, MemoryMax3GB, NoNewPrivileges, PrivateTmp, ProtectHome y ProtectSystem; Chrome sin `--no-sandbox`): se corrigió el manifiesto de QA tras cambio únicamente del código de Range, verificando máster SHA256 `474bf01cf4db84d6beb40c21180537f1ba5cc84d9d83c4f0ebbc0ccb9d9b27bc` y 9 de10 ventanas reutilizables, índice5 invalida. El primer intento erróneo de render frío se canceló a30,6% (sin MP4 final). Segundo intento vía API real bajo servicio endurecido **PASS: 131,0s (2m11s)**, video H264 1080×1920/30fps 1667f/55,566667s, audio AAC, 102.855.365 bytes, SHA256 `da0ce7481cab0e60e40ac593f6a3ba347bf431f3217ba63c10be96251ffd811c`. Informe `q03-integrated-stage-20261122/pixel-service-e2e.json`.

Auditoría independiente `pixel-service-frame-parity.json`: **PASS**, 1667/1667 decodificados sin errores; fuera de ventana editada 1487 fotogramas idénticos píxel a píxel; dentro de 180f solo **61 cambiaron** realmente por el texto (el resto coincide, normal porque el texto no está visible durante toda la ventana). Audio `pixel-service-audio-psnr.log`: PSNR **166,139/166,185 dB** por canal respecto al MP4 anterior, integridad técnica sin escucha artística. Después se reinició el servicio para liberar Chromium; desde servidor reiniciado, POST /api/export/request → **status:done,cached:true** del MP4 nuevo sin render, GET Range0–1023→206/1024 bytes. Servicio queda `enabled,active`, listener 127.0.0.1:18156 solamente, memoria tras reinicio ~333MB, Caddy auth302 confirmado.

Panel móvil `qa.html` incluye persistencia de ID de trabajo en `sessionStorage` para retomar progreso tras recarga de la misma pestaña y consulta al volver de segundo plano. **NO se ha iniciado sesión desde el Pixel físico**: esa prueba y la revisión artística de dos pasadas SUES Film Director1.7.1 siguen PENDIENTES. Es panel QA de exportación, no editor visual completo. Tampoco hay mejora del render frío complejo (579,5s), por lo que **Q03 sigue EN CURSO, Q04 no aprobada, producción/V29/WAC/iStudio/DNS intactos**.

---

## Q03 · r28 · Export de texto en composición: E2E real 55,52s + paridad audiovisual · 22/11/2026

**Resultado nuevo, NO producción.** Sobre la COPIA AISLADA de FableCut existente en `/opt/sues-secure-headless-qa-20261122/q03-integrated-stage-20261122`, se activó **solo en un servicio QA loopback** el flag `SUES_COMP_SCOPED_CACHE_QA=1` introducido en r27. Se modificó realmente la palabra `SC01-TITLE-L1` dentro de `comp-SC01-TITLE` (revisión staging 22→23), manteniendo íntegros 165 clips/56 composiciones. Con el máster previamente validado `SUES_export_xs_33a6a5c1aaa3.mp4`, SHA256 `474bf01cf4db84d6beb40c21180537f1ba5cc84d9d83c4f0ebbc0ccb9d9b27bc`, el planificador marcó **9/10 ventanas reutilizables y sólo frames 0–179 para nuevo render**.

**Incidencia de ensayo y corrección:** el primer sembrado manual del manifiesto en QA dejó `.sues-window-cache-qa-v1.json` propietario root, modo 0600; el servidor `suesnle` no pudo leerlo y empezó a exportar en frío. Se CANCELÓ expresamente el trabajo `xs_602f94b6c14d` (status cancelled, sin MP4). Se corrigió la propiedad SOLO del manifiesto QA y se comprobó la reutilización **como el usuario técnico real `suesnle`**, 9/10 ventanas, antes de repetir. No atribuir este fallo al motor ni extrapolar tiempos del intento cancelado.

**E2E posterior VERIFICADO:** el job auténtico `xs_8d3649c49f88` por `POST /api/export/request` completó en **55,52 segundos** con audio nativo. MP4 `SUES_export_xs_8d3649c49f88.mp4`, SHA256 `8709a423320e84ee3770c78f21394b919abcabf33b3e0c56e226987d2398426c`, 102.920.775 bytes, H.264 1080×1920 / 30fps, **1667/1667 fotogramas, 55,566667s y AAC (2606 frames)**; `r28-comp-api-result-retry.json` PASS. Comparación `framemd5` completa contra máster previo: **1487/1487 fotogramas externos a la ventana 0–179 idénticos píxel a píxel**, **180/180 dentro cambiados**, 0 errores (`r28-comp-parity.json`, PASS, 65,05s de auditoría técnica aparte). Comparación real con `apsnr` de la mezcla AAC decodificada: **PSNR infinito en ambos canales** (`r28-audio-apsnr.log`), sin diferencia detectable de PCM. Repetición de la petición devolvió `cached:true,status:done,progress:1`, mismo MP4 sin render nuevo. **No equivale a doble revisión audiovisual artística SUES AI Film Director 1.7.1.**

**Perfil adicional de CPU, NO mejora incorporada:** `cold-bench-baseline3.json` sobre 12f por zona: inicio 7,09s total (seek5,21 / draw1,73); máscara8,62s (seek5,96 / draw2,59); motion7,69s (seek5,21 / draw2,47). El primer seek de cada bloque produjo ~4,7–5,7s de latencia: no extrapolar las medias con inicialización al vídeo entero. Un ensayo de convertir el VideoFrame a Canvas compartido entre capas duplicadas fue inconsistente (hot frame sin primer seek: apertura201,4→195,3ms; máscara227,1→236,8ms peor; motion228,8→225,4ms). **Descartado, no se insertó en el código ni se comprometió calidad.** El VPS sigue con **1 vCPU, 4GB RAM, SIN /dev/dri/GPU**. Para primera exportación fría sigue vigente **579,5 segundos / 9m39,5s**, no 55,52s; objetivo frío1–3min NO conseguido.

**Estado al terminar:** backup del proyecto/manifest previo restaurado en staging (revision22, titulo original), MP4/resultados r28 preservados para QA, servicio QA parado y puertos 18156/18157/18158 cerrados; ~2,9GB libres (94% ocupado). **Producción, Caddy, 443, DNS, preview, V29, WAC, iStudio sin tocar.** Código original r27 ya versionado en la misma rama. Q03 EN CURSO, Q04 PENDIENTE. Pasos siguientes: endurecer CDP/browser, habilitar HTTPS privado autenticado para Pixel SOLO con autorización específica de Caddy compartido, comprobar desde Android, completar doble QA artístico y resolver el render frío mediante análisis de compositor y opción cliente con aceleración WebCodecs hardware / capacidad real de cómputo. Evitar confundir 55,52s incremental con primera exportación fría.

---

## Q03 · r27 · Optimización de invalidación por composición + diagnóstico de primer render · 22/11/2026

**Objetivo:** reducir el tiempo de exportación sin pérdida de máscara, subtítulos, motion, voz ni efectos. Diagnóstico verificado en VPS `srv1841004`: 1 vCPU AMD EPYC, 3,8GiB RAM, **sin /dev/dri (GPU hardware no accesible)**, 94% de disco usado (~3,1GB libres). En la exportación fría R14 (55,566667s, 1667f, 1080×1920/30) se mantiene como última referencia **579,5s (9m39,5s)**; para una ventana de texto modificada con máster existente, API nativa **113,83s (1m53,83s)**, **NO** extrapolar a exportación fría. Perfil medido de 15f preexistente `native-fastpath-qa/direct-compositor-profile-qa.json`: 4023ms total, 2290ms dibujando, 1558ms buscando fotogramas (primer fotograma influye), 157ms preparando snapshot. La escena real es compleja: 165 clips, 56 composiciones (54 solo texto), 39 clips de vídeo, 3 con máscaras. El exportador rápido FFmpeg puramente nativo **no pasa el preflight de fidelidad** (rechaza VOICE-0 con procesamiento de audio); no reemplazarlo a la fuerza.

**Hallazgo y corrección en QA:** en r26, editar una palabra dentro de `project.comps` invalidaba las diez ventanas porque `comps` formaba parte de una huella global. En el mismo planificador/orquestador del FableCut existente se añadió modo opcional **`SUES_COMP_SCOPED_CACHE_QA=1`**, **apagado por defecto**: la huella por ventana incluye la definición completa de composiciones activas y dependencias anidadas. Composiciones con audio, ciclos, referencias ausentes y conflictos impiden reutilizar; audio/medios/código globales siguen invalidando todo cuando corresponde. Schema nuevo `sues-window-reuse/qa-v2-comp` para no reutilizar firmas v1 incompatibles. **R14: cambio de texto dentro de comp-SC01-TITLE: 10/10 ventanas invalidas antes → solo 1/10 ahora; caption animado que cruza intervalo: 2/10; audio general: 10/10**. Es mejora de planificación, no todavía mejora cronometrada de render.

**Validación:** suite aislada completa **90/90 PASS, 0 FAIL**, registro `q03-integrated-stage-20261122/regression-r27-all.log` (27,38s); seis pruebas nuevas sobre composición, audio anidado, ciclos, dependencias y esquema. Código versionado en la **misma rama** `feat/speech-linked-motion-grammar-20261115`, carpeta `experiments/export-window-reuse-20261122/integrated/` (planner, orquestador, test, README). Copias previas de módulos conservadas en staging. No hay nuevo render ni despliegue; flag no está en el launcher; no alterar Caddy/DNS/443/8443/preview/V29/WAC/iStudio/producción.

**Próximo paso real:** (1) E2E con edición auténtica de título dentro de comp, reutilización, cómputo de tiempo y paridad 1667/1667f+audio; (2) primer export frío: optimizar el compositor CPU de vídeo/canvas y estudiar WebCodecs hardware del Pixel/ordenador, ya que el VPS no tiene GPU, sin rebajar resolución/efectos; (3) hardening, URL HTTPS privada autenticada únicamente tras autorización para tocar Caddy compartido, prueba Android física, doble QA audiovisual SUES Film Director 1.7.1, rollback y aceptación Q04. Q03 SIGUE EN CURSO.

---

## Q03 · r26 · Validación de dependencias en caché incremental · 22/11/2026

En copia AISLADA del FableCut existente `/opt/sues-secure-headless-qa-20261122/q03-integrated-stage-20261122` se detectó que `sues-window-reuse.cjs` podía aceptar un ciclo de `parent` si todos los elementos del ciclo ya estaban marcados dentro de una ventana. **Corregido en QA**: antes de calcular firmas de ventana se recorre cada cadena de padres; las referencias circulares, padres inexistentes o tipos de padre inválidos devuelven `null` y bloquean la reutilización (fail closed), incluso fuera del intervalo visible. Copia previa conservada en `app/sues-window-reuse.cjs.pre-r26`. Código y test actualizados en `experiments/export-window-reuse-20261122/integrated/`, commits `fdad9386fb117edcac33bb432938fe79373c0afc` y `96819926471d570a78dec974d7aeca6296c7acaa`.

QA negativa adicional del R14 REAL (165 clips, 56 composiciones): cambio de texto SC08-QUESTION reutiliza 9/10 ventanas; cambio de máscara sobre vídeo invalida sus ventanas afectadas (8/10 reutilizables); cambios en definición de comps, estado de pistas o volumen de audio invalidan las 10/10 ventanas. Pruebas nuevas incluyen ciclos de padres, padre colgante fuera de pantalla y revalidación de máscaras/comps/audio. **84/84 PASS, 0 FAIL** en VPS: `regression-r26-all.log`; `node --check` PASS; suite específica del planificador 8/8 PASS. Ningún MP4 fue reexportado en este cambio ni se ha afirmado QA artística nueva.

**Sin cambios de producción ni despliegue.** Rigen r25: export incremental real con audio 113,83s para UNA ventana modificada de R14, primer render frío 579,5s (9m39,5s) todavía fuera de objetivo 1–3min, caché tras reinicio PASS, Range 206/416 PASS. Bloqueos: hardening real Chrome/CDP y acceso HTTPS privado Pixel (sin autorización para editar Caddy compartido), prueba física Android, doble auditoría SUES AI Film Director 1.7.1, optimización de render frío, rollback/aceptación Q04. Puertos QA siguen solo loopback y no quedan servicios persistentes. Mantener V29, WAC, iStudio, DNS, Caddy, preview y producción intactos. Q03 EN CURSO, Q04 PENDIENTE.

---

## Q03 · r25 · Caché persistente tras reinicio · 22/11/2026

En la copia aislada del FableCut existente se comprobó persistencia de caché tras cambiar únicamente el servidor HTTP Range. Después de verificar SHA256 del MP4 previamente renderizado `474bf01cf4db84d6beb40c21180537f1ba5cc84d9d83c4f0ebbc0ccb9d9b27bc`, el usuario técnico `suesnle` regeneró un manifiesto de reutilización atómico con huella de código/medios actualizada (`QA_RESEEDED_CACHE_AFTER_HTTP_ONLY_CHANGE`, **no** se declaró automáticamente válido sin prueba). Se reinició FableCut en loopback usando el lanzador staging `start-private-qa.sh`. Petición POST a `127.0.0.1:18156/api/export/request` devolvió `status:"done"`, `cached:true`, `progress:1`, misma ruta del MP4, sin render nuevo. Servicio de reinicio `sues-q03-cache-restart-20261122.service` detenido, puertos 18156/18157 comprobados cerrados.

La regresión principal sigue **77/77 PASS**; Range GET directo/sufijo 206, fuera de rango 416, HEAD200; export incremental real por API 113,83s con audio nativo y paridad 1667f. **No existe puerta HTTPS autenticada visible desde Pixel y no se ha tocado el Caddy compartido, 443, DNS, preview V1.1 ni producción**. Antes del enlace Pixel es necesaria autorización explícita para añadir una ruta privada independiente al reverse proxy compartido; no publicar el CDP ni este servicio sin aislamiento autenticado, hardening y rollback. Export frío complejo 579,5 s sin resolver; doble auditoría artística pendiente; Q03 continúa EN CURSO, Q04 pendiente.

---

## 22/11/2026 · Q03 r24 · 77/77 pruebas + corrección descarga Range en QA, SIN PRODUCCIÓN

Mantener r23: FableCut existente en staging local (no proyecto nuevo), exportación incremental por API real `113,83s` con audio nativo, 1667/1667f, 1487 idénticos fuera del texto, 180 cambiados, PSNR audio166,203/166,271dB; máster completo previo. NUEVO: detectado bug de `serveFile` con rango fuera de archivo (devolvía206 en lugar de416), y sufijos incorrectos. Parser `sues-http-range.cjs`, parche `http-byte-range-fix.patch`, tests de rango y rest-api en `experiments/export-window-reuse-20261122/integrated/`. GET directo0-1023:206/1024bytes; GET sufijo-10:206/10bytes; rango imposible:416/0bytes con Content-Range; HEAD200 longitud correcta. **77/77 pruebas regresivas PASS**. Candidato en GitHub branch feat/speech-linked-motion-grammar-20261115, checkpoint `docs/SUES_V1_Q03_INCREMENTAL_SEGMENT_QA_20261122.md` actualizado. Launcher loopback `start-private-qa.sh`, no servicio permanente, QA puertos18156/18157 cerrados tras tests. **NO habilitar link externo Pixel aún**: requeriría vhost de staging HTTPS autenticado en Caddy compartido; no tocar DNS/443/preview sin permiso específico. COLD EXPORT complejo sigue579,5s (9m39s), objetivo1–3min no cumplido. Sin QA visual de dos pasadas ni prueba física Pixel, Q03 EN CURSO, Q04 pendiente, producción/V29/WAC/iStudio/Caddy/DNS intactos.

---

## 22/11/2026 · Q03 FableCut incremental integrado y probado desde API aislada · r23 (NO producción)

Copia del FableCut EXISTENTE en VPS `/opt/sues-secure-headless-qa-20261122/q03-integrated-stage-20261122`; flags `SUES_WINDOW_REUSE=1`+`SUES_EXPORT_REUSE=1` con audio mixer y worker residente. Sin flags, ruta original intacta. Fuente y tests publicados en `experiments/export-window-reuse-20261122/integrated/` de esta misma rama. Regresiones **52/52 PASS** (export, comp, mask, audio, cache, planner, cancel). Ensayo API auténtico, después de cancelar un primer intento de QA por permisos de un manifiesto temporal: job `xs_33a6a5c1aaa3` **done** 113,83s, 9/10 ventanas reutilizadas de máster verificado, una ventana real con texto cambiado, mezcla de audio nativa; MP4 H2641080×1920/30,1667f,55,566667s,AAC,102856671 bytes,SHA256 `474bf01cf4db84d6beb40c21180537f1ba5cc84d9d83c4f0ebbc0ccb9d9b27bc`. Auditoría `integrated-frames-parity.json` PASS 1667f,1487 intactos idénticos,180 cambiados y 0 errores. Audio APSNR166,203/166,271dB. Caché full result `cached:true`, HEAD200 y Range206, expectedRevision obsoleta409, cancelación previa final sin MP4. Sin usar edición simulada en el nuevo E2E. Chromium con --no-sandbox DESACTIVADO y CDP wildcard eliminado, binds solo127.0.0.1; `NoNewPrivs1/Seccomp2` vistos, PERO AppArmor `unconfined` → NO apto para afirmar aislamiento público completo. Motor NO publicado, sin URL Pixel HTTPS aún. Render frío R14 **579,5s** sigue fuera de objetivo1–3min; tiempo113,83s es **solo reexportación incremental**, nunca prometerlo como primer render. Q03 EN CURSO, Q04 pendiente; faltan puerta autenticada sin tocar producción, test Pixel real, doble auditoría audiovisual SUES Film Director1.7.1, hardening, cancelación/restart con máscaras, cold optimization y rollback. Producción/V29/WAC/iStudio/DNS/Caddy intactos. Checkpoint `docs/SUES_V1_Q03_INCREMENTAL_SEGMENT_QA_20261122.md` r23.

---

## 22/11/2026 · Q03 prueba de Chrome sin --no-sandbox · AppArmor PRE-EXISTENTE, solo QA

En Ubuntu24.04 VPS, Chrome sin bypass falló `No usable sandbox` (kernel AppArmor restringe userns), sin cambios sysctl o permisos globales. El perfil **ya cargado** `sues-qa-chrome-20261122` (AppArmor lo describe `unconfined`) permitió lanzar Chrome sin `--no-sandbox` a través de `aa-exec`, con HOME/XDG privados y CDP loopback. Smoke CDP Chrome151 PASS, prueba de render auténtico FableCut 15f a1080×1920/H264 en **26,553s**, `sandbox-fablecut-window15-20261122.json` PASS. Servidor y procesos QA detenidos, temporales eliminados. **NO es aprobación de seguridad productiva**, pues AppArmor `unconfined` no aplica confinamiento fuerte; faltan comprobación de seccomp/namespace, aislamiento CDP/perfiles y QA real completa de exportación segura antes de implementar/autorizar. Detalles en `docs/SUES_V1_Q03_INCREMENTAL_SEGMENT_QA_20261122.md`. Continúa Q03 EN CURSO, Q04 pendiente, producción/V29/WAC/iStudio/DNS intactos. Próximos: cerrar hardening sin relajar seguridad global, prueba Pixel y doble QA audiovisual, cold-export meta1–3min (todavía9m39s).

---

## 22/11/2026 · Q03 incremento verificado con ventana FableCut REAL · SIN DESPLIEGUE

Sobre proyecto R14 aislado, cambio REAL del texto SC08-QUESTION. FableCut WebCodecs privado renderizó SOLO frames900–1079 (180f/6s H2641080×1920) en **100,229s**; SHA256 `232a40d4bf56b0577d938c3ac6044116a3015f3e30c2bc8c7fbc51edc93546c8`. Módulo QA reutilizó 9 ventanas anteriores, ensambló full1667f en **9,186s**, tiempo secuencial **109,415s ≈1m49,4s**. Auditoría `real-edited-full-parity-20261122.json` PASS: 1667/1667 frames sin errores, 1487 fuera de ventana iguales píxel a píxel, 180 ventana cambiada. Fuente GitHub `docs/SUES_V1_Q03_INCREMENTAL_SEGMENT_QA_20261122.md` + `experiments/export-window-reuse-20261122/`; evidencia QA VPS `/opt/sues-secure-headless-qa-20261122/native-fastpath-qa/`. Prototipo aislado, FFmpeg/audio test PCM no validado, doble QA artística y Pixel pendientes. **No confundir 1m49 export incremental con render frío** (todavía9m39,5s) ni con V1 pública; Chrome `--no-sandbox` permanece EXCLUSIVO QA local, sin staging público ni autorización de despliegue del nuevo motor. Faltan hardening, integración/revisión real del editor móvil, máscaras, audio, cancelación/reinicio, rollback, QA Film Director, Q04 aprobación. Producción/V29/WAC/iStudio/DNS intactos. Drive roadmap/Estado revisión r21 sincronizada tras cerrar este avance.

---

## Q03 · Ventanas reutilizables y exportación incremental · QA 22/11/2026

**AVANCE SIN DESPLIEGUE:** R14 real 1667f/55,566667s a1080×1920/30, SHA256 `8a6319be87f0a2668ef153e15465adc5f225ee2285e9305ae22dd4ca61df9e09`. Los 10 segmentos stream-copy comprobaron 1667/1667 fotogramas idénticos al máster (informe VPS `native-fastpath-qa/reuse-all-windows-20261122.json`). Planner de cambios conserva 9/10 ventanas tras alterar texto SC08-QUESTION, invalida correctamente todo al cambiar audio o medios. E2E simulado sin cambio visual: 7,709s, 10 ventanas reutilizadas, MP4 completo 1667/1667f pixel-identical. E2E de cambio visual **SINTÉTICO** (FFmpeg drawbox, NO FableCut): 12,462s, 9 ventanas reutilizadas, 1 ventana modificada, 1487f intactos idénticos y 180f modificados, decodificación PASS. Código QA guardado en `experiments/export-window-reuse-20261122/`, checkpoint `docs/SUES_V1_Q03_INCREMENTAL_SEGMENT_QA_20261122.md`. **No afirmar que un proyecto realmente editado en FableCut ya exporta en 12s; no desplegar.** Pendiente render nativo auténtico de ventana editada, doble QA artística SUES AI Film Director v1.7.1, sandbox/CDP, Android, reducción exportación fría (última9m39,5s; meta1–3min), Q04 aceptación y activación con permiso específico. VPS ~94% uso; producción/V29/WAC/iStudio/DNS intactos.

---

## Cierre QA temporal y audiovisual de R14 corregido · 22/11/2026

**Prueba íntegra superada, sin despliegue:** con `patches/fablecut-export-absolute-frame-clock-20261122.patch` aplicado en la copia QA del FableCut existente, exportación R14 de 55,566667s en **579,5 segundos (9m39,5s)**, 1667/1667f,1080×1920/30fps, H264/AAC, **102.868.373 bytes**, SHA256 `8a6319be87f0a2668ef153e15465adc5f225ee2285e9305ae22dd4ca61df9e09`. Mismo VPS Hostinger1vCPU/4GB, worker residente16Mbps/ventanas180f, límite CPU75%, pico RAM2.705.518.592 bytes, **0 OOM y 0 errores**. Este tiempo no supera el récord previo de8m58s (otro ensayo sin corrección); NO afirmar que el cambio mejore velocidad. La causa de la corrección es **fidelidad temporal**, no aceleración. Ubicación QA `/opt/sues-secure-headless-qa-20261122/r14-fixed-timing-data/exports/SUES_export_xs_c048d3fb2fb2.mp4`, proyecto fuente SHA256 `134f0643ace377a6f880cb7c2928178bf9e301ea76d93dc828ee8494d6b16f46`, sin alterar originales.

**Doble comprobación técnica:** decodificación integral A/V mediante FFmpeg PASS; `ffprobe` confirma1667 PTS exactos con incrementos de1/30s y ningún hueco, primer PTS0 último55,533333s; audio comparado con referencia40Mb/s PSNR **166,114/166,116 dB**. SSIM visual de1667 fotogramas frente al render40Mbps **0,984570 de media**, **mínimo0,895804**, **solo1 fotograma inferior0,90**. En el corte antes defectuoso, fotograma632 de salida (índice631), SSIM **0,969216**; prueba gris MSE **64,165654 anterior →1,654128 corregido** (−97,42%). Outliers restantes en índices5–9 y791–793 son más cercanos a su **mismo índice** que a ±1/±2 fotogramas, sin indicios del desfase previo; posibles diferencias de compresión/render, **no aprobadas artísticamente**. Conserva máscaras, B-roll, motion graphics y audio. Regresión Node **3/3 PASS**. Informe per-frame `native-fastpath-qa/r14-fixed-absolute-full-parity-qa.json`; otros `r14-absolute-remaining-visual-outliers-qa.json`, `r14-absolute-timing-625-645-mse.json`.

**Caché automática del MP4 completo, no solo fixture:** nueva solicitud misma revisión y motor obtuvo `cached:true`, `status:done` en **0,87s**, sin renderizar, con HTTP HEAD200 y Range206/1024bytes. Informe `native-fastpath-qa/r14-fixed-absolute-full-cache-qa.json`. Cambios de proyecto, medios, motor, calidad y tamaño de ventana deben invalidar la reutilización.

**Acceso móvil:** test Chromium emulado en843×376 PASS, Pixel físico NO probado. Se comprobó que `https://studio.suesholistics.com:8443` ya apunta por Caddy a **otro servicio activo** `sues-fablecut-v11-preview.service` (127.0.0.1:17898), bajo autenticación previa. **NO ocupar ese puerto ni modificar Caddy/WAC/DNS/producción ni declarar lista una URL de staging**. Preparar una entrada independiente y autenticada requiere alcance/permiso de despliegue específico y hardening; Chrome de la QA usa `--no-sandbox` únicamente en local. La meta de1–3min/reel sigue pendiente: última medición integral9m39,5s, récord8m58,4s sin corrección. Doble auditoría artística humana y prueba Android real aún pendientes; no marcar V1/Q03 como cerrada.

**Estado del puente:** SUES Server Console se desconectó temporalmente durante render, pero recuperó conectividad; el trabajo terminó y el MP4 final quedó verificado. El entorno se puede apagar sin afectar producción. Fuentes GitHub `patches/fablecut-export-absolute-frame-clock-20261122.patch`, `tests/engine-next/absolute-frame-clock.test.cjs` y esta nota.

---

## 22/11/2026 · Q03 EXPORT CORRECCIÓN FRAME 631 VERIFICADA, R14 COMPLETO EN QA · NO DESPLEGADO

**Nueva evidencia decisiva:** `patches/fablecut-export-absolute-frame-clock-20261122.patch` y `tests/engine-next/absolute-frame-clock.test.cjs` (3/3 PASS en VPS). La línea del compositor antes usaba `t=t0+f/fps`, que varía ~1 ULP entre ventanas90/180f y seleccionaba otra escena en el límite del R14 (frame631, t~21,0333s). Corregido por `t=(exportFrameWindow.startFrame+f)/fps`, frame global entero. En QA aislada, 180f de R14 ventana540–719 a16Mb/s en **53,423s**, exactamente180f/6,0s H264; MSE gris del frame631 vs referencia40Mbps **64,165654 antes → 1,654128 después** (97,4% menor), sin salto equivalente en frames625–645. Informe VPS `/opt/sues-secure-headless-qa-20261122/native-fastpath-qa/r14-absolute-timing-625-645-mse.json`; MP4 SHA `68757112d48d1100fc6dfdf3cad4f9eee197be8f1b21eb485c03772e8a73465d` para esa ventana. Complementa [docs/SUES_V1_BITRATE16_MOBILE_EXPORT_20261122.md](docs/SUES_V1_BITRATE16_MOBILE_EXPORT_20261122.md).

**Importante:** QA full 1667f corregida iniciada en servicio privado `sues-r14-absolute-full-e2e-20261122`, ruta de progreso `/opt/sues-secure-headless-qa-20261122/native-fastpath-qa/r14-fixed-absolute-full-progress-qa.json`. **Último estado verificado: 44,21% a 215,3 segundos, sin errores; luego SUES Server Console perdió conexión con el puente de comandos aunque Hostinger confirma VPS 'running'. No afirmar finalización del QA completo hasta recuperar lectura y validar.** Servicios QA con RuntimeMaxSec, producción y WAC no modificados. El puerto HTTPS8443 de Studio tiene una ruta protegida existente hacia127.0.0.1:17898, posible entrada staging sin tocar Caddy/DNS, **aún no se ha verificado su disponibilidad ni habilitado**; no dar enlace para uso real antes de comprobar seguridad y autenticación. Chrome QA continúa con --no-sandbox bajo usuario suesnle en entorno local solo: no exponerlo públicamente sin protección/sandbox adicionales. Pixel físico, QA artística dos pasadas, aceptación Q04 y despliegue del nuevo exportador pendientes.

## 22/11/2026 · R14 16Mb/s + 180f + móvil: 8m58,4s / 102,9MB · QA INTEGRADA, SIN DESPLIEGUE

**Checkpoint prioritario:** [SUES_V1_BITRATE16_MOBILE_EXPORT_20261122.md](docs/SUES_V1_BITRATE16_MOBILE_EXPORT_20261122.md). Sobre el **worker Chromium privado existente** se midió R14 real completo 1667/1667f,1080×1920/30,H264/AAC,55,566667s en **538,4s=8m58s**, salida **102.858.456 bytes** SHA `bfa82bce20840e13f0698df67421d0b7a5b1c910477b7d8d2dba72c8f5100f88`; contra40Mb/s90f: 643,8s/248,2MB, por tanto **16,4% menos tiempo y 58,6% menos bytes**; contra 36m30s inicial: **4,07× más rápido**. Mismo VPS1vCPU, CPUQuota75%, pico RAM2,56GB,0OOM. Causa identificada: `webCodecsExport` forzaba mínimo40Mb/s en jobs; ahora `SUES_RESIDENT_BITRATE_MBPS=16` solo worker privado y clave de caché diferenciada. Vídeo y audio decodifican enteros, PTS 1667 consecutivos; audio PSNR166dB; **SSIM0,984447 global**, **mínimo0,779318 en cuadro632 (21,03s)**, otras anomalías 0,17–0,33s y26,4s; **NO declarar aprobación artística** ni atribuir todo a compresión. Parches [bitrate+móvil](patches/fablecut-resident-bitrate-mobile-20261122.patch), módulo worker actualizado `src/engine-next/sues-resident-chromium.cjs`.

**Exportación móvil:** se reutilizó el controlador ya existente `sues-export-background.js` (que sobreescribía `#suesDownloadGo`), sin duplicar; calidad máxima MP4 nativa pasa por worker16Mb/s con chequeo revisión `expectedRevision` (409 si no coincide). Prueba de **Chromium con viewport móvil emulado** hizo clic y recuperó `/exports/SUES_export_xs_*.mp4` con HEAD200, Range206 y SHA idéntico a referencia fixture. **Pixel físico Android NO probado.** Worker de solo lectura `/?suesResidentWorker=1` evita guardar proyecto/revisión; fixture45f audio H264/AAC 13,734s primer render, **0,105s siguiente solicitud cached** sin alterar hash del proyecto. La descarga del MP4 integral HEAD200/Range206, faststart moov antes de mdat. **Sin deploy**: faltan validar anomalías de cuadro632 y dos pasadas artísticas, Pixel real, Chrome sandbox hardening/QA y autorización expresa; producción/V29/originales/iStudio/WAC/DNS intactos.

## 22/11/2026 · R14 COMPLETO: 1667/1667f EN 10m43,8s (vs 36m30s) · NO PRODUCCIÓN

**Checkpoint nuevo prioritario:** [docs/SUES_V1_PRIVATE_RESIDENT_WORKER_20261122.md](docs/SUES_V1_PRIVATE_RESIDENT_WORKER_20261122.md). Nuevo worker Chromium privado/autenticado + decoders persistentes (`src/engine-next/sues-resident-chromium.cjs`, `patches/fablecut-private-resident-worker-20261122.patch`) exportó el proyecto R14 REAL de55,5667s en **643,8s**, con H264/AAC,1080×1920/30fps y **1667/1667 cuadros**. SHA256 `da785282d9a34bb7aa5863e4e066dd99baa4ad8a4386230b83c35ba98d84e2ab`, tamaño248.216.224B. Decodificación integral vídeo+audio 0 errores, PTS de cuadros consecutivos sin pérdidas/duplicados. Audio PSNR vs referencia **165,9dB**, SSIM visual global **0,97191**, mínimo0,935 en corredor3D (18,5–20,9s) que **requiere QA artística**. Con proyecto exactamente en misma revisión, caché recupera el MP4 en **0,587s** (HTTP HEAD200,Range206). Se corrigieron enlaces simbólicos seguros de carpeta de medios y token hexadecimal Unicode; 4/4 tests Node PASS (2 worker,2 caché). **Riesgos:** memoria rozó límite2950MiB (647 eventos max,0OOM), 248MB de archivo es grande, 10m44 sigue por encima objetivo de pocos minutos. **NO DESPLEGADO**: faltan QA artística audiovisual2 pasadas, Android, hardening Chrome sandbox, mejoras de rendimiento/memoria, autorización. Producción, iStudio, V29, originales, WAC, DNS intactos.

## 22/11/2026 · WORKER PRIVADO CHROMIUM + DECODE POOL · QA COMPLETA R14 EN CURSO · NO PRODUCCIÓN

**Leer primero:** [SUES_V1_PRIVATE_RESIDENT_WORKER_20261122.md](docs/SUES_V1_PRIVATE_RESIDENT_WORKER_20261122.md). Implementación no invasiva, en QA aislada, de un **worker Chromium CDP local autenticado** para el FableCut actual; jamás reenvía jobs a SSE de tabs abiertas. Archivo [src/engine-next/sues-resident-chromium.cjs](src/engine-next/sues-resident-chromium.cjs), integración [patches/fablecut-private-resident-worker-20261122.patch](patches/fablecut-private-resident-worker-20261122.patch), test 1/1 PASS. Seguridad: peticiones públicas de worker 400, ticket/claim/report sin token 403. Parent `sourceSession` conserva decodificador entre segmentos y limpia por trabajo e inactividad. QA 45f H264/AAC 3×15: **35,096s headless → 15,655s cold worker / 11,603s hot**, SHA idéntico. R14 real máscaras frame960–974 **32,599s** worker frente a ~57s headless, SHA exacto; siguientes ventanas15f **12,154s y20,211s**, pendientes referencia independiente. Error `Failed to fetch` simultáneo en fuentes/API con segundo Chromium, sospecha presión memoria pero no confirmado. **Exportación real R14 1667f EN EJECUCIÓN** en puerto QA18137; no afirmar completada hasta informe `r14-full-resident-progress-qa.json` y doble auditoría. Producción, V29, iStudio, DNS, WAC intactos.

## 22/11/2026 · CUELLO DE BOTELLA MEDIDO: CHROMIUM NUEVO POR SEGMENTO · 2,88× EN QA PARCIAL · SIN DESPLIEGUE

Checkpoint [SUES_V1_RESIDENT_BROWSER_EXPORT_QA_20261122.md](docs/SUES_V1_RESIDENT_BROWSER_EXPORT_QA_20261122.md). Se verificó contra código real y pruebas del VPS que `export-jobs.js` crea/cierra un Chromium por cada ventana del orquestador; la subida HTTP es pequeña (<60ms en R14 inicial), no la causa principal del sobrecoste observado. **POC de Chromium residente** en clones aislados con misma secuencia de 45 cuadros (3×15f)+AAC: **35,096s convencional → 12,176s residente (2,88×)**, MP4 con SHA idéntico `ea455a47482f228095b348811ae4a9ff1daca4a916b06b6af3cc0a2a173903e1`. Con 15 cuadros completos **14,459s→4,584s** misma SHA. El parche [QA-only](patches/fablecut-resident-browser-qa-20261122.patch) usa `SUES_QA_RESIDENT_TAB`; **PROHIBIDO ACTIVAR EN PRODUCCIÓN**: canal SSE de UI compartido, hace falta worker interno seguro. **R14 completo NO validado**; escena de máscaras en frame960 falló `Failed to fetch`, causa aún pendiente. No se ha demostrado exportación 1667f rápida, paridad artística ni descarga Android. Producción, V29, originales y WAC intactos.

## 22/11/2026 · EXPORTADOR NATIVO EN QA + CACHE PERSISTENTE · PRUEBAS PASS, R14 COMPLETO PENDIENTE · NO PRODUCCIÓN

**Checkpoint prioritario:** [SUES_V1_ORIGINAL_EDITOR_NATIVE_CACHE_20261122.md](docs/SUES_V1_ORIGINAL_EDITOR_NATIVE_CACHE_20261122.md). Se auditó iEditor original: FFmpeg local + antigua ruta Shotstack Stage; botón Exportar reutilizaba MP4 previsualizado, no renderizaba otra vez. Job records muestran render inicial histórico de 73,77s en **9,7–11,8 minutos** (no instantáneo). Se han creado módulo SHA256 seguro `src/engine-next/sues-export-reuse.cjs`, preflight + grafo nativo `sues-native-ffmpeg.cjs`, tests Node y parche FableCut en `patches/fablecut-sues-native-export-reuse-20261122.patch`. **API aislada**: 12s A-roll/voz 360f H264/AAC en ~30s, MP4 idéntico SHA CLI, caché 0,086–0,541s, descarga HTTP HEAD200/Range206; edición concurrente y reinicios conservan instantánea y caché, cancelación sin MP4 parcial. **Complejo R14 rechaza ruta nativa** por máscaras/comps/keyframes/audio; ruta WebCodecs segmentada anterior sigue ~36,5min para 55,57s. No declarar V1 exportación solucionada ni publicar hasta implementar paridad completa, medir rendimiento y QA audiovisual/móvil. Producción/WAC/V29/originales/DNS intactos.

## 22/11/2026 · PRUEBA NATIVA FFmpeg 12s/28s · HÍBRIDO 15F RECHAZADO · NO DESPLEGADO

Se midió **FFmpeg nativo** con base de vídeo 1080x1920: 12s de contenido en **28s** usando 75% de 1CPU (sin máscaras, ni motion; no equivalente a Reel completo). Se implementó **solo QA** un puente Chromium RGBA crudo → FFmpeg que produjo 15 frames H264/AAC/0,5s pero tardó **60,34s** y no alcanzó fidelidad (SSIM ~0,94 frente al render R14, base sin keyframes); se descarta tal cual. No actualizar producción ni prometer exportación rápida. Próxima condición: composición nativa equivalente para clips complejos, benchmarking real de 1667 frames y/o worker con potencia suficiente antes de sustituir exportador. [Checkpoint técnico](docs/SUES_V1_NATIVE_RENDER_BENCH_20261122.md). Activos originales, V29, WAC, DNS y producción intactos.

## 22/11/2026 · WEBCodecs + snapshot concurrente 15 FRAMES PASS · EXPORTACIÓN LENTA, NO DESPLEGADA

La candidata WebCodecs V8 aislada en VPS pasa QA H264/AAC con edición concurrente (SSIM **1,000000** en 15 fotogramas, edición viva preservada); el orquestador antes hardcodeaba `delivery` y fue corregido para enviar WebCodecs de verdad. **55,5s para 0,5s de vídeo** en esta prueba, sigue siendo demasiado lento. Ver [checkpoint V1](docs/SUES_V1_EXPORT_QA_20261122.md) y [parche reproducible](docs/SUES_V1_WEBCODECS_SNAPSHOT_PATCH_20261122.md). Falta exportación de 55,57s con esa candidata, optimización de composición, QA audiovisual/descarga móvil y autorización de despliegue. **No producción, originales, V29, WAC ni DNS modificados.**

## 22/11/2026 · V1 EXPORTACIÓN QA COMPLETA, RENDIMIENTO PENDIENTE · NO DESPLEGADA

**Leer primero:** [checkpoint de exportación 22/11](docs/SUES_V1_EXPORT_QA_20261122.md). Se ha generado MP4 auténtico R14 55,5667 s / 1667 frames / 1080×1920 + AAC con segmentación, verificación de frames y límites; **36,5 min**, aún inaceptable para V1. 12 s WebCodecs en 177,3 s (no prueba integral). Se descubrió la carrera de sincronización que sobrescribía el snapshot durante exportación (SSIM 0,487729 FAIL); parche aislado en FableCut y revalidación concurrente de 15 frames **SSIM 1,000000 PASS**, edición posterior preservada. La integración WebCodecs + parche, pruebas completas de rendimiento, QA audiovisual y descarga móvil siguen pendientes. **No se ha desplegado, no tocar V29/originales/WAC/DNS/producción.**

## 15/11/2026 · ÚLTIMO REEL AUTÉNTICO (10/11) · HyperFrames/FableCut probado en clon V18, DISEÑO NO APROBADO

**Checkpoint más reciente:** [SUES_HF_REAL_REEL_V18_PRIVATE_QA_20261115.md](docs/SUES_HF_REAL_REEL_V18_PRIVATE_QA_20261115.md). El MP4 subido coincidió por **SHA-256 `0190efba90de1f7f73bfef8fc1c3822779a82c123225f77b68a50a9b31a77ad8`** con `recording-20261110-115912/original.mp4`; se reutilizó la V18 original (165 clips, 49 media, rev23, 55,5667s editados). QA en clon FableCut, sin sobrescribir ni publicar.

- HF render NATIVO con ocho palabras **reales del CTA**, tiempos convertidos desde clips V1 con cortes: inicio F1488 / 49,6s, duración151f, entradas [8,14,17,29] + [89,103,108,111]; MP4 HF SHA **`b5d47f9f366b4c86c52523395a582944c8ef8b08479c1092f92aa4fe3603f80f`**.
- FableCut MCP privado: CAS `addMedia+addClip` V9, proyecto166 clips/50 media, export real151f/30fps/1080×1920 con audio, SHA **`583e49dd53304e93112f785703beb953b2f8d0f7cc6e68bea52661ec7d6b053c`**; 151/151 PSNR mínima45,31dB. **FAIL VISUAL:** panel a pantalla completa cubre a Carlos, título y captions; **NO APROBADO**.
- 2.ª variante V3 blend screen 88 % en otro clon, preserva 165 clips, pero dos exportaciones no completaron archivo único comprobable y la captura compositor `fablecut_frame` falló `presented frame timeout`. **NO VALIDADA.** Mezcla sonora de primera preview vs V18 anterior también difiere; QA auditiva pendiente.
- El preflight de editor rama actual **todavía bloquea sourceTimeMap con cortes**; este QA usó un mapper limitado desde los verdaderos V1 del Reel, no se ha desplegado esa capacidad. Transcripción ASR 129 palabras `humanReviewed:false`.
- Siguiente: **selector humano real, guion A/V de todas las capas, rediseño sin interferencias, rebase formal de cortes, QA audiovisual doble, aprobación de Carlos por revisión, y despliegue separado**. Ningún Reel publicado/WAC ni servicio productivo modificado. No declarar 100 %.

## 15/11/2026 · HITO: Master Director aprobado (QA) → HyperFrames → FableCut CAS y 300/300 frames · NO DESPLEGADO

- **Checkpoint técnico más reciente:** [SUES_HF_MASTER_PRIVATE_APPROVAL_CAS_20261115.md](docs/SUES_HF_MASTER_PRIVATE_APPROVAL_CAS_20261115.md). Código de rama integra selección y guion A/V de palabra real con **una operación `hyperframes-word-motion-v1` en `sues-master-story/v1`**, nueva revisión CAS y comprobación de preflight inmutable antes de aprobación.
- **Flujo privado probado con autorización sintética de QA de un solo uso** mediante `MasterDirectorProjectStore`, `DirectorApprovalLedger`, HyperFrames nativo y FableCut MCP. Commit de **una transacción FableCut** con `addMedia+addClip` preservó vídeo original sintético 10s V1 y puso motion 151f en V2. Proyecto rev1→2; FableCut export normalizó a rev3 sin alterar las pistas.
- **MP4 final FableCut real y aislado:** 1080×1920/30fps/300 fotogramas/10s H264, SHA **`87903e0fff576a68ffcaa23738b121def90e3d1afa235fd9fb5a91443930f0d2`**. Comparados 151/151 fotogramas contra el motion HyperFrames (PSNR mín **45,19 dB**) y 149/149 restantes contra el original (mín **49,70 dB**). Recibo QA SHA **`d27f94ad33ade828e243d13933ddc523aaf7ad4d473166ac1f1720946e5aa00b`**.
- **102/102 tests Node PASS, 0 FAIL/SKIP** más prueba Chromium real 1/1 PASS (anclas palabra a palabra, validación de schedules). **Todo material, decisiones y autorizaciones de esta prueba son ficticios**: NO aprobación de Carlos ni Reel real, NO producción ni publicación. FableCut activo y SUES Server Console intactos.
- **Próximo bloqueo de producto:** host de ejecución auténtico con sesión humana verificada y permisos sobre clon de un Reel real, orquestación multioperación sin pérdida, sourceTimeMap con cortes y QA visual/audio real en 2 pasadas. El workflow de una sola operación HF está probado SOLO en QA, no instalado en el editor publicado.

## 15/11/2026 · Primer puente automatizable: editor palabras → HyperFrames · STAGING NO PRODUCCIÓN

- **Checkpoint más reciente:** [SUES_HYPERFRAMES_EDITOR_AUTOMATIC_PREFLIGHT_20261115.md](docs/SUES_HYPERFRAMES_EDITOR_AUTOMATIC_PREFLIGHT_20261115.md). Se añadió el preflight autenticado `POST /api/jobs/:id/motion-hyperframes-preflight`, botón en el panel de subtítulos existente, comprobación de cada palabra del caption contra la transcripción y exportación de variables HyperFrames y tabla A/V humana por 7 bloques.
- Preflight **solo lectura**: dos frases reales 4+4 palabras, reloj original ↔ editado **identidad sin cortes**, huellas fuente/job/timeline, clip 151f/30fps. Bloquea cualquier dato incierto o modo no soportado, siempre `creativeApproved:false`, `canExecute:false`, sin modificar Reel.
- HyperFrames v0.9.20 renderizó con `--variables-file --strict-variables` una composición sintética con anclas **F8/F16/F24/F30 + F86/F99/F108/F120**. MP4 H264 1080×1920/30fps/151f SHA-256 `095bc084c26959381bd0f79f4ea5b1fdfc6633a4f145cf2fb2e36d2388bcdb4f`; Chrome real confirmó opacidades diferenciadas F15/F19/F93/F102 y bloqueó esquema falso.
- **93/93 tests Node PASS + 1/1 test Chromium PASS** en VPS, sin editar producción. Código, informe y recibo QA guardados; último blob HTML fuente HF `a1fdbe7a3bfa5068fb1e9baec96459d9594f7bf1`.
- **Pendiente crítico:** aprobación creativa auténtica con `MasterDirectorProjectStore`, render exacto y puente al proyecto FableCut del Reel con CAS/ledger, mapas con cortes, QA imagen/voz completa y doble auditoría. La cadena FableCut demostrada previamente corresponde al **demo sin variables reales**, no a un Reel aprobado.

## 15/11/2026 · HITO: HyperFrames → FableCut EXPORTACIÓN NATIVA REAL (PRIVADA) · SIN PUBLICACIÓN

- **Checkpoint principal vigente:** [SUES_HYPERFRAMES_FABLECUT_NATIVE_CHAIN_20261115.md](docs/SUES_HYPERFRAMES_FABLECUT_NATIVE_CHAIN_20261115.md). Se resolvió el bloqueo de Chrome con trabajos transitorios systemd de QA (`LimitFSIZE=128M`, CPU/memoria/tiempo limitados), sin tocar los límites del servidor ni producción.
- **Render HyperFrames REAL:** H.264 1080×1920 30fps, 151 frames, 5,033333 s, SHA **`7f1ac8807b8275fde6d9d2b43fa440954484aae3588a477c17d35ba8395a9ec1`**. HF `check` retornó `ok:true`, con **76 avisos `line_unread` + 1 overflow de cámara** por revisar. No confundirlos con QA aprobada.
- **Importación y exportación FableCut REALES** mediante MCP y Chrome, exclusivamente en QA `fablecut-private-qa/hf-native-v2-mcp-qa` (puerto aislado 17942). MP4 FableCut 1080×1920/30fps/151 frames, SHA **`909eaaa37b41546fff29292403eedf677a63ee1c6eb2ea679347d42c5cfa9713`**; un vídeo editable como clip, animación interna solo editable en HyperFrames.
- **Comparativa:** 12 imágenes PSNR mínima 39,62 dB, y **151/151 fotogramas** comparados íntegramente mediante `ffmpeg psnr`: mínimo **45,36 dB**, media **46,97 dB**. Manifiesto verificador E2E firmado por SHA `1981c1e94328450a5419f8b97111a357e870b1edad4e2edf6d1d57d579a95161`; sin aprobación artística.
- Nuevos módulos de validación SHA, ffprobe, importación, exportación privada y comprobación íntegra. **Sin modificar FableCut publicado, V29, WAC, DNS, medios, ni servidores productivos.** Aún falta voz verdadera, plan A/V aprobado, QA integral en 2 pasadas, mapeo Master Director verificable y aprobación/públicación separadas.

## 15/11/2026 · Arquitectura corregida: HyperFrames dueño de motion, FableCut monta · 74/74 pruebas PASS

- **Checkpoint prioritario:** [SUES_HYPERFRAMES_PRIMARY_HANDOFF_20261115.md](docs/SUES_HYPERFRAMES_PRIMARY_HANDOFF_20261115.md). HyperFrames es el **motor principal** para motion (palabras/blur/máscaras/objetos/cámaras/easing). FableCut es el editor del Reel y consume clips verificados manteniendo una referencia al proyecto editable **en HyperFrames**; un MP4 no convierte sus parámetros internos en objetos FableCut editables.
- Se añadió **`hyperframes-motion-handoff.js`** (bloquea proxies falsos e importaciones prematuras) y `prepare-hyperframes-handoff.mjs` (hash de 3 archivos, verificación de fuente canónica, dimensiones/FPS/seek, salida review-only).
- Hallazgo y reparación en proyecto HyperFrames privado: runtime de segunda escena estaba obsoleto (blob `8d51c9905f9d36705c7e73efdcf710752018cca7`), sincronizado al SHA GitHub `6e3e8246e266a662d17c957e4dfe1f2c20cb225c`, copia anterior conservada. **Fingerprint vigente `e41dadf2a5130698b5c193155b2a7dd28a922ed4bfe28ced404e45e0b8a9dba3`**; manifiesto fuente privado `hyperframes-source-review-v3.json`; no hay render nativo aprobado.
- **74/74 pruebas dirigidas PASS** en VPS (65 anteriores +9 nuevas), `hyperframes lint` 0 errores/0 warnings, `timeline` 5,0333 s. `doctor` detecta actualización disponible, NO instalada. Chrome/HF runtime aún bloqueado `SIGXFSZ`; no producción, WAC, V29, FableCut productivo ni DNS modificados.
- Siguiente paso: render real HyperFrames en navegador autorizado sin límite de consola, QA frame-a-frame 1080×1920/30, y después handoff al montaje FableCut con source ID, derechos, aprobaciones y revisión/fingerprint. **No derivar un contrato FableCut nativo de un prototipo SVG.**

## 15/11/2026 · FableCut por fotogramas · 65/65 pruebas PASS · SIN DESPLIEGUE

- **Checkpoint prioritario:** [SUES_MOTION_FRAME_SAMPLED_QA_20261115.md](docs/SUES_MOTION_FRAME_SAMPLED_QA_20261115.md). Candidata `fablecut-frame-sampled-candidate.js` deriva keyframes **lineales por fotograma real** del motor SVG para radio, altura, cámara, rieles y opacidad de las 8 palabras, sin crear movimiento vertical del texto que no está en la fuente. Doble opacidad de rieles corregida. Dos comps, 8 textos y 5 figuras editables verificadas con `project-ops.js`/`motion.js` de FableCut.
- **QA real VPS:** suite dirigida 65/65 PASS, 0 FAIL/SKIP; fixture privado SHA-256 `359f0015c8a3d1f7f80844dcfdbeff468bc21614214d45fc3a69efbf6111b0bc` guardado sin sobrescribir el anterior. Chrome en VPS sigue bloqueado por `SIGXFSZ`; **no existe aún paridad visual nativa acreditada**, ni fuente de voz real o QA audiovisual doble. Sin cambios productivos.

## 15/11/2026 · Motion: palabras ancladas durante apertura + QA Chromium móvil/escritorio · SIN DESPLIEGUE

- Corregido bloqueo contradictorio de la frase siguiente: anclas con IDs reales pueden comenzar en **F81** durante apertura de líneas, sin exigir F91. `sequence-card-to-space.js` y `bind-sequence-to-speech.js` actualizados.
- Panel narrativo ahora invalida propuestas/exportaciones al editar texto o palabras y descarta respuestas asincrónicas antiguas. `web/narrative-motion-panel.js` actualizado.
- **60/60 pruebas dirigidas PASS en VPS**; Chromium local con **JS exacto SHA `011fdbb34b25e32e8a3c4573b467c9b213638fd0`** en viewports 390×844 y 1280×920: 0 errores JS/overflow, selección fuente 3/5, exportación y reversión por cambios. **Fixture HTML + API ficticia:** no es prueba visual del editor publicado.
- Repetir la QA con `tests/browser/narrative-motion-playwright.py` si se dispone de Chromium+Playwright autorizados; `hyperframes check` en VPS sigue bloqueado por SIGXFSZ. No hay render nativo validado, paridad ni aprobación; leer [checkpoint](docs/SUES_MOTION_HYPERFRAMES_FABLECUT_20261115.md).

## 15/11/2026 · Motion graphics: HyperFrames instalado + composición FableCut editable en fixture · SIN DESPLIEGUE

- **Checkpoint técnico prioritario:** [SUES_MOTION_HYPERFRAMES_FABLECUT_20261115.md](docs/SUES_MOTION_HYPERFRAMES_FABLECUT_20261115.md). Reutiliza el repo y la rama `feat/speech-linked-motion-grammar-20261115`.
- HyperFrames real **v0.9.20** y GSAP preinstalados en VPS. Se preparó escena HTML determinista y `hyperframes lint` pasó **0 errores/0 warnings**. La validación de runtime con Chrome quedó BLOQUEADA por `SIGXFSZ` de la consola (`ulimit -Hf 1024`); **no afirmar render HyperFrames**.
- Se corrigió transición F81/F89/F104/F112 y separación de palabras a **84 px** tras revisión visual del proxy. **Proxy r2** H.264 540×960, 30fps, 151 frames, 5,033s, SHA `b2da9bfbb651739408377ac70854f7f453e8de7b1263ee8cf33d6277993e9bb3`. No es máster.
- **FableCut nativo:** candidata `fablecut-editable-candidate.js` probada en `project-ops.js` y `comp.js` reales, sobre proyecto temporal en memoria: 2 comps, 8 textos y 5 figuras editables, 14 clips virtuales. Fixture solo QA, SHA `e6275c414b5a855ee45b3908f4bd282af8f25b74daaf3cf52ffe9f14c49474aa`. **No validado pixel a pixel** (blur, clipping, degradados, tipografía y easing) ni admitido aún por contrato canónico Master Director.
- **54/54 tests dirigidos PASS en VPS** de los módulos relevantes (no suite histórica completa); FableCut, UI y WAC productivos intactos. Siguiente: renderer/browser QA autorizado, comparación visual de FableCut comp, anclas de voz reales y mapping canónico con protección de revisión/ledger. No publicar.

## 15/11/2026 · SUES Motion narrativo · selector existente → revisión A/V, QA en VPS · NO DESPLEGADO

- **Rama aislada:** `feat/speech-linked-motion-grammar-20261115`; último checkpoint: [docs/SUES_MOTION_NARRATIVE_VPS_INTEGRATION_20261115.md](docs/SUES_MOTION_NARRATIVE_VPS_INTEGRATION_20261115.md).
- **Continuidad entre agentes/chats:** [AGENTS.md](AGENTS.md) y [instrucciones del proyecto ChatGPT listas para incorporar](docs/CHATGPT_PROJECT_INSTRUCTIONS_SUES_VIDEO_20261115.md). Las instrucciones de la interfaz ChatGPT deben incorporarse manualmente si no se dispone de una acción de edición autorizada.
- SUES Server Console MCP ejecuta comandos en VPS real srv1841004; no se necesita Desktop Commander. Código de revisión narrativa integrado en la rama (panel de subtítulos existente, endpoint autenticado POST, adapter de índice original a palabra y reporte A/V). **Solo lectura y revisión: no ejecuta efectos ni monta un Reel.**
- **28/28 tests dirigidos PASS en VPS** con Node 22.23.3: autenticación, CSRF, origen, fingerprint, mapping de palabra, regresión HTTP wiring UI y simulación DOM de selección/revisión; sintaxis JS verificada. No representa suite global ni QA visual.
- Disco ~90 % ocupado; consola impone `ulimit -Hf 1024`, por lo que la prueba usó copia parcial aislada, sin descargar medios ni tocar worktrees existentes. QA de navegador real y dos pasadas audiovisuales pendientes.
- **No desplegar, no publicar, no tocar FableCut/Originales/V29/WAC/DNS.** Siguiente: UI/browser QA aislada y, solo con evidencia de un bruto real y aprobación, mapping nativo sin pérdida.

## 11/11/2026 · Supervisor nativo y skill sincronizada · NO DESPLEGADO

- **Código en rama PR27**: `87e4244d92d60f771dcabda6306a90178bdc8912` conecta el runner privado de FableCut al supervisor de evidencias existente mediante `qa-prepare` y `qa-verify`. Manifiestos exactos de fuente/timeline/revisión/decisión/plan/proyecto/MP4, comprobación de IDs antes y después de ejecutar, codecs/duración y evidencias de fotogramas/audio, dos informes de revisión y cola de incidencias con operationId/corrección. Sin reescritura autónoma, sin publicación. [Manual](docs/engine-next/FABLECUT_NATIVE_SUPERVISOR_20261111.md).
- **11/11 tests unitarios nuevos PASS** en Node 22.16.0, fixtures sintéticos; blobs de módulo y tests coinciden exactamente con los de GitHub (8c6bdd473a5c5849b452c59ba3887f53a174d420 / 051e0abbbe90f67d0a1f4fc4887328297ff123f8). Los 63/63 anteriores pertenecen al corte del 10/11, no se suman como una suite conjunta ejecutada. Aún no se ha probado este runner nuevo contra FableCut del VPS ni se ha hecho una auditoría artística real.
- **Skill privada SUES AI Film Director 1.7.1 publicada y releída mediante Plugin Creator**, identidad y 16 archivos anteriores preservados (17 con referencia nueva); `FABLECUT_NATIVE_HANDOFF_20261111.md` obligatoria junto a políticas anteriores. La sesión que abrió con 1.7.0 puede conservar caché; consultar release vigente, no afirmar refresco no verificado.
- **Bloqueo real:** dispositivo VPS conectado, pero cuota mensual Desktop Commander agotada. No repetir llamadas, no reconectar para eludir cuota. La copia privada de VPS y producción no se han tocado en este corte. GitHub sí está actualizado; el worktree privado debe reconciliarse con HEAD cuando exista acceso autorizado. No desplegar, no tocar B05 paralelo ni original/Reel publicado.
- **Siguiente acción exacta:** ejecutar la regresión dirigida y nuevos modos QA en un clon privado con acceso autorizado, verificar política/derechos de masters y completar un bruto nuevo auténtico con transcripción, selección interactiva, plan A/V aprobado, montaje editable, render y dos pasadas reales. Faltan rotoscopia integral, híbrido lossless, supervisor semántico autónomo y corrección automática validada. No atribuir 100% ni aprobación creativa.

## 10/11/2026 · Plan canónico → lote aprobado → exportación privada

Conexión real store/ledger/MCP, HTTP privado opt-in, 20 órdenes nativas, subtítulos progresivos, fundido entre capas, efectos visuales. 59/59 regresiones dirigidas; V27 reconstruido 217 clips/1089 frames, V29 completo 72,6 s con filtros históricos y SSIM 0,976504 (no todos efectos editables). Nuevo runner privado prepare/run; QA 015 tres operaciones confirmadas. [Manual y límites](docs/engine-next/FABLECUT_STORY_AUTOMATION_20261110.md). Sin despliegue.

## 10/11/2026 · Puente FableCut por lotes, exportación nativa y MCP real

Adaptador privado generalizado, catálogo de órdenes y búsqueda de recursos; copia V26 169→170 clips, MCP rev124→125 con CAS y autorización técnica. QA 002: export real 1080×1920, 30 frames + AAC estéreo; 28/28 tests dirigidos, negativos y undo. Sin despliegue; aprobación creativa, integración ledger HTTP, mapping completo y reconstrucción V29 pendientes. [Manual y evidencia](docs/engine-next/FABLECUT_COMMAND_ADAPTER_20261110.md).

## 06/11/2026 · MP4 1080 privado para revisión en rama

Los flujos Remotion y mixto admitidos pueden solicitar un MP4 privado de 1080×1920, con verificación técnica, trazabilidad y etiqueta de revisión no final. Se han probado la API y la interfaz con datos simulados y una salida sintética Remotion de seis fotogramas; la memoria, un Reel real, el supervisor semántico y la aceptación siguen pendientes. Sin despliegue. Detalle: [checkpoint](docs/SUES_MASTER_DIRECTOR_CHECKPOINT_ACTIVO.md).

## 06/11/2026 · Evidencia de audio para supervisión

La escucha de supervisión usa una conversión estéreo y muestra pico, RMS y muestras próximas al máximo por canal; son medidas objetivas, no QA. Cinco pruebas con FFmpeg pasaron. Se midió también el audio convertido de la previsualización real V6B existente, sin generar otro Reel; la escucha y aceptación completas siguen pendientes. [Checkpoint](docs/SUES_MASTER_DIRECTOR_CHECKPOINT_ACTIVO.md). Sin despliegue.

## 06/11/2026 · Ajuste centrado de medios en rama

Las capas Remotion de imagen y vídeo aceptan `fill`, `contain` y `cover` con encuadre centrado. Pruebas dirigidas 37/37, TypeScript y comprobaciones por píxeles en imágenes y un fotograma de vídeo sintéticos; no equivale a QA de movimiento ni Reel real. La skill privada se sincronizó a 1.5.6. [Checkpoint](docs/SUES_MASTER_DIRECTOR_CHECKPOINT_ACTIVO.md). Sin despliegue.

## 06/11/2026 · Plan externo: fidelidad del montaje mixto

El grafo conserva tiempos originales y el motor mixto detecta solapamientos antes del redondeo. Se bloquean combinaciones con orden visual nativo/Remotion no implementado en vez de alterar el efecto. Regresión dirigida 174 aprobadas y 5 omitidas; una omitida pasó aparte con FFmpeg sobre material sintético. La composición completa, supervisor, exportación y prueba de Reel real siguen pendientes. Véase [checkpoint](docs/SUES_MASTER_DIRECTOR_CHECKPOINT_ACTIVO.md). Sin despliegue.

## 06/11/2026 · Generador local opcional de borradores maestros

En rama existe un adaptador para Qwen3/llama.cpp local conectado al mismo flujo de revisión; está desactivado por defecto y no despliega ni aprueba planes. Una prueba sintética con modelo real produjo JSON; una prueba HTTP guardó un borrador que la revisión bloqueó. Los límites, evidencia y trabajo pendiente constan en [checkpoint activo](docs/SUES_MASTER_DIRECTOR_CHECKPOINT_ACTIVO.md) y [manual](docs/SUES_MASTER_LOCAL_GENERATOR_20261106.md).

## 05/11/2026 · Master Director: máscaras candidatas y muestras de supervisión

Estado vivo: [checkpoint activo](docs/SUES_MASTER_DIRECTOR_CHECKPOINT_ACTIVO.md). En rama se ha conectado generación local opt-in de máscaras candidatas y preparación independiente de muestras para revisión. No se aprueban máscaras ni se certifica calidad automáticamente. Última regresión: 163 PASS, 0 FAIL, 5 SKIP en host; pruebas específicas omitidas ejecutadas aparte en entornos indicados en el checkpoint. No se ha desplegado ni generado un Reel nuevo. Pendientes planificación IA gratuita real, verificación de máscaras, supervisor audiovisual autónomo, integración integral y aceptación creativa.

## 05/11/2026 · Master Director: continuidad en rama

Estado vivo y detalle de commits: [checkpoint activo](docs/SUES_MASTER_DIRECTOR_CHECKPOINT_ACTIVO.md). Entrada IA preparada para proveedor gratuito inyectable, aún sin proveedor configurado; ambas entradas comparten borrador y revisión. Trazabilidad inmutable y comprobación nativa previa a aprobación incorporadas. Pendientes efectos, máscaras, editabilidad integral, supervisor audiovisual y validación posterior. Sin tests ni renders por decisión de Carlos; sin despliegue ni gasto.

## ESTADO ACTIVO · 05/11/2026 · SUES MASTER DIRECTOR

**Consultar antes de continuar:** [CHECKPOINT ACTIVO ÚNICO](docs/SUES_MASTER_DIRECTOR_CHECKPOINT_ACTIVO.md). Es la fuente de verdad operativa del trabajo de Work/chat normal; contiene 50 % estimado global, evidencia, bloqueos, única rama escritora, permisos y próxima acción. **Todo lo que aparece a continuación es HISTÓRICO** y no debe sustituir el último checkpoint. Reglas aprobadas: [20 reglas](docs/SUES_MASTER_DIRECTOR_REGLAS_APROBADAS_20261104.md). No hay despliegue de este cerebro.

## 04/11/2026 · MASTER DIRECTOR · PREVIEW EN ENTORNO AISLADO · MISIÓN INCOMPLETA

- Servidor/UI de desarrollo integran revisión, versiones y preview Remotion privada con aprobación, validación de fuente CFR30/cortes, bloqueo de cambios, auditoría técnica, reproducción autenticada e idempotencia. No habilitado en producción: política y configuración real faltan; no es exportación final.
- Prueba HTTP completa de 24 s sintéticos: render 720 frames+audio, auditoría de decodificación, Range e idempotencia PASS. Sobre copia normalizada de 158404 se verificó fuente de 65,1 s y se renderizó/auditó solo un segundo de prueba; no Reel creativo. Prueba técnica de 65,1 s en curso: no reclamarla hasta final.
- 130/130 Node dirigidas PASS en copia productiva con parche selectivo; navegador desktop/móvil con fixtures PASS. Suite amplia anterior 525/529 con salvedades documentadas, falta repetir final. Detalle y siguientes pasos: docs/SUES_MASTER_DIRECTOR_WORK_PREVIEW_20261104.md.
- Sin despliegue, gastos API, publicación ni cambio de skill. Faltan evidencia de masters, máscaras dinámicas, compositor integral, recursos, backup portable, QA audiovisual doble y aprobación creativa.

## 04/11/2026 · MASTER DIRECTOR · UI Y PROTOTIPOS MULTICAPA · INCOMPLETO

- Añadida revisión/decisión en UI de desarrollo, selección de versiones y edición reversible parcial de capas (posición, tamaño, tiempos, texto, opacidad, volumen y origen según corresponda). No se inicia render y la política real continúa bloqueada. Prueba Chromium PASS escritorio y móvil con fixtures, incluida recuperación de versión.
- Prototipo Remotion añade vídeo silencioso con entrada exacta y compone vídeo+texto Montserrat+SFX: MP4 sintético de 30 fotogramas comprobado por fotogramas y RMS; no equivale a editar un Reel real ni a verificación de audio profesional. Máscaras estáticas probadas, dinámica aún pendiente.
- 121/121 pruebas Node dirigidas PASS sobre copia productiva y parche selectivo; suite amplia anterior 525/529 con fallos y limitaciones documentadas. No hay deploy, publicación ni gastos API. Informe: docs/SUES_MASTER_DIRECTOR_WORK_UI_CAPAS_20261104.md.

## 04/11/2026 · MASTER DIRECTOR · CONTEXTO Y REMOTION EXPERIMENTAL · INCOMPLETO

- Adaptador del servidor basado en 20 reglas literales, SHA y biblioteca; política real permanece bloqueada hasta documentar derechos de los tres tapices, que existen en biblioteca pero carecen de metadatos V2. Revisiones invalidadas cuando cambia evidencia; edición de parámetros crea otra versión inmutable. No hay aún UI editable ni backup TAR.
- Remotion experimental: texto con fuente real por hash, imagen estática, máscara alfa estática y audio con tiempos/ganancia; reproduce prototipos aislados, rechaza lo no soportado. Sin integración de vídeo completo, máscara dinámica, mezcla completa o QA creativo de 158404.
- Prueba amplia intermedia 525/529: dos fallos reproducidos en base productiva por expectativas antiguas de tests, uno falta de git en contenedor (host PASS), otro documento no copiado en QA (corregido); no declarar regresión limpia. Detalles: docs/SUES_MASTER_DIRECTOR_WORK_AVANCE_CONTEXT_20261104.md.
- Sin producción, deploy, publicaciones, gastos de API ni cambio de skill. Misión no terminada; mantener restricciones originales.

## 04/11/2026 · MASTER DIRECTOR · INTEGRACIÓN PARCIAL DE BACKEND Y PRUEBA REMOTION · SIN DESPLIEGUE

- Nuevas rutas autenticadas de borrador, revisión, decisión y grafo de capas; revisiones inmutables y bloqueo ante cambios. Sin proveedor real de confianza quedan bloqueadas; el ejemplo positivo de tests es sintético. Aún no hay ejecución/render ni UI editable.
- Adaptador experimental Remotion limitado a texto posicionado y keyframes lineales; rechaza máscaras y efectos no soportados. TypeScript PASS y un fotograma sintético renderizado e inspeccionado por píxeles; no demuestra edición de un Reel ni sonido.
- 107/107 pruebas dirigidas Node PASS en copia aislada del código productivo con parche selectivo. La rama y el servidor productivo difieren; no copiar el servidor entero. No deploy, gasto o publicación.
- Limitaciones, resultados y continuación exacta: docs/SUES_MASTER_DIRECTOR_WORK_AVANCE_BACKEND_20261104.md. Siguen pendientes registro confiable real, UI, capas editables, motor integral, QA audiovisual y regresión completa.

## 04/11/2026 · SUES MASTER DIRECTOR · AVANCE VERIFICADO · SIN DESPLIEGUE

- **20 reglas creativas aprobadas verbalmente por Carlos**, capturadas en docs/SUES_MASTER_DIRECTOR_REGLAS_APROBADAS_20261104.md. El borrador anterior es histórico; no pedir reaprobarlo.
- Continúa la rama feat/master-director-story-orchestration-20261104 / PR borrador #27. NO mezclar con main ni con producción.
- Código nuevo/actualizado: master-director-gate, master-director-rulebook, master-director-story, master-director-narrative-arc, master-director-orchestration, master-director-workflow, master-director-native-bridge, master-director-native-review y master-director-layer-graph, con tests.
- Comprobación real sobre una **copia aislada** del editor productivo: 96/96 pruebas Node PASS (director, importador externo y adaptador creativo).
- Pruebas de exportación real con FFmpeg en contenedor temporal de la misma imagen de producción, red desactivada, CPU limitada: 12/12 PASS (máscaras, MP4, audio multicapa, cortes y exportación). No confundir con un vídeo completo ya dirigido por el nuevo cerebro.
- Producción Docker actual: /app montado desde /opt/sues-video-setup/release-mobile-layers-20261030; este directorio NO tiene .git. No modificado.
- **Todavía falta** integrar registro/autorizaciones reales de backend, motor Remotion con capas editables en UI, supervisor QA audiovisual independiente y dos auditorías completas de un vídeo generado mediante este cerebro. La skill continúa sin cambios y no se han consumido créditos API.
- Handoff específico para Work: docs/SUES_MASTER_DIRECTOR_WORK_HANDOFF_20261104.md. Solo cuando corresponda, continuar en Work; no crear otro editor ni duplicar módulos.

## DESARROLLO · unificación de reglas y narrativa del cerebro · 04/11/2026
- Rama: feat/master-director-story-orchestration-20261104; PR borrador #27 contra feat/master-director-gate-20261104.
- Se implementaron: master-director-rulebook.js (ámbitos, aprobaciones verificadas, conflictos no resueltos), master-director-story.js (narrativa integral, metáforas distantes, recursos existentes/por generar, palabras/timings, pruebas obligatorias) y master-director-orchestration.js (puerta única de reglas → historia → gate con snapshot exacto para invalidar aprobaciones).
- QA real de lógica: Node.js v22.23.3, 40/40 PASS; tests combinados del gate y los 3 módulos nuevos en /tmp/sues-master-director-story-qa-20261104. No se han ejecutado suite completa de la app ni pruebas audiovisuales reales.
- No hay merge, deploy, cambios de skill, consumo API, render nuevo ni modificación de proyectos. Las 20 reglas en lenguaje natural esperan aprobación de Carlos.
- Siguiente: verificar árbol efectivo de producción, crear adaptadores por capacidad y backend autenticado, comprobar resultado MP4/preview/capas/audio con 2 QA integrales, obtener aprobación creativa y solo entonces adaptar la skill.

## EN DESARROLLO · cerebro coordinador narrativo · 04/11/2026
- Rama aislada: feat/master-director-story-orchestration-20261104; PR borrador #27 contra feat/master-director-gate-20261104.
- Código nuevo: src/master-director-story.js; traduce historia global, metáforas entre escenas y recursos verificados a sues-master-director/v1; propone creación si falta un recurso ideal, sin generar ni degradar.
- Contrato en lenguaje natural: docs/SUES_MASTER_DIRECTOR_REGLAS_PARA_CARLOS_20261104.md (20 reglas; PENDIENTE APROBACIÓN).
- QA comprobada: 24/24 Node.js 22 en copia temporal aislada (9 gate + 14 narrativa). NO es suite de la aplicación ni auditoría audiovisual; no conectado al renderer ni editor web. Sin merge, deploy, cambio de skill, consumo API ni alteración de originales.
- Siguiente: aprobación de reglas maestras; adaptador seguro al formato del editor y Remotion, capacidades verificadas por motor, supervisor autenticado, QA de vídeo real y doble auditoría limpia. Solo después adaptar skill.

## Publicado · correcciones de auditoría · 29/10/2026

## VIDEO COMPLETO 158404 · V2 GRÁFICOS SUSTITUTIVOS · 04/11/2026

- Rama `feat/remotion-cta-poc-20261103`: tres vídeos sin licencia comercial acreditada (R2, R5, R6) sustituidos por composiciones propias sobre los tapices: RECHAZO/MIEDO (26,70–29,13), RECONOCER (47,80–49,82) y ENCAJAR (53,10–55,22). Se mantienen R1, R3 y R4 de Pexels con procedencia documentada.
- Fuente original 65 s + cierre Maestro V3 11,307 s = 76,3 s previstos. Primer MP4 V1 sí renderizado, pero **V2 corregido NO renderizado ni publicado**.
- Fotogramas V2 y compilación TypeScript verificados en VPS **antes** del último ajuste de máscara, pendientes de repetición después del ajuste. Tests estáticos y documento de reanudación guardados en GitHub.
- Bloqueo: Desktop Commander Remote del VPS `srv1841004` dejó de contestar aunque aparecía Online con último contacto caducado. No reiniciar ni desplegar a ciegas. No cambiar porcentajes ni aceptación global.
- Siguiente: restablecer acceso; ejecutar tests y renders reales; inspeccionar audio, máscaras, títulos y zonas seguras; registrar MP4 en biblioteca privada; solicitar aceptación creativa a Carlos. Ver `experiments/remotion-cta/docs/EDICION_158404_V2_20261104.md`.


## CTA MAESTRO V3 · CIERRE REUTILIZABLE · 03/11/2026

- Cierre `SUES_CTA_MAESTRO_V3_OM_GALAXIA_POP.mp4` guardado como **recurso de tipo vídeo en la biblioteca privada del editor** (SHA-256 `3b66fc2bcf2393cc77e42bf8b7fb706b7d4f6c9c2ab2c9e1d6453fe6dcb08b49`). Tamaño: 1080×1920, 30 fps, 11,307 s, H.264/AAC.
- Dos elementos reutilizables, con fondo transparente, registrados aparte: OM dorado `3868704729815c51ab84fea96e23e0eff31213b58134e6e3be49eff947863d98`; galaxia dorada `a9eb0f9b1f07fee8ecd6bf186d09e89090735c738634fb84371463fdb78e2b28`.
- MP4, fuentes V3 y manual de reutilización almacenados en Drive `05_OUTROS · BRAND KIT/03_Cierres y llamadas a la acción`. PNG originales y WebP optimizados en `03_MOTION GRAPHICS/07_ELEMENTOS_TRANSPARENTES`.
- Su orden final es **primero «Sígueme» con Instagram y después el logotipo auténtico**. Código/recurso todavía aislado de producción. El clip se puede utilizar como vídeo pre-renderizado, pero NO es todavía plantilla paramétrica integrada en Remotion del editor productivo.
- Sin merge ni despliegue. Sin cambios en los porcentajes de avance de la V1. Siguiente: nuevo plan y montaje del vídeo completo cuando Carlos lo solicite, usando este cierre.

## BIBLIOTECA DE TAPICES · 03/11/2026 (RAMA AISLADA)

- Tres fondos verticales de motion graphics aprobados y guardados como imágenes privadas del editor (`/state/jobs/assets`, derechos declarados `owned`); inventario 228 → 231. Ningún vídeo original ha sido modificado.
- Originales en Drive `03_MOTION GRAPHICS/06_TAPICES_MAESTROS`; copias optimizadas WebP en `experiments/remotion-cta/public/backgrounds`, rama `feat/remotion-cta-poc-20261103`.
- 19 capturas de referencia analizadas: `experiments/remotion-cta/docs/ADN_REFERENCIAS_VISUALES_20261103.md`; tokens provisionales en `src/style-reference-draft.json`. No hay aprobación final de tipografías o tamaños, ni se ha desplegado una plantilla.
- Contenedor de producción `sues-video-editor` mantenido activo, sin reinicio ni merge. La V1 y auditorías 0/2 no se dan por cerradas.
- Siguiente: elegir segunda familia tipográfica, contrastar sobre ejemplos reales, añadir selector de tapiz a composición Remotion y auditar previsualización/MP4.
- Variante de tapiz blanco/dorado solicitada, pero pendiente de generar y aprobar. Sin bloqueos técnicos para las tres imágenes ya guardadas.


Release de aplicación cb7ec1a75451932778fc7295e09824fb6a615ccc, rama fix/audit-closure-20261029.
Worktree /opt/sues-video-setup/audit-fixes-work-20261029; producción /opt/sues-video-setup/release-update.mvl0mllf.
Se corrigieron el guard tras postEdit, sustitución explícita de B-roll/zooms, integridad
de la caché con timestamps precisos y despliegue verificable. HEAD/árbol/marcador coherentes.
Actualizador conserva1900MiB/0,8CPU observados, rechaza análisis activos y pausa solo Whisper
inactivo durante la copia para evitar cambios del heartbeat. Primer intento se recuperó
correctamente al detectar copia inconsistente; segundo pasó con backup verificado.
Backup update-backup-20261029-182329-365998; evidencia audit-full-20261029.

423/423 runtime,2/2 Git,14tests updater,6helper recursos y2catálogo. Navegador aislado
móvil/escritorio sustituye B-roll explícitamente sin alterar padre. QA pública móvil/
escritorio/PWA posteriorPASS. Nueva subida12s,Whisper real16palabras,CALMA,corte2–3s,
export11s1080x1920,decode/fuente/RangePASS; otra mezcla aislada con3SFX realesPASS.
No atribuir calidad creativa DOPAMIN a esas pruebas técnicas.

Catálogo privado y MISMO JSON en Drive actualizados:3.390fichas (1.326nuevas metadata),
215medios instalados/214seleccionables;31SFX con18nuevos únicos.20selecciones fuente
incluían duplicados: no anunciar20recursos distintos.2.064fichas anteriores y exclusiones
preservadas;738candidatos vídeo elegibles sin cambios. No afirmar revisión visual completa.
39proyectos anteriores conservan hashes; después comenzó un render nuevo ajeno a la QA,
total40. No cancelarlo ni reiniciar/desplegar mientras haya trabajos activos. Guard de
actualización idempotente rechazó correctamente la operación en ese momento.

Pendientes: controles universales gráficos/motions, preview exacto universal, música por
segmentos, revisión/adaptación completa de biblioteca y recuperación MODNet/cámara general.
GeminiV1.1 y clon separados. No cerrar V1 sin aceptación creativa de Carlos. Siguiente bloque:
comprobar cola/SHA reales y continuar controles manuales; no repetir A01/A02 ni importación.
Roadmap: https://docs.google.com/document/d/1OUJyWN4Hs580-C6EEyiyBy_lSSWzQwe8vT62eg5cKPQ/edit
Informe: https://docs.google.com/document/d/1_Ny2nqYFnGq1kVt6xDtH59yGPUs8wEZFlakcBMxKZa4/edit

---

## PUBLICADO · Dividir/borrar + edición móvil en vivo + PWA · 29/10/2026

Última revisión de código publicada:53e8c2e09172951ecec5b94b07d2033c137c0087, árbol c7120b50a6fdb078152ff9d1695bc4e68da68c64. Incluye la compatibilidad MPEG4 de la vista interactiva. Pruebas finales6/6 de compatibilidad/controles y nueva QA HTTPS móvil/escritorio/PWA pasan; diagnóstico público sin errores de medios. El MP4 y su motor no cambiaron con esta corrección.

Base del motor de montaje verificada:41479cd4c4f93badf3f7e38aabd128a9eae20cad, rama feat/montage-split-delete-20261029, árbol de código e15e2dd6f56f349674dba21b807c8f3f07f58b9c. Integra móvil/PWA047b26f y táctil697837b. main no representa el código activo. VPS srv1841004, contenedor sues-video-editor, /app desde /opt/sues-video-setup/release-update.78zyka2k. Worktree /opt/sues-video-setup/touch-editor-work-20261028. Documentación posterior puede tener otro commit sin cambiar el motor. Guía docs/SUES_MONTAGE_SPLIT_DELETE_20261029.md.

FUNCIONA: Dividir aquí, seleccionar/borrar tramo con cierre de huecos, restaurar, Deshacer y recuperar borrador. Las pistas, campos de inicio/final, vista nativa, fragmentos y base interactiva traducen sus relojes. La composición completa y la mezcla reciben los mismos cortes finales; se conservan las capas, su fase y los IDs de captions. No se reutiliza un MP4 aplanado como fuente. Aplicar cambios crea una versión nueva. Hasta60 rangos y120 divisiones; fotogramas30fps y mínimo0,5s conservado.

COMPATIBILIDAD DEL NAVEGADOR: detectado el B-roll «Billetes de euro · superficie» en MPEG4 Part2, que el navegador no admite aunque FFmpeg lo exporta. Se preparan derivados H.264 privados de los vídeos incompatibles para la vista interactiva, con duración/hash comprobados y original intacto. Se reutiliza la base limpia existente; el motor de exportación no cambia. Prueba real MPEG4→H.264 y no duplicación de H.264 pasan; ver codec-tests.log y media-diagnostic.json.

MÓVIL/PWA: el texto libass real cambia al mover/ampliar, con inspector legible y propiedades secundarias plegadas. Se conserva la máscara y sus controles. Manifiesto/iconos192/512/maskable, standalone y botón de instalación. Worker sólo guarda shell/código; ninguna API ni medio privado en caché; requiere conexión. No se ha instalado físicamente en el móvil de Carlos.

PRUEBAS:417/417 suite runtime y2/2 Git en host. Regresiones finales4/4 de render,6/6 UI/recursos y7/7 contexto/plan;check/diffPASS. QA móvil y escritorio: dividir/borrar/deshacer/recarga/salto interactivo y exportación completa. Sintético12→9s: píxeles y cambio de tono440→880Hz en el reloj correcto; fragmento atraviesa la unión sin perder fase. Exportación real aislada 7c482ed0-0b36-4089-adc7-4afd9fcc82eb:69,891s previstos,69,9s codificados,1080×1920H.264/AAC,35997271bytes,SHA256 333a069159d37f909e01a370620a4539498fcf0c53e84195820e32a55ae2fa7c. Decodificación íntegraPASS y fuente intacta. Siete comparaciones frente al padre: error medio de píxel0–0,476/255; máscaras verificadas visualmente. Tres ventanas de mezcla alineadas con correlación0,9987–0,9996. Verificación técnica de audio, sin escucha subjetiva ni aceptación creativa automática. El borrado8–9s fue QA aislada; no modificó el montaje productivo de Carlos.

PRODUCCIÓN:37archivos instalados/verificados y39proyectos previos conservados por hash. Reinicio sólo del editor; HTTPS/sesión200,Range206/1024bytes,salud disponible,0OOM. QA autenticada pública móvil/escritorio pasa dividir/borrar/recuperar/vista en vivo, sin erroresJS ni overflow. PWA CDP sin errores de instalabilidad; sin API privada en caché. Borradores de QA públicos retirados; ajustes del proyecto04096518-c6e0-469e-96b6-7290fa48356b y fingerprint intactos; ninguna aprobación enviada. Rollback incremental /opt/sues-video-setup/montage-file-rollback-20261029; código restaurado independiente arrancó con sesión/saludPASS antes de publicar. Evidencias privadas /opt/sues-video-setup/montage-qa-20261029.

LÍMITES Y CONTINUIDAD: no declarar selección/posición/tamaño libre universal de todos los motions ni compositor exacto instantáneo de todas las capas. Las transiciones, capas heredadas y filtros de voz indicados por la UI requieren fragmento para revisión exacta. La exportación completa sigue siendo un render. La interpretación creativa libre y la API Gemini son V1.1; ninguna llamada ni gasto nuevo. La biblioteca no se reauditó en este bloque. Aceptación creativa de V1/F9 corresponde a Carlos;48% histórico sin recalcular. Siguiente acción: probar un ajuste real desde Ajustar y valorar el resultado; no pedir nueva subida del original ni rehacer dividir/borrar. Antes de editar, verificar esta rama y hashes activos.

---

## Edición móvil en vivo y PWA · 29/10/2026 · validación aislada PASS, pendiente despliegue

Ver docs/SUES_LIVE_MOBILE_PWA_20261029.md. Nueva rama feat/live-mobile-preview-20261029. El marco mueve/escala ahora el texto libass real, con controles principales legibles y capas solapadas separadas. Color/tamaño/máscara comprobados en píxeles y fragmento FFmpeg real. PWA: manifiesto/iconos/CSP/instalación y shell offline verificados en Chromium persistente. No caché de medios privados; conexión requerida. 414/414 runtime +2/2 host iniciales,11/11 pruebas afectadas finales. Producción aún conserva697837b hasta despliegue verificado. No cierre CapCut/V1; dividir/borrar pista principal y gestos universales siguen pendientes. Sin Gemini ni costes externos.

## Continuación asistida · 28/10/2026

Vista previa exacta del borrador desde Ajustar: fragmento de 4 s (API 0,5–8 s), 540×960, motor audiovisual existente, caché de 4 fragmentos, cancelación y exclusión de render concurrente. No crea ni valida una versión final. El botón Guardar y generar mantiene la exportación completa y las versiones anteriores. No hay llamadas nuevas a Gemini ni servicios de pago.

Pruebas: 408/409 en contenedor, única prueba Git ausente pasada en host (2/2); check PASS. Test real de fragmento verifica cortes 4–6 s, remapeo a audio 880 Hz, Range, persistencia, caché y cancelación. Navegador móvil/escritorio sin errores y con borrador conservado; 30,2 s primer fragmento con reproducción principal ya lista, 1,85 s reutilización. Se inspeccionó el fotograma con «PRUEBA DE AJUSTE». El motor puede procesar el prefijo de la línea temporal; no se promete vista instantánea.

Director privado 1.4.1: V1 asistida / V1.1 Gemini, ocho archivos conservados y lectura posterior verificada. Backup del código activo restaurado y arrancado con sesión/salud PASS. Código 4497a0d desplegado y smoke público PASS: 38 versiones intactas, sesión200, Range206/1024 bytes, servicios activos y memoria de producción sin cambios/0 OOM. Fragmentos probados en web pública móvil/tablet/escritorio, caché ~1,1–1,5 s y sin erroresJS; no se envió revisión del propietario. Ver docs/SUES_V1_CLOSURE_20261028.md. La valoración creativa del vídeo final corresponde a Carlos.

## Decisión de Carlos · V1 asistida / V1.1 API · 28/10/2026

V1: subir el vídeo al editor o compartirlo con ChatGPT y obtener la edición final deseada con asistencia humana/ChatGPT, revisión, ajustes y exportación. La API de Gemini NO es requisito de aceptación ni bloqueo de V1. V1.1: automatizar el mismo resultado mediante Gemini solo cuando aporte valor; evitar llamadas y costes siempre que sea posible. No invocar Gemini ni otros servicios de pago por esta continuación. Carlos conserva la aceptación creativa del resultado; no inferirla de tests.

## V1 · bloque técnico desplegado · 28/10/2026

Código existente recuperado y mejoras desplegadas. Rama feat/v1-closure-20261028.
Recortes confirmables, silencio~0,5s, contrato edit-timeline/fingerprint, validador
semántico/hook, jerarquía textual, Validar/Ajustar, capas reversibles, borradores y
export720 separado del proxy.37versiones previas intactas; copia/recuperación probadas.
Nueva revisión e5d48158-777e-4273-86ee-8970db623ab5:70,9s,1080×1920,
SHA dddfa227ee6a01d1e9ed60f3ebd5bf99d877cbb7d3872ca53305646f46c9df45.
Audio idéntico al anterior,decodePASS,fuente intacta; sin aprobación estética.
Suite406/407; único caso Git pasa2/2 en host. Compatibilidad adicional15/15.
UI autenticada móvil/tablet/escritorio; subida real, cortes, dos renders10s,
validación/descargas/reinicio en QA; HTTPS yRange206 en producción. Skill1.4.0.
V1 ABIERTA: Director autónomo real pendiente de autorización específica de consumo
y aceptación creativa del propietario. Sin llamadas de pago;globaloficial48%sinrecalcular.
Detalles, límites, P0/P1/P2, backups y continuación exacta:
docs/SUES_V1_CLOSURE_20261028.md.

## 28/10/2026 · Ajustes manuales posteriores al render · RAMA AISLADA (NO DESPLEGADA)

Rama local `feat/manual-adjust-studio-20261028`, ruta `/opt/sues-video-setup/manual-adjust-work-20261028`. Commits `bf59fbd` (snapshot de 27 archivos pendientes) y `bf2f688` (modo manual). Se ha implementado Validar/Ajustar, pista y categorías de eventos, ocultar subtítulos por ID conservando transcripción/voz, edición manual de B-roll/SFX/imágenes/gráficos instalados, deshacer, sustitución, nueva versión y render sin Director IA. El editor de producción sigue en `/opt/sues-video-setup/release-update.78zyka2k`, sin cambios por esta misión.

QA: 12/12 pruebas dirigidas, navegador móvil/escritorio mock con acciones reales, `npm run check` PASS, contenedor FFmpeg 376/377; prueba Git no aplicable al contenedor y 2/2 PASS en host. No se ha realizado E2E autenticado con MP4 completo real de la nueva versión; no declarar V1 validada ni desplegar. Plan y limitaciones en `docs/SUES_MANUAL_ADJUST_IMPLEMENTATION_20261028.md`.

---

## Nueva edición con máscara y capas · 27/10/2026

Exportación nueva5e5384e2-da7e-4225-8f64-5a5d271ea69e DONE,70,9s1080×1920,
38.802.994bytes,SHA8be1b267e737c4ccaa5493928b5673371751e9cf7e618f754fc339f9b634f038.
Diferente del original y del anterior5f291c06; fuente intacta. Tres B-roll a6/27,6/55,42s,
cuatro símbolos(cross,2checks,number),cinco zooms,16SFX,música,87captions.
Tres escenas con máscara corporal:19–21,5s dinero+COBRAR;34–36,5s blur+SISTEMA
NERVIOSO;43–45,5s aurora+EL CAMBIO. Compositor integrado al motor activo y plan
externo foreground-effects validado.225frames MODNet nuevos; máscara ligada al
SHA y cámara exacta, conservada en caché de mattes estable y copia portable.
QA: decode íntegro PASS,-14,3LUFS,truepeak−2,1dBFS;24fotogramas del MP4 revisados
más4críticos. Pelo con halo suave,rótulos parcialmente ocluidos y número pequeño;
no visionado dinámico ni escucha completos,no aceptación artística del usuario.
App autenticada: vídeo editado,reproduce/pausa,salta a35,2s,Exportar habilitado.
Suite367/368PASS en contenedor; caso Git ausente pasa2/2en host;15/15integración
más9/9finales foreground/backupPASS. Código publicado7df8731,árbol58a264ba.
Director localQwen rechazado por incumplimientos; dirección corregida porChatGPT
Work y ejecutada por motor,no Director autónomo listo. Cero llamadasGemini.
Continuación: valoración artística de Carlos; mejorar legibilidad/contorno si procede;
Director autónomo y QA audiovisual completo siguen pendientes. Evidencia privada:
resource-audit-drive-20261026/video-brain-depth-20261027/QA_RESULT.json.

---

## Mezcla de efectos con memoria acotada · 26/10/2026

La nueva edición independiente 5f291c06-7c4a-43af-8821-28a090d2a2f2 falló al
mezclar audio: SIGKILL y memory.events oom_kill=1, límite contenedor1,25GiB.
La caché anterior sólo cubría efectos procedurales densos. Ahora los efectos de
biblioteca repetidos se calculan en lotes de tres y se mezclan desde un bus PCM;
se conservan ganancias, fades, normalización, tiempos y ducking del plan.
6/6 pruebas focalizadas PASS, incluida comparación de muestras con error<1e-6.
Grafo real70,891s con9cues PASS, pico hijo460040KiB. Sin subir límite de RAM,
sin nuevas dependencias/servicios, originales intactos. Caché temporal eliminada
al salir. Reintento2 en marcha; comprobar DONE y QA audiovisual antes de entregar.
Detalles privados: resource-audit-drive-20261026/video-reedit-from-zero-20261026/.

---

## Interfaz recuperada · 26/10/2026

Queja: página sin carga, clics ni desplazamiento. Backend saludable; en navegador se
reprodujo bloqueo. La biblioteca montaba de entrada todos los vídeos/overlays con
preload metadata, incluso oculta, y repetía la construcción al seleccionar proyecto.
Ahora ninguna URL de vídeo de biblioteca se conecta hasta pulsar Cargar vista previa;
se conserva un solo reproductor de recurso activo y se liberan medios al reconstruir.
No se elimina ningún recurso. También se reabre el proyecto actual desde dashboard.
Cambio de archivos web aplicado al bind mount activo, sin reiniciar servicios.
QA: 6/6 pruebas de preview/buffer PASS; sintaxis PASS. Navegador autenticado:
proyecto 1841bec2 abre, 87 subtítulos, Texto/Director clicables, vídeo reproduce/pausa,
scrollY=300 observado; cero vídeos de biblioteca con src antes de solicitarlos.
Prueba realizada en Chrome de escritorio; Android no verificado. Sin llamadas Gemini.

---

## F7 · Biblioteca Drive bajo demanda · 26/10/2026

Búsqueda y propuestas locales conectadas al inventario privado con fichas en español;
exclusiones de duplicados/QA; recuperación explícita desde Drive con tamaño+SHA256,
caché128MiB y MediaLibrary existente. Prueba real aislada BR-0199,3.596.747bytes,
B-roll5–8s/sourceIn1 sobre vídeo real13,4102s:MP4/decode/voz original PASS;
fotograma revisado, sin aceptación narrativa ni estética global. Ninguna llamada Gemini.
355/356tests en contenedor PASS; único fallo Git ausente pasa en host;13/13 focalizadas
host PASS. Sin nuevas dependencias/cargos. Despliegue pendiente de verificar.
Detalle: docs/SUES_LIBRARY_VIDEO_INTAKE_20261021.md (sección26/10).
F6/F7/F9/V1 abiertas; no recalcular global por tamaño del catálogo. Siguiente:
publicar rama, desplegar con backup/Whisper protegido, verificar API autenticada y
actualizar catálogo/Roadmap. Después completar audio/fragmentos y fuentes pendientes.

---

## Estabilidad y REA · trabajo validado · 24/10/2026

Corrección de arranque: no mostrar credenciales antes de verificar sesión, recuperación
de red sin falsa desconexión ycookie30d conExpires. Proxy720p privado separado de
exportación1080p:12,9→2,3MBen vídeo real(82%menos).19pruebasPASS yfuente intacta.
Código en rama aislada; despliegue aún por verificar. REA6.7.0 ya operativo y usado,
sin repetir instalación; Captions mapa de módulos yCapCut3bootstraps con límites
explícitos, no backend privado. Informes:docs/SUES_REA_FINDINGS_20261024.md,
docs/SUES_FUNCTIONAL_GAP_MAP_20261024.md,
docs/SUES_INTELLIGENT_EDITOR_ARCHITECTURE_20261024.md,
docs/SUES_SESSION_PROXY_QA_20261024.md. F6/F7/F9 abiertas,global48%.
Próximo: publicar estabilidad y probar analista/director local sinAPIdepago.
Roadmap Drive sin sincronizar por Unknown tool; no inventar progreso ni aceptación.

---

## Búfer publicado y comprobado · 24/10/2026

Producción b40e2a5e: precarga sólo vídeo visible, barra de búfer y carga completa
privada enmemoria.9/9 pruebasPASS; test con12,9MBreales convierte aBloblocal,
100% yhashidéntico alMP4. HTML/helperJS/appJS/SW200,privado401,Range206;
backup/rollback verificados yWhisper activo. No reproducción Android acreditada.
Detalles: docs/SUES_PLAYBACK_BUFFER_20261024.md. Cargar completo evita esperas
de red posteriores; no garantiza decodificación del dispositivo. F9 abierta,
global48%; Roadmap Drive sin sincronizar por Unknown tool.

---

## Reproducción · precarga única y búfer completo · 24/10/2026

Queja de Carlos: la carga del vídeo no se adelanta suficiente a la reproducción.
Original/montaje con preload auto simultáneo: ahora sólo precarga el visible;
el oculto suelta la fuente y conserva URL/posición. Barra de carga real y botón
Cargar completo con progreso/cancelación y copia privada en memoria (máx128MiB).
9/9 pruebas específicas/integración PASS; sintaxis/diff PASS. No se ha medido
la conexión móvil ni reproducido en Android. Despliegue aún por comprobar.
Detalle: docs/SUES_PLAYBACK_BUFFER_20261024.md. Sin cargos ni nuevos servicios.
F9 sigue abierta, global oficial48%; Roadmap Drive sin sincronizar por Unknown tool.

---

## F6/F9 · Dos MP4 comprobados y suavizado de luces · 24/10/2026

71fa366b instalado con copia verificada/rollback y Whisper activo. Maestro
68,63s completamente decodificado y revisado en 35+6 muestras; rótulos mayores,
sin repetición inferior del concepto con profundidad. Segundo original 13,41s
editado desde API de producción, sin tiempos/máscaras/textos del maestro: job
eb2ca2a7-a8b8-472f-b0b4-63947a722668 DONE, descarga idéntica por SHA256.
Su edición es escasa (1 gráfico/1 transición/3 SFX, sin cortes/zoom); no demuestra
la calidad DOPAMIN automática objetivo. ASR con nombres por revisar.
13 pruebas integración +2 Git host PASS. Revisión final detecta borde horizontal
en overlay inferior; feather con alpha medido y4 pruebas PASS preparado; nuevo
render necesario para incorporar este último cambio. Ver docs/SUES_DOPAMIN_VISUAL_REFINE_20261024.md.
F6/F7/F9 abiertas, global oficial48%, coste externo0; Roadmap sin sincronizar por
Unknown tool del conector. Siguiente: comprobar despliegue del feather y aplicar
dirección visual a otro original hasta intensidad/aceptación real. No V1.

---

## F6/F9 · Revisión visual real y segundo original · 24/10/2026

Base VPS verificada b3e0a7a. Revisión de la hoja de contacto del maestro detecta
rótulo VOLVEMOS redundante y gráficos pequeños. Corrección aislada elimina sólo
el rótulo inferior cuando coincide con texto de profundidad revisado, aumenta
los gráficos con ajuste métrico y distingue MIEDO/BLOQUEO/EGO. Otro vídeo real de
13,4102s revela la flexión «atentos» ausente: corregida sin copiar tiempos/contornos.
9/9 pruebas específicas y 2/2 Git host PASS; fallo previo de suite era Git ausente
en contenedor. Render completo de QA en marcha, despliegue aún no acreditado.
Detalles y límites: docs/SUES_DOPAMIN_VISUAL_REFINE_20261024.md.
F6/F7/F9 abiertas; global oficial 48%; coste API 0. Roadmap no sincronizado por
Unknown tool de los métodos Drive; continuar sin inventar actualización.

---

## F7/F9 · Puente sugerencia narrativa → plan editable revisable · 24/10/2026

Desde la rama de producción `b9b439f9e5a2d0df9abc1731c500565977d6540d`, se añade al panel de sugerencias de recursos un botón individual **Preparar este B-roll para revisar**. Reutiliza las rutas y validación del plan externo existente. Sólo se ofrece en candidatos de vídeo con evidencia contextual y tramo fuente auditado. Genera JSON `sues-edit-plan/v1` con `sourceSha256` real y operación B-roll `resourceId`, `start/end`, `sourceIn`, `reason`; guarda borrador y guía al usuario a **Comprobar plan** y **Ejecutar plan en otra versión**. No ejecuta ni crea MP4 automáticamente.

Control de seguridad: no sobrescribe texto no JSON, fuente ajena, operaciones incompatibles ni B-roll solapado; máximo 3 clips y hasta 60 operaciones; origen y duración contrastados con catálogo actual y proyectos distintos rechazados. Mantiene revisión humana, voz original, CALMA y originales. Código, pruebas y límites: `docs/SUES_REVIEWED_BROLL_TO_EDIT_PLAN_20261024.md`. F7/F9 aún requieren nuevo render/aceptación; global oficial 48%. El despliegue y resultados completos deben verificarse, un commit no implica producción.

---

## F7 · Auditoría temporal y segmentos utilizables de B-roll · 24/10/2026

Rama aislada `feat/dopamin-temporal-scene-qa-20261024` desde el release verificado `773416414cabbb566c1ea8957ef4c5abea123166`. Se ha ampliado la revisión visual a una hoja de contacto de un fotograma/segundo por cada clip, sin declarar validación del contenido entero. FFmpeg ha recorrido todos los fotogramas de 4 B-rolls del banco con pruebas técnicas de cortes (`scene>0.36`), negros y congelaciones; no ha detectado intervalos en los cuatro bajo los umbrales seleccionados. Los 4 originales se contrastaron SHA256. Manifiesto temporal privado 0600 bajo `jobs/library/asset-temporal-audit-v1.json`, no incluido en GitHub.

El Director combina esa medición con contexto narrativo y revisión visual parcial para sugerir **el tramo exacto del recurso** sin saltos técnicos: cadena 1,51–4,89 s para «ajetreados» y caminante 0,23–6,17 s o amanecer 1,861–7,801 s para «crecimiento». No inserta ni reproduce automáticamente recursos; `needsHumanReview:true`. El reloj comercial continúa fuera de propuestas. Scripts, lógica, pruebas de seguridad y documentación: `docs/SUES_DOPAMIN_TEMPORAL_SCENE_QA_20261024.md`.

F7 no aceptada; F6/F9 abiertas, global oficial 48%. Pendiente registro del QA y despliegue real (no equiparar commit con producción), y QA final audiovisual con Carlos.

---

## F7 · Director narrativo de escenas verificables · 24/10/2026

Rama nueva `feat/dopamin-narrative-scenes-20261024`, a partir de release `bc74db06c5a2c09dbe8c251ec070ecf6d460cf37`, sin alterar otros worktrees. Se añaden reglas contextuales por bloques del ASR con negación, roles narrativos y marcas de escena de cuatro fotogramas inspeccionados por recurso. Se exigen prueba de licencias declaradas V2, compatibilidad DOPAMIN, verticalidad y duración. El sistema devuelve propuestas `contextual-review-only` con candidatos/scores/porqué/segundos e incertidumbre expresa; no hay render, modelo multimodal nuevo ni aprobación automática. La UI comunica el motivo y alcance.

Prueba original maestro: «ajetreados» 9,16–12,54 s propone la cadena bajo agua para revisar; «crecimiento» 40,98–46,92 s caminante y amanecer como alternativas; nunca propone el reloj comercial marcado. Todos son sugerencias narrativas, no aprobación. Se catalogaron `sceneTags` manualmente y se conservó una copia original del pequeño manifiesto privado antes de modificarlo. Detalles: `docs/SUES_NARRATIVE_SCENE_MATCHING_20261024.md`.

**F6/F7/F9 abiertas y global 48 %, V1 sin aceptación humana.** Validación final de suite, versión/backup y despliegue se documentarán al ejecutarse; no inferir del commit. Coste de API 0 €.

---

## F7 · Guard visual contra branding de B-roll · 24/10/2026

Nueva rama separada `feat/visual-safety-curation-20261024` basada en `feat/dopamin-context-review-20261024`, sin modificar otro worktree pendiente. Se revisaron cuatro clips **reales** del banco con cuatro fotogramas por archivo: reloj con inscripción comercial visible, sendero con persona de espaldas, cadena/amanecer sin textos observados **solo en las muestras**. Implementada carga validada del índice privado opcional `asset-visual-review-v1.json` que registra riesgos por hash de medio, bloquea recomendaciones de vídeo con marca/texto ajenos y señala muestras limitadas en UI; no aprueba automáticamente nada, no borra recursos y no cambia exportación ni CALMA. Ver `docs/SUES_VISUAL_SAMPLE_GUARD_20261024.md`. F6/F7/F9 abiertas; global oficial 48 %.

---

## DESPLIEGUE VERIFICADO · F7 FILTRO B-ROLL · 24/10/2026 UTC

Producción VPS srv1841004 actualizada al commit de código `43cf0d908636ed2ec7c10101f169bdacab7fdecc`, sin merge a main y conservando PR borrador #10. Primer intento abortó de forma segura y recuperó el contenedor anterior: la copia de datos difería porque `uploads/asr/worker.json` era actualizado continuamente por Whisper (servicio systemd independiente). No se relajó la verificación. Segunda ejecución pausó `sues-editor-whisper.service` temporalmente (sin trabajos pendientes), realizó copia privada verificada SHA256 `69690132066294cfc7e04eb91a82642af7b5cda93228cd7a9387fdfc86822922`, desplegó `43cf0d9` y reactivó Whisper: ACTIVE.

Backup de rollback verificado: `/opt/sues-video-setup/update-backup-20261024-115216-130159`; versión anterior conservada. POSTDEPLOY: commit montado coincide; HTTPS 200; `/api/health`, jobs, assets, capacity, search y media 200 con sesión; datos privados jobs/assets/capacity/search/media sin sesión 401; iteración 08 MP4 conserva hash `bedb0d504642f71ab03e1f3db061c9417bdc2e15b8ff6bdc42b441e0cfc65cbc`, estado DONE. Prueba del nuevo filtro ejecutada desde contenedor vivo como UID 1000 contra transcripción maestra: 0 cues / autoPublish:false. Cambios en código PRODUCTION verificados, pero calidad estética/audio DOPAMIN sigue sin aceptación F9.

La incidencia operativa recurrente de heartbeat ASR durante backups debería resolverse en el script de despliegue con una pausa/restablecimiento seguro, sin renunciar a cotejar los bytes del backup. No repetir despliegue sin cola inactiva y reversión. F6/F7/F9 abiertas; progreso global 48 %; coste externo 0 €.

---

## F7 · Corrección de falsas recomendaciones de B-roll · 24/10/2026

Rama independiente `feat/dopamin-context-review-20261024`, basada en producción `051edfb74296592161f526b434872df1ffd56a4a`; cambios a `src/private-library-search.js`, `src/director-library-cues.js`, tres tests nuevos en `tests/director-context-filter.test.js` y explicación `docs/SUES_DOPAMIN_CONTEXT_BROLL_20261024.md`. **No desplegado**, **no fusionado en main**. No se tocó el trabajo pendiente de audio ni los originales.

Fallo reproducido sobre transcripción existente del maestro: la recomendación confundía «Hacía» con «hacia», vinculaba «tiempo» genérico a un reloj y sugería 3 B-rolls sobre 2 bloques. Filtro conservador exige evidencia literal no genérica o dos coincidencias literales para vídeos; cada recomendación conserva evidencia léxica y revisión humana, sin autoimportar medios. Después sobre el mismo maestro: 0 recomendaciones, mejor que insertar clips arbitrarios. Pruebas focalizadas 9/9 PASS, `npm run check` y git diff sin errores. Aún no hay identificación semántica profunda ni análisis visual del contenido. F7/F9 continúan abiertos, global oficial 48 %, coste 0€. Siguiente: publicar rama, integrar cuando se pruebe; completar revisión visual real del MP4 08 y construir elección narrativa de recursos.

---

## REPARACIÓN SFX CORTOS · 24/10/2026

Prueba con los whooshes privados reales descubre un fallo adicional de FFmpeg/loudnorm con entradas cortas: pad de 1 s producía salida muy atenuada (picos -14,06/-26,15 dBFS antes del gain). Pad de 3 s estabiliza el medidor/limitador (pico -1 dBFS), recortando después al número de muestras original antes de aplicar gain y retraso. No cambia tiempos ni prolonga eventos. Se fija además el layout estéreo explícito tras remuestreo.

Regresión nueva con transitorios sintéticos 0,36/0,864/1,601604 s: nivel audible, picos limitados y duración exacta PASS. Suite 298 pruebas primarias PASS más MP4 con audio/transiciones tardías bajo 1 GiB en runtime VPS PASS; 299 pruebas únicas cubiertas. Versiones 06/07 completas previas a esta corrección NO se consideran aceptación de sonido.

The Hex (Hex 09), de Steven Ruud / The Cynic Project, publicado por su autor como CC0: https://opengameart.org/content/the-hex . Fuente original 85.522.816 bytes conservada, SHA256 5147331643738a8e54e7ae554289b94d86cdb4c83651d54da90f7519cf7e79de. Asset de 70 s 55fc796a8b8062f55686ef690d724522d0d67f5393d72aade9c6c0d631c8dff6 importado como licensed. Original y procedencia guardados en la carpeta musical de Drive. Elección provisional, sin coste, sin aceptar compra/suscripción ni presentar un banco musical completo. La búsqueda en la carpeta musical preparada y SUNO no encontró pistas adicionales; no extrapolar esa ausencia a todo Drive porque el buscador general filtra formatos de audio.

Iteración 06 (fb3b2b60-c3b2-4657-9637-ff0ecbac1c08): MP4 completo 68,634 s, SHA256 2ebf63218637f01bfbb5df69d2091a68bf00df10c609cbf1140e3b7cd30e08a0, 27.440.731 bytes; mezcla -15,50 LUFS/-1,90 dBTP, voz 150 %, efectos 30 %, música 18 %, énfasis naranja/metal 145–160 %. Reproducción completa en navegador y frames reales revisados, sin aprobación creativa de Carlos. Guardada en Drive: https://drive.google.com/file/d/1v7odDTfB08YRbgkT26p_VmoGivPNP8Es/view . Iteración 07 prueba otra pista; nueva 08 pendiente para incorporar el arreglo de SFX cortos. B-roll continúa siendo una decisión editorial por afinar, no un cerebro entrenado. F6/F7/F9 abiertas, global 48 %.

---

## CORRECCIÓN ADICIONAL · Transiciones tardías y memoria · 24/10/2026

Iteración 05 del maestro (03ded122-67af-4877-8e7d-5c068897478a) creada desde Dar instrucciones y fallida por SIGKILL/OOM antes de emitir fotogramas. Las ramas split/trim de transiciones tardías forzaban lectura adelantada y colas de fotogramas 1080p. No contar esa versión como exportada ni aceptada.

Desenfoque y expansión radial ahora operan directamente sobre el flujo continuo, con pulso acotado de 400 ms y sin rama tardía. La fase radial se calcula una vez por fila para evitar trigonometría redundante por cada muestra/píxel. Se conserva el compositor y la voz; radialBurst documental no se modifica en este bloque. El nuevo módulo de niveles entra en ENGINE_HASH.

Prueba real en imagen del VPS/FFmpeg 5.1: MP4 20 s con transiciones a 6/16 s, límite AS 1 GiB y contenedor 1 GiB, PASS. Diferencias de imagen decodificada: desenfoque 4,07, radial 13,81, tras el efecto 0,28 (MAD RGB): efectos visibles y regreso a imagen limpia. Voz/música/SFX medidos en PCM decodificado. Regresión lógica 297/297 PASS. FFmpeg 8 del entorno primario presentó límites de dirección virtual/errores internos x264 con el patrón complejo; la prueba completa se valida en el runtime objetivo del VPS. Ningún original modificado.

Mezcla aislada de 05 antes del fallo visual: RMS -14,7 dBFS, pico -2,2 dBFS; música RMS -28,0 dBFS, SFX procedural pico -18,6 dBFS. Es una medición WAV del grafo, NO el MP4 final ni aceptación de escucha. Nueva versión completa pendiente tras esta reparación; global 48 %, F9 abierta.

---

## REVISIÓN DE CARLOS · Audio y énfasis DOPAMIN · 24/10/2026

Carlos observa que la versión 04 avanza, pero no percibe música/SFX/transiciones ni cambios suficientes de tamaño/color en captions. B-roll mejorable; no hay aceptación F9. Sus niveles solicitados: voz 150 %, efectos 30 %, música 16–20 % (se ensaya 18 %). Énfasis naranja fuego y metálico.

Diagnóstico real: voz normalizada RMS -16,2 dB; música aislada tras ducking RMS -36,8 dB; SFX procedural pico -37,8 dB. Los porcentajes aplicados a fuentes de niveles dispares y la receta sintetizada demasiado baja no garantizaban audibilidad. Los subtítulos corregidos manualmente perdían énfasis automático; los restantes usaban blanco y proporción 14/12 poco perceptible. Los tres eventos llamados transiciones eran destellos cálidos de 400 ms, no cambios de plano elaborados.

Corrección optativa: control de voz 0–200 %, nivelar música a referencia -10 LUFS y SFX a -16 LUFS ANTES de porcentajes; suavizar ducking; mantener originales y tiempos. Fuentes cortas se rellenan para el medidor y se recortan antes de retrasarlas. Valores por defecto anteriores y CALMA conservados. Énfasis explícito por palabra con naranja fuego/metal naranja y escala 1–1,6; control de tamaño y persistencia UI. Desenfoque/expansión radial existentes disponibles por tiempo y sustitución de transición sin duplicar. No reflejos metálicos 3D ni nuevo Director semántico.

QA: 297 pruebas lógicas/regresión PASS; MP4 real bajo 1 GiB en imagen VPS PASS, voz/música/SFX medidos en PCM decodificado. Sintaxis PASS. La prueba detectó y permitió corregir que voiceGain contaminaba el pase de vídeo. Nueva versión del Reel pendiente de generar y revisar; ninguna medición sustituye aceptación creativa. Global oficial 48 %, F6/F7/F9 abiertas.

La versión 04 ya pudo descargarse y guardarse en la carpeta de pruebas de Drive: https://drive.google.com/file/d/18VLI4AKxPX9zoHQNOPpaofpdv0lryRej/view . Conserva el rechazo parcial de audio/énfasis; NO presentarla como final aprobada.

---

## ITERACIÓN 04 TERMINADA · Revisión audiovisual pendiente · 23/10/2026 UTC

Trabajo cca3b1cf-2447-4cb8-a4af-df70c7cc51a9 terminado. MP4 H264/AAC 1080×1920/30 fps, 68,634 s (original 68,6491 s; diferencia 15 ms), 27.431.231 bytes. SHA256 9631b26edbf0dc1979d37aff84da0f12b1d8d9329e95d188d998c8c84987ae8a. Decodificación completa estricta PASS y exportación HTTP 200 con bytes/hash idénticos. Original conserva su SHA obligatorio.
Mezcla FINAL medida: -18,71 LUFS, -4,33 dBTP, LRA 2,40 LU. Son los valores input_i/input_tp del análisis del MP4; output_i/output_tp serían una renormalización hipotética, no el nivel del archivo entregado. Voz antes de mezcla: original -32,37 LUFS → -16,8 LUFS/-3 dBTP. Conserva la edición visual de iteración 03.
Abrir esta versión: https://editor.suesholistics.com/?project=cca3b1cf-2447-4cb8-a4af-df70c7cc51a9
Descarga MP4 privada (requiere sesión autorizada del editor): https://editor.suesholistics.com/api/jobs/cca3b1cf-2447-4cb8-a4af-df70c7cc51a9/media
Pendientes obligatorios: reproducción y escucha completas de esta versión en Work, evaluación frente a referencias y aprobación creativa de Carlos. No se declara aceptación audiovisual ni Fase 9 superada. Subida de MP4 03/04 a Drive bloqueada por desconexión del entorno principal; archivos conservados en editor/VPS. Informe y versión 02 sí están en Drive. Global oficial 48 %, sin porcentaje de fase inventado.


---

## PUBLICADO · Reparación DOPAMIN y mezcla de voz · 23/10/2026 UTC

Código y VPS: `1cf07c3e2ffd320fbbebf1d117c25c248299dca3`, rama documentada, sin merge a main. Flujo real en la web: Dar instrucciones → revisión de 35 operaciones → versión independiente → MP4 exportado y comprobado. Iteración 03: `95dd39c1-ea53-4c88-88f1-62b80fa3698d`, 68,6491 s, SHA256 `901c26f10b24002698f5cc05f35a2e39abc2f4ed3fcd707b6dd28baa486314d9`. La edición incorpora zooms narrativos, tarjetas, B-roll, overlay, transiciones, SFX y música; los recuentos no certifican calidad creativa.

La iteración 02 midió -33,3 LUFS/-13,2 dBTP: mezcla demasiado baja. No se promueve como candidata final. Se publica normalización del audio original en dos pases antes de música/SFX, con ducking adaptado y auditoría de loudness real. Iteración 04 `cca3b1cf-2447-4cb8-a4af-df70c7cc51a9` iniciada con una sola operación voice-level, conservando los ajustes anteriores; comprobación final pendiente al escribir este estado.

Render monolítico falló por OOM: separación vídeo/audio y decodificación estricta resuelven el fallo en MP4 completo. La UI conserva ajustes y recursos y recupera lecturas GET transitorias; las instrucciones se comprueban contra efectos compilados y se bloquean si faltan recursos. Encuadre manual revisado ligado al SHA, sin presentarlo como seguimiento facial/ocular.

Pruebas: 294 PASS en contenedor; única prueba dependiente de Git ejecutada separadamente en host 1/1 (binario ausente en imagen). Python despliegue 29/29. Incluye CALMA y prueba MP4 de voz baja normalizada con música/SFX bajo límite de memoria. Diagnóstico/despliegue OK. Whisper activo; memoria 1,25 GiB conservada. HTTPS 200 y API privada sin sesión 401. Respaldo `/opt/sues-video-setup/update-backup-20261023-231111-119180`, SHA256 `d5ff048f3af7eb8133a3274f1db5353cb12475c708131ebbf7da0bcf8f37c5f2`.

Original maestro conservado sin modificar/resubir. Iteración 02 en [Drive](https://drive.google.com/file/d/18DNjU2WEL5hGewtBD0RKXF2i9P2gkkZL/view), marcada como prueba. [Informe y comparación en carpeta de pruebas](https://docs.google.com/document/d/1YoBM1VbN9TpQvZXXtJjXDfvh5tUMbm9XM3Cr_3NYkOA/edit). Roadmap actualizado. Evidencia privada/VPS: `/opt/sues-video-setup/dopamin-qa-20261024`.

**Bloqueo real:** el entorno principal de Work se desconectó: navegador y archivos locales no disponibles. Drive rechaza nuevas subidas con “no primary turn environment is available”. Continúa validación técnica en VPS; reproducción/escucha final, exportación de últimas versiones a Drive y aprobación creativa de Carlos pendientes. Global oficial **48 %**, F6/F7/F9 abiertas. No se declara criterio V1 ni Fase 9 superados.

---

## EN DESARROLLO · Reparación DOPAMIN real · 24/10/2026

Reproducida causa de captions-only sobre trabajo cb62a001: sin candidatos léxicos ni visión, sin pista musical asignada y SFX dependientes de eventos inexistentes. Preflight de instrucciones ahora comprueba efectos compilados; encuadre manual ligado al original y zooms explícitos incorporados sin modelos ni costes nuevos. Primera regresión local 290/290. Aún sin despliegue de este bloque ni candidato audiovisual validado. Ver docs/SUES_DOPAMIN_REPAIR_20261024.md. Oficial global 48 %, F6/F7/F9 abiertas.

---

## PUBLICADO · Editor vertical DOPAMIN, instrucciones y streaming ágil · 23/10/2026

**PRODUCCIÓN VPS confirmada:** Git SHA `a9219413ed2054130a4d18b4d66b2921f39f5e68` (versión anterior `f8bc446d` conservada). Proyecto existente, rama `feat/library-ambient-overlays-mastering-20261021`; NO merge a main. Backup previo a actualización verificado en `/opt/sues-video-setup/update-backup-20261023-064607-109940/editor-state.tar`, SHA256 `708a5bc1e40585e5014c8708a9e34cec443ce3d737e074b616a81ec5895e6f99`. Deploy mediante `scripts/deploy/update_service.py`, diagnóstico PASS, cola inactiva, Whisper activo y HTTPS 200 tras la copia.

**FRONTEND:** subir original → plantilla CALMA o DOPAMIN exclusiva y bien identificada → `Dar instrucciones` habilitado (motor compatible existente) / `Edición automática · próximamente` desactivado (Director IA completo no desarrollado). Vista vertical real 9:16, 46 % de columna en desktop, responsive móvil; overlay `EDITANDO VÍDEO` durante cola/render/publicación, `VÍDEO ORIGINAL` hasta tener edición y `VÍDEO EDITADO` con previsualización y exportación cuando DONE. Service Worker shell v19. `preload=auto` y cache segura de hash SHA256 de medios subidos por firma dev/inode/tamaño/mtimeNs/ctimeNs: validación al primer Range y tras cualquier cambio de archivo.

**PRUEBAS:** 11/11 focalizadas, 284/286 Docker y 2/2 de Git en host, `node scripts/check.mjs` PASS, `git diff --check` PASS. Postdeploy autenticado: HTML app.js studio.css sw.js v19 HTTP 200 con identificadores correctos, /health /jobs /assets /library/capacity /library/search /uploads HTTP 200, sin sesión las rutas privadas siguen 401. HTTP Range original subido existente de 34.175.827 bytes: tres solicitudes 206 de 65.536 bytes, tiempos desde VPS de 0,036/0,003/0,002 s. No se borraron ni cambiaron proyectos originales. No afirmar desaparición total de buffering en Android, solo causa probable optimizada y endpoint verificado.

**LÍMITES:** no se ha hecho aún captura y revisión visual en navegador móvil ni aprobación de un vídeo real DOPAMIN, y la ruta de instrucciones sigue aplicando órdenes limitadas (no cine completo). F7 Director IA y F9 aceptación V1 pendientes, porcentaje oficial global 48 % sin incremento. Sin nuevos costes. [QA frontend](docs/FRONTEND_QA_20261023.md).

**Siguiente acción exacta:** validar visualmente interfaz 9:16 y flujo en navegador Android autorizado, tras satisfacción del usuario probar un Reel real, revisar calidad narrativa, safe zones, captions, recursos, audio y aceptar Fase 9. No pedirle probar la interfaz anterior.

---

## FRONTEND · Plantilla única + instrucciones + preview 9:16 · 23/10/2026

Se ha corregido el flujo **subir vídeo → elegir CALMA/DOPAMIN → Dar instrucciones**, manteniendo «Edición automática» desactivada hasta construir el Director IA. Plantilla activa visible y persistente, reproductor de proporciones 9:16 (~46 % ancho estudio escritorio, responsive móvil), estados «VÍDEO ORIGINAL», «EDITANDO VÍDEO» y «VÍDEO EDITADO», previsualización/exportación después del render. La ruta de «Dar instrucciones» conserva el intérprete limitado existente; no simular un Director autónomo ni prometer reproducción cinematográfica 100 %.

Se ha cambiado preload de vídeos a auto y optimizado `VideoIntake.media()`: primera lectura valida SHA256 y peticiones HTTP Range sucesivas reutilizan firma segura mientras dev/inode/size/mtimeNs/ctimeNs permanezcan invariables; alteraciones vuelven a verificar integridad. El Service Worker usa caché shell v19 sin guardar medios sensibles.

QA de rama: 11/11 focalizados PASS, 2/2 tests Git deployment en host PASS, suite Docker 284/286 PASS (dos fallos por falta de ejecución de Git dentro del contenedor, ambos pasan en host). `node scripts/check.mjs`, `node --check web/app.js`, `git diff --check` PASS. No se ha medido todavía reproducción real en Android; no afirmar que los cortes se han resuelto al 100 % ni F9 completada. Documento `docs/FRONTEND_QA_20261023.md`.

Siguiente acción: registrar GitHub SHA, `update_service.py --diagnose`, backup/rollback, deploy controlado y verificación autenticada de CSS/HTML/JS, HTTP Range, fuentes privadas, Whisper y render sintético; solo entonces indicar producción actualizada. Porcentajes oficiales sin cambio: global 48 %.

---

## RESOLUCIÓN F6 · Biblioteca reparada y release desplegado · 23/10/2026

**Producción verificada:** `f8bc446dc21e1a2718708447d4ffe2caec1d8ebf` instalado mediante `scripts/deploy/update_service.py` (no equivale a merge en `main`). Servidor srv1841004, HTTPS 200, Whisper activo. `/api/health` y `/api/jobs` 200 autenticados; cola 0 renderizando y 0 en espera antes del deploy.

**Incidencia #8 resuelta:** Desktop Commander root restauró la propiedad de entradas root:root de las carpetas privadas `editor/jobs/assets` y `editor/jobs/library` a UID:GID 1000:1000 sin cambiar modos ni hacer públicos los archivos. Se verificó previamente backup completo y hash SHA256 `68f16be2c4e18639c527e604081aab3d8809bd069b81f1da3c3ebe5732ca0310`. El preflight de lectura UID1000 comprobó 62 entradas assets y 9 índice, bloqueadas **0/0**, `ready:true`, sin modificaciones adicionales. Las rutas autenticadas `/api/assets`, `/api/library/capacity`, `/api/resource-catalog` y `/api/library/search` devuelven HTTP **200**; 20 medios instalados, capacidad 128 / 2 GiB, búsqueda devuelve sugerencias sin aprobación automática; `GET /api/jobs/:id/library-cues` HTTP 200 con `approvedToAutoPublish:false`. Sin cookie válida APIs privadas devuelven **401**. HEAD de media privado autenticado 200.

**Nuevo respaldo y rollback:** `/opt/sues-video-setup/update-backup-20261023-052537-102969/editor-state.tar` validado SHA256 `a8d2d17c30f251eddb949cd619f21feb0a02776317dbfd67b6b2886447602688`; release anterior conservado por actualizador.

**Prueba real de render, sintética (no aceptación F9):** `scripts/templates/smoke_local_preview.mjs` en Docker aislado, salida MP4 12s y `result.json` en `/opt/sues-video-setup/library-qa/smoke-deploy-20261023/`, PASS. B-roll visual rojo solo en 3–6s, azul antes/después; voz de 440Hz preservada y tono B-roll de 1700Hz omitido. Ratio 3,2333e-7. No se editaron proyectos reales del usuario. Suite de rama anterior 282/284 PASS en Docker (dos pruebas Git 2/2 en host). La aceptación estética de vídeo DOPAMIN y las fases F7/F9 siguen abiertas. Porcentajes oficiales sin variación: global 48 %, no inventar avance.

**Siguiente acción:** QA con vídeo propio de Carlos en flujo completo (subida, análisis, propuesta, retoque, preview, MP4), validar seguridad visual de captions/ojos/mascaras, aumentar contenido aprobado de biblioteca por lotes con licencia y pasar aceptación F9. No hay gasto nuevo.

---

## F6/F7 · Director con caché privada, UI de revisión y preflight preventivo · 22/10/2026

Desarrollo aislado sin cambios de producción: el Director recorre la transcripción con timestamps y consulta el catálogo de 24 entradas (20 medios/4 motions) y 309 índices de Drive con **un solo parseo por petición** en lugar de repetir lectura por frase. Sugerencias exclusivamente de vídeos, imágenes y overlays, nunca SFX, audio, motions nativos ni fuentes remotas; siempre `needsHumanReview:true` y sin autoinserción. En la interfaz Edición automática se agregó panel desplegable de sugerencias para la versión seleccionada; no altera el proyecto hasta que exista flujo de revisión/aplicación autorizado.

Preflight read-only `library_access_preflight.py` integrado en `update_service.py` antes de descarga/parada del contenedor e incluso en comprobación idempotente; detecta si el UID1000 no puede leer bibliotecas. En VPS real verificó 21 entradas de medios + 9 del índice sin acceso, **30/71**. La reparación sigue bloqueada por la conexión; no se ha realizado ni intentado eludir. Tests focalizados de preflight/caché/cues/HTTP/workflow **8/8 PASS**; suite integral de esta rama en Docker **282/284 PASS**, dos casos de Git fallan solo en Docker por imposibilidad de ejecutar el binario temporal y pasan **2/2 en VPS anfitrión**; `node scripts/check.mjs`, Python compile y `git diff --check` PASS. No afirmar 284/284 en un único contenedor. Guía `docs/SUES_PRIVATE_LIBRARY_ACCESS_PREFLIGHT_20261022.md`.

Estado de producción permanece `120ffb059d025f0318b2cabbff98a0242822a185`, HTTPS 200, Whisper activo, backup SHA256 verificado y rollback disponible. Rama de código actualizada localmente hasta revisión/publicación; último remoto antes de este bloque `9c91909363c6c7f85a435bc0e473766a9f0388bb`. F6/F7/F9 abiertas, global oficial 48 %, sin costes nuevos. Próxima acción: desbloqueo autorizado de permisos sin cambiar confidencialidad, QA de endpoints autenticados, despliegue reversible cuando los controles permitan y prueba creativa vertical.

---

## SEGURIDAD · preflight UID/GID biblioteca + filtro de sugerencias · 22/10/2026

Se añadió auditoría no destructiva de permisos `scripts/deploy/library_access_preflight.py` para que `scripts/deploy/update_service.py` aborte **antes de descargar/reiniciar** si el UID1000 no puede leer medios e índices. Sobre la biblioteca privada actual detectó **62 entradas de assets con 21 bloqueadas y 9 entradas de índice con 9 bloqueadas**, total 30 de 71; no se tocó ninguno. Tests aislados 3/3 PASS para usuario propio/ajeno, bloqueo de lectura, enlace simbólico y sugerencias por tipo. Director ya no confunde `native-motion` con B-roll: solo `video`, `overlay` o `image`. Documentación en `docs/SUES_PRIVATE_LIBRARY_ACCESS_PREFLIGHT_20261022.md`. La corrección real de propiedad continúa bloqueada por controles de seguridad de la conexión; no se ha sorteado ni aplicado. Bloqueo mantiene API de biblioteca no funcional hasta intervención autorizada. Cambio de código solo en desarrollo, pendiente de publicación/regresión; producción sigue `120ffb059d` intacta. F6/F7/F9 sin aceptación; global oficial 48 %.

---

## CIERRE PROVISIONAL · PUBLICACIÓN Y BLOQUEO OPERATIVO · 22/10/2026

GitHub rama `feat/library-ambient-overlays-mastering-20261021` publica **`61b08b416a229f3449f7b0fe3880998161a12009`**, incluyendo el Director de sugerencias no automáticas (commit intermedio 7edd62a) y el análisis cuantitativo DOPAMIN (61b08b). La rama no está fusionada con main. Producción sigue en **`120ffb059d025f0318b2cabbff98a0242822a185`**, comprobado en el VPS, no en 61b08b. Sin nuevo despliegue por bloqueo en los permisos de biblioteca.

Suite integral más reciente: 281 casos en Docker, 279 PASS, 2 fallos por binario Git inaccesible en ese contenedor; 2/2 tests Git en host VPS PASS. Verificaciones específicas DOPAMIN, Director y ELEMENTS 15/15 PASS; `scripts/check.mjs` PASS. Informe de referencia `docs/SUES_DOPAMIN_MEASURED_20261022.md` guardado también en Drive canónico (IDs de documentación en Roadmap).

BLOQUEO REAL: APIs de biblioteca autenticadas no disponibles por propiedad root de archivos privados con modo 0600 y directorio de índice 0700, no accesibles al proceso UID1000. Intento de corregir los metadatos de propiedad bloqueado por controles remotos; sin reintento por otro método. Se necesita ajuste autorizado limitado a esa biblioteca (sin permisos públicos) y QA HTTP con sesión. Mientras tanto código de recomendaciones todavía no desplegado y F6/F7/F9 abiertas. Global oficial 48 %, porcentajes no alterados. Próxima acción exacta: levantar bloqueo operativo de permisos, luego revalidar APIs, biblioteca, jobs y primer MP4 vertical; hacer QA de Director, overlays y DOPAMIN.

---

## REFERENCE QA · DOPAMIN cuantificado · 22/10/2026

Fuente privada original en Drive `1nf9lPujkKSjIrcLTQEIh6Dvi0reViPAP`. Mediciones FFmpeg sobre 55,912604s 1080×1920/29,97fps: detector de grandes cambios visuales a umbrales scene 0,20/0,32/0,45 = 45/25/13 eventos, equivalente 48,3/26,8/14,0 candidatos por minuto; NO se equiparan a cortes reales por presencia de animaciones, flashes y overlays. Muestreo HSV 56 cuadros (1 fps): mediana de píxeles de rojo saturado 27,53 %, rojo ≥15 % en 35/56 cuadros, mediana píxeles oscuros 60,34 %. Métodos y limitaciones en `docs/SUES_DOPAMIN_MEASURED_20261022.md` y `examples/references/dopamin-20261022.measured.json`. Copia privada en Drive canónico de las mismas fichas. Código DOPAMIN `visualProfile` referencia nuevo ID complementario sin sustituir Keanu, sin alterar frecuencias ni disparar efectos por tiempo. Tests focalizados de perfiles/Director/ELEMENTS 15/15 PASS. NO es aceptación estética F9 ni cortes minutados humanos. Esta medición y metadatos todavía NO desplegados; se suman a desarrollo, sin incremento porcentual oficial.

---

## BLOQUE 22/10 · Director con sugerencias narrativas; bloqueo de permisos en biblioteca desplegada

Producción ya actualizada a commit remoto `120ffb059d025f0318b2cabbff98a0242822a185`, rama `feat/library-ambient-overlays-mastering-20261021`, HTTPS 200, Whisper active, backup íntegro verificado `update-backup-20261022-205749-81951` SHA256 `68f16be2c4e18639c527e604081aab3d8809bd069b81f1da3c3ebe5732ca0310`. Suite 276/278 PASS en Docker, otros 2/2 tests de git PASS en host. Fuente publicada y árbol idéntico al candidato local.

IMPORTANTE: post-deploy la API autenticada /api/health y /api/jobs responde 200 y cola sin trabajos, pero /api/assets, /api/resource-catalog y /api/library/capacity 400, /api/library/search 503. Causa confirmada: archivos privados de assets/library con propietario root y modo 0600, directorio library root 0700, no accesibles por runtime uid1000. Control de la conexión BLOQUEÓ la reparación; no se sorteó. No confirmar que biblioteca está disponible operativamente hasta ajustar permisos mediante operación autorizada y repetir QA. Se conservan originales y backup.

Nueva rama local de desarrollo sobre release: `src/director-library-cues.js` y GET autenticado `/api/jobs/:id/library-cues`, agrupación de palabras reales/timestamps + consultas a la biblioteca instalada, recomendaciones para revisión y jamás inserción automática ni descarga de enlaces privados. Tests específicos 2/2 PASS. No desplegado ni publicado aún. Documento técnico: `docs/SUES_DIRECTOR_LIBRARY_CUES_20261022.md`.

Próxima acción exacta: resolver mediante procedimiento autorizado el permiso UID/GID de biblioteca de producción y validar APIs privadas; luego publicación/pruebas y despliegue de la consulta narrativa del Director. No subir porcentajes oficiales hasta aceptación de F6/F7/F9.

---

## CONTINUIDAD · DOPAMIN + biblioteca escalable (desarrollo) · 22/10/2026

FASE 6/10 · Biblioteca/motor por capas · ABIERTA. Progreso de fase/global: sin modificar porcentajes oficiales por pruebas todavía no integradas en producción.

Referencia DOPAMIN 100 % nueva: vídeo autorizado como referencia visual por Carlos, `VID_20261022_101557_201.mp4`, 55,91 s, 1080×1920. Original privado y manifiesto depositados en carpeta original Google Drive `01_REFERENCIAS · ADN DE EDICIÓN` (ID `147twZ2YKpU1-ZHlVgp_MNLa3kPM18KH9`); original ID `1nf9lPujkKSjIrcLTQEIh6Dvi0reViPAP`. No se usa como recurso de render; Keanu mantiene su papel de motor visual maestro. Documentación: `docs/SUES_DOPAMIN_REFERENCE_20261022.md`, `examples/references/dopamin-20261022.dna.json`.

En el worktree existente `feat/library-ambient-overlays-mastering-20261021` se preparó una búsqueda semántica autenticada (`GET /api/library/search`), que consulta 24 referencias oficiales y 309 fuentes históricas sin exponer enlaces privados, sin autoaprobación ni descargas. Primer commit **local** `b3d325506a30ed4a5d67bdbc782cf5908b28c746`.

Continuación en desarrollo: cuota MediaLibrary **128 recursos / 2 GiB agregado** con límite individual 40 MiB intacto, endpoint de capacidad autenticado `GET /api/library/capacity` y tests de cantidad, bytes, deduplicación, acceso y parámetros. **La producción todavía tiene 24 plazas y 20 medios instalados**. Antes de esta ampliación: nuevos tests 3/3 PASS, suite host 267 PASS / 8 fallos por FFmpeg no instalado / 1 SKIP de 276; revalidación real FFmpeg focalizada en Docker 19/19 PASS. Con cuota: tests focalizados 8/8 PASS; `scripts/check.mjs` y diff --check PASS. Ver `docs/SUES_LIBRARY_CAPACITY_20261022.md`.

No hay merge, publicación remota ni despliegue nuevo; producción vigente `56b686ff3bc284431528f2612219115632d4670a`, HTTPS 200 y Whisper activo. Próximo hito: publicación GitHub autorizada con verificación del árbol remoto, regresión integral con FFmpeg, backup/rollback y posible despliegue, después integración del buscador al Director IA y QA creativa con Reel propio. No hay gastos nuevos.

---

## FASE 6 · PRIMEROS DOS MEDIOS COMPRADOS RECUPERADOS + CAPAS Y MARGEN AUDIO · 21/10/2026

**RECURSOS REALMENTE INCORPORADOS EN EL VPS PRIVADO**: 1 B-roll de reloj comprado (`clock (1).mp4`, 8.938.314 bytes; SHA256 `8f2cd474490e0b22b9cbb9aa3701ac0676c532c5e77c4a67f18c696113998c32`, 19.6s, 1920×1080), 1 overlay de chispas doradas compradas (`Sparks Pack 28.mp4`, 883.096 bytes; SHA256 `4d893b5a7b857886a678dc221ed99e04af4dd1680b0c1e35004ba0730bee3fe1`, 1.434s, 1920×1080). Derechos de uso privado declarados por Carlos, sin redistribución de archivos brutos a terceros. Fichas V2 en almacenamiento privado con `lifecycle: integrated`, `approvedForProduction:false` y `rightsStatus:unverified` por falta de revisión del alcance del contrato. Preservados 13 sonidos anteriores, 4 motions y 309 referencias a Drive; catálogo operativo total 19 registros (13 SFX, 4 motions, 1 vídeo, 1 overlay).

Un tercer archivo de Light Leaks azul se RECUPERÓ Y INSPECCIONÓ en zona de QA pero aún NO entró en biblioteca operativa. Ningún otro archivo de ~18 GB transferido. Orígenes comprados en Drive de Terapias, originales intactos; SHA en destino comprobados. Backup previo de SFX/metadatos `/opt/sues-video-setup/library-backups/20261021-asset-before-real/assets-before-real.tar` 2.2MB, SHA256 `990afe03b916f4514d782502931a5f52be92e713d1914fd38395b5f5da78da3f`. Copia anterior de catálogo también guardada.

**MP4 REAL CON B-ROLL COMPRADO**: QA de 13s con voz original y cuatro grupos de captions, reloj insertado 5–8s, whoosh existente a 4.75s, eco 1.1–3.1s y TV 8.6–10.5s, decodificación final PASS en 1080×1920. **MP4 CON CAPA DE CHISPAS**: se exportó misma fuente con chispas compradas 9.15–10.4s (compositadas en mitad inferior con intensidad .22), SFX, eco y TV. Auditoría completa de salida PASS, fuentes con hash verificado. **Inspección visual detectó franjas negras de fuente horizontal**, de modo que la colocación del overlay no cumple aún nivel creativo; no confundir composición técnica con aceptación ni rotoscopia.

**MARGEN MASTERING QA**: nueva opción de margen final `masteringEnabled` (por defecto falso hasta revisión creativa), probada sobre MP4 real completo. EBU R128 True Peak/LUFS medido: antes −15.7 LUFS / −0.1 dBTP, después −17.5 LUFS / **−1.7 dBTP**. Correcta decodificación, voz/subtítulos conservados. No equivale a mastering dos pasadas ni aceptación auditiva humana.

**RAMA DE CÓDIGO EN DESARROLLO**, aún NO desplegada: `feat/library-ambient-overlays-mastering-20261021`, hija de los presets ya publicados. `overlayEvents` limita dos clips, 0.4–2.5s, opacidad/intensidad .05–.35, filtro de fondo negro y restricción a mitad inferior, combinada con B-roll, SFX, voz y captions existentes. Implementación de plan Gemini, recurso privado por SHA256, backup portable, prueba de render y metadatos narrativos por emoción ofrecidos a Gemini. Revisión humana imprescindible para sujetos, ojos y safe zones. `masteringEnabled` es opt-in para evitar cambiar versiones anteriores. Tests focalizados 13/13 PASS. Suite general 272/273 PASS en contenedor, caso Git `safe.directory` necesita ejecución en host; prueba host 2/2 PASS; `scripts/check.mjs` PASS. Detalle técnico `docs/SUES_REAL_PURCHASED_LIBRARY_QA_20261021.md`.

**Producción aún en** `56b686ff3bc284431528f2612219115632d4670a` hasta despliegue posterior. Próximo hito: verificar GitHub y desplegar nueva rama solo con backup íntegro/rollback y Whisper en reposo; luego QA con vídeos verticales reales y oclusión. Fase 6, F9 y V1 siguen abiertos, porcentajes sin cambiar. Gastos nuevos 0€.

---

## RELEASE VERIFICADA · FX de voz en producción · 21/10/2026

El bloque de presets que aparece como «desarrollo» más abajo **YA FUE DESPLEGADO** en VPS Hostinger. Commit exacto instalado y comprobado en el contenedor: `56b686ff3bc284431528f2612219115632d4670a`, rama `feat/cinematic-voice-presets-20261021`, sin merge a rama oficial. HTTPS 200; rutas `/api/assets`, `/api/resource-catalog` y `/api/jobs` responden 401 SIN sesión; Whisper ASR active; 13 SFX originales y 309 fuentes de Drive indexadas se conservan.

Auditoría: exportación MP4 previa aislada con B-roll sintético, dos efectos de voz, 4 captions, audio presente y fullDecode PASS; suite de 268 tests, 267/268 en Docker con único caso Git ausente, prueba Git 2/2 en VPS. `check.mjs` PASS. El audio mantiene volumen medio de referencia (-20.8 dB baseline versus -20.7 dB con FX), pero el true peak/masterización y la aceptación estética auditiva siguen pendientes; picos 0.0dB no son un máster final apto para publicación profesional.

Despliegue por `scripts/deploy/update_service.py`: diagnóstico previo PASS, cola inactiva, Whisper sin transcripciones activas pausado únicamente durante la copia y reactivado; copia integral de estado 352 archivos verificados, SHA256 `f9dae667a11701408edaed6b1f22ec9abeb710e25566e21aa66af20d6aa1f194`, ruta `/opt/sues-video-setup/update-backup-20261021-215916-56757`; contenedor anterior conservado y rollback disponible. No se tocó la cuenta de terceros, Creator Club, biblioteca comprada ni configuraciones ajenas al editor. Gastos nuevos 0€.

Documentos: `docs/SUES_VOICE_PRESETS_V1_20261021.md`, Roadmap Maestro https://docs.google.com/document/d/1OUJyWN4Hs580-C6EEyiyBy_lSSWzQwe8vT62eg5cKPQ/edit y Biblioteca Maestra https://docs.google.com/document/d/1EFK4TtTmi3ToWKfl5qGQC7TvEmCL4zIWuR0apdRotAA/edit. Próxima acción exacta: incorporar por sesión autorizada un B-roll real adquirido, ejecutar Gemini plan con recursos reales y presets, revisar muestras al oído y picos/volumen, después añadir lights/overlays por capas. Fase 6/9/V1 todavía no cerrada, porcentaje no actualizado.

---

## FASE 6 · FX de voz cinematográficos implementados y probados · 21/10/2026

**Desarrollo no desplegado aún** · rama `feat/cinematic-voice-presets-20261021`. Dos presets que se insertan por instrucciones de Gemini en intervalos precisos: `cinematic-echo` y `vintage-tv` (voz de televisión antigua con ruido procedimental separado); el audio original y subtítulos mantienen sus tiempos. Las reglas limitan 4 eventos de 0,7–6 s, intensidad 0,1–0,85, con 150 ms entre efectos y entrada/salida suavizadas. Sin suscripciones, recursos externos ni nueva aplicación. Archivo técnico: `docs/SUES_VOICE_PRESETS_V1_20261021.md`.

**Pruebas**: 4 nuevas pruebas específicas, 14/14 conjunto focalizado PASS. Regresión completa de 268 casos: 267/268 PASS dentro del contenedor FFmpeg, única prueba que necesita Git fuera de imagen pasó 2/2 en host VPS. `node scripts/check.mjs` y `git diff --check` PASAN. MP4 de prueba real con voz y B-roll sintético, eco 1,1–3,1 s, TV 8,6–10,5 s, H264 1080×1920/30fps, duración 12,966667 s, 4 grupos de captions, audioPresent true y fullDecode PASS. No es demo de calidad cinematográfica y no implica creatividad aceptada.

**Riesgo pendiente**: picos medidos 0,0 dB en salida de QA con FX y en baseline. Pendiente margen True Peak/masterización y escucha humana. Los 309 recursos antiguos siguen indexados, no importados; los 13 SFX existentes siguen preservados. Versión realmente publicada antes de este bloque `a5430f21b7d44c0e814a621e36d8f30eefd4ab38`. Próximo hito: preflight backup y despliegue seguro si corresponde, luego importar B-roll comprado y ensayo en app pública. No cambiar porcentaje F6/F9/V1 sin roadmap.

---

## Despliegue real de biblioteca audiovisual · 21/10/2026

**Producción VERIFICADA, actualización posterior a los bloques de desarrollo que figuran debajo.** Código actualmente instalado en Hostinger srv1841004: commit `a5430f21b7d44c0e814a621e36d8f30eefd4ab38`, procedente de rama `feat/library-video-assets-20261021` sin merge a rama oficial. HTTPS 200; contenedor activo; 13 SFX preservados; inventario privado 17 registros (13 SFX + 4 motions) y 309 referencias remotas; Whisper ASR activo.

Pruebas previas: 263/264 suite en contenedor sin Git, caso Git pasa 2/2 en VPS, `node scripts/check.mjs` PASS. MP4 QA aislado real (vídeo de entrada 12.98s con audio, clip sintético B-roll 5–8s, salida 1080x1920 30fps con 4 subtítulos y voz original, fullDecode PASS). Código fuente y pruebas del compositor reproducibles en esta rama.

**Rollback/backup**: primer intento se anuló automáticamente al cambiar el heartbeat `editor/jobs/uploads/asr/worker.json` de Whisper durante la copia. Contenedor antiguo se recuperó y HTTPS volvió a 200. Tras comprobar que ASR no tenía tareas activas, se pausó temporalmente `sues-editor-whisper.service`; segundo despliegue aprobó copia integral de 352 archivos, SHA256 `ebace3c0a00848d488227403a11e705b611e8b226ffd57261ed9290fa43bf92f`, respaldo `/opt/sues-video-setup/update-backup-20261021-201257-53492`. Servicio Whisper reiniciado y confirmado activo. Contenedor anterior conservado. Backup verificado del estado NO significa que todos los recursos externos de Drive estén copiados.

**Límite pendiente**: no se importó todavía en producción el paquete `Shape 08.mp4`: el intento de automatizar el alta por API privada fue bloqueado por los controles de conexión y no se intentó saltarlos. La funcionalidad de alta está desplegada para usuarios autenticados, pero la biblioteca de 309 archivos comprados continúa como catálogo remoto/indexado. El vídeo QA es sintético, no uno de los archivos comprados. No dar por terminada calidad cinematográfica de V1, F6/F9 abiertas, porcentajes sin cambio.

**Siguiente acción**: usar el panel web autenticado/Work para importar unos pocos recursos reales autorizados, clasificar en castellano y probar un MP4 con B-roll comprado+voz+subtítulos+SFX. Después overlays por capas, efectos de voz y selección semántica IA. Coste de servicios y suscripciones nuevos: cero.

---

## Biblioteca: Gemini puede insertar B-roll en un MP4 de QA · 21/10/2026

**Rama de trabajo**: `feat/library-video-assets-20261021` basada en producción `73d673b`; **NO mergeada NI desplegada**. El cambio previo de importación de recursos ahora conecta un tipo nuevo `videoEvents` con el compositor `selectedMedia` existente. Gemini puede incluir `{type:"broll",resourceId:"<sha256>",start:5,end:8,reason:"..."}`; la revisión comprueba ID contra biblioteca privada y reglas de estilo. Se conserva la voz original y los subtítulos al montar el plano completo; hasta tres clips, máximo 40% de metraje, proteger apertura/cierre, validación de duraciones y separación. No se infiere que los recursos sean visualmente pertinentes ni que haya selección LLM autónoma.

**Evidencia MP4**: fuente real con audio del propio editor, 12.979956 s; B-roll SINTÉTICO de QA insertado 5–8 s, duración fuente 4.2s, SHA256 `fa3e5b064fc4909a5e9af38214ecfe524a276b669f3539be61bcbc02222a988a`; exportado `/opt/sues-video-setup/library-qa/20261021/broll-real-export-test.mp4` (solo prueba interna). MP4 H.264 1080x1920 30fps, duración 12.966667 s, audio presente, 4 grupos de subtítulos, vídeo original preservado, decodificación completa PASS, SHA256 de salida `5b02d01735fec1d0e43e2f8df493d938776c6ae1c86afb9f20f079c375e3c533`. El vídeo sintético NO demuestra calidad cinematográfica ni sustituye la Fase 9.

**Pruebas**: cuatro nuevos casos `tests/manual-broll-integration.test.js` PASS (límites B-roll, plan Gemini→línea de tiempo, backup portable y REST autenticado/versionado). Regresión global en contenedor QA: 263/264 PASS, fallo único de Git ausente dentro de contenedor; test específico en VPS anfitrión 2/2 PASS. `node scripts/check.mjs` y `git diff --check` OK. No efectos en producción, no gastos. Copias de seguridad existentes de metadatos preservadas. `docs/SUES_LIBRARY_VIDEO_INTAKE_20261021.md` contiene procedimiento y limitaciones.

**Próximo hito**: incorporar un B-roll REAL comprado mediante copia autorizada, confirmar frame/safe zones y mezcla con voz/SFX en exportación, diseñar overlays avanzados sobre sujeto sin invadir cara; verificar copia completa y rollback, después fusionar y desplegar. 309 ficheros de Drive siguen indexados sin copia masiva; 13 SFX actuales intactos. F6/F9/V1 abiertas y porcentajes sin modificación.

---

## Biblioteca privada · video y overlays · candidato no desplegado · 21/10/2026

Rama GitHub `feat/library-video-assets-20261021`, primer commit remoto `8bd46d8ece5611c049371231c43c540a0add547b`, árbol `a03cfec89beea5dbf0f2bfb2bbee38e0417423fc`. Base inalterada `73d673bf7c67079ee6900916f2e0f12841cf5ab7` = producción previa confirmada; ESTA RAMA NO ESTÁ DESPLEGADA.

Se amplía, sin sustituir, `src/media-library.js` a `video` y `overlay` privados MP4/MOV, 0,2–90 segundos, 40 MiB/archivo, códecs permitidos y FFprobe sin URLs externas, límite de cantidad anterior conservado. Continúan hash, almacenamiento seguro, autentificación/rangos y metadatos V2 sin aprobar automáticamente. Se habilita la previsualización/ingesta en UI con aviso «pendiente de incorporar al montaje». No existen todavía nuevas operaciones de vídeo en planes externos ni inserción desde biblioteca en render.

Evidencias reales: `Shape 08.mp4` de cuenta Terapias, 173536 bytes y SHA256 `dc1b3f104c1a6292fcf7aba6a5c958c931a14e0e3eb1e7e35ab3ef255c9d31fb` se probó localmente, 1920×1080/24fps/1,125s; lleva pista de código de tiempo `tmcd` y fue permitida mediante regla específica. No hay importación de esa muestra a producción. 13 SFX antiguos y cuatro motions intactos; catálogo VPS privado `official-library-v1.json` (17 recursos operativos y 309 archivos externos referenciados por colecciones).

Pruebas: 8/8 focalizadas PASS; test completo 259/260 en contenedor aislado con RAM temporal suficiente. El único fallo corresponde a prueba de Git `safe.directory`, ya que la imagen de test carece de Git; esa prueba y la de despliegue pasan 2/2 en host VPS, con `node scripts/check.mjs` PASS. Total de 260 casos acreditados entre entornos, NO afirmar 260/260 en un único contenedor. Sin despliegue, modificación de trabajos, compra, IA externa ni nuevas suscripciones. Backup previo de metadatos: `/opt/sues-video-setup/library-backups/20261021-2028/asset-records-and-v2-metadata.tar` SHA256 `9a432b353237a6d14fd24e9f52eb5beac3985401f05667e96495a2ba86703b90`; no es backup integral de medios.

Documentación: `docs/SUES_LIBRARY_VIDEO_INTAKE_20261021.md`. Google Drive índice maestro: https://docs.google.com/document/d/1EFK4TtTmi3ToWKfl5qGQC7TvEmCL4zIWuR0apdRotAA/edit . Enlaces a 309 piezas compradas/documentadas, pero todavía no todas accesibles en motor.

Siguiente acción exacta: vincular clips `video` del catálogo al contrato de `selectedMedia` (B-roll que el renderer YA sabe componer cuando existe vínculo verificado), añadir tiempos/selección compatibles con seguridad y F9, recuperar pequeños lotes vía transferencia autorizada, probar una voz real + B-roll + subtítulos + SFX en MP4, respaldar/deplegar solo tras aceptación técnica completa. F6/F9/V1 continúan abiertas; NO se actualiza porcentaje.

---

## Flujo desplegado y dos comparativas reales · 21/10/2026

Instalado 086a9aae75af01c7919774aaaab0fb00d1c3ec8e (árbol e21feaf79129888aebf1b245aff1403b6d45c7ae).
Despliegue SUCCESS, HTTPS200/API401, Whisper activo,285 archivos previos sin bajas;
sólo cambia heartbeat. Backup verificado update-backup-20261021-123230-36270,
SHA256 707081336a85e328757280ba8f579a6cb70cfa18b328c13e80f7352c9cd98f23.
Se conservan6trabajos/13SFX y se añaden2versiones por encargo para comparar.
13fichas V2 creadas sin alterar medios ni registros anteriores; repetición idempotente,
ninguna aprobación ni alias asignado.14aliases siguen unavailable.

CALMA9c42517b y DINÁMICA6bb280d8: mismo bruto38.31s, DONE, voz/padre intactos,
H2641080x1920/30,fullDecode pass y descarga idéntica. Recuentos, hashes audiovisuales,
medidas y límites en docs/SUES_REAL_COMPARISON_20261021.md. Loudness -28.07LUFS
ambas: FUERA de banda orientativa, sin normalización ni aceptación humana inventada.
Referencia Keanu medida -22.12LUFS/-2.83dBTP. QA de mono no sustituye escucha.

Esta iteración corrige3líneas de UI: cambio de plantilla/sonido o activación de receta
marca cambios pendientes en DONE y exige revisión antes de generar. Prueba Chromium
con backend real y app.js candidato interceptado: escritorio/móvil PASS, sin crear
otro trabajo, guardar ajustes o registrar aceptación. El primer arnés asumía que
un DONE sin cambios debía habilitar render; se corrigió esa expectativa. Caso real
cambio de estilo reproducido y corregido. También se esperó visibilidad del editor
para evitar carrera de inicialización; no se alteró estado cliente para simular éxito.
Check PASS;257tests de la base. Script de regresión smoke_completed_job.mjs y
auditoría de audio medidos con tono, silencio y referencia real. Esta entrada aún
no afirma desplegada la corrección UI; registrar release/backup y QA sin override.
F6/F9/V1 abiertas. Sin costes externos, dependencias nuevas o cambios de otras apps.

---
## Candidato de flujo dinámico y base de recursos V2 · 21/10/2026

Retomado tras el corte de cuota. Leídos completos los tres documentos V2 de Drive;
fuentes y alcance en docs/SUES_DYNAMIC_FLOW_AND_RESOURCE_V2.md. Especificación
copiada como diseño, sin presentar máscaras, stems ni Director LLM como instalados.

Incluye Editar vídeo con dos rutas, plantilla antes del análisis, revisión obligatoria
antes de generar y comparación CALMA/DINÁMICA por versiones. Receta local opt-in,
recuento de elementos y evidencia del Keanu de 64.2 s con límites de observación.
No se sustituye la voz ni se corta metraje. DINÁMICA permanece experimental.

Base V2 en banco existente: esquema Ajv2020, metadatos laterales atómicos, catálogo
privado sin rutas/pruebas y resolver de 14 alias inicialmente ausentes; ningún alias
mapeado o recurso aprobado automáticamente. Inventario idempotente sin alterar
registros o medios anteriores; selección manual previa conservada.

257 tests PASS y check PASS. Cuatro MP4 sintéticos previos en escritorio/móvil,
decodificación/descarga/original/padre correctos; QA de invalidación de revisión en
ambas pantallas. Pruebas V2 de identidad, derechos, capacidades, duplicados,
persistencia y acceso HTTP. La aceptación creativa y F6/F9/V1 siguen abiertas.

Estado de esta entrada: candidato probado, aún no afirma despliegue. Servicio
instalado anterior d30023f. Tras desplegar, registrar SHA, backup y comprobación real.
Sin nuevas dependencias, APIs de pago ni cambios de WAC/DNS/Caddy.

---
## Motions externos desplegados y verificados · 21/10/2026

Instalado d30023f664aef3ad483fac89913a132be2925013, árbol
d7d638344dd4e8fc9917e37682f18029519f9f7b; anterior e80c2e5.
Publicación autorizada expresamente por Carlos. Conector GitHub utilizado tras
git push sin credenciales locales; árbol publicado idéntico al candidato probado.
Rama feat/external-motions-20261021 conservada y oficial actualizada con lease
desde15fcfe83, sin force. 254tests/check y dos MP4 Chromium previos corresponden
a este árbol; no se repiten renders de prueba innecesarios.

systemd sues-editor-update-20261021-082649-a2a92d7f y supervisor
sues-native-motions-deploy-20261021-d30023f: SUCCESS/exitCode0/Resultsuccess.
Whisper detenido durante copia y reiniciado activo. Backup completo verificado:
 /opt/sues-video-setup/update-backup-20261021-082652-34073/editor-state.tar
SHA256302625bcffeac10287f95a1e32de1d085a7696da5d3dbaf5593f01159484449c.
Contenedor anterior retenido para rollback de código+estado del mismo backup;
guardar primero cualquier trabajo posterior. No reversión real necesaria.

HTTPS200/API401 sin sesión, contenedor running/OOMfalse y cinco archivos de
código/tests/QA SHA idénticos al candidato probado. Catálogos reales incluyen
cuatro motions; revisión privada de cada uno aprobada sobre un proyecto existente
y bloqueo de Whisper solo comprobado. Operaciones de revisión únicamente: sin
nuevo render personal, borrador ni versión creados. Se conservan6trabajos y13SFX.
285archivos previos comprobados:0bajas/284idénticos; sólo cambia heartbeat
jobs/uploads/asr/worker.json. Backup verificado también contraSHA del TAR.
Resultado privado motions-production-qa.json; log background-update/
20261021-082649-a2a92d7f/run.log. No nuevo QA visual de navegador de producción;
navegador y MP4 reales del candidato constan abajo.

El bloqueo de autorización está resuelto y el cambio está desplegado. Siguiente:
adaptar recursos CreatorClub y completar análisis espacial para vídeos nuevos;
director LLM propio, cuerpo general y F6/F9/V1 siguen abiertos. Sin porcentajes
nuevos, costes externos ni cambios de otras aplicaciones.

---
## Publicación y despliegue autorizados · 21/10/2026

Carlos responde «Autorizo» a subir este candidato a GitHub y desplegarlo con
copia de seguridad. El bloqueo de autorización del registro anterior queda
resuelto. Aún no acredita despliegue; comprobar resultado del actualizador y QA.

---
## Cuatro motions nativos por plan externo · candidato probado · 21/10/2026

Rama local feat/external-motions-20261021; código43bcba0 y ajuste de fixture861041b,
basados en oficial15fcfe83. No publicados ni fusionados; producción siguee80c2e5.
Nueva acción motion para QUOTE_CARD_01, NUMBER_BADGE_GOLD_01, STRIKE_TEXT_01 y
DIVIDER_LINE_01. Son renderizadores SUES existentes, no cuatro MOGRT convertidos.
Catálogo con IDs/condiciones y disponibilidad; tiempo/texto por caption, incluidas
correcciones del mismo plan. Requiere análisis facial; Whisper solo bloqueado.
Conflictos, límite3citas/5elecciones, números1–99, apertura/cierre, geometría,
duplicados, comandos que ocultan efectos y revisión obsoleta rechazan el conjunto.
Se mantienen controles/deshacer/historial y versión anterior, sin nuevos modelos.

254pruebas Node y npm run check PASS. Dos MP4 completos24s mediante navegador
Chromium151:1440x1000/393x852. Cuatro motions, imagen/música realmente subidas,
destello17.27s, texto corregido, borrador recuperado, revisión invalidada al cambiar
texto, versión nueva, descarga idéntica, fullDecode, fuente/padre intactos,
controles manuales reconocen3elecciones+1cita ysin overflow/erroresJS.
Vídeo generado/tono y análisis facial de fixture: QA técnica, no nueva inferencia
ni aprobación creativa. Montserrat real conservada. Cuatro fotogramas revisados.
MP4 escritorio16174558bytes/SHA256b5d8fbe622aa5f6d1b20a2a88a7f44560b6100255baa8144f180ec78b41cb3f8;
móvil16174547bytes/SHA2569e143e31909dcb6b43c894d6d3918ba8eb6c5a12e378e94f83d2996372c3e366.
Evidencia examples/preview/external-motions.chromium-result.json; guía
 docs/SUES_EXTERNAL_MOTIONS.md; script smoke_external_motions.mjs.

QA aislada en /opt/sues-video-setup/external-motions-work-20261021 y resultados
external-motions-qa-20261021. Librerías Chrome sólo en contenedor desechable;
no host/app. Primer arranque no leyó herramientas por permisos; segundo sin
librerías; tercer ensayo detectó5captions en fixture que esperaba4: acortada
frase de prueba conforme al envoltorio existente y repetidos ambos dispositivos
correctamente. Esos intentos fallidos no cuentan comoPASS. No deps nuevas de app.

Bloqueo real: revisión automática rechazó git push por requerir autorización
explícita de publicación. Segundo intento también rechazado tras comprobar URL
origin idéntica al repo indicado y permiso admin mediante conector. No se usa
otra vía para publicar/desplegar. Cambios y pruebas conservados; próxima acción:
obtener autorización explícita para subir este candidato y desplegarlo con backup,
después publicación/integración/release fija y QA privada de producción.
No se ha reiniciado producción ni realizado backup nuevo de despliegue, porque
no se ha desplegado. Sin costes externos ni cambios de otras aplicaciones.
Adaptación Creator Club, director LLM propio, cuerpo general y F6/F9/V1 abiertos.
Sin nuevos porcentajes ni necesidad de prueba audiovisual deCarlos en este bloque.

---
## Banco SFX desplegado y verificado · 21/10/2026

Código instalado e80c2e5ce10f7d27b72586ae1a9f375601392c95, árbol
0a68585897350acf2c3c797db49efb7394d9d443; anterior 9febcdfbf2d9f641a455af958a7d1970d47298b5.
Oficial actualizada mediante lease desde f70a144, sin force.
El commit integrado conserva el padre y permite revisión/reversión.

Despliegue systemd sues-editor-update-20261021-064234-b82d11e4: SUCCESS/exitCode0,
Result=success/ExecMainStatus0. Supervisor sues-sfx-deploy-20261021-e80c2e5 también
SUCCESS/0; lock exclusivo, independiente de la terminal. Launcher/updater fijados
y SHA256 comprobados. Whisper pausado durante backup y reiniciado activo.
Backup completo: /opt/sues-video-setup/update-backup-20261021-064236-30014/editor-state.tar
SHA256 b7ee8653725a075bb90cde950e34f5e409e5d7e02013fe99afb82a66d7c81fea.
Anterior contenedor retenido: sues-video-editor-before-update-20261021-064236-30014.
Rollback requiere código+estado del mismo backup, guardando primero trabajo
posterior. No ha sido necesario ejecutar rollback real.

13 sonidos importados por API HTTPS privada;3 cámara / 7 teclado / 2 whoosh / 1 riser.
Originales y normalizados privados con hashes/procedencia fuera deGit. Conversión
48kHz/estéreo/PCM16, sin amplificación ni padding. Procedencia declarada de material
CreatorClub existente; no licencia individual auditada. No música de práctica ni
MOGRT/CapCut importados. Copia adicional del banco26 archivos comprobados:
/opt/sues-video-setup/sfx-private-20261021/bank-assets.tar
SHA256 f4e817fca77b0dfb3f81fabfe82d10c4302ad203c2e6f211a6f057dd23944bfd.

252 pruebas Node tests y check PASS; renderer Python compila. Tres MP4 generados de 24 s con
FFmpeg/decodificación completa (uno de mezcla música+procedurales+SFX, otros dos
por navegador móvil/escritorio). Colocación por muestras, ganancia, atenuación bajo
voz, restauración portable sin biblioteca y alteración de hashes comprobadas.
Chromium151.0.7922.34: móvil 393×852 / escritorio 1440×1000, recurso ausente / operación
incompatible / revisión caducada bloqueados, añadir/quitar/escuchar SFX, ejecución de plan,
descarga idéntica al MP4, padre y original intactos y sin desbordamiento horizontal ni errores JS.

Producción: contenedor running/OOMfalse, HTTPS200;13 audios Range206 y401 sin sesión;
catálogo real con 13 SFX y revisión readonly de whoosh a 2.125 s aprobada sobre proyecto
existente, sin ejecutar ni crear otro trabajo. Navegador sobre HTTPS real en móvil
y escritorio: sesión privada tras recargar, proyecto existente abierto,13 metadatos
de audio decodificados y reproducción de audición avanza. Elegir/escuchar no ensucia
vista previa. Pruebas de render con vídeo generado/análisis fixture; no nuevo render
del vídeo personal ni aceptación sonora humana. Se preservan 6 trabajos y 259 archivos:
0 bajas / 258 idénticos, único cambio esperado jobs/uploads/asr/worker.json (heartbeat).
Resultados privados: sfx-private-20261021/{import-result.json,production-browser/result.json,
browser/result.json}; log completo background-update/20261021-064234-b82d11e4/run.log.
Herramientas de navegador confinadas a QA temporal, sin dependencias nuevas en app.
Sin llamadas IA de pago, cambios de Caddy/DNS/WhatsApp/WAC ni otros servicios.

Siguiente: selección/escucha humana del banco y adaptar 3–5 motions compatibles;
MOGRT requiere adaptación, no carga directa. Director LLM propio, profundidad
corporal general y F6/F9/V1 siguen abiertos. Ver docs/SUES_CUSTOM_SFX.md.

---
## Registro previo a despliegue · SFX probados · 21/10/2026

Nueva biblioteca kind=sfx (0,03–30 s), cues por segundo y ganancia individual,
selección/escucha en UI y operaciones sfx en planes externos. Música conserva
sus límites. No activa los efectos procedurales al importar sonidos explícitos.
Máximo40cues/3simultáneos; sin truncado implícito ni rutas/URLs del plan.
Fingerprint, renderer y backup portable incluyen recursos y hashes; restauración
sin biblioteca probada. Sidechain usa la mezcla existente y limitador sin auto gain.

252tests Node PASS/0skip; npm run check PASS; Python compila. FFmpeg real comprueba
colocación por muestras, ducking bajo voz, mezcla con música y SFX procedurales,
muestras finitas, limitador y conservación fuera de cues. MP4 generado24s/fullDecode,
sourcePreserved, dos cues/una entrada: SHA256
520667df1c3ec91d122af588bf5b2b6572ec80077484d7618fd6055f32b3700e.
Chromium151.0.7922.34 en contenedor QA temporal del VPS, móvil393x852/escritorio1440x1000:
subida/escucha/SFXRange206, añadir/quitar, plan externo/recursoausente/operación
incompatible, revisión invalidada al cambiar texto, MP4 real/descarga igual,
original/versión padre intactos, sin overflow ni errores JS. Vídeo generado y
análisis fixture; no aceptación creativa ni Director LLM. Las dependencias de
navegador sólo se instalaron en el contenedor QA desechable, no en el editor/host.

13originales únicos transferidos al VPS y verificados contra hashes del inventario;
normalizados48kHz/estéreo/PCM16 sin amplificar ni alargar. Privados fuera deGit.
Tres sonidos cámara, siete teclado, dos whoosh y un riser. Procedencia CreatorClub
de material existente; declaración de licencia, no auditoría jurídica individual.
La música de práctica y MOGRT/CapCut no se importan. Despliegue/importación y
verificaciónHTTPS/integridad pendientes en este commit; instalado anterior9febcdf.
Ver docs/SUES_CUSTOM_SFX.md. F6/F9/V1 continúan abiertas.

---
## Banco de recursos · inventario real y plan · 20/10/2026

Acceso Google aCreatorClub completado yverificado;curso71contenidos. Descargas
4packsPremiere/AfterEffects+3CapCutPC localizadas:69MOGRT,1prfpset,75archivos fuentes.
14archivosSFX descargados/FFprobe/hash:13únicos,duplicado de disparo decámara.
Duraciones0.056188–6.2955s. MuestraMOGRT inspeccionada sin ejecutar:contiene
composiciónAdobe+miniaturas. No se han integrado ni convertido estos presets.
Pistaambiental propia46s/48k/estéreo/PCM16 verificada. WebAPIassets=[];
Drive imágenes/motions/final vacías.13referencias,28pruebas y24archivos de trabajo
localizados, no contados como banco limpio. Inventario privado con enlaces guardado
como SUES_BANCO_RECURSOS_INVENTARIO_Y_PLAN.md. No enlaces privados/medios enGit.

Plan:sfx únicos primero→tipoSFX e inserción temporal/ganancia→3–5motions adaptados→
transiciones/overlays ycolocación segura→catálogoGemini→vídeo real para revisión.
Biblioteca actualaudio>=3s esparamúsica:no sirvepara lamayoría deSFX cortos.
ArchivosMOGRT/CapCut necesitanadaptación; tenerlos no implementael efecto.
Auditoría inicial7packs,no todo contenido71clases;licencias/dependencias yselección
sonora pendientes. No nuevos costes,instalaciones ni cambiosVPS/código/despliegue.
Instalado sigue9febcdf;F6/F9/V1abiertas. Ver docs/SUES_RESOURCE_BANK_PLAN.md.

---
## Planes externos desplegados · 20/10/2026

Instalado 9febcdfbf2d9f641a455af958a7d1970d47298b5, árbol
8390f6296c0b5e2126d223e73148df56270de7ce; anterior a75c76f.
Integrado en oficial con lease desde c99f4185, sin force; rama
feat/external-edit-plan-20261020 conserva la implementación probada.
systemd sues-editor-update-20261020-201352-fd680eb5: SUCCESS/exitCode0,
Result=success/ExecMainStatus0; supervisor sues-external-plan-deploy-20261020-9febcdf-retry
SUCCESS/0. Worker Whisper detenido durante copia, reiniciado activo.
Un primer guard detectó como pendiente una solicitud ASR ya COMPLETE y abortó
antes de actualizar; corregido para reconocer terminales sin borrar solicitudes.

Backup verificado /opt/sues-video-setup/update-backup-20261020-201355-26377/editor-state.tar,
SHA256 aba378266bb25a34f829440787f5b49317f7ee93aef1267b2c1f71526850555c;
contenedor anterior sues-video-editor-before-update-20261020-201355-26377 retenido.
Rollback conserva código+estado del mismo backup; guardar primero cualquier
trabajo posterior. No se ha necesitado ejecutar una reversión real.
HTTPS200/API privada401 sin sesión. Revisiones reales por API HTTPS compilan
destello2.27s y bloquean recurso ausente/capacidad no soportada; sólo lectura,
sin otro render de producción ni nueva prueba de login visual nativo Work.
4 recursos web y7 archivos instalados SHA idénticos al código probado.
6trabajos originales intactos;259archivos anteriores comprobados,258idénticos,
único cambio esperado heartbeat;ninguna baja. Contenedor running/OOMfalse.
247Node/check PASS,Chromium145 móvil/escritorio con MP4 real24s,imagen/audio
generados subidos porHTTP,análisis facial sintético,descarga/hash/fullDecode,
borrador recuperado y conservación del padre PASS. Sin API/costes nuevos.
Pruebas creativas con banco definitivo pendientes; no cierre de F6/F9/V1.
No cambios WAC/WhatsApp/Caddy/DNS ni otras aplicaciones.
Evidencias external-plan.vps-result.json y external-plan.chromium-result.json;
contrato y límites docs/SUES_EXTERNAL_EDIT_PLAN.md.

---
## Importación de planes externos · 20/10/2026 · probado localmente

Implementado pegar plan JSON SUES de Gemini/otra IA→comprobar→ejecutar en otra
versión. Catálogo por vídeo con SHA, recursos reales, captions y límites;
ninguna llamada de IA/API. Destello cálido por segundo exacto, imágenes con
análisis facial preparado, música de biblioteca, corrección de captions y
comandos globales soportados. Revisión compila todo; faltante/capacidad no
soportada/invalidez se distinguen y bloquean el conjunto, sin omisión silenciosa.
Hash de revisión evita aplicar un plan obsoleto; requestId idempotente; historial,
originales y versión anterior preservados. Borrador privado recuperable al
recargar, incluso con recursos pendientes. No interpreta prosa libre.
247 Node/check PASS; Chromium145 escritorio/móvil con MP4 real generado24s,
destello15.27s, imagen/audio subidos, corrección, borrador recuperado,
descarga idéntica/fullDecode/sin overflow PASS. Análisis facial de QA sintético.
QA técnica; banco definitivo y valoración creativa pendientes. Whisper solo
no proporciona colocación facial de imágenes. Más límites/contrato en
docs/SUES_EXTERNAL_EDIT_PLAN.md. Despliegue acreditado en el registro superior.

---
## Whisper local desplegado y vídeo nuevo exportado · 20/10/2026

Instalado a75c76f6612e7720724b39c90a40525555e17a14, árbol
3113d266cf11b3c86cb35e40c0b86631b0c54cf0; anterior2f44a708.
Integrado sin force mediante lease desde0f04ab2; implementación4fefef5 y
corrección a75c76f. systemd sues-editor-update-20261020-192045-394d190b y
supervisor sues-whisper-editor-deploy-20261020:SUCCESS/exitCode0/Resultsuccess.
Backup verificado /opt/sues-video-setup/update-backup-20261020-192047-25550,
TAR SHA2566a9b7858c2a57e5df792e9079b51746c1d8131967565684da99348cf956f0bc5;
contenedor anterior conservado. Worker detenido durante copia, reiniciado activo.

Whisper real CPU/base/int8 sin API:vídeo nuevo12.979956s,español11palabras.
Perfil validado por HTTPS y render de producción f91ce48c-768e-4b1e-acfb-7ad5189d5393:
DONE/1intento,DOPAMIN,5grupos,11/11palabras,0cortes/zoom/motions/transiciones;
plano horizontal íntegro dentro de lienzo vertical,voz original. MP4 H264/AAC
3902956bytes,SHA25610c90bef98f574c9830cd12c88fc1e8ce77d84711f9dd061c7b6cfd006eb1158,
vídeo12.966667s(tolerancia1frame),audio conservado,fullDecodePASS. HTTP200/Range206,
descarga idéntica. Fuente intacta;5trabajos anteriores y sus archivos idénticos.
225archivos previos comprobados:223idénticos;únicos cambios previstos son metadata
del nuevo upload(perfil/plantilla) y heartbeat. Ninguna baja. Prompt original intacto.

245Node/check/diff--check PASS. Chromium145 real móvil/escritorio,8s imagen+8.05s
audio,MP4/play/descarga/fullDecode/reanudación/nombre/plantilla/prompt PASS; ASR del
smoke sustituido, inferencia real separada en VPS. Recurso web4/4 SHA idéntico.
Prueba real de producción es HTTP/FFmpeg,no un clic visual Work;protección de
credenciales nativa sigue vigente. Error real inicial de duración corregido con
último fotograma hasta fin de voz,sin relajar validación;primeros intentos fallidos
están documentados. No afirmar transcripción perfecta ni aceptación audiovisual.

Servicio sues-editor-whisper persistente systemd:uid1000/capacidades0,CPU50%,
768MiB máximo,modelo fijado+hash,red bloqueada,fuentes/modelo RO,sólo mailbox RW.
Autorización explícita de Carlos registrada en AGENTS. ASR es nuevo; director libre,
cortes semánticos,seguimiento facial y efectos del prompt siguen pendientes.
Los encargos no compatibles no se aplican; acción básica explícita y registrada.
Sin costes/API/otros servicios ni cambios WAC/WhatsApp/Caddy/DNS. F6/F9/V1 abiertas.
Informe docs/SUES_LOCAL_WHISPER_20261020.md;evidencia whisper.vps-result.json y
whisper-ui.chromium-result.json. Mis proyectos:«Prueba de tu vídeo · Whisper local».

---
## Whisper local autorizado · validación previa20/10/2026

Instalado ASR aislado faster-whisper1.2.1/base/int8 en VPS. Fuente nueva real
12.98s→11palabras es/COMPLETE;sin API.245tests/check y Chromium móvil/escritorio
con mailbox sustituido+MP4 real/descarga/hash PASS. Nuevo flujo guarda plantilla/
nombre,prompt y reanuda análisis;modo plano completo sin inventar caras. No LLM.
Código aún sin desplegar;instalado editor sigue2f44a708. Backup218archivos
verificado antes de instalación. Detalle docs/SUES_LOCAL_WHISPER_20261020.md.

---
## Subir → confirmación verde → enviar prompt · desplegado20/10/2026

Instalado2f44a708a88ce8ced0d698ce3a2c1448f4c717dd, árbol
8d2454afafeadbc4e7bdccbeed93c524d21145f1. Anteriora55e57d(primera corrección
ya instalada). systemd sues-editor-update-20261020-183710-a533b295:SUCCESS,
exitCode0,Resultsuccess/status0. HTTPS200, API401 sin sesión/200 privada;
4 recursos públicos y6 archivos instalados con SHA idénticos al código probado.
215 archivos persistentes anteriores intactos,5 trabajos,cola0/0/0.
Backup verificado /opt/sues-video-setup/update-backup-20261020-183713-23841,
TAR SHA256108ffdcd2445e2252181eebc99fef5bd9dc68e412665625b4a54cc8c86c4cc8e;
contenedor anterior conservado para rollback. No cambios de otras aplicaciones.

Nuevo proyecto empieza por Subir vídeo,selector/subida directa y barra/mensaje
verde únicamente tras201 validado. Después prompt/Enviar prompt y,tras propuesta,
herramientas/generación. También guarda el encargo privado de vídeos sin análisis:
proyecto pendiente en dashboard,recarga y reapertura sin perderlo. No presenta
el guardado como análisis/edición ejecutados. El análisis nuevo sigue pendiente.
244 Node/check PASS local. Chromium145 real móvil/escritorio con HTTP/FFprobe,
fallo/reintento,201 demorado,verde,orden,guardado y recarga PASS. Este ensayo sólo
encola la generación,no ejecuta renderer. No nuevo login visual Work,que sigue
limitado por protección de credenciales. Sin modelos,dependencias o costes nuevos.
Informe docs/SUES_UPLOAD_FIRST_20261020.md;evidencias upload-first.*.json.

---
## Prompt guardado también para vídeos pendientes de análisis · 20/10/2026

Primera corrección de orden instaladaa55e57d(systemd SUCCESS/0); ampliación local:
Enviar prompt guarda también encargos de fuentes sin análisis, privados y ligados
al hash del upload. Aparecen en dashboard y se recuperan al recargar/reabrir.
No genera, analiza ni promete haber ejecutado el encargo. API acotada4000chars,
requiere sesión/CSRF; vídeo original intacto.244 Node+check PASS; Chromium145
móvil/escritorio con subida real/FFprobe, verde tras201, envío, guardado y
recuperación del pendiente PASS. Renderer no ejecutado en este ensayo.
Ampliación pendiente de instalar; no cambios de dependencias/motor/costes.
Informe docs/SUES_UPLOAD_FIRST_20261020.md.

---
## Corrección: subir primero, prompt después · 20/10/2026 · validada localmente

Nuevo proyecto abre con Subir vídeo como primera acción. Selector+subida en un
solo recorrido, progreso real y verde/Subida completada únicamente tras201 del
servidor. Después aparece prompt/Enviar prompt; herramientas y generación sólo
tras una propuesta compatible. Errores no se muestran como éxito. Material sin
análisis guardado se explica y no puede enviar todavía. No cambia motor/deps.
243 Node/check PASS. Chromium145 real móvil/escritorio:archivo inválido/reintento,
HTTP+FFprobe,progreso/201 retrasado,verde,orden,recarga y fuente desconocida PASS.
Ensayo no ejecuta renderer:solicitud sólo QUEUED con ajustes correctos.
Informe docs/SUES_UPLOAD_FIRST_20261020.md; JSON upload-first.chromium-result.json.
Integración/despliegue pendientes; último instalado240632a.

---
## Dashboard y director desplegados y verificados · 20/10/2026

Instalado240632a7d969919ce402e072da8297fd1c5a7299, árbol
41636d976d65582525da121862abfe6ee973ebe2. Anterior9d8d077. Integración oficial
con lease desde8c89b500,sin force. systemd
sues-editor-update-20261020-160252-78817089:SUCCESS/exitCode0,Resultsuccess/status0.
HTTPS200, API401 sin sesión/200 privada, propuesta de instrucciones de sólo
lectura y JPEG real privados PASS.214 archivos persistentes previos idénticos
por SHA;5 trabajos conservados;cola0/0/0. Backup verificado:
/opt/sues-video-setup/update-backup-20261020-160254-22885, TAR SHA256
b78a283069e50a8a3bc6babbff2ff02f0ad641665b8e80f30eb19b220d1d7502;
contenedor anterior conservado para rollback. Sin cambios de otras aplicaciones.

243 tests Node/check PASS local. Chromium145 móvil/escritorio: tres renders
sintéticos8s,reproducción,descarga idéntica al preview,fuente intacta,proyectos/
versiones,prompts y persistencia. Layout final separado con fixture y poster real,
no otro render. Nueva UI oscura/cian con proyectos,instrucciones y herramientas
contextuales. Director local de ajustes explícitos; no LLM libre/cortes por
significado ni nuevo ASR. Peticiones desconocidas se rechazan enteras. Work nativo
no se pudo reabrir por protección de credenciales; no afirmar login visual VPS
nuevo. Carlos sí confirma descarga real móvil anterior. Aceptación estética de
esta UI y F6/F9/V1 abiertas. Sin créditos,dependencias nuevas ni costes.
Informe docs/SUES_PROJECT_DIRECTOR_UI_20261020.md y tres JSON project-director.*.

---
## Dashboard y director por instrucciones · 20/10/2026 · probado localmente

Nuevo recorrido sobre el editor existente: inicio/Nuevo proyecto, nombre y
plantilla, instrucciones opcionales, generación/revisión/exportación, historial
de versiones dentro del proyecto. Originales antiguos agrupados sin reescribir.
Interfaz oscura/cian, panel contextual y vídeo visible en móvil/escritorio.
Instrucciones locales explícitas aplican ajustes reales; las desconocidas se
rechazan completas. No LLM general, cortes semánticos ni análisis nuevo activado.
No gastos ni nuevas dependencias. Detalles y límites:
docs/SUES_PROJECT_DIRECTOR_UI_20261020.md.

243 tests Node, check y diff --check PASS. Chromium145 real móvil/escritorio,
tres renders FFmpeg sintéticos8s, play, descarga por botón SHA igual al preview,
fuente intacta, persistencia, historial, búsqueda y combinación manual/prompt
(escritorio). Layout final validado aparte con fixture, no otro render. Carlos
confirma descarga móvil de su vídeo real en la versión anterior. Work nativo
sigue limitado por protección de credenciales; no afirmar nuevo login visual.
Integración/despliegue de esta UI pendientes al escribir esta entrada.

---
## Work autenticado, render real desbloqueado y desplegado · 20/10/2026

Código instalado9d8d07776f974b02cc74724b89b3b6b7e7a42e18, árbol
7521eb75a5386e0198b793434c6c5b8469ae4533, oficial con lease desde3d6b5a2.
Anteriorb9969f8c. Contraseña real introducida únicamente mediante browserAuth:
primer intento declined(no acredita contraseña errónea), segundo submitted,
editor autenticado visible. No se leyó ni publicó contraseña/token/cookie.
Google opcional y desactivado:no bloquea el objetivo de revisar con sesión SUES.

Prueba visual encontró original HEVC con audio pero videoWidth0 en Work y dos
FAILED/SIGKILL antiguos. Baseline aislada misma imagen1GiB/0,5CPU:OOMkill1,
pico1GiB. Corregido focus split+trim:ramas completas alineadas y fade absoluto,
sin alterar intensidad/tiempos. Render real38,3s, H2641080x1920/30, audio y
fullDecode PASS con463597568bytes de pico y0OOM. Sin ampliar recursos.

240 tests Node y check PASS local; Chromium145 real móvil/escritorio con HEVC
sintético:aviso compatible, reintento crea versión nueva y conserva fallida PASS.
Ese ensayo induce fallo del renderer y NO valida exportación. Render real sí
comprobado aparte sobre material recuperado del VPS. Informe:
docs/SUES_LIVE_QA_20261020.md y JSON de evidencia en examples/preview.

Despliegue systemd SUCCESS/código0. Backup verificado:
/opt/sues-video-setup/update-backup-20261020-144644-22424, TAR SHA256
948125e28ef63835292b3263a7027d9827d4738e5e870a2d714e8d49c7972f8d;
rollback con contenedor anterior conservado. Work mantuvo sesión tras despliegue.
Copia QA56e3df6c-e917-44a5-a71b-2bf42b04e09b:guardar zoom99/deshacer100,
previsualizar por UI, DONE en1intento, vídeo reproducido en Work(1080x1920,
38,3s, tiempo avanza, sin error). Originales154 archivos persistentes intactos.
Descarga HTTPS real200/Range206:18332121bytes, SHA256
2c26c0564cab764098164062589afa20f21fcca0b6d7ead8507154d3a2743404,
idéntico al preview, sin otro render; fuente intacta y audit completo.

Límite vigente:al intentar evento download/clic Exportar, runtime Work bloqueó
observación por protección de credenciales; nueva pestaña/REPL no recuperan.
No afirmar clic/descarga del navegador o recarga final superados. API/archivo y
reproducción visual sí probados. No pedir otra contraseña para resolverlo como
si fuera error del editor. Falta ese cierre visual en runtime operativo y F9
completa con subida nueva; F6/V1 abiertas. Auditar otros split+trim retrasados
(transiciones globales) antes de afirmar todas las plantillas libres de OOM.
Sin créditos, paquetes, costes ni cambios WAC/WhatsApp/Caddy/DNS/otras apps.

---
## Estado vigente: código OAuth desplegado; Google pendiente de credenciales · 20/10/2026

Instalado y verificado directamente mediante Desktop Commander en srv1841004:
b9969f8c468a15a7bc77409f862caf13d98596e2, árbol35157551f9b9d9e0685145fd357787adb757eeb9.
Anterior6da5a3d. Oficial avanzó mediante lease desde080fe98, sin force. Despliegue
systemd sues-editor-update-20261020-131347-725ebeca: SUCCESS/exitCode0 y systemd0.
HTTPS200; API401 sin sesión; salud available y cola0/0/0. Cuatro trabajos y155
archivos originales idénticos por SHA antes/después, incluida contraseña privada.

239 tests+check PASS local y en copia aislada del VPS (Node/Git host22.23.3,
FFmpeg real de imagen existente);28 Python infraestructura simulada PASS.
Chromium145 escritorio/móvil: contraseña, ojos, emergencia, persistencia y OAuth
con HTTPS local/proveedor RSA SUSTITUTO PASS. Intentos iniciales de QA VPS fallidos
por herramientas/disco/permisos del arnés se documentan; no se cuentan como PASS.
No se ha introducido la contraseña real de Carlos ni probado Google vivo.

Backup privado verificado: /opt/sues-video-setup/update-backup-20261020-131350-17153,
TAR SHA256 df38087e10b0ef076c1c5deb9053d9962684a91c22adcfca9a2b9ed7bb967505.
Contenedor anterior conservado para rollback; no se realizó reversión innecesaria.
Sin gastos, paquetes nuevos ni cambios en WAC/WhatsApp/Caddy/DNS/otras apps.

Google NO ACTIVO: no hay credenciales privadas; botón desactivado con explicación,
contraseña y enlace de emergencia operativos. Work Google Cloud devuelve Site
Unavailable, también tras recarga. Falta creación/autorización del cliente web y
login Google real; callback https://editor.suesholistics.com/api/auth/google/callback .
Solo cuenta carlossuess@gmail.com y scopes openid/email. No pegar secretos al chat.
Informe y límites: docs/SUES_GOOGLE_LOGIN_20261020.md. Esta evidencia sustituye
las entradas antiguas que dejaban pendiente el despliegue del login por correo.

---
## Google OAuth preparado y probado localmente · 20/10/2026

Base oficial080fe98; VPS observado directamente usa6da5a3d, contraseña configurada,
cuatro trabajos y cola vacía. Se añade Continuar con Google, manteniendo contraseña,
ojos y recuperación anterior. OAuth Code+PKCE/state/nonce, firma/claims OIDC,
email_verified y cuenta única carlossuess@gmail.com; sesiones SUES30d. Sin nuevas
dependencias ni cambios de motor. Google ausente queda desactivado explícitamente.

239 Node + check PASS; 28 Python de despliegue con infraestructura simulada PASS.
Chromium145 real móvil/escritorio: contraseña, tres ojos y persistencia PASS;
flujo Google sobre HTTPS local real con proveedor/JWKS RSA SUSTITUTOS PASS,
incluidos rechazo de otra cuenta y reinicios. No acredita Google en producción.
Detalles y límites: docs/SUES_GOOGLE_LOGIN_20261020.md. Google Cloud en navegador
Work devuelve Site Unavailable también tras recargar; cliente/secret no disponibles.
Falta creación/autorización de Google y login real, sin exponer secretos al chat.
Despliegue del código y conservación remota de datos pendientes de comprobar.

---
## Login por correo terminado y probado · 20/10/2026 · pendiente de instalar

Release aprobada: 6da5a3d9145dde6bff7056e318b67d020e99c66f. Árbol probado:
53954f7657a1561ef72720a2daa12cd6c99b1f3e, idéntico al publicado. Continúa
feat/editor-email-login-20261020 desde 550fc179. Oficial avanzó con lease desde
d2e789c, sin force ni reconstrucción.

Cuenta carlossuess@gmail.com. Hash scrypt privado bajo /state/access, sesiones
firmadas persistentes de 30 días y botón de ojo en login, creación y confirmación.
Configuración mediante enlace HTTPS de un uso, 256 bits y caducidad de 30 minutos,
generado por root en VPS. Solo se instala el hash del token; la contraseña se
introduce en el formulario HTTPS. Enlace privado anterior conservado. Sin proveedor
operativo de correo verificado, la recuperación se hace mediante administración
del VPS y enlace privado, sin envíos ficticios ni nuevos servicios.

233 pruebas Node y npm run check PASS. 28 Python de despliegue PASS, con Docker,
systemd, red y chown simulados. Chromium 145 real en móvil y escritorio: creación,
confirmación, tres ojos, login, errores, cookie persistida tras reiniciar navegador
y servidor, logout y enlace anterior PASS. 24 combinaciones del editor PASS, con
copia y recuperación por UI. Tres renders FFmpeg de 24 segundos: reproducción,
exportación con SHA idéntico al preview, nueva versión, decode PASS y original
intacto. Primera ejecución en workspace fallida no cuenta; ejecución aislada
posterior en /tmp completa PASS. No cambia motor, fingerprints ni dependencias.

Scripts publicados descargados y checksums comprobados. Comandos y evidencia:
docs/SUES_EMAIL_LOGIN_VERIFIED_20261020.md. Actualizador con TAR verificado antes
de instalar configuración, contenedores anterior/fallido conservados y rollback
automático de código/configuración. No se despliega en esta misión por instrucción
de Carlos. VPS último acreditado: 71399e1. Siguiente: comando 1, comprobar SUCCESS
con comando 2, abrir enlace privado y crear contraseña. Login HTTPS real y recorrido
F9 siguen pendientes. F6 abierta; porcentajes no recalculados. Sin gastos ni cambios
en WhatsApp, WAC, Caddy, DNS u otros servicios.

---
## Despliegue VPS acreditado por capturas · 20/10/2026

Carlos aporta capturas 156828–156830 de la consulta independiente tras reconectar.
Modo deploy, commit 71399e1c9ac6a7da1b586c50b8dae5d93651050b,
Result=success, ExecMainCode=0, ExecMainStatus=0, state=SUCCESS y exitCode=0.
Log: copia privada verificada SHA256 y ACTUALIZACIÓN OK para ese commit.
Backup conservado: /opt/sues-video-setup/update-backup-20261020-054955-12714.
La unidad transitoria terminó (inactive/dead); no significa caída del editor.
Evidencia remota aportada por Carlos, no sesión administrativa de Work.
Según el updater verificado, éxito exige salud privada, protección de API y HTTPS.
Rollback disponible; no fue necesario ni se ha ensayado en producción.
Versión anterior exacta no visible en estas capturas. No repetir instalación.

Queda pendiente aceptación F9 en producción: subir vídeo real, preparar edición,
reproducir preview, ajustar/nueva versión y exportar MP4. El doctor muestra
renderExecuted=false: despliegue correcto no acredita un render remoto.
F6 sigue abierta, porcentajes no recalculados; últimos cambios de teclado del
frontend continúan aislados. Sin cambios WhatsApp/WAC/Caddy/DNS ni gasto externo.
Siguiente: abrir editor.suesholistics.com con la sesión habitual y probar recorrido.

---
## Desbloqueo e integración verificados · 20/10/2026

Código oficial: 71399e1c9ac6a7da1b586c50b8dae5d93651050b; árbol
29523d4dba89ac4fc113b0fabe1c61ceaebb79a8. Integra F6 renderer-text
3aaf56b3 (incluye capability/preflight); timeline-guard apunta al mismo SHA.
223 pruebas Node/check y20 Python PASS, repetidas sobre commit remoto.
Render FFmpeg real24s1080×1920/H264/AAC, decodePASS/originalintacto,
fuente sintética y tiempos QA sin ASR. No validación de producción.

Conector GitHub lee/escribe correctamente; Git directo sin credenciales push.
Sin cambios de permisos ni reconexión. Chromium145 bloqueado al abrir socket
por política del entorno; matriz/player no ejecutados con éxito. Cambios
frontend posteriores a1178 conservados en su rama babc6a54, sin integrar.

Lanzador systemd con logs/estado/código real/locks/checksum y diagnóstico
sin parar el editor. Actualizador conserva contenedor fallido y verifica
recuperación.20testsPython simulan Docker/systemd/red, no son operacionesVPS.
Entrega a Carlos: --diagnose, NO instalación. VersiónVPS actual desconocida;
fd168 reportada, intento1178 sin verificar. GETHTTPS200; HEAD404 no es caída.
Backup/rollback remotos no ejecutados. Guía, ramas, hashes y límites:
docs/SUES_BACKGROUND_PREFLIGHT_20261020.md. F6/F9/V1 abiertas; porcentajes
no recalculados. Siguiente: ejecutar diagnóstico systemd, consultar resultado
y revisar instalación real antes de desplegar. Sin gastos/WhatsApp/WAC/Caddy/DNS.

---
## Misión Work · frontend de referencia · 19/10/2026

Auditoría desde aa6e7c246a8de811ac2329d87936e9e84f091e9e; base oficial
fd168dd2b7ff5817be89ee28d8e654e792002fab. PR7 fusionada sin conflictos:
1178f9c10cff7b1c38ac8e8aa196a034dd4d8c9c, árbol probado
3c995c16cf18159b0ff78b045978d93d5117eb8e. Integración reversible.
Guía y evidencia vigente: docs/SUES_WORK_VALIDATION_20261019.md.
Frontend noche/cian, reproductor persistente, seis herramientas con iconos,
timeline real y exportación del MP4 previsualizado. QA local en Chromium145,
211tests/check y 12 pruebas Python de despliegue. Estas últimas simulan Docker.
Sin cambios de renderer/dependencias ni créditos externos.

VPS: no desplegado por Work. HTTPS abre; Session required bloquea la revisión
privada. No hay herramientas HostingerVPS, dispositivos DesktopCommander ni
claves/config SSH disponibles. Instalación anterior fd168 reportada por Carlos;
commit remoto no verificado. Actualizador reforzado con TAR privado verificado
y recuperación del contenedor anterior; backup/rollback remotos no ejecutados.
F8 QA local; F6/F9/V1 y aceptación humana pendientes. Porcentajes no recalculados.
Siguiente: habilitar acceso administrativo existente, ejecutar release fija y
validar subida→preview→ajuste→exportación en producción sin tocar servicios ajenos.

---
## Reproductor persistente y previsualización antes de exportar · 19/10/2026

Carlos rechaza el recorrido PR5 por falta de visibilidad. Pide vídeo siempre
presente con herramientas debajo (móvil), guía contextual y Previsualizar antes de
Exportar. Nueva decisión prevalece sobre paneles separados. Guía vigente:
docs/SUES_PLAYER_PREVIEW_EXPORT.md. Rama feat/persistent-player-preview.

Original reproducible al seleccionar, después de subir y tras recargar; nombre,
tamaño y estado visibles. Nuevo vídeo sin análisis no conserva transcripción ni
selección del anterior, incluso si ya había un montaje abierto y se recarga.
Reproductor permanente con Original/Montaje, play/pausa/búsqueda/pantalla completa.
Herramientas Vídeo/Estilo/Texto/Sonido/Imágenes. Previsualizar renderiza el montaje
completo; Exportar descarga ese mismo MP4 sin repetir render. Editar bloquea Exportar
hasta actualizar la vista previa en nueva versión. Cambio de estilo prepara cues
antes de ELEMENTS y Deshacer conserva texto previo sin guardar.

211tests/check y10simulaciones PASS. Chromium145, escritorio/móvil: selección y
subida reales del vídeo de prueba, playback nativo original/montaje, recarga,
fuente nueva sin texto ajeno, herramientas con vídeo visible, exportación SHAigual
sin otro render, edición→nueva vista previa yversión anterior conservada. Tres
renders24s con decodePASS/originalintacto. Regresiones de fuente/reload y estilo/
Deshacer/ELEMENTS en ambos tamaños PASS; sin erroresJS ni overflow horizontal.
Evidencia examples/preview/player-workflow.real-result.json. Demo UI10,8s guardada:
libfile_99fa6c00ec9c81919386a02db5dc7106. Vídeo sintético/etiquetasQA, sin ASR nuevo.

Web publicada navegada: shell nuevo visible, «Session required» en navegador
remoto. Carlos no puede completar ese acceso; no se inspeccionaron sus trabajos
VPS. El navegador remoto tampoco accede al loopback local. Se usaron pruebas de
software de la copia local; no afirmar exportación/autenticación VPS ni aprobación
humana. Nueva corrección todavía no instalada remotamente. Sin cargos, proveedores,
modelos o dependencias nuevas de producción; nada de WhatsApp/Caddy/DNS.

---
## Recorrido UX por tareas implementado · 19/10/2026

Carlos pide diseño UX de alto nivel. La corrección del panel se amplía al recorrido
Material → Edición → Resultado: sólo un panel visible, contexto y acción principal
por tarea, navegación reversible, opciones del estudio fuera del flujo principal.
Preparar/recuperar abre Edición; Generar guarda y abre Resultado; descarga al acabar.
Ajustes secundarios plegados, subtítulos individuales y búsqueda con estado vacío.
Texto sin guardar conservado entre pasos; indicador de cambios, sin falsos cambios
al buscar. Botón Generar accesible en barra inferior móvil. Valores y motor intactos.
Guía: docs/SUES_UX_FLOW.md. PR5 amplía el ajuste compacto; aún sin instalar en VPS.

Chromium145:24 combinaciones escritorio/móvil × estilos × ELEMENTS PASS;
guardar/recargar/deshacer/duplicar/copia/recuperación y render real38,31s,
decodePASS, fuente intacta yRange206. Prueba adicional en móvil/escritorio:
texto sin guardar, búsqueda/0resultados, tecladoEnter, una tarea visible,
sin scroll horizontal. Botón principal nuevo genera un vídeo real, abre Resultado
y habilita descarga;decodePASS yoriginalintacto.209tests/checkPASS.
Evidencia guided-ux.real-result.json yux-navigation.real-result.json.

VPS observado7cbccb9 por captura delactualizador yDOPAMIN/ELEMENTS visibles.
Nueva UX local verificada; su despliegue remoto pendiente por falta de acceso.
No se declara aceptación de usabilidad, mejora porcentual medida ni cierre F6/V1.
Sin créditos externos, nuevos modelos/ASR/proveedores ni dependencias deproducción.

---
## Panel compacto verificado · 19/10/2026

Carlos confirma DOPAMIN yELEMENTS visibles enapp tras actualización; captura
156756.png muestra «El editor ya usa esta versión; sin reinicio» para7cbccb9.
VPSobservado ahora7cbccb9, reemplaza ba972 como últimoestado; exportación remota
noacreditada. Carlos indica queelmenú esdemasiadolargo ydificulta encontrar cosas.

Ajuste incremental deinterfaz:estilo/estructura yguardar/deshacer siemprevisibles;
recursos,cámara,imágenes,sonido ysubtítulos enseccionesplegables. Cada subtítulo se
abre individualmente; trabajosguardados tambiénplegados. ELEMENTS con etiquetas
enespañol manteniendo valorespersistidos; al elegirformato seabre susección.


27-10-2026 · Importación del Director: versión limitada instalada en el editor activo, rama feat/paste-creative-plan-20261027 (código df1df29b9f20e4ebdb5605fe1dbcdafbeff5946e). El servicio fue reiniciado sin trabajos activos; comprobados HTML, sesión, salud y rechazo de revisión con proyecto obsoleto. En navegador real se verificaron el proyecto existente y el panel «Pegar plan del Director IA». En entorno aislado se verificaron búsqueda, selección, Drive, revisión, render, reproducción y exportación. Texto libre complejo y escucha humana completa siguen pendientes. No se envió material a Gemini. 374/375 pruebas en contenedor; la prueba Git restante pasó en el servidor. Rollback de archivos: /opt/sues-video-setup/creative-plan-file-rollback-20261027.

27-10-2026 · El botón «Preparar información para el Director IA» fue probado en navegador aislado y visto en producción. Prepara contexto local con esquema e identificador del vídeo para copiar, sin envíos automáticos a IA. Archivos web de commit be9b73dc88b23c9acbc3399fbe0cf104eb3bce64 aplicados al servicio activo.

27-10-2026 · Evaluación aislada de Qwen3-1.7B Q4 como traductor de texto (sin red, datos sintéticos): FAIL. Ante un B-roll exacto y una cadena detrás del sujeto con acercamiento y SFX, devolvió campos y tipos ajenos al esquema, duración cero y omitió la cadena. No se integró ni se aplicó su salida. Falta un intérprete fiable y autorizado para lenguaje libre general. Prueba de audio del mismo montaje con voz normalizada al 150 %: -15,5 LUFS/-1,6 dBTP frente a -29,3 LUFS/-11,7 dBTP sin normalización; no equivale a escucha humana.

27-10-2026 · Frases temporales explícitas desplegadas: validación en proyecto real de prueba reconoció una operación B-roll con recurso existente, canApply=true y sin iniciar render. 15 pruebas dirigidas y navegador aislado pasan. Código 5c59bc47726b38c4f091019c6e75efbc15714080; rollback parcial before-timed-prose. El texto complejo general sigue pendiente y no se envió material a Gemini.


28-10-2026 · REEDICIÓN TÁCTIL — EN CURSO, NO DESPLEGADA.
Rama feat/touch-editor-20261028 en /opt/sues-video-setup/touch-editor-work-20261028; base 67a17ab conserva código activo previo. Implementados inspector de palabra (color/tamaño), transformaciones de subtítulos, pistas filtradas y tira real de fotogramas, recorte SFX, región/difusión de máscara y gestos. 18/18 pruebas dirigidas con FFmpeg del runtime pasan (touch-edit, timeline-frames, custom-sfx, foreground-effects, library-sfx-cache). Navegador aislado móvil/escritorio verifica estado de color/tamaño, altura/difusión, arrastre y ausencia de desbordamiento. Fragmento real de subtítulo inspeccionado: palabra naranja ampliada visible. Fragmento real de máscara 48,3–52,3 s generado, decodificado e inspeccionado: B-roll superior con transición difusa y sujeto conservado. Una prueba navegador+renderer juntos bajo 1200 MiB falló SIGKILL; renderer aislado con mismo límite completó. Optimización de fragmento todavía en comprobación.
Evidencias y scripts: /opt/sues-video-setup/touch-editor-qa-20261028 (browser-touch.mjs, media-tests.log, mask-regression/, caption-fragment.png). Fuente original e5d48158-777e-4273-86ee-8970db623ab5 intacta, /state montado sólo lectura en QA. Sin Gemini ni proveedores nuevos.
PENDIENTE: repetir render/browser tras optimización; gestos máscara, trim/undo/recarga/aplicar, exportación; división/borrado del vídeo principal conservando capas; geometría de otros gráficos; inserción en cabezal. No afirmar todas las funciones verificadas. Antes de despliegue comparar archivos activos con base y respaldar diferencias, ejecutar suite completa, commit/push y comprobar producción. Siguiente acción exacta: leer mask-regression-v2.log y proceso 317301, inspeccionar frame v2, ampliar matriz browser y corregir fallos. Producción no contiene estos cambios.

28-10-2026 · Continuación QA táctil: 377/377 pruebas con runtime FFmpeg + 2/2 pruebas Git en host pasan mediante scripts/app/media-runtime-tests.mjs (full-suite-v2.log). Las tres pruebas antiguas que fallaban también se reprodujeron en la base 67a17ab: fixtures actualizados con fingerprint vigente y apoyos semánticos/SFX reales, sin relajar validadores. Evitada autodetección recursiva del ejecutor de pruebas. Navegador móvil y escritorio pasa cambio de palabra, color, tamaño, máscara, pellizco de máscara, SFX, recursos, ocultar/restaurar capas y deshacer; fragmentos de palabra y máscara generados y reproducidos. Recarga detectó y corrigió fallo real: al restaurar un borrador se abría el original en vez de la última preview; ahora manual puede mostrar la versión anterior con aviso explícito. browser-persistence.log confirma recuperación móvil y escritorio. CSS móvil ajustado para ampliar preview sin tapar el inspector. Selección/categoría pasan a formar parte de Deshacer y borrador. Añadir recursos instalados en cabezal implementado, aún pendiente de QA específico; trim izquierdo conserva avance de sourceIn. La escucha subjetiva NO realizada: esta sesión no admite entrada de audio.
En curso prueba de Aplicar cambios desde UI y render completo, contenedor aislado con originales sólo lectura, proceso 324001: /opt/sues-video-setup/touch-editor-qa-20261028/full-apply.log. Al terminar comprobar full-apply-result.json y fotogramas full-apply-word.png/full-apply-mask.png. Producción aún no modificada. Sesión del navegador real existente recuperada, sin pedir credenciales. Main GitHub observado cc9e390e254e82bc993b734208138b56183eccc1; HEAD local de base no está publicado. No sobrescribir main ni archivos activos ajenos. División/borrado del vídeo principal y geometría libre de otros motions siguen pendientes; no declarar edición manual completa.


29/10/2026 · CONTINUACIÓN VERIFICADA · REEDICIÓN TÁCTIL INSTALADA, NO CAPCUT COMPLETO
Esta entrada sustituye el estado «no desplegada / pruebas pendientes» de las notas anteriores del bloque táctil.
Producción: srv1841004, contenedor sues-video-editor, /app montado desde /opt/sues-video-setup/release-update.78zyka2k. Los 15 archivos de aplicación instalados coinciden con los hashes del despliegue probado; servicio en ejecución, OOM=false y ningún trabajo QUEUED/RENDERING/PUBLISHING al comprobar. Código: 697837b5dacf872991261ffd4b0f924550e1aed7, rama feat/touch-editor-20261028. La rama está publicada y desplegada por archivos; no está fusionada con main ni work/dopamin-density-20261028. Worktree: /opt/sues-video-setup/touch-editor-work-20261028. Rollback verificado: /opt/sues-video-setup/touch-editor-file-rollback-20261028.
FUNCIONA Y PROBADO: tira de miniaturas reales (muestreada, máximo 60, no una miniatura por cada fotograma); desplazamiento temporal y pistas filtradas; selección y tiradores temporales de subtítulos/B-roll/imágenes/SFX; máscara con límites de cobertura; cambio por palabra de color y tamaño; arrastrar/pellizcar subtítulos y región de B-roll detrás del sujeto; altura, difusión y opacidad de máscara; volúmenes, ocultar/restaurar capas, Deshacer y recuperar borrador tras recarga; insertar recurso instalado en el cabezal y recortar SFX avanzando sourceIn. Selección en pantalla cubierta para subtítulos y máscara; no reconocimiento universal de todas las capas.
PREVIEW: «Ver fragmento de ajuste» usa el mismo motor para un fragmento de hasta 4 s; «Aplicar cambios» genera una nueva versión completa. El reproductor conserva la versión anterior con aviso mientras hay ajustes. No hay composición final instantánea de todas las capas como CapCut.
PRUEBAS: 411/411 en runtime FFmpeg y 2/2 de despliegue/Git en host. QA móvil/escritorio y prueba autenticada HTTPS en producción pasan color/tamaño, máscara, miniaturas, recuperación, descartar y pausar, sin errores JS/overflow. Controles de añadir en 12,345 s, trim SFX, Deshacer y cobertura de máscara pasan. Dos renders completos de reedición: uno aislado (219a50a4-89b5-432f-b042-7d1cda9f29fb) y uno en producción.
RESULTADO REAL: https://editor.suesholistics.com/?project=04096518-c6e0-469e-96b6-7290fa48356b ; DONE, 70,9 s, 1080×1920 H.264/AAC, 36.759.237 bytes. Creado desde «Aplicar cambios», padre e5d48158-777e-4273-86ee-8970db623ab5 conservado. Word fire/1,6; máscara altura920/difusión300/opacidad0,8; música18%, primer SFX30%. Descargado y decodificado íntegramente; inspeccionados fotogramas activos de palabra y máscara. Esto prueba reedición; no es un nuevo plan creativo desde cero. Escucha subjetiva y aprobación creativa pendientes; no se enviaron aprobaciones automáticas. Original SHA17802a14f4d38f8cfa5427ee6f607367a6b99419b91494623e6e55bf3b6013f7 intacto. Render productivo observado ~9 minutos; no prometer respuesta instantánea.
PENDIENTE REAL: dividir/borrar trozos del vídeo principal YA EDITADO con remapeo y sincronización de todas las capas; ahora sólo existe recorte del bruto antes de preparar el plan. Geometría/tamaño/selección directa de todos los gráficos y motions; previsualización realmente inmediata de la composición completa; revisión creativa y escucha; consolidación de la rama táctil conservando las integraciones previas. No dar el timeline completo ni V1 por aceptados por número de tests. No se ha vuelto a auditar aquí el inventario de biblioteca.
EVIDENCIAS: /opt/sues-video-setup/touch-editor-qa-20261028/{production-apply-result.json,production-ui-result.json,controls-result.json,full-suite-published-qa.log,production-final-probe.json,production-word-verified.png,production-mask-verified.png}. deployment-result.json decía aún «pending» y debe considerarse actualizado por production-ui-result.json PASS.
SIGUIENTE CHAT: leer esta entrada y Roadmap Maestro; verificar hashes y rama activa antes de editar. Prioridad 1: diseñar e implementar dividir/borrar sobre timeline existente conservando original, máscaras y sincronización, sin aplanar capas. Después ampliar gestos al resto de elementos y preview. No volver a pedir subida del original ni rehacer los controles ya probados. Sin llamadas a Gemini ni nuevos servicios de pago; V1 asistida, API Gemini queda para V1.1.

## V2B CORREGIDA PRIVADA · 04/11/2026 · Remotion + vídeo 158404
- Sin cambiar producción: se recuperó VPS srv1841004 y se normalizó copia de la fuente a 30 fps para superar bloqueo de Remotion en frame147. Cuatro fragmentos Remotion exportados a 1080×1920 (MIEDO, RECONOCER, ENCAJAR y matte con borde difuminado). Ensamblaje V2B híbrido FFmpeg sobre V1 conservada, con voz/AAC intacta.
- MP4 probado `out/SUES_158404_V2B_CORREGIDA_PRIVADA_20261104.mp4`: 76,309 s / 2.289 frames / 34.174.819 bytes / sha256 `676bd5880fbf6aeed66f58257d3cd2455ea46e592fec561162cd977b1cd0819f`. Registrado como 236.º recurso en biblioteca privada del editor, ID SHA, NO aprobado para producción. Original conservado.
- QA real: `tsc` OK; tests 6/6; render frame147 y prueba de 180 frames PASS; 4 fragmentos OK; full decode imagen/audio PASS; hash audio V1=V2B; dos revisiones de contacto de 76 muestras (a 1fps y a +0,5s) sin defectos evidentes; CTA completo verificado. Sin auditoría humana de los 2.289 fotogramas ni aprobación creativa de Carlos.
- Rama `feat/remotion-cta-poc-20261103`. Commits: fuente `bd4bf3d937cab02fb62d313bc281ab54b85b1ce9`, pruebas `4634bac0b946db66ae028bd0760e89eef9439c91`, documentación `a5f6da386cf6db22a09102d0cd9ccbc338dac20f`. Ver `experiments/remotion-cta/docs/EDICION_158404_V2B_20261104.md` y Roadmap Maestro actualizado.
- Bloqueos para publicar: aceptación personal de montaje y audio, verificación final licencias/contexto de tres clips Pexels. No merge, despliegue ni costes de API. Fases/porcentajes y aceptación V1 sin cambios. Siguiente: revisión de Carlos y, tras ajustes, integrar escenas como plantilla editable del motor compartido.

## 04/11/2026 · Acceso directo a V2B + Biblioteca visible (producción)
- Proyecto independiente PREVIEW_READY `03085c90-2833-4ae9-9b81-4d5ce5205543` (EL PRECIO DE SER QUIEN NO ERES · REMOTION V2B). URL `https://editor.suesholistics.com/?project=03085c90-2833-4ae9-9b81-4d5ce5205543`. Reutiliza MP4 de 76,309 s ya editado, sin subir ni renderizar, fuente plana; capas Remotion mantenidas en rama técnica, NO integradas en timeline.
- Se añadió botón Biblioteca visible en cabecera, Mis proyectos y editor; se reutilizó la biblioteca real guardada con filtro/vista previa. Despliegue de activos estáticos en `release-mobile-layers-20261030/web`, con backup previo en `editor-backups/20261104-library-navigation`. Servicio `sues-video-editor` reiniciado y HTTPS HTTP 200. Parche versionado en `docs/patches/20261104-library-navigation-prod.patch` commit `009a70bda07201066bd70e59100250631c6017f7`.
- Verificación: perfil importado `projectReady=true`, fichero y proyecto presentes, JS sintácticamente válido y navegación comprobada estáticamente. No hay todavía QA autenticado desde móvil, ni aprobación creativa o de licencias. Roadmap Maestro actualizado. Próximo paso: revisión personal desde enlace directo.

## 04/11/2026 · Referencia 158623 · análisis tipográfico y dinámico a 4 fps
- Analizado clip enviado `158623.mp4` (SHA256 `a2c48eab4ad4c4c719b63a03a9b6c250057f460a8764830ad36620780bd29088`), captura vertical de Instagram de 7,626 s, 30 capturas observadas cada 0,25 s. Diferenciadas animaciones reales de superposiciones de Instagram y del control de volumen móvil. El cuadro de tamaños/colores/posiciones aportado por Carlos se conserva como especificación objetivo, no evidencia de tipografía/HEX exactos.
- Gramática verificada: conector blanco + protagonista tipográfico grande acumulado, billetes detrás del sujeto, isla como inserción contextual, cantidad destacada con tratamiento ambiental, cambio a pizarra blanca con texto negro de escritura progresiva e iconos explicativos. Emular jerarquías, ritmo y capas, NO copiar literalmente neones ni fijar reglas por segundos.
- Documento creado: `experiments/remotion-cta/docs/REFERENCIA_158623_ANALISIS_4FPS_20261104.md`, commit `af0c5a08720909575454f26c6f7ed9a1edeb7abc`. Próximo: traducir a `visual-beat` validable por Director IA/Remotion; verificar en reproducción 30 fps y medir con tipografía real. No cambios de código, pruebas de render, despliegue ni costes nuevos; V2B no se aprueba.

## 04/11/2026 · Corrección de prioridad: tabla técnica 158623 validada por Carlos
- Carlos confirma que la tabla de tipografía, tamaños, colores HEX, posiciones y reglas condicionales procede de una IA especializada y debe darse por **buena como especificación técnica**, sin volver a contrastarla contra los fotogramas de 4 fps.
- Actualizado `experiments/remotion-cta/docs/REFERENCIA_158623_ANALISIS_4FPS_20261104.md` para que la tabla por segundo (62–115 px, #26F7FD / #59FF00 / #FFD000, glow, contorno 6 px, X/Y, build-in acumulativo) tenga prioridad de implementación, incluidas las reglas completas de layout con sujeto y modo pizarra. Las capturas sirven para entender movimientos y hacer QA de la implementación, no para cuestionar los valores especificados.
- Preservar fidelidad cromática del preset de referencia; cualquier adaptación a Brand Kit SUES será variante opcional posterior. Sin cambio de código ni despliegue.

## 04/11/2026 · Contrato visual compartido 158623
La tabla técnica de Carlos queda codificada como `sues-visual-grammar-158623-v1` en `src/visual-grammar.js`, conectada a perfiles DOPAMIN/CALMA, catálogo del Director, plan de edición y ELEMENTS. `experiments/remotion-cta/src/SemanticVisualBeat.tsx` usa el mismo contrato y tiene composición de prueba. Skill personal SUES AI Film Director actualizada de verdad a 1.4.2 (release `pluginrel_6aeaf5a026e88191a8da0def8d2f8f6e`), con `references/GRAMATICA_VISUAL_158623.md`. Pruebas focales 11/11 PASS, TypeScript Remotion PASS, dos stills Remotion PASS. Suite general en copia aislada 302 PASS / 50 FAIL, principalmente faltan dependencias ajv y ffmpeg; otros fallos por estudiar. Sin merge ni deploy de motor; producción tiene funcionalidades adicionales que deben preservarse. V2B sin modificar ni aprobación creativa. Documento de continuidad: `docs/GRAMATICA_VISUAL_COMPARTIDA_158623_20261104.md`. Próximo paso: port seguro a versión productiva y prueba integral de vídeo real, sin sobrescribir módulos enteros.

## 04/11/2026 · Pausas de voz ≤0,7 s · V3C y editor
- Instrucción nueva de Carlos: conservar como máximo **0,7 segundos** de silencio entre frases, recortando el exceso en **audio y vídeo simultáneamente**, sin tocar palabras, preservando intros y logo final. Fuente canónica nueva `src/speech-pause-cap.js`; `src/source-cuts.js` utiliza 0,7 s al proponer cortes; 17/17 tests dirigidos PASS. Política detallada en `docs/POLITICA_SILENCIOS_07_20261104.md`.
- V3C verificada: original V3 sin alterar, siete cortes en pausas con timestamps de voz, 59 fotogramas menos (1,966667 s), 168 palabras conservadas; MP4 final 74,343 s, 1080×1920, 30fps, 2230 frames, 24.130.904 bytes, SHA256 `a519295ca72a6c508cbcf69424b0a6c7e3d36cea897a2c9c278c9f3ea426bbbf`. Full decode vídeo/audio PASS. Extraídas e inspeccionadas 74 muestras 1fps + 297 muestras 4fps. Máxima pausa según transcripción: 0,693333s; no afirmar audición humana definitiva.
- Proyecto privado de acceso directo `https://editor.suesholistics.com/?project=7032b26b-eb87-446c-8d62-39ce40f541e3`, PREVIEW_READY, transcripción retemporizada, V1/V2B/V3 conservadas. **Una nueva revisión aplanada**, no capas Remotion en UI. Producción del módulo de propuestas `source-cuts.js` actualizada con backup en `/opt/sues-video-setup/editor-backups/20261104-pausecap-proposals`; reinicio controlado, web HTTP 200, carga de regla en contenedor PASS. Sin cambios en reproductor; sin gasto de API.
- Skill privada `SUES AI Film Director` actualizada y comprobada en versión **1.4.3**, release `pluginrel_6aeb0abffdd48191854637b9d3f2a408`, recurso `references/PAUSAS_VOZ_07.md`. Las propuestas de corte manual siguen requiriendo selección/confirmación (`automaticDeletion:false`) para preservar proyectos antiguos; activar el automatismo universal como paso explícito del render nuevo en Fase 9. No declarar fase completada ni creatividad aprobada hasta revisión de Carlos.

## 04/11/2026 · V4B desde original: subtítulos íntegramente rehechos, preview privada lista
- Nuevo proyecto `d11ad5ff-c365-4187-9382-0149eb11d862` («EL PRECIO DE SER QUIEN NO ERES · V4B · SUBTÍTULOS NUEVOS»), `PREVIEW_READY`. Abrir: https://editor.suesholistics.com/?project=d11ad5ff-c365-4187-9382-0149eb11d862. Producción editor HTTP 200 después de registrar proyecto y reiniciar servicio; código web sin modificaciones nuevas.
- Imagen nueva desde grabación sin subtítulos `public/full/source-cfr30.mp4`, base limpia `public/v4/clean-base-v4.mp4`; motion y 168 palabras de voz renderizados como NUEVAS capas Remotion, **no sobre MP4 V2B/V3C con textos incrustados**. 78 beats y 32 palabras clave semánticas, centradas; tablas técnicas `158623`; corrección de cruce de layouts en segundo 54. Audio conservado de V3C ya editada para respetar voz y silencios <=0,7 s. V1/V2B/V3C intactas.
- Preview privada `SUES_158404_V4B_DESDE_ORIGINAL_RECONSTRUIDO_PREVIEW720_20261104.mp4`, 11.561.089 bytes, H.264/AAC 720×1280, 30 fps, 2.230 frames, 74,333333 s, SHA256 `3c8e608f29021972302ac8adaa8f7097c3b500e38d6e18d91ea23c44c806ff82`. `faststart` y grabación única en biblioteca de proyectos.
- QA verificado: `tsc --noEmit` PASS; 13 segmentos de 2.230 frames; FFmpeg decode completo audio/vídeo PASS; 74 fotogramas a 1 fps y 297 a 4 fps extraídos y hojas de contacto visualmente revisadas, sin palabras protagonistas descentradas/recortes de texto evidentes. No afirmar auditoría exhaustiva de 2.230 frames ni calidad creativa aprobada. Editor accesible; no pruebas visuales reales del reproductor autenticado en móvil.
- Fuentes versionadas en rama de desarrollo, informe `experiments/remotion-cta/docs/EDICION_158404_V4B_20261104.md` commit `da6e44af32296969e8632b66cc78d0c0a8b8baf9`. Assets MP4/logo permanecen privados en VPS/Drive, no se subieron a GitHub. Sin merge, coste nuevo de API 0, ni Full HD final: **preview 720p** pendiente de revisión de Carlos, licencia B-roll y export a 1080p tras aceptación. Progreso de Fase 9 y global no modificados.

## 04/11/2026 · Master Director: preview asíncrona y límites de memoria
- Implementación aislada en rama: solicitud de preview asíncrona con persistencia de estado y recuperación segura; protección de memoria y copias en streaming. Prueba sintética autenticada de 24 s con Remotion, audio, auditoría técnica, Range e idempotencia PASS. Prueba técnica de 65,1 s de la copia normalizada 158404 en curso; intentos anteriores incompletos. No representa un montaje creativo ni prueba de exportación final. Detalles y limitaciones en `docs/SUES_MASTER_DIRECTOR_WORK_PREVIEW_20261104.md`. Sin despliegue, gasto ni publicación.

- Actualización: el render limitado de 65,1 s no terminó por el máximo de 10 minutos; se aumentó el límite a 30 minutos sin desactivar el control de memoria y se inició una nueva prueba. 113/113 pruebas específicas de la copia y 2/2 de renderizador en el árbol PASS; regresión con exportación móvil real PASS, batería general aún en curso. Ninguna de estas pruebas valida un Reel creativo final.

- Regresión aislada: 543/548. Dos fallos presentes en base productiva; Git ausente de imagen (PASS en host); preview bloqueada por contenedor menor que requisito de memoria (PASS en host); máscara FFmpeg PASS al repetir con 768 MiB tras fallar fixture con 384 MiB. Suite completa aún no limpia.

- Prueba técnica aislada 158404 completada: 65,109 s, 1953 fotogramas a 30 fps, preview privada 270×480 con audio, SHA256 `84489cd837f55d1a147adbddfdedaf452148b6ef6bcb11d5fb36b6ee7306d3b9`. Auditoría técnica separada con decodificación completa PASS; Range e idempotencia PASS. Fuente es copia normalizada, plan y contexto simulados. Sin revisión artística, Reel terminado ni exportación final.

- Master Director en rama aislada: curvas de animación `linear`, `ease-in`, `ease-out`, `ease-in-out` implementadas y preservadas con cubic-bezier estándar; `spring` sigue bloqueado. 8/8 pruebas dirigidas, TypeScript y fotograma sintético Remotion PASS. No implica aceptación audiovisual ni despliegue. Detalle en `docs/SUES_MASTER_DIRECTOR_WORK_PREVIEW_20261104.md`.

- UI aislada Master Director: selección de curva por fotograma, guardada en versión nueva con revisión requerida. Smoke Chromium escritorio/móvil PASS con backend de prueba; no desplegado.

- UI aislada Master Director ampliada para editar valores existentes de keyframes con versionado. Prueba de navegador escritorio/móvil PASS con fixture simulado; sin despliegue.

- Prueba aislada autenticada de preview sintética con animación ease-in-out: 24 s con render Remotion real, audio, auditoría técnica independiente, Range e idempotencia PASS. No equivale a calidad creativa aprobada.

- Reel 158541 recibido: archivo ya editado 13,2 s. El original carece de SAR y se bloqueó con seguridad. Una copia privada con SAR 1:1 asumido, sin recodificación y con todos los fotogramas decodificados idénticos, permitió prueba técnica autenticada Remotion: 396 frames, audio y decode completo, Range e idempotencia PASS. Plan y transcripción simulados; sin revisión creativa ni Reel completo. Ver `docs/SUES_MASTER_DIRECTOR_WORK_PREVIEW_20261104.md`. Sin despliegue, publicación ni coste.

- Master Director aislado: corregido reintento de preview tras BLOCKED/FAILED conservando idempotencia en conexiones inciertas; geometría no verificada se explica en UI. Browser desktop/mobile PASS con servicio simulado. Sin despliegue.

- Master Director: bruto de práctica de Drive, 30,2 s; análisis local y plan preliminar aplicado en aislamiento, dos previews técnicas PASS, corrección de ubicación de texto y QA visual parcial. Política simulada, derechos de tercero, acabado cinematográfico y auditoría completos pendientes; sin despliegue ni publicación.

- Master Director rama aislada: validación narrativa basada en fases documentadas, evidencia requerida, aviso de fases sin documentar y sin inventar moraleja/caída. Mantiene compatibilidad del modo estricto y exige nueva revisión cuando cambie contexto. 27 pruebas dirigidas, 116 específicas y Chromium escritorio/móvil PASS con fixtures. No acredita comprensión audiovisual integral ni despliegue.

- Arco observado comprobado con bruto privado y transcripción local: 20 reglas procesadas, fases documentadas, moraleja sin documentar y cinco capas preparadas PASS en proveedor real con derechos de recursos simulados. No demuestra comprensión audiovisual completa, verificación de derechos ni autorización creativa.

- Master Director: arranque normal admite configuración de preview opt-in con rutas y SHA de tres puntos de entrada validados antes de iniciar; por defecto desactivado. 2 tests de configuración/arranque HTTP y 117 pruebas específicas PASS. No protege dependencias transitivas ni sustituye política real/rollback; no configurado ni desplegado en producción.

- Master Director: configuración privada de preview rechaza rutas no normalizadas, directorios padres inseguros o enlaces simbólicos; 122/122 pruebas Master Director en rama PASS. No protege dependencias transitivas ni elimina carreras de archivos; aún requiere runtime inmutable y validación de producción. Sin despliegue.

- Seguridad y perfiles: política del cerebro rechaza ficheros de otro propietario, rutas o directorios inseguros; estilos ajenos a CALMA y DOPAMIN se bloquean en vez de convertirse silenciosamente a CALMA. 122 pruebas específicas PASS. ELEMENTS aún no integrado como perfil; producción intacta.

- Preparación de política: comprobador offline de solo lectura valida bytes, metadatos y 20 reglas para tres IDs seleccionados; no crea política ni modifica biblioteca. 125 pruebas del cerebro PASS. Los tres tapices reales figuran como propios, pero carecen de metadatos V2 de prueba/licencia, por lo que el comprobador bloquea correctamente la activación; no se deben inventar pruebas.

- Regresión 05/11: al probar sobre copia productiva se detectó que alteraciones rápidas del mismo tamaño podían conservar mtime/ctime y evadir caché de integridad de live preview. En rama y staging se recalcula SHA antes de servir cada petición; 30 alteraciones repetidas y suite live PASS. Ensayo local 40 MiB × 5 = 312 ms; impacto en reproducción/cargas grandes pendiente de medir. Sin cambios productivos. Batería inicial 550/552 (Git ausente del contenedor, prueba aislada PASS en host; fallo de integridad corregido).

- Integración nativa: aprobación o modo autónomo conecta con importador existente, revisa de nuevo plan/versión/evidencia y crea versión hija editable con petición idempotente; operaciones incompatibles se bloquean. Test autenticado con FFmpeg real produjo MP4 privado sintético 12 s, audio y decode completo PASS; interfaz escritorio supervisado y móvil autónomo PASS con fixtures y acciones DOM, sin evaluar visibilidad de todos los controles. 125 específicas PASS en host y render real PASS en contenedor. Sin despliegue ni aprobación artística.
- Regresión de base productiva aislada, antes de esta conexión nativa: 554/554 ejecutadas PASS con dos tests actualizados en staging para la cola/límite actual; test Git omitido en contenedor y superado por separado en host. No equivale a batería completa posterior a la conexión ni a auditoría creativa.

- ELEMENTS nativo conectado como formato combinable con CALMA/DOPAMIN: LIST, RANKING, COMPARE, Q&A, REVEAL y FLOW con copy y anclas explícitas, sin reemplazar elementos existentes sin autorización; presentación a pantalla completa declarada. 21 pruebas dirigidas PASS; MP4 sintético privado 12 s con LIST, audio y decode completo PASS con FFmpeg real. No equivale a acabados artísticos avanzados ni Remotion por capas; evaluación audiovisual pendiente. Batería de rama 127 PASS, una prueba real omitida por falta de FFmpeg en host y superada aparte en contenedor.

- Integración completa en copia productiva: 558/558 casos ejecutados PASS (prueba Git omitida en contenedor y PASS por separado en host; dos tests de base ajustados en staging). Generador reproducible crea candidato bajo /tmp, verifica 458 hashes de la base antes y después de copiar y bloquea cambios inesperados; candidato previo 141/141 pruebas dirigidas PASS. Runtime Remotion no instalado ni fijado. Fotogramas sintéticos LIST revisados de forma parcial; no sustituye revisión audiovisual ni artística. Sin despliegue.

### 10/11/2026 · FableCut private automation second checkpoint
63/63 directed tests; 24 native commands, verified source intake, exact approved story batch, isolated render copy parity. QA015 3s/90f and QA018 five operations 1s/30f 1080x1920 with complete technical proofs. DAEDAL 394 files/12 CC0 licences hash verified; QA020 real riser inserted. Actual brand master commercial provenance and new recording acceptance remain pending. See docs/engine-next/FABLECUT_STORY_AUTOMATION_20261110.md. No deployment.
