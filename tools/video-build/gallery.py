"""Package the portable screening room with local videos and title stills."""

import json
import os
import shutil
import subprocess
from html import escape
from pathlib import Path

out = Path(os.environ.get("FILET_MOVIES", Path.home() / "Movies/Filet"))
series = json.loads(Path("docs/videos/series.json").read_text())
assets = out / "assets"
assets.mkdir(exist_ok=True)
for font in Path("dist/media").glob("*.woff2"):
    shutil.copyfile(font, assets / (font.stem.rsplit("-", 1)[0] + ".woff2"))
shutil.copyfile("dist/brand/logo-light.svg", assets / "logo.svg")
for filename in ("gallery.css", "gallery.js"):
    shutil.copyfile(Path("docs/videos/assets") / filename, assets / filename)
cards = []
playlist = ["#EXTM3U"]
for i, (name, a, b, *_) in enumerate(series, 1):
    title = escape(a + " " + b)
    clip = out / (name + ".mp4")
    seconds = round(
        float(
            subprocess.check_output(
                [
                    "ffprobe",
                    "-v",
                    "error",
                    "-show_entries",
                    "format=duration",
                    "-of",
                    "csv=p=0",
                    clip,
                ]
            )
        )
    )
    playlist.extend([f"#EXTINF:{seconds},{title}", clip.name])
    subprocess.run(
        [
            "ffmpeg",
            "-loglevel",
            "error",
            "-y",
            "-ss",
            "1.84",
            "-i",
            clip,
            "-frames:v",
            "1",
            "-vf",
            "scale=960:-2",
            "-q:v",
            "2",
            assets / (name + ".jpg"),
        ],
        check=True,
    )
    cards.append(f'''<a class="film" href="{clip.name}" data-title="{title}">
    <img src="assets/{name}.jpg" alt="" width="960" height="540">
    <span class="film__meta"><b>{i:02} &nbsp; {title}</b><span>0:{seconds:02} &nbsp; ▶</span></span></a>''')
(out / "Filet.m3u8").write_text("\n".join(playlist) + "\n")
(out / "index.html").write_text(f"""<!doctype html>
<html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Filet · The salmon counter</title><link rel="stylesheet" href="assets/gallery.css">
<header><img src="assets/logo.svg" width="177" alt="filet.to"><span>MISSISSAUGA &nbsp; / &nbsp; 27 DEC 2026</span></header>
<main><h1>The salmon <em>counter</em></h1>
<div class="intro"><p>14 short films about shopping for salmon in Mississauga.</p><button id="all">Play all &nbsp; ▶</button></div>
<div class="grid">{"".join(cards)}</div></main>
<footer>Voice by Kokoro · Heart &nbsp; / &nbsp; Music by u_98673jp944 · Port of Spain Carnival Flow · Pixabay</footer>
<dialog aria-labelledby="title"><div class="bar"><strong id="title"></strong><button id="close">Close ×</button></div>
<video controls playsinline></video><div class="bar"><button id="back">← Previous</button><a id="download" download>Save film</a><button id="next">Next →</button></div></dialog>
<script src="assets/gallery.js"></script></html>""")
