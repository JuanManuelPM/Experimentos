# Investigación · COMMAND

Fuentes candidatas a inspeccionar; no se han comparado experimentalmente todos los modelos.

- [Porcupine](https://picovoice.ai/platform/porcupine/)
- [openWakeWord (Spanish not established)](https://github.com/dscripka/openWakeWord)
- [Silero VAD](https://github.com/snakers4/silero-vad)
- [Parakeet](https://huggingface.co/nvidia/parakeet-tdt-0.6b-v3)

## Experimentos
1. Dedicated Spanish keyword detector vs ASR phrase gate
2. Noise and echo rejection
3. Direct commands vs wake-command sequence
4. Bounded parameter grammar
5. Abstention and cancellation

## Reutilización
- `prometeo/live/anima-brain.mjs`
- `stt/live/asr-worker.js`

Registrar licencia, versión, acceso, coste, hardware y resultados antes de elegir una solución.
