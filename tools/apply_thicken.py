#!/usr/bin/env python3
"""Insert authored paragraphs into chapter JSON without changing the graph."""
import json, pathlib, sys

ROOT = pathlib.Path(__file__).resolve().parents[1]
ADD = json.loads((ROOT / "tools" / "thicken.json").read_text())

def insert(paras, extra):
    if not extra:
        return paras
    if len(paras) <= 2:
        return paras + extra
    return paras[:-1] + extra + paras[-1:]

changed = 0
for cid, nodes in ADD.items():
    path = ROOT / "data" / f"{cid}.json"
    ch = json.loads(path.read_text())
    for nid, extra in nodes.items():
        node = ch["nodes"].get(nid)
        if not node or "text" not in node:
            print(f"skip {cid} {nid}")
            continue
        text = node["text"]
        marker = (extra.get("en") or [""])[0]
        if marker and marker in (text.get("en") or []):
            continue
        for lang in ("en", "ja"):
            add = extra.get(lang) or []
            if add and len(add) != len(extra.get("en") or add):
                pass
            if lang == "ja" and extra.get("en") and extra.get("ja") and len(extra["en"]) != len(extra["ja"]):
                raise SystemExit(f"lang mismatch {cid} {nid}")
            text[lang] = insert(text.get(lang) or text.get("en") or [], add)
        if extra.get("sfx") and not node.get("sfx"):
            node["sfx"] = extra["sfx"]
        if extra.get("bgm") and not node.get("bgm"):
            node["bgm"] = extra["bgm"]
        changed += 1
    path.write_text(json.dumps(ch, ensure_ascii=False, indent=2) + "\n")
print(f"thickened {changed} nodes")
