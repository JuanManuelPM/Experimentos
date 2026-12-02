# Investigación · SPEECH

Fuentes candidatas a inspeccionar; no se han comparado experimentalmente todos los modelos.

- [Parakeet TDT](https://huggingface.co/nvidia/parakeet-tdt-0.6b-v3)
- [parakeet.js](https://www.npmjs.com/package/parakeet.js)
- [Whisper](https://github.com/openai/whisper)
- [pyannote](https://github.com/pyannote/pyannote-audio)
- [Common Voice](https://commonvoice.mozilla.org/)

## Experimentos
1. Parakeet vs Whisper on same Spanish corpus
2. VAD and overlaps
3. Word timestamps exposed by actual backend
4. Diarization independent of ASR
5. Long file and real-time buffering

## Reutilización
- `stt/live/asr-worker.js`
- `prometeo/live/audio-hub.mjs`
- `prometeo/live/releases/echo-r007.mjs`

Registrar licencia, versión, acceso, coste, hardware y resultados antes de elegir una solución.
