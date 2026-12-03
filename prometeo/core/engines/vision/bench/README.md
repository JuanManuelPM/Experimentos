# Benchmark · VISION

Ejecutar cada algoritmo sobre las mismas entradas y ground truth independiente. Guardar versión del motor, modelo, parámetros, hashes, hardware, muestras, errores, latencia y resultados por condición. Los objetivos del contrato son:

- `map`: mAP50 >=.85 selected categories
- `idf1`: IDF1 >=.90
- `depth`: relative ordering >=.90
- `point`: 95/100 pointed objects
- `occlusion`: recovery >=.90
- `unknown`: reject unknown objects
- `multi`: 10 tracked objects
- `fps`: light detector >=15 FPS on reference device

No hay resultados de aceptación todavía. Los tests unitarios en tests/ no sustituyen este benchmark.
