# Benchmark · FUSION

Ejecutar cada algoritmo sobre las mismas entradas y ground truth independiente. Guardar versión del motor, modelo, parámetros, hashes, hardware, muestras, errores, latencia y resultados por condición. Los objetivos del contrato son:

- `sequences`: 200 sequences
- `accuracy`: >=.95 correct interpretation
- `sync`: temporal association error <=50 ms
- `conflict`: resolve or cancel
- `insufficient`: no action without required evidence
- `duplicate`: zero duplicated actions
- `loss`: safe recovery
- `invented`: zero fabricated perceptions in corpus
- `duration`: 60 min simultaneous

No hay resultados de aceptación todavía. Los tests unitarios en tests/ no sustituyen este benchmark.
