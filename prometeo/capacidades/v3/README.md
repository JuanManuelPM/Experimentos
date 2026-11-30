# PROMETEO · Proyección V3
Gallery: https://juanmanuelpm.github.io/Experimentos/prometeo/capacidades/v3/
Only playback, pause, and horizontal swipe (arrow keys on desktop). No camera or mic permission needed. The source videos are loaded directly from Wikimedia, not rehosted. Actual MediaPipe VIDEO mode drives the v2 portrait / hands / puppet; Depth Anything runs in worker. Voice uses the recovered public Prometeo strategy endpoint, GET cache then POST with a fixed new sample text, not browser speech synthesis. The audio classifier and Parakeet consume the generated recording, not simulated data. TTS captions are proportional progress, NOT word-level alignment; ASR captions are actual provisional chunk results. The endpoint is related to historical Qwen TTS; exact WalkieChat source and availability are not verified. No claim of cinematic quality or real-video execution: external DNS in test container blocked downloads.
## Source credits
- Rostro: [20140529_-_Smiling.webm](https://commons.wikimedia.org/wiki/File:20140529_-_Smiling.webm), Pleclown · Wikimedia Commons. Original video unmodified; live separate visualization. See original source for author and license.
- Cabeza: [Head_Shake.webm](https://commons.wikimedia.org/wiki/File:Head_Shake.webm), NMu11er · CC BY-SA 4.0. Original video unmodified; live separate visualization. See original source for author and license.
- Manos: [HandWaveExample.webm](https://commons.wikimedia.org/wiki/File:HandWaveExample.webm), NMu11er · CC BY-SA 4.0. Original video unmodified; live separate visualization. See original source for author and license.
- Movimiento: [Squat_-_exercise_demonstration_video.webm](https://commons.wikimedia.org/wiki/File:Squat_-_exercise_demonstration_video.webm), Fuente y licencia · Wikimedia Commons. Original video unmodified; live separate visualization. See original source for author and license.
- Profundidad: [Squat_-_exercise_demonstration_video.webm](https://commons.wikimedia.org/wiki/File:Squat_-_exercise_demonstration_video.webm), Fuente y licencia · Wikimedia Commons. Original video unmodified; live separate visualization. See original source for author and license.
## Licensing
CC BY-SA 4.0: https://creativecommons.org/licenses/by-sa/4.0/ (head shake and hand wave; original sources). Original video credits are linked in paused state. No face identity inference.
## Tests
JS parsing of gallery and depth worker; source URLs reconstructed from Wikimedia canonical filenames. Real media, visual results, remote model, Android, remote TTS NOT RUN.

## Interaction regression tests
9/9 V8 tests with mocked DOM: start, video source, play label, slide navigation, keyboard, swipe, cancel during model loading, ASR overlap merge. NOT a real browser test.
