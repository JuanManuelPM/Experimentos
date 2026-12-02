# Benchmark · SPEECH

Ejecutar cada algoritmo sobre las mismas entradas y ground truth independiente. Guardar versión del motor, modelo, parámetros, hashes, hardware, muestras, errores, latencia y resultados por condición. Los objetivos del contrato son:

- `werClean`: WER <=.10 clean audio
- `werNoise`: WER <=.20 moderate noise
- `wordTime`: median absolute word timestamp error <=200 ms
- `hour`: 60 min continuous
- `loss`: zero lost segments
- `der`: diarization error <=.15 on reference conversations
- `silence`: no fabricated text on silence
- `rtf`: real-time factor <=1
- `export`: TXT JSON SRT VTT verified

No hay resultados de aceptación todavía. Los tests unitarios en tests/ no sustituyen este benchmark.
