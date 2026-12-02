# Benchmark · FACE

Ejecutar cada algoritmo sobre las mismas entradas y ground truth independiente. Guardar versión del motor, modelo, parámetros, hashes, hardware, muestras, errores, latencia y resultados por condición. Los objetivos del contrato son:

- `expressions`: 10 motions detection >=.95
- `blink`: independent eyelids
- `crossTalk`: measure and minimize cross-channel interference
- `head`: angular error <=5 degrees
- `gaze`: calibrated gaze error <=5 degrees
- `latency`: p95 <=100 ms
- `occlusion`: recovery <=500 ms
- `duration`: 30 min continuous
- `conditions`: glasses/lighting/distance separate results

No hay resultados de aceptación todavía. Los tests unitarios en tests/ no sustituyen este benchmark.
