# COMMAND

Palabra de activación e instrucciones de voz deterministas.

**Estado:** fundación; gates de aceptación abiertos. No es una aplicación final.

- [Investigación](research.md)
- [Contrato](contract.json)
- [Código](src/index.mjs)
- [Pruebas](tests/)
- [Datos](data/manifest.json)
- [Benchmark](bench/README.md)
- [Evidencia](evidence/README.md)

## Funcionalidades objetivo
- wake phrase
- direct commands
- command window
- numeric parameters
- cancel
- confirm
- custom aliases
- deduplication
- self-audio guard
- authorized speaker optional

## API de salida
- `command.wake`
- `command.action`
- `command.cancel`
- `command.expired`
- `command.reject`
