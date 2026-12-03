# PROMETEO CORE

Biblioteca de motores, no galería de aplicaciones. LIVE anterior permanece intacto en `prometeo/live/`.

## Inicio

Desde esta carpeta: `npm test`, `npm run audit`, `npm run benchmark`. No se necesita instalar dependencias para las pruebas puras. Los adaptadores de navegador sí requieren descargar modelos externos y permisos explícitos.

| Motor | Responsabilidad |
|---|---|
| [HANDS](engines/hands/) | Interacción manual precisa, independiente de aplicaciones |
| [COMMAND](engines/command/) | Palabra de activación e instrucciones de voz deterministas |
| [SPEECH](engines/speech/) | ASR continuo, temporal y verificable |
| [FACE](engines/face/) | Canales de movimiento facial, sin atribuir estados mentales |
| [BODY](engines/body/) | Captura de postura y movimiento, exportación independiente del avatar |
| [HEARING](engines/hearing/) | Acontecimientos acústicos, no palabras |
| [VISION](engines/vision/) | Objetos, seguimiento, profundidad relativa y señalamiento |
| [VOICE](engines/voice/) | Síntesis vocal consistente y reutilizable |
| [FUSION](engines/fusion/) | Asociación temporal y ejecución segura de acciones multimodales |

Cada motor contiene `src/`, `tests/`, `data/`, `bench/`, `evidence/`, investigación y contrato. El contrato distingue métricas objetivo, pruebas de lógica, evidencia de modelo y validación humana. Todos los gates empiezan abiertos. No se han descargado los datasets masivos ni se ha certificado una experiencia de uso.

[Arquitectura](docs/architecture.md) · [Protocolo](docs/production.md) · [Banco de pruebas](test-lab/README.md) · [Recuperación](docs/reuse.md)
