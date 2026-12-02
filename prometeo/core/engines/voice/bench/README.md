# Benchmark · VOICE

Ejecutar cada algoritmo sobre las mismas entradas y ground truth independiente. Guardar versión del motor, modelo, parámetros, hashes, hardware, muestras, errores, latencia y resultados por condición. Los objetivos del contrato son:

- `texts`: 50 reference texts
- `identity`: >=.95 perceived identity consistency
- `pronunciation`: >=.98 evaluated words
- `firstAudio`: <=1.5 s after warmup target
- `long`: 30 min narration
- `loss`: zero missing chunks/cuts
- `phonemes`: median error <=80 ms
- `emotion`: >=.85 human recognition
- `cache`: 100% valid identical cache hits

No hay resultados de aceptación todavía. Los tests unitarios en tests/ no sustituyen este benchmark.
