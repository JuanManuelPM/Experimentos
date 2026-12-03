# Investigación · VOICE

Fuentes candidatas a inspeccionar; no se han comparado experimentalmente todos los modelos.

- [Qwen3-TTS](https://github.com/QwenLM/Qwen3-TTS)
- [MMS Spanish](https://huggingface.co/facebook/mms-tts-spa)
- [Montreal Forced Aligner](https://montreal-forced-aligner.readthedocs.io/)

## Experimentos
1. Recover exact WalkieChat provider and samples
2. Compare same text and voice across engines
3. Chunk boundaries and gapless playback
4. Cache identity includes engine and parameters
5. Forced alignment; never fabricate phoneme timestamps

## Reutilización
- `prometeo/capacidades/v9/voice.mjs`
- `prometeo/live/releases/vox-r005.mjs`

Registrar licencia, versión, acceso, coste, hardware y resultados antes de elegir una solución.
