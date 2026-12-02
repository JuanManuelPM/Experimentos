# FACE

Canales de movimiento facial, sin atribuir estados mentales.

**Estado:** fundación; gates de aceptación abiertos. No es una aplicación final.

- [Investigación](research.md)
- [Contrato](contract.json)
- [Código](src/index.mjs)
- [Pruebas](tests/)
- [Datos](data/manifest.json)
- [Benchmark](bench/README.md)
- [Evidencia](evidence/README.md)

## Funcionalidades objetivo
- landmarks
- 52 expression channels
- neutral calibration
- head orientation
- blink left/right
- approximate gaze
- uncertainty
- record/replay

## API de salida
- `face.channels`
- `face.head`
- `face.gaze`
- `face.lost`
