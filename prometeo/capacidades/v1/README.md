# PROMETEO · Capacidades v1.0.0
Una biblioteca compartida, no una aprobación artística ni una nueva ROOT.
Public URL: https://juanmanuelpm.github.io/Experimentos/prometeo/capacidades/v1/
Import: `import {mount} from 'https://juanmanuelpm.github.io/Experimentos/prometeo/capacidades/v1/sdk.mjs';`
```js
const handle = mount(document.querySelector('#sensor'), {
  models: ['hand','asr'],
  onData(id,data,time) { /* use model result */ },
  onStatus(id,state,message) { /* loading/error/active */ }
});
// handle.stop(); handle.destroy();
```
Or embed runtime.html?models=hand with iframe allow="camera". For cross-origin applications use SDK (origin and source checked), HTTPS and embedding permissions. User activates sensors inside visible frame; data events are sent only to the embedding origin; no raw microphone/camera frames transmitted by bridge. Depth maps and landmarks/transcripts are sensitive data; no persistence by default. Dependencies download from CDN / Hugging Face; no paid inference API. One mount per scene to share camera/mic. Destroy on scene exit.
Manifest defines six selectable adapters, eight small prototypes, seven planned recipes. Prototypes are not finished works; no 3D retargeting, calibrated metric depth, timestamps, final ASR pass, LLM or cinematic output. Parakeet worker reused from stt/live/asr-worker.js. Runtime adapted from stt/senses/index.html blob 4f90a67f5754b04c7d5db0ead70e4be7bd9675fd. External projects are references, not imported or license-reviewed. Browser/Android tests NOT RUN. JS syntax checked via V8. 

## Creative prototypes
```js
import {mountExperience} from 'https://juanmanuelpm.github.io/Experimentos/prometeo/capacidades/v1/sdk.mjs';
const work = mountExperience(document.querySelector('#scene'), 'hechicero');
// work.destroy() when leaving the scene.
```
mountWork selects a recipe's sensor inputs; mountExperience mounts the prototype itself. Recipes without a prototype fail explicitly rather than impersonating a finished work.
