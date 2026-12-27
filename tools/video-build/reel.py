"""Join films at exact frame boundaries and give each one a player chapter."""

import json
import os
import subprocess as sp
from pathlib import Path

out = Path(os.environ.get("FILET_MOVIES", Path.home() / "Movies/Filet"))
cache = Path(".cache/film")
frames = 0
metadata = [";FFMETADATA1"]
sources = []
audio = []
mix = []
for j, (name, a, b, *_) in enumerate(
    json.loads(Path("docs/videos/series.json").read_text())
):
    clip = cache / (name + ".mp4")
    count = int(
        sp.check_output(
            [
                "ffprobe",
                "-v",
                "error",
                "-show_entries",
                "stream=nb_frames",
                "-of",
                "csv=p=0",
                clip,
            ]
        )
    )
    metadata += [
        "[CHAPTER]",
        "TIMEBASE=1/30",
        f"START={frames}",
        f"END={frames + count}",
        f"title={j + 1:02} · {a} {b}",
    ]
    frames += count
    sources.append(f"file '{clip.name}'")
    audio.extend(["-i", cache / (name + "-mix.wav")])
    mix.append(f"[{j + 2}:a]apad,atrim=end_sample={count * 1600}[a{j}]")
mix.append(
    "".join(f"[a{i}]" for i in range(len(sources)))
    + f"concat=n={len(sources)}:v=0:a=1[m]"
)
(cache / "chapters.txt").write_text("\n".join(metadata) + "\n")
(cache / "inputs.txt").write_text("\n".join(sources) + "\n")
reel = out / "Filet - The Salmon Counter.mp4"
sp.run(
    [
        "ffmpeg",
        "-y",
        "-v",
        "error",
        "-f",
        "concat",
        "-i",
        cache / "inputs.txt",
        "-i",
        cache / "chapters.txt",
        *audio,
        "-filter_complex",
        ";".join(mix),
        "-map",
        "0:v",
        "-map",
        "[m]",
        "-map_chapters",
        "1",
        "-metadata",
        "title=Filet · The Salmon Counter",
        "-metadata",
        "comment=Kokoro Heart · Port of Spain Carnival Flow by u_98673jp944 via Pixabay",
        "-c:v",
        "copy",
        "-c:a",
        "aac",
        "-b:a",
        "224k",
        "-movflags",
        "+faststart",
        reel,
    ],
    check=True,
)
report = json.loads(
    sp.check_output(
        [
            "ffprobe",
            "-v",
            "error",
            "-show_chapters",
            "-show_streams",
            "-of",
            "json",
            reel,
        ]
    )
)
assert len(report["chapters"]) == 14
assert int(report["streams"][0]["nb_frames"]) == frames
assert all(
    abs(float(s["duration"]) - frames / 30) < 0.05 for s in report["streams"][:2]
)
sp.run(["ffmpeg", "-v", "error", "-xerror", "-i", reel, "-f", "null", "-"], check=True)
print(frames, "frames", frames / 30, "seconds")
