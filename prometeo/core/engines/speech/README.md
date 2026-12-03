# SPEECH

ASR continuo, temporal y verificable.

**Estado:** fundación; gates de aceptación abiertos. No es una aplicación final.

- [Investigación](research.md)
- [Contrato](contract.json)
- [Código](src/index.mjs)
- [Pruebas](tests/)
- [Datos](data/manifest.json)
- [Benchmark](bench/README.md)
- [Evidencia](evidence/README.md)

## Funcionalidades objetivo
- streaming
- files
- VAD
- partial/final segments
- word timing
- speaker labels
- editing
- search
- TXT/JSON/SRT/VTT
- coverage tracking

## API de salida
- `speech.partial`
- `speech.final`
- `speech.coverage`
- `speech.word`
