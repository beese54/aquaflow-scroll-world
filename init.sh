#!/usr/bin/env bash
# Environment bootstrap & preflight for the water-treatment scroll-world build.
# Run from repo root (Git Bash on Windows): bash init.sh
set -uo pipefail

fail=0
check() { # name, command...
  local name="$1"; shift
  if "$@" >/dev/null 2>&1; then
    echo "PASS  $name"
  else
    echo "FAIL  $name"
    fail=1
  fi
}

echo "== Tooling =="
check "ffmpeg on PATH"      ffmpeg -version
check "ffprobe on PATH"     ffprobe -version
check "python on PATH"      python --version
check "node on PATH"        node --version
check "higgsfield CLI"      higgsfield --version

echo "== Python deps =="
check "Pillow importable"   python -c "import PIL"

echo "== Higgsfield auth =="
# Non-fatal detail: prints workspace/credits if authenticated.
if higgsfield workspace list 2>/dev/null; then
  echo "PASS  higgsfield authenticated"
else
  echo "FAIL  higgsfield not authenticated - run: higgsfield auth login"
  fail=1
fi

echo "== Project layout =="
mkdir -p assets/stills assets/clips/desktop assets/clips/mobile qa tasks
check "specification.json present"     test -f specification.json
check "definition_of_done.md present"  test -f definition_of_done.md
check "progress_tracking.json present" test -f progress_tracking.json

if [ "$fail" -ne 0 ]; then
  echo ""
  echo "Preflight FAILED - fix the FAIL lines above before generation."
  exit 1
fi
echo ""
echo "Preflight OK."
