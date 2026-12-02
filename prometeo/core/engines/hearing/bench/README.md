# Benchmark · HEARING

Ejecutar cada algoritmo sobre las mismas entradas y ground truth independiente. Guardar versión del motor, modelo, parámetros, hashes, hardware, muestras, errores, latencia y resultados por condición. Los objetivos del contrato son:

- `categories`: 20 initial classes
- `corpus`: 50 independent recordings per class
- `f1`: macro F1 >=.90
- `overlap`: overlap F1 >=.80
- `latency`: brief events <=1.2 s
- `unknown`: reject unsupported events
- `negative`: <=1 false command /8 h
- `duration`: 8 h continuous

No hay resultados de aceptación todavía. Los tests unitarios en tests/ no sustituyen este benchmark.
