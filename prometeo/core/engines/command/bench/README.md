# Benchmark · COMMAND

Ejecutar cada algoritmo sobre las mismas entradas y ground truth independiente. Guardar versión del motor, modelo, parámetros, hashes, hardware, muestras, errores, latencia y resultados por condición. Los objetivos del contrato son:

- `wake`: wake recall >= .98
- `command`: post-wake action accuracy >= .98
- `parameter`: parameter accuracy >= .95
- `cancel`: 100/100 cancellation
- `duplicate`: 0 duplicates /100
- `negative`: <=1 false activation /8 h
- `wakeLatency`: wake p95 <=300 ms after word
- `commandLatency`: command p95 <=500 ms after utterance
- `noise`: accuracy >=.90 in moderate noise

No hay resultados de aceptación todavía. Los tests unitarios en tests/ no sustituyen este benchmark.
