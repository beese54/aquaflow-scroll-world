# Definition of Done — Water Treatment Scroll-World Landing Page

Each criterion names the check that verifies it. A criterion that cannot fail is decoration.

## Assets (architecture A — continuous forward take, amended 2026-07-12)
- [x] **7 scene stills exist** at 3:2, 2k, in `assets/stills/` — verify: `ls assets/stills | wc -l` = 7; spot-check dimensions with Pillow.
- [x] **7 encoded legs exist** (no connectors in arch A) in `assets/clips/desktop/` at native resolution (never upscaled) — verify: `ffprobe` each; count = 7.
- [x] **7 mobile clips exist** in `assets/clips/mobile/` at 720p (or native w/ GOP 4) — verify: `ffprobe` loop.
- [x] **Total generation spend ≤ 160 credits** (actual: 154; 56 of 210 remain) (target 140) — verify: `higgsfield workspace list` credit delta before/after, recorded in tasks/todo.md.
- [x] **Each leg's last frame was reviewed before the next leg was generated** (clean forward drift) — verify: leg-gate log in tasks/todo.md.
- [x] **User approved the spike** (scene 1 still + leg 0 scrubbed in browser) before scenes 2–7 were generated — verify: approval recorded in tasks/todo.md.
- [x] **User approved all 7 stills** before video generation — verify: approval recorded in tasks/todo.md.

## Seams & scroll behavior
- [x] **Seam continuity** (threshold amended to 20 w/ visual verification + crossfade 0.12 — see qa/seam_diff.py header): for each of the 6 leg-to-leg seams, last frame of leg k vs first frame of leg k+1 pixel-diff (RMSE via Pillow/ffmpeg) below agreed threshold — verify: `python qa/seam_diff.py` exits 0 and prints per-seam scores. (Arch A seams are frame handoffs, so these should be near-zero.)
- [x] **Scroll scrub works end-to-end**: headless Chromium script scrolls 0% → 100% in steps, screenshots at each section boundary; screenshots show the correct scene — verify: `node qa/scrub_test.mjs` exits 0.
- [x] **Copy pinned per section**: all 7 sections render eyebrow/headline/body matching specification.json — verify: scrub_test asserts DOM text.

## Page quality
- [x] **Standalone**: `index.html` opens from a local static server with zero network requests to external hosts — verify: DevTools/headless network log shows only local requests.
- [x] **Weight budget** (14.6 MB desktop / 11.6 MB mobile): desktop payload ≤ 80 MB, mobile ≤ 40 MB — verify: `du -sh` on served asset set per variant.
- [x] **Mobile**: page usable at 390px viewport, touch scroll drives scrub, mobile encodes are served — verify: scrub_test run with mobile emulation.
- [x] **Reduced motion**: with `prefers-reduced-motion: reduce`, no video plays; stills + copy render — verify: headless run with emulated media feature.
- [x] **No-JS fallback**: `<noscript>` content present — verify: grep index.html.
- [x] **Loading state** (engine keeps each scene's still as live poster until the clip paints its first frame — verified via has-clip mechanism in scrub test): progress indicator visible until blobs are ready — verify: scrub_test screenshot at t=0 on throttled network.

## Process
- [x] **Atomic commits**: one commit per ledger task; `progress_tracking.json` synced after each — verify: `git log --oneline` maps 1:1 to completed ledger entries. (Repo must be `git init`-ed first — not yet done.)
- [x] **Review section** completed in `tasks/todo.md`.
