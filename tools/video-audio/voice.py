"""Time the four movements of each short film. Run from the repository root."""

import json
import subprocess
import sys
from pathlib import Path

import numpy as np
import soundfile as sf
from kokoro_onnx import Kokoro

cache = Path(".cache/film")
dry = "--dry-run" in sys.argv
if not dry:
    np.savez(
        cache / "voice.npz",
        af_heart=np.fromfile(cache / "model/af_heart.bin", np.float32).reshape(
            510, 1, 256
        ),
    )
    k = Kokoro(str(cache / "model/kokoro.onnx"), str(cache / "voice.npz"))
for folder in sorted(Path("docs/videos").glob("[0-9]*")):
    lines = (folder / "script.md").read_text().splitlines()
    words = [s for s in lines if s and not s.startswith("#")]
    assert len(words) == 4 and all(not set("[]<>|`") & set(w) for w in words)
    print(folder, round(sum(len(w.split()) for w in words) / 2.6), flush=True)
    if dry:
        continue
    parts = [np.zeros(19200)]
    times = [0]
    for j, line in enumerate(words):
        if j:
            times.append(sum(map(len, parts)) / 24000 - 0.32)
        samples, rate = k.create(
            line.replace("Il Taglio", "eel tahl yo"), voice="af_heart", speed=1.01
        )
        assert rate == 24000
        parts.extend([samples, np.zeros(24000 if j else 31200)])
    parts.append(np.zeros(48000))
    stem = cache / folder.name
    times.append(round(sum(map(len, parts)) / 24000, 3))
    stem.with_suffix(".json").write_text(json.dumps(times))
    sf.write(stem.with_suffix(".wav"), np.concatenate(parts) * 0.92, rate)
    subprocess.run(
        [
            "ffmpeg",
            "-loglevel",
            "error",
            "-y",
            "-i",
            stem.with_suffix(".wav"),
            "-b:a",
            "192k",
            stem.with_suffix(".mp3"),
        ],
        check=True,
    )
