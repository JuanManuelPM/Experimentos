# Benchmark · BODY

Ejecutar cada algoritmo sobre las mismas entradas y ground truth independiente. Guardar versión del motor, modelo, parámetros, hashes, hardware, muestras, errores, latencia y resultados por condición. Los objetivos del contrato son:

- `angles`: mean angular error <=15 degrees
- `joints`: visible joints >=.95 under defined tolerance
- `motions`: 30 sequences each walk/turn/squat
- `feet`: foot slip <=5 cm calibrated
- `bones`: bone length variation <=5% calibrated
- `latency`: p95 <=120 ms
- `duration`: 30 min recording
- `rigs`: 3 skeletons
- `export`: JSON and skeletal animation

No hay resultados de aceptación todavía. Los tests unitarios en tests/ no sustituyen este benchmark.
