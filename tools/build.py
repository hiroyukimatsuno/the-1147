#!/usr/bin/env python3
"""Bundle chapter JSON into story.js."""
import json, pathlib
ROOT = pathlib.Path(__file__).resolve().parents[1]
chapters = {}
tips = json.loads((ROOT / "tools" / "common_tips.json").read_text())
for path in sorted((ROOT / "data").glob("*.json")):
    ch = json.loads(path.read_text())
    chapters[ch["id"]] = ch
    tips.update(ch.get("tips") or {})
out = "window.STORY = " + json.dumps({"chapters": chapters, "tips": tips}, ensure_ascii=False, indent=2) + ";\n"
(ROOT / "story.js").write_text(out)
print(f"built {len(chapters)} chapters")
