# VISION

Objetos, seguimiento, profundidad relativa y señalamiento.

**Estado:** fundación; gates de aceptación abiertos. No es una aplicación final.

- [Investigación](research.md)
- [Contrato](contract.json)
- [Código](src/index.mjs)
- [Pruebas](tests/)
- [Datos](data/manifest.json)
- [Benchmark](bench/README.md)
- [Evidencia](evidence/README.md)

## Funcionalidades objetivo
- object boxes
- persistent track IDs
- segmentation
- relative depth
- occlusion
- pointed object
- uncertainty

## API de salida
- `vision.objects`
- `vision.depth`
- `vision.target`
- `vision.lost`
