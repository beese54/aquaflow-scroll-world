# Immersive Scroll-World Landing Page — Water Treatment Plant

Reference: https://github.com/oso95/scroll-world (Claude Code skill, not a template repo)
Process source: `WaterTreatmentProcess_High-Res.png` (8-stage flow, follow numbered order 1→8)

## Protocol routing (sonnet5-protocols)
- [x] Pattern M — Requirements Interrogator (this planning phase)
- [ ] Pattern N — Timeboxed Spike: validate pipeline end-to-end with ONE scene before spending credits on all scenes
- [ ] Pattern C — Multi-Agent Feature Build: full build after spec approval
- [ ] Pattern D — Adversarial Code Review: review assembled page before "done"
- [ ] Pattern P — Release Gate: only if we deploy publicly

## Phase A — Environment & accounts
- [ ] User creates Higgsfield account (higgsfield.ai) + workspace with credits  ← ONLY REMAINING BLOCKER
- [ ] User runs `! higgsfield auth login` (interactive OAuth; CLI 1.1.13 already installed + audited)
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
- [ ] GATE: user approves blueprint (B2)

## Phase C — Spike (1 scene, cheap validation)
- [ ] Generate 1 still (gpt_image_2) + 1 dive-in clip (seedance_2_0), encode, scrub in browser
- [ ] User approves art direction before batch generation

## Phase D — Full asset generation
- [ ] N scene stills (concurrent), review gate
- [ ] Dive-in clips (N) + connector clips (N−1) with boundary-frame handoff
- [ ] Encode 1080p desktop (GOP 8, crf 20); 720p mobile variants if opted in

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
