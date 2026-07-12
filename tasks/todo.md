# Immersive Scroll-World Landing Page — Water Treatment Plant

Reference: https://github.com/oso95/scroll-world (Claude Code skill, not a template repo)
Process source: `WaterTreatmentProcess_High-Res.png` (8-stage flow, follow numbered order 1→8)

## Protocol routing (sonnet5-protocols)
- [x] Pattern M — Requirements Interrogator (this planning phase)
- [x] Pattern N — Timeboxed Spike: spike passed + user approved art direction 2026-07-12
- [ ] Pattern C — Multi-Agent Feature Build: full build after spec approval
- [ ] Pattern D — Adversarial Code Review: review assembled page before "done"
- [ ] Pattern P — Release Gate: only if we deploy publicly

## Phase A — Environment & accounts
- [x] Higgsfield Start account created; workspace dbb4efb7, 210 credits
- [x] `higgsfield auth login` completed 2026-07-12; workspace set
- [x] Install ffmpeg + ffprobe (winget Gyan.FFmpeg 8.1.2; in user PATH)
- [x] Install scroll-world skill — manual copy from audited clone f941ef9 (pins audited bytes)
- [x] Pillow present (12.1.1)
- [x] Python 3.12 present, Node present, git present (repo init'd, blueprint commit 17d9199)
- [x] Security audits: scroll-world repo CLEAN; @higgsfield/cli 1.1.13 npm wrapper CLEAN (see tasks/security_audit.md)
- [x] init.sh preflight: all PASS except higgsfield auth (expected)

## Phase B — Blueprint artifacts (Gatekeeper: user approval before code/credits)
- [x] Answers to question matrix collected (2026-07-12: all defaults accepted)
- [x] specification.json — scene table (stage → still prompt → clip intent → on-screen copy)
- [x] definition_of_done.md — seam continuity, scroll behavior, mobile, perf criteria
- [x] progress_tracking.json — atomic task ledger
- [x] init.sh — env bootstrap (ffmpeg check, higgsfield auth check, pillow)
- [x] GATE: user approved blueprint (2026-07-12); arch-A amendment approved same day

## Architecture amendment (2026-07-12, user approved)
Switched B (dive-in + 6 connectors, 13 videos, ~248cr) → **A (continuous forward take, 7 legs, ~140cr)**
to fit the Higgsfield Start plan (200 credits/month). Concept bonus: forward-only camera = water
flowing downstream. Pricing gate added: verify real per-model credit costs via CLI post-auth
before any generation; fallbacks = mini tier → 6 scenes → wait for renewal.

## Phase C — Spike (1 scene, ~20 credits)
- [x] PRICING GATE: stills 2cr, fast-720p-5s legs 17.5cr; projection 136.5cr PASS
- [x] Spike still + leg 1 generated first-roll, encoded, scrubbed at localhost:8123/spike.html
- [x] User approved art direction (C3 gate, 2026-07-12)

## Phase D — Full asset generation (architecture A)
- [x] Stills 2–7 all first-roll (12cr); user approved all 7 (D2 gate)
- [ ] Legs 1–6 SEQUENTIAL: extract prev leg's last frame → leg-gate eyeball check → chain as --start-image (log below)
- [ ] Encode 7 legs native-res desktop (GOP 8, crf 20); 720p mobile variants
- Leg-gate log:
  - Leg 1 (Reservoir): PASS — last frame is a centered, forward-facing close-up of the intake pipe mouth; ideal handoff for leg 2 "enter the pipe → emerge at waterworks". Source 1280x720@24fps, 5.04s; encoded 1.7 MB.
  - Leg 2 (Coagulation): PASS — ends low over the swirling tank, forward drift, paddle in frame; clean handoff.
  - Leg 3 attempt 1: FAIL — mid-clip journey to sedimentation was perfect, but Seedance DISSOLVED BACK to the start frame in the final second (loop-closure quirk; ghosting visible at t=4.2s). Lesson: add "no dissolves, no fades, never looping back to the starting view" + "camera remains in [scene], never turns back" to every leg prompt. Applied to legs 3-7. Retry 1/2: PASS - anti-loop guard worked; ends inside sedimentation tank facing bright outlet passage.
  - Leg 4 (Filtration): PASS - descends sand/anthracite/gravel layers, ends forward glide in bright clear-water channel; no loop-back.
  - Leg 5 (Disinfection): PASS - banks through the serpentine channel, ends straight forward drift aimed at two corrugated navy towers (pre-stages BAC arrival).
  - Leg 6 (BAC): PASS - enters vessel base, macro through carbon granules with glowing threads, exits toward second tower portal; no ghosting. Leg 7 (finale) in flight.
- Credit log: 210 start → 208 (still 1) → 190.5 (leg 1) → 178.5 (stills 2-7) → 161 (leg 2) → 143.5 (leg 3 attempt 1, FAILED) -> 126 (leg 3 retry PASS) -> 108.5 (leg 4 PASS) -> 91 (leg 5 PASS) -> 73.5 (leg 6 PASS). Projected end-reserve ~56.

## Phase E — Page assembly & QA
- [ ] scrub-engine.js config: sections, clips, connectors, pacing, copy
- [ ] Standalone index.html
- [ ] Headless-browser seam QA; mobile QA if opted in
- [ ] Verify per /verify skill; review section added below

## Scene mapping (proposed default — 7 scenes from the PNG)
1. Reservoir Water — rain → catchment → intake pipe
2. Waterworks: Coagulation & Flocculation — mixing tank
3. Sedimentation — large particles settle out
4. Filtration
5. Disinfection
6. Biologically Activated Carbon (BAC)
7. Chemical dosing (Fluoride, Ammonia, Chlorine, Lime) + Clear Water Tank → finale: Service Reservoir → Population & Industries

## Review
(to be completed at end)
