# Protocolo de captura de referencias

## HANDS primero
Cámara frontal, resolución de pantalla registrada, objetivos de 20/40 px con posición conocida. Grabar secuencias completas: apuntar, mantener, pinza, arrastrar, soltar, volver a abrir. Guardar video y timestamps de objetivos/eventos intencionales anotados por observador independiente. Variar 10 participantes, mano dominante y no dominante, distancia, iluminación, velocidad y oclusión. No inferir ground truth del detector evaluado. Sesiones de ajuste separadas de prueba.

## COMMAND y SPEECH
Frases exactas, negativas acústicamente parecidas, conversaciones, ruido y voz de salida del sistema. Anotar inicio/fin de palabra de activación y comando, acción esperada, transcripción y hablante. No grabar conversaciones ajenas sin autorización.

## Otros motores
FACE: movimientos controlados y targets de mirada calibrados. BODY: referencia calibrada o anotación independiente y secuencias de soporte/oclusión. HEARING: inicio/fin de acontecimientos y etiquetas simultáneas. VISION: cajas, IDs y pares de profundidad relativa independientes. VOICE: textos, evaluación ciega y consentimiento de voces. FUSION: acciones esperadas, señales observadas, negativas ambiguas y tiempos.

Cada caso debe indicar si es humano natural, composición, simulación o captura de modelo. Las trazas derivadas de un modelo no constituyen referencia independiente. Datos privados fuera de Git. No se publica información personal por defecto.
