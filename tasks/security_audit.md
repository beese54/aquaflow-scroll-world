# Security Audit — scroll-world plugin (pre-install)

**Date:** 2026-07-12
**Scope:** Full repo https://github.com/oso95/scroll-world at commit `f941ef93eec785f08634d5f42fb2cbd652dd06c6` (2026-07-09, "Support Codex and the skills CLI alongside Claude Code"). All 11 files read in full; automated sweeps for exfil/exec patterns, external URLs, and hidden Unicode.
**Assets at risk:** local filesystem, Higgsfield OAuth token, shell execution via agent, end-users of the generated page.

## Trust boundaries & verdicts

| # | Boundary | What executes / where | Verdict |
|---|----------|----------------------|---------|
| 1 | `.claude-plugin/plugin.json` + `marketplace.json` — auto-loaded on install | **No hooks, no MCP servers, no commands** — metadata + one skill path only. Nothing runs on install. | CLEAN |
| 2 | `SKILL.md` + `prompts.md` — prompt-level instructions the agent follows | Instructions limited to: higgsfield CLI, ffmpeg/ffprobe, jq, cwebp, curl of Higgsfield result URLs. No secret access, no system changes, no injection language, no hidden Unicode (swept for zero-width/bidi/BOM: none). `allowed-tools: Bash, Read, Write, Edit, AskUserQuestion, Skill`. | CLEAN |
| 3 | `pipeline.md` — bash scripts the agent runs | Writes only to `/tmp/scroll-world` + `./assets`. `curl -fsSL "$url"` downloads only the `result_url` returned by the user's own Higgsfield jobs. No pipes to shell, no installs, no sudo, no env/credential reads. | CLEAN |
| 4 | `scrub-engine.js` + `index-template.html` — ships to end-users' browsers | Zero dependencies; only network call is `fetch()` of the page author's own configured clip paths; no analytics/beacons/cookies/storage/eval; config strings HTML-escaped via `esc()` (scrub-engine.js:324). Template loads no external resources. | CLEAN |
| 5 | `knockout.py` — runs locally | Pure PIL flood-fill; no network, no subprocess, no file access beyond argv inputs. | CLEAN |
| 6 | `README.md` | star-history.com badge images (render on GitHub only, not part of installed skill). | CLEAN |

**External URLs in entire repo:** github.com (self, vercel-labs/skills, user-attachments demo video), higgsfield.ai, anthropic.com (schema ref), api.star-history.com (README badge). No other hosts.

## Findings

| Sev | Finding | Location | Disposition |
|-----|---------|----------|-------------|
| Low | `esc()` blocks HTML/attr injection but not `javascript:` hrefs in CTA config | scrub-engine.js:327 | Accepted — config is authored by us, not untrusted input |
| Info | Skill points to a separate `higgsfield-generate` skill for CLI install — not in this repo | SKILL.md Step 0 | See residual risk |

## Residual risk (could NOT be verified here)

1. **The Higgsfield CLI binary itself** is the real supply-chain surface — it is installed separately, runs with user privileges, and holds the OAuth token. Audit its install source before installing (next step when we bootstrap).
2. **Version drift:** this audit covers commit `f941ef9`. A `/plugin install` pulls marketplace HEAD; plugin updates are new, unaudited code. Mitigation: install manually from the audited clone, or verify HEAD == `f941ef9` at install time; re-audit on any update.
3. Higgsfield's server-side behavior (what their API does with prompts/media) is out of local audit scope — governed by their ToS/privacy policy.

## Verdict

**CLEAN — approved to install.** No malicious code, no auto-executing components, no exfiltration, no prompt injection. Prefer manual install from the audited clone to pin the exact audited bytes.

---

# Addendum: Higgsfield CLI audit (2026-07-12)

**Scope:** npm package `@higgsfield/cli@1.1.13` — tarball fetched via `npm pack` and inspected BEFORE any script execution.

- **Authenticity:** maintainers carry `@higgsfield.ai` emails; repo `github.com/higgsfield-ai/cli` (official org, 395 stars, 59 releases, v1.1.13 released 2026-07-11). Distinct from unofficial lookalikes (`higgsfield-cli` on PyPI, community forks) — those were avoided.
- **Package contents (all 6 files read):** `install.js` postinstall downloads the version-pinned `hf_1.1.13_windows_amd64.tar.gz` over HTTPS from the official GitHub release and extracts `hf.exe` into its own `vendor/` dir only; `bin/run.js` spawns that binary; no telemetry, no PATH tampering, no access outside the package dir. CLEAN.
- **Residual risk (accepted):** the prebuilt `hf.exe` binary is not source-auditable here (vendor states source at `higgsfield-ai/cli-src`) — trusted-vendor decision, equivalent to trusting the ffmpeg build from winget/Gyan.
- **No command collision:** installs `higgsfield`/`higgs` shims; the user's existing Hugging Face `hf.exe` is untouched.

**Installed:** scroll-world skill manually copied from audited clone (`f941ef9`) to `~/.claude/skills/scroll-world` (not via marketplace — pins audited bytes). `@higgsfield/cli@1.1.13` installed globally after inspection; `higgsfield --version` verified.
