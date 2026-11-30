#!/usr/bin/env python3
"""Example jcode launcher — replace lanes with real ownership rows."""

from __future__ import annotations

import os
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
PROMPT = ROOT / "scripts/jcode-fanout/prompts/lane-example.txt"
LOG_DIR = ROOT / "scripts/jcode-fanout/logs"
MAX_WORKERS = int(os.environ.get("JCODE_MAX_WORKERS", "3"))
PROVIDER = os.environ.get("JCODE_PROVIDER", "cursor")


def main() -> int:
    if not PROMPT.is_file():
        print(f"missing prompt: {PROMPT}", file=sys.stderr)
        return 1
    # Refuse empty ownership table (require at least one non-example row OR FORCE)
    fanout = ROOT / "docs/jcode-fanout.md"
    text = fanout.read_text(encoding="utf-8") if fanout.is_file() else ""
    if "_(example)_" in text and os.environ.get("JCODE_FORCE_EXAMPLE") != "1":
        print(
            "docs/jcode-fanout.md still has the example row — fill ownership or set JCODE_FORCE_EXAMPLE=1",
            file=sys.stderr,
        )
        return 1

    LOG_DIR.mkdir(parents=True, exist_ok=True)
    # Placeholder: print how you would run. Wire `jcode run` when jcode is installed.
    print(f"pool≤{MAX_WORKERS} provider={PROVIDER}")
    print(f"prompt={PROMPT}")
    print("Replace this launcher with real `jcode run -C <worktree> …` calls.")
    if os.environ.get("JCODE_DRY_RUN", "1") == "1":
        return 0
    # Optional live call when operator sets JCODE_DRY_RUN=0 and jcode exists
    cmd = [
        "jcode",
        "run",
        "-p",
        PROVIDER,
        "-C",
        str(ROOT),
        "-f",
        str(PROMPT),
    ]
    log = LOG_DIR / "lane-example.log"
    with log.open("w", encoding="utf-8") as fh:
        return subprocess.call(cmd, stdout=fh, stderr=subprocess.STDOUT)


if __name__ == "__main__":
    raise SystemExit(main())
