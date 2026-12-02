#!/usr/bin/env python3
"""verify_note.py — 读书笔记整理后的校验脚本。

检查项（对应 organize-notes 规则九）：
  1. 本地图片引用是否全部有效
  2. 远程图片引用残留（http/https）
  3. 空的 / 未统一的 <font>、<span> 高亮残留（应只剩统一的 <strong style="color:#2E8B57;">）
  4. H1 标题全局唯一
  5. 侧边栏（config.mts）与书单（书籍/index.md）中指向本笔记的链接是否有效

输出：通过项 / 异常项（异常标注位置与原因），exit code：0=全部通过，1=存在异常。

用法：
  python3 verify_note.py "docs/书籍/《书名》.md" [--docs-root docs]
"""
import argparse
import os
import re
import sys

PASS, FAIL = [], []


def ok(msg):
    PASS.append(msg)


def bad(msg):
    FAIL.append(msg)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("note", help="笔记文件路径，如 docs/书籍/《书名》.md")
    ap.add_argument("--docs-root", default="docs", help="docs 根目录，默认 docs")
    args = ap.parse_args()

    note_path = args.note
    if not os.path.exists(note_path):
        print(f"[异常] 笔记文件不存在: {note_path}")
        sys.exit(1)

    docs_root = os.path.abspath(args.docs_root)
    note_dir = os.path.dirname(os.path.abspath(note_path))
    text = open(note_path, encoding="utf-8").read()

    # 1. 图片引用
    imgs = re.findall(r"!\[[^\]]*\]\(([^)\s]+)\)", text)
    local = [i for i in imgs if not i.startswith(("http://", "https://"))]
    remote = [i for i in imgs if i.startswith(("http://", "https://"))]
    if local:
        broken = [i for i in local if not os.path.exists(os.path.join(note_dir, i))]
        if broken:
            bad(f"本地图片引用失效 {len(broken)} 处: " + "; ".join(broken))
        else:
            ok(f"本地图片引用 {len(local)} 处全部有效")
    elif remote:
        bad("发现远程图片引用但无本地引用，说明图片尚未本地化")
    else:
        ok("本篇无图片，无需本地化")
    if remote:
        bad(f"远程图片残留 {len(remote)} 处: " + "; ".join(remote[:5]) + ("..." if len(remote) > 5 else ""))
    else:
        ok("远程图片引用零残留")

    # 2. 高亮样式统一性
    font_tags = [m.start() for m in re.finditer(r"<font\b", text)]
    if font_tags:
        lines = sorted({text[:p].count("\n") + 1 for p in font_tags})
        bad(f"残留 <font> 标签 {len(font_tags)} 处（行号: {lines}），应统一为 <strong> 样式")
    else:
        ok("无 <font> 标签残留")
    strong = re.findall(r'<strong style="color:(#[0-9A-Fa-f]{6})">', text)
    non_std = [c for c in strong if c.lower() != "#2e8b57"]
    if non_std:
        bad(f"存在非标准强调色 {set(non_std)}，应为 #2E8B57")
    elif strong:
        ok(f"重点标记 {len(strong)} 处均为标准绿色加粗样式")

    # 3. H1 唯一性
    h1s = re.findall(r"^#\s+.+$", text, re.M)
    if len(h1s) == 1:
        ok(f"H1 标题唯一: {h1s[0].strip()}")
    else:
        bad(f"H1 标题数量异常（{len(h1s)} 个）: {h1s}")

    # 4. 导航链接（config.mts sidebar + 书籍/index.md）
    slug = os.path.splitext(os.path.basename(note_path))[0]
    key = f"/书籍/{slug}"
    cfg = os.path.join(docs_root, ".vitepress", "config.mts")
    if os.path.exists(cfg):
        cfg_text = open(cfg, encoding="utf-8").read()
        in_nav = re.search(r"link:\s*'" + re.escape(key) + r"'", cfg_text)
        if in_nav:
            ok(f"侧边栏已收录: {key}")
        else:
            bad(f"侧边栏未收录本笔记（config.mts 中无 link: '{key}'）")
    else:
        bad(f"未找到 config.mts: {cfg}")

    index_md = os.path.join(docs_root, "书籍", "index.md")
    if os.path.exists(index_md):
        idx = open(index_md, encoding="utf-8").read()
        in_idx = f"]({key})" in idx
        if in_idx:
            ok("书籍/index.md 书单已收录")
        else:
            bad("书籍/index.md 书单未收录本笔记")
    else:
        bad(f"未找到书单页: {index_md}")

    # 输出
    print(f"===== 校验报告：{note_path} =====")
    print("\n[通过项]")
    for p in PASS:
        print(f"  ✓ {p}")
    print("\n[异常项]")
    if FAIL:
        for f_ in FAIL:
            print(f"  ✗ {f_}")
    else:
        print("  （无）")
    print(f"\n结果：{'❌ 存在异常，需修复后复检' if FAIL else '✅ 全部通过'}")
    sys.exit(1 if FAIL else 0)


if __name__ == "__main__":
    main()
