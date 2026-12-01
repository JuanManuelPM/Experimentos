# PROMETEO · Espejo 3D / V4
Two actual VRM v1.1.3 Perfect Sync base models (female / male) from https://github.com/hinzka/52blendshapes-for-VRoid-face. The README permits use and modification, including commercial use, subject to third-party rights. Model source provides 52 blendshapes; actual renderer mappings must be inspected in real browser. Luna and Nix are local labels, not bespoke completed character designs. No chibi asset yet.
Four verified Wikimedia source pages, original videos streamed unchanged. Clément Bucco-Lechat, CC BY-SA 3.0 (https://creativecommons.org/licenses/by-sa/3.0/). See source pages for personality-rights notice. No identity recognition or stored biometric profiles.
- Sonrisa: https://commons.wikimedia.org/wiki/File:20140529_-_Smiling.webm
- Sorpresa: https://commons.wikimedia.org/wiki/File:20140529_-_Surprised.webm
- Parpadeo: https://commons.wikimedia.org/wiki/File:20140529_-_Blinking.webm
- Mirada: https://commons.wikimedia.org/wiki/File:20140529_-_Rolling_eyes.webm
Primary UI: fullscreen 3D, source video, play/pause, horizontal swipe, minimal source credit. Eight slides (4 clips per model). No webcam required. Model is reused between adjacent clips. Avatar code is a reusable module (createAvatar, update, destroy); rig separates input from renderer. V3 remains available for voice and other sensors.
Verification: source URL/metadata checked, JS parsing and rig logic checks. NO real WebGL render, remote downloads, live model inference, mobile performance or artistic approval in this run due to container DNS restrictions. Do not claim final quality or exact 52 mapped channels until browser QA.

## V5
Adds two voice slides (zero-based indices 4 and 9), using the existing Strategy TTS endpoint and cached fixed text. Lip motion follows real audio amplitude, not phoneme-level lip sync. Voice generated on Play, no native browser TTS fallback. V4 browser QA workflow 46549177027 succeeded with screenshots artifact 15439598290; screenshots not inspected. V5 not yet runtime-tested.
