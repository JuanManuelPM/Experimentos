# Investigación · HANDS

Fuentes candidatas a inspeccionar; no se han comparado experimentalmente todos los modelos.

- [MediaPipe Hand Landmarker](https://ai.google.dev/edge/mediapipe/solutions/vision/hand_landmarker/web_js)
- [Gesture Recognizer](https://ai.google.dev/edge/mediapipe/solutions/vision/gesture_recognizer/web_js)
- [One Euro Filter](https://cristal.univ-lille.fr/~casiez/1euro/)
- [HaGRID](https://github.com/hukenovs/hagrid)
- [Jester](https://www.qualcomm.com/developer/software/jester-dataset)

## Experimentos
1. Index fingertip baseline
2. Palm centroid
3. Index axis
4. Adaptive One Euro filter
5. Pinch onset target anchor and release rebasing
6. Hybrid anchored pointer plus palm-relative drag
7. Per-hand identity and two-hand transforms
8. Alternate push/dwell selection

## Reutilización
- `prometeo/live/engine.mjs`
- `prometeo/live/dual-gesture.mjs`

Registrar licencia, versión, acceso, coste, hardware y resultados antes de elegir una solución.
