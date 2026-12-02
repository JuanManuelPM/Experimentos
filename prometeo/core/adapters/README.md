# Adaptadores

- browser.mjs: MediaPipe fijado a la versión recuperada de LIVE; manos, rostro, cuerpo, YAMNet y detección de objetos si se proporciona un modelo revisado. No confundir etiqueta de mano con seguimiento de identidad verificado.
- legacy.mjs: Parakeet recuperado, profundidad relativa y MMS español; word timestamps y phonemes se devuelven null porque el backend anterior no los expone. Ninguna prueba confirma la voz de WalkieChat.
- capture.mjs: cámara y micrófono explícitos, cierre de tracks, reloj de sesión. arrivalMs no es timestamp de captura; sincronización audiovisual de 50 ms pendiente.

Los motores puros pueden sustituir estos adaptadores. No se descargan modelos al importar. Las redes externas son necesarias para primera carga de los modelos. Las licencias deberán verificarse antes de redistribuir los pesos.
