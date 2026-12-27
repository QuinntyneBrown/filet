# The salmon counter

Fourteen short demonstrations cover [all fourteen listed journeys](../journeys.md) in the December 27, 2026 edition of Filet. Play the local gallery in `~/Movies/Filet/index.html`, a single numbered film, or the entire chaptered reel. The video files and licensed audio stay local. This repository contains the scripts, timed slide references and rendering tools.

| Journey | Film | Outcome | Length |
| --- | --- | --- | --- |
| J01 | [Tonight’s catch](01-tonights-catch/README.md) | Find best deal | 25.5 s |
| J02 | [Read the board](02-read-the-board/README.md) | Compare local prices | 25.5 s |
| J03 | [Fresh figures](03-fresh-figures/README.md) | Refresh verified prices | 25.4 s |
| J04 | [Show the proof](04-show-the-proof/README.md) | Verify a price | 23.7 s |
| J05 | [Pound for pound](05-pound-for-pound/README.md) | Switch price units | 23.0 s |
| J06 | [Plan the trip](06-plan-the-trip/README.md) | Get to the store | 21.2 s |
| J07 | [Narrow the field](07-narrow-the-field/README.md) | Filter and sort offers | 23.3 s |
| J08 | [Inside the tray](08-inside-the-tray/README.md) | Check flyer math | 24.4 s |
| J09 | [Beyond the price](09-beyond-the-price/README.md) | Judge overall value | 24.7 s |
| J10 | [Side by side](10-side-by-side/README.md) | Compare deals side-by-side | 24.4 s |
| J11 | [La Mia Lista](11-la-mia-lista/README.md) | Keep a shopping list | 22.8 s |
| J12 | [On the radar](12-on-the-radar/README.md) | Explore store radar | 22.5 s |
| J13 | [Pass it along](13-pass-it-along/README.md) | Share a deal | 24.1 s |
| J14 | [At the counter](14-at-the-counter/README.md) | Learn to buy salmon | 24.3 s |

## Production notes

The opening plates use Three.js and WebGPU. The click sequences combine Playwright screenshots of the live static build with animated pointer paths, focus masks and swipes. The script paragraphs drive the edit. The source frames show syntax-highlighted excerpts of the real files at the inclusive line ranges in [series.json](series.json). The slide decks review four key frames per film.

The price verification demo uses the proof dialog as implemented. [#060](../issues/060-proof-crop-licence-decision.md) has since removed the retailer proof crops from the site, so this edition's local footage may show images the site no longer ships, and it uses research flyer captures. Keep that footage out of public distribution pending review.

J03 pairs the archived Fresh Palace flyer with fields from the source record, then shows real validation and build output. J06 stops at the directions controls. J13 disables Web Share and clipboard access in the recording tab to show the manual copy dialog. The local URL in that example only works on the machine serving the app. No messages are sent.

## Rebuild this edition

Use the December 27 catalog and application at revision `15984cb` with these production tools. The default output is 1920 × 1080 at 30 fps with stereo AAC and no captions. Use a Mac with Chrome, hardware H.264 encoding, Metal WebGPU, Node 24, Python 3.12 and FFmpeg. From the repository root, prepare the local dependencies and start Filet.

```sh
npm ci
npm run build
npm run serve
```

In another shell, put the [Hugging Face Kokoro model](https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX/tree/1939ad2a8e416c0acfeecc08a694d14ef25f2231) files `onnx/model_quantized.onnx` and `voices/af_heart.bin` in `.cache/film/model/` as `kokoro.onnx` and `af_heart.bin`. Set `FILET_MUSIC` to the local Pixabay MP3 of *Port of Spain Carnival Flow* by u_98673jp944, track 330709. Set `FILET_MOVIES` to change the output directory. Use a new folder for alternate cuts.

```sh
npm install --prefix .cache/film three@0.188.0 highlight.js@11.13.0 mp4-muxer@5.2.2
python3.12 -m venv .cache/film/env
source .cache/film/env/bin/activate
python -m pip install kokoro-onnx==0.7.0 numpy==2.5.5 soundfile==0.14.0
node tools/video-build/check.cjs
python tools/video-audio/voice.py --dry-run
python tools/video-audio/voice.py
node tools/video-build/capture.cjs
node tools/video-build/check.cjs --rendered
node tools/video-build/render.cjs --slides-only {1..14}
node tools/video-build/render.cjs {1..14}
python tools/video-build/finish.py {1..14}
python tools/video-build/gallery.py
node tools/video-build/gallery-check.cjs
python tools/video-build/reel.py
```

Review the generated slide decks before encoding. Audio generation saves a dry MP3, a WAV and section times in the ignored cache. Finishing checks the codec, frame size, running time and full decode. The reel uses the exact frame count of every clip to place chapter boundaries.
