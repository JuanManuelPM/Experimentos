# Arquitectura

Entrada real o grabada → adaptador de inferencia → observación con reloj monotónico → motor puro → evento tipado → consumidor. No hay dependencias de UI en los motores. Un detector no equivale a una interacción.

- Cámara y micrófono: permisos explícitos, captura local, cierre de tracks y limpieza. Un reloj de sesión en milisegundos; reloj de audio se alinea mediante timestamp de captura, no de llegada.
- Modos: LIVE (entrada real), DEMO (archivo), BENCHMARK (referencia independiente), DEBUG (observaciones y trazas). Los modos no cambian la lógica del motor.
- Cada evento tiene source, type, t, payload, confidence opcional e id; el dato desconocido es null o ausencia, nunca cero inventado.
- FUSION usa una lista de acciones permitidas y rechaza ambigüedad o pérdida de información.
- HANDS separa el puntero de la confirmación; el cierre de dedos no debe mover el objetivo. El arrastre usa desplazamiento de palma relativo al agarre.
- COMMAND puede consumir un detector acústico de activación dedicado o finales de SPEECH; no se exige el motor de transcripción entero para ejecutar un comando si existe un KWS independiente.
- Los motores no ejecutan acciones del sistema operativo por sí solos.

## Contratos
Ver CORE.json y cada contract.json. Las cantidades y umbrales son objetivos, no mediciones. La latencia de inferencia no equivale a latencia extremo a extremo.
