# AquaFlow — scroll through a water treatment plant

A standalone, scroll-scrubbed landing page: as you scroll, a single continuous camera
flight follows a drop of water from a rain-fed reservoir through seven treatment
stages — coagulation, sedimentation, filtration, disinfection, biologically activated
carbon, final dosing — and out to the city that drinks it. Every scene is an
AI-generated isometric clay diorama; scroll position scrubs pre-rendered video, so the
camera genuinely moves and the page needs **no WebGL, no framework, no backend**.

**Payload:** 14.6 MB desktop / 11.6 MB mobile · zero external requests · reduced-motion
and no-JS fallbacks · phone-hardened scrubbing.

## Run it

```bash
python -m http.server 8123   # any static server works
# open http://localhost:8123/index.html
```

## How it was built

1. The journey storyboard comes from a standard 8-stage water treatment process diagram
   (reservoir → coagulation/flocculation → sedimentation → filtration → disinfection →
   biologically activated carbon → dosing/clear water tank → service reservoir → city).
   The diagram itself is a third-party image and is not included in this repo.
2. Seven scene stills were generated with **Nano Banana Pro**, then seven 5-second
   camera "legs" with **Seedance 2.0** (fast mode) — both via the
   [Higgsfield CLI](https://github.com/higgsfield-ai/cli).
3. **The seam trick (architecture A / continuous forward take):** each leg's
   `--start-image` is the *previous leg's actual final frame*, extracted with ffmpeg, so
   consecutive clips are frame-locked and the whole chain plays as one uncut flight.
   A short crossfade absorbs the residual render drift.
4. Clips are encoded for scrubbing (short GOP, faststart, no audio) and loaded as
   in-memory blobs; `scrub-engine.js` maps scroll position → `video.currentTime`.
5. QA: a pixel-diff script verifies every seam (`qa/seam_diff.py`) and a headless-browser
   suite drives the full scroll, asserts the copy, checks blob seekability,
   reduced-motion, and mobile encodes (`qa/scrub_test.mjs`).

Total generation cost: **154 of 210 credits** on Higgsfield's Start plan
(7 stills + 8 video generations, including one re-roll).

## Credits

- **[scroll-world](https://github.com/oso95/scroll-world)** by [cyw](https://github.com/oso95)
  (MIT) — the agent skill this project is built on: the generation pipeline, prompt
  templates, seam method, and the portable `scrub-engine.js` scrub engine. This repo's
  engine file is vendored from that project.
- **[Higgsfield](https://higgsfield.ai)** — image and video generation
  (Nano Banana Pro stills, Seedance 2.0 camera flights) via their official CLI.
- Built with **[Claude Code](https://claude.com/claude-code)** (Claude Fable 5) driving
  the skill end-to-end: security audit, budget gates, sequential leg chaining with
  per-leg frame inspection, encoding, and QA.

## License

Code (page, QA scripts): MIT. `scrub-engine.js` is MIT from
[oso95/scroll-world](https://github.com/oso95/scroll-world). Generated media assets are
subject to Higgsfield's terms of service.
