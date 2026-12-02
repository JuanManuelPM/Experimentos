# BODY

Captura de postura y movimiento, exportación independiente del avatar.

**Estado:** fundación; gates de aceptación abiertos. No es una aplicación final.

- [Investigación](research.md)
- [Contrato](contract.json)
- [Código](src/index.mjs)
- [Pruebas](tests/)
- [Datos](data/manifest.json)
- [Benchmark](bench/README.md)
- [Evidencia](evidence/README.md)

## Funcionalidades objetivo
- joint tracking
- orientation
- motion capture
- occlusion
- record
- replay
- skeletal export
- ground contact

## API de salida
- `body.pose`
- `body.bones`
- `body.lost`
