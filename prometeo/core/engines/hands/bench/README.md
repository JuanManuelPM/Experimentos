# Benchmark · HANDS

Ejecutar cada algoritmo sobre las mismas entradas y ground truth independiente. Guardar versión del motor, modelo, parámetros, hashes, hardware, muestras, errores, latencia y resultados por condición. Los objetivos del contrato son:

- `target40`: 98/100 correct selections at 40 px
- `target20`: 95/100 at 20 px
- `pinchShift`: p95 <= 6 px at 1920x1080
- `jitter`: RMS <= 3 px
- `latency`: motion p95 <= 100 ms
- `drag`: 98/100 correct grab/drag/release
- `duplicate`: 0 unintended duplicates / 100
- `static`: macro F1 >= .95
- `dynamic`: macro F1 >= .95
- `negative`: 0 accidental actions in 8 h natural negative footage
- `loss`: safe cancellation on tracking loss
- `dual`: two-hand recognition >= .95

No hay resultados de aceptación todavía. Los tests unitarios en tests/ no sustituyen este benchmark.
