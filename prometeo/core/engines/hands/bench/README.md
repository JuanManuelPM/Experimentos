# HANDS benchmark

- `node ../../../test-lab/benchmark.mjs`: synthetic fixed-palm regression only (run from this directory).
- `capture.html`: voluntary local target acquisition in a browser served from repository root. 10 pilot or 200 fixed-time trials alternating 20/40 px targets at 1920x1080 reference coordinates. The same raw observations are recorded for replay. Optional local video download; no upload. Record actual display size, camera and consent. Assign participant/session/split separately before formal evaluation.
- `node measure.mjs hands-trace.json`: compare raw index, palm with initial calibration, index axis, One Euro and hybrid on the same task trace. Report hit counts, duplicates, drift diagnostics. Not ground truth for landmark accuracy or real end-to-end latency.

The independent natural held-out corpus remains to be collected. Drag paths, double click, scroll, custom gestures, two-hand accuracy and 8h negatives need further tasks. Do not approve human acceptance gates using synthetic data.
