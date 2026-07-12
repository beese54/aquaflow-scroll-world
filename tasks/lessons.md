# Lessons

## Seedance 2.0 loop-closure quirk (2026-07-12)
**Pattern:** With `--start-image` conditioning, Seedance 2.0 (fast mode) can end a clip by
dissolving back toward its start frame — even when the prompt says "no cuts" and describes a
one-way journey. The middle of the clip is fine; the regression happens in the final second.
**Detection:** ALWAYS inspect the last frame (`ffmpeg -sseof -0.15`) AND, if it resembles the
start image, pull mid-frames — the journey may be intact with only the ending looped.
**Fix that worked:** prepend "no dissolves, no fades, never looping back or returning to the
starting view", state "within the first second the camera leaves [previous scene] behind",
and pin the ending with "the camera remains in [scene] and never turns back … ending there."
**Cost impact:** one 17.5cr re-roll. The leg-gate (inspect before chaining) contained the
damage to a single leg — without it, legs 4-7 would have chained from a wrong frame.

## Higgsfield CLI facts worth remembering
- `higgsfield generate cost <model> --params` prices a job WITHOUT running it — use it for
  budget gates before any generation.
- Credits scale with duration and mode: seedance_2_0 fast 720p = 3.5cr/s; std 1080p ≈ 4x fast.
- Commands need `higgsfield workspace set <id>` once per machine before cost/create work.
- `--generate_audio false` is accepted (underscore form) despite older skill docs saying the
  flag errors.
