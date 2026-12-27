"""Mix locally supplied music and check every finished file."""

import json
import os
import subprocess as sp
import sys
from pathlib import Path

cache = Path(".cache/film")
out = Path(os.environ.get("FILET_MOVIES", Path.home() / "Movies/Filet"))
out.mkdir(parents=True, exist_ok=True)
track = Path(
    os.environ.get(
        "FILET_MUSIC",
        Path.home() / "Downloads/u_98673jp944-port-of-spain-carnival-flow-330709.mp3",
    )
)
assert track.is_file(), "Set FILET_MUSIC to the local Port of Spain Carnival Flow MP3"
for num in map(int, sys.argv[1:]):
    name, first, second, *_ = json.loads(Path("docs/videos/series.json").read_text())[
        num - 1
    ]
    _, start, inspect, end, duration = json.loads((cache / f"{name}.json").read_text())
    movie = out / f"{name}.mp4"
    offset = [0, 16, 32, 8, 40, 24, 48, 12, 20, 36, 28, 44, 4, 52][num - 1]
    # Leave a musical pickup and bring the band back for the signature.
    gain = f"0.142+0.23*max(0,1-t/0.8)+0.23*clip((t-{duration - 2.65})/0.65,0,1)"
    mix = (
        f"[0:a]highpass=f=72,acompressor=threshold=0.13:ratio=2.4:attack=9:release=125,"
        f"loudnorm=I=-16:TP=-2:LRA=7,aresample=48000,pan=stereo|c0=c0|c1=c0[voice];"
        f"[1:a]aresample=48000,volume='{gain}':eval=frame,afade=in:d=0.24,"
        f"afade=out:st={duration - 1.18}:d=1.15[music];"
        f"[voice][music]amix=inputs=2:duration=first:normalize=0,alimiter=limit=0.86:level=0:latency=1,asetpts=N/SR/TB,apad,atrim=duration={duration},asetpts=N/SR/TB[m]"
    )
    pcm = cache / f"{name}-mix.wav"
    sp.run(
        [
            "ffmpeg",
            "-v",
            "error",
            "-y",
            "-i",
            cache / f"{name}.wav",
            "-ss",
            str(offset),
            "-i",
            track,
            "-filter_complex",
            mix,
            "-map",
            "[m]",
            pcm,
        ],
        check=True,
    )
    sp.run(
        [
            "ffmpeg",
            "-v",
            "error",
            "-y",
            "-i",
            cache / f"{name}.mp4",
            "-i",
            pcm,
            "-map",
            "0:v",
            "-map",
            "1:a",
            "-c:v",
            "copy",
            "-c:a",
            "aac",
            "-b:a",
            "224k",
            "-movflags",
            "+faststart",
            "-metadata",
            f"title=Filet  /  {num:02}  /  {first} {second}",
            "-metadata",
            "comment=27 Dec 2026 · Voice by Kokoro af_heart · Port of Spain Carnival Flow by u_98673jp944 via Pixabay",
            movie,
        ],
        check=True,
    )
    streams = json.loads(
        sp.check_output(
            ["ffprobe", "-v", "error", "-show_streams", "-of", "json", movie]
        )
    )["streams"]
    v, a = streams
    assert (
        v["codec_name"],
        v["width"],
        v["height"],
        v["r_frame_rate"],
        a["codec_name"],
        a["channels"],
    ) == ("h264", 1920, 1080, "30/1", "aac", 2)
    assert max(abs(float(s["duration"]) - duration) for s in streams) < 0.05
    sp.run(
        ["ffmpeg", "-v", "error", "-xerror", "-i", movie, "-f", "null", "-"], check=True
    )
    print(movie, duration, v["nb_frames"], flush=True)
