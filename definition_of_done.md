# Definition of Done — Water Treatment Scroll-World Landing Page

Each criterion names the check that verifies it. A criterion that cannot fail is decoration.

## Assets
- [ ] **7 scene stills exist** at 3:2, 2k, in `assets/stills/` — verify: `ls assets/stills | wc -l` = 7; spot-check dimensions with Pillow.
- [ ] **13 encoded clips exist** (7 dive-in + 6 connectors) in `assets/clips/desktop/` — verify: `ffprobe` each reports 1920x1080, and count = 13.
- [ ] **13 mobile clips exist** in `assets/clips/mobile/` at 1280x720 — verify: `ffprobe` loop.
- [ ] **User approved the spike** (scene 1 still + dive-in scrubbed in browser) before scenes 2–7 were generated — verify: approval recorded in tasks/todo.md.
- [ ] **User approved all 7 stills** before video generation — verify: approval recorded in tasks/todo.md.

## Seams & scroll behavior
- [ ] **Seam continuity**: for every consecutive clip pair (k, k+1), last frame of k vs first frame of k+1 pixel-diff (RMSE via Pillow/ffmpeg) below agreed threshold — verify: `python qa/seam_diff.py` exits 0 and prints per-seam scores.
- [ ] **Scroll scrub works end-to-end**: headless Chromium script scrolls 0% → 100% in steps, screenshots at each section boundary; screenshots show the correct scene — verify: `node qa/scrub_test.mjs` exits 0.
- [ ] **Copy pinned per section**: all 7 sections render eyebrow/headline/body matching specification.json — verify: scrub_test asserts DOM text.

## Page quality
- [ ] **Standalone**: `index.html` opens from a local static server with zero network requests to external hosts — verify: DevTools/headless network log shows only local requests.
- [ ] **Weight budget**: desktop payload ≤ 80 MB, mobile ≤ 40 MB — verify: `du -sh` on served asset set per variant.
- [ ] **Mobile**: page usable at 390px viewport, touch scroll drives scrub, mobile encodes are served — verify: scrub_test run with mobile emulation.
- [ ] **Reduced motion**: with `prefers-reduced-motion: reduce`, no video plays; stills + copy render — verify: headless run with emulated media feature.
- [ ] **No-JS fallback**: `<noscript>` content present — verify: grep index.html.
- [ ] **Loading state**: progress indicator visible until blobs are ready — verify: scrub_test screenshot at t=0 on throttled network.

## Process
- [ ] **Atomic commits**: one commit per ledger task; `progress_tracking.json` synced after each — verify: `git log --oneline` maps 1:1 to completed ledger entries. (Repo must be `git init`-ed first — not yet done.)
- [ ] **Review section** completed in `tasks/todo.md`.
