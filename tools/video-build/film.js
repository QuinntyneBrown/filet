import { table } from "./objects.js";
import {
  Muxer,
  ArrayBufferTarget,
} from "/vendor/mp4-muxer/build/mp4-muxer.mjs";
const W = 1920,
  H = 1080,
  F = 30,
  coral = "#fa795d",
  navy = "#10252e",
  cream = "#fff2dd",
  gold = "#ffc785";
const c = document.createElement("canvas");
c.width = W;
c.height = H;
const g = c.getContext("2d", { alpha: false });
const stage = await table();
for (const [name, path] of Object.entries({
  Display: "bodoni-moda-normal",
  Italic: "bodoni-moda-italic",
  Sans: "archivo-normal",
})) {
  const face = new FontFace(name, "url(/" + path + ".woff2)", {
    weight: "100 900",
  });
  document.fonts.add(await face.load());
}
async function img(path) {
  let im = new Image();
  im.src = "/" + path;
  await im.decode();
  return im;
}
const logo = await img("logo-light.svg"),
  white = await img("logo-dark.svg");
const clamp = (x) => Math.min(1, Math.max(0, x)),
  ease = (x) => 0.5 - 0.5 * Math.cos(Math.PI * clamp(x));
function text(
  s,
  x,
  y,
  size,
  font = "Sans",
  weight = 600,
  col = navy,
  max = 1800,
) {
  g.fillStyle = col;
  g.font = weight + " " + size + "px " + font;
  g.fillText(s, x, y, max);
}
function line(x, y, w, h, color) {
  g.fillStyle = color;
  g.fillRect(x, y, w, h);
}
function circle(x, y, r, col, width = 0) {
  g.beginPath();
  g.arc(x, y, r, 0, Math.PI * 2);
  if (width) {
    g.strokeStyle = col;
    g.lineWidth = width;
    g.stroke();
  } else {
    g.fillStyle = col;
    g.fill();
  }
}
function frame(i, a, b, file, ts, shots, code, t) {
  const [, start, inspect, end, total] = ts;
  const no = String(i).padStart(2, "0");
  const last = total - 2.2;
  function open() {
    const e = 1 - ease(t / 0.94);
    line(0, 0, W, H, cream);
    const grad = g.createLinearGradient(0, 0, 1700, 980);
    grad.addColorStop(0, "#ffac79");
    grad.addColorStop(1, "#f05b49");
    circle(1620 + e * 420, 535, 715 + t * 11, grad);
    for (let j = 0; j < 6; j++)
      circle(
        1600,
        530,
        650 + j * 18 + Math.sin(t + j * 0.21) * 25,
        "#ffdcac88",
        2,
      );
    g.drawImage(logo, 100, 78, 263, 61);
    line(110, 218, 715, 2, navy);
    text("MISSISSAUGA     /     27 DEC 2026", 110, 268, 25);
    text("Nº  " + no, 715, 268, 26);
    for (let j = 0; j < 2; j++) {
      const shift = 1 - ease((t - 0.12 * j) / 0.7);
      g.save();
      g.globalAlpha = 1 - shift;
      g.translate(-shift * 150, shift * 52);
      text(
        j ? b : a,
        94,
        536 + 206 * j,
        j ? 212 : 171,
        j ? "Italic" : "Display",
        j ? 550 : 700,
        j ? "#ad371d" : navy,
        754,
      );
      g.restore();
    }
    line(110, 890, 715, 2, navy);
    text("THE SALMON COUNTER", 110, 946, 27, "Sans", 700);
    for (let j = 0; j < 14; j++)
      line(555 + j * 20, 921, 11, 23, j === i - 1 ? "#c13720" : navy);
    const x = 1390 + e * 340,
      y = 532 + 14 * Math.sin(2 * t);
    g.save();
    g.translate(x, y + 120);
    g.scale(1, 0.72);
    const sh = g.createRadialGradient(0, 0, 95, 0, 0, 526);
    sh.addColorStop(0, "#370e0acc");
    sh.addColorStop(1, "#4b110000");
    circle(0, 0, 526, sh);
    g.restore();
    g.drawImage(stage.draw(t, e), x - 535, y - 535, 1070, 1070);
  }
  function screen() {
    line(0, 0, W, H, navy);
    let idx = Math.max(
      0,
      shots.findLastIndex((s) => s.time <= t),
    );
    const shot = shots[idx],
      until = shots[idx + 1]?.time ?? end;
    const u = clamp((t - shot.time) / (until - shot.time));
    const quick = [5, 7, 9, 11].includes(i) && idx === 1;
    function view(s, pan, active) {
      const point = s.x != null;
      let [cx, cy] = point
        ? [s.x / 1280, s.y / 720]
        : {
            1: [0.5, 0.52],
            2: [0.46, 0.51],
            3: [0.54, 0.54],
            4: [0.5, 0.5],
            5: [0.08, 0.24],
            6: [1, 0.4],
            7: [0.45, 0.49],
            8: [0.97, 0.34],
            9: [0.5, 0.5],
            10: [0.5, 0.45],
            11: [0.5, 0.15],
            12: [1, 0.45],
            13: [0, 0],
            14: [0.18, 0.34],
          }[i];
      if ([6, 12].includes(i) && point && idx > 0) {
        cx = 1;
        cy = 1;
      }
      // Keep full-width tables intact. Only the small copy dialog gets a close-up.
      const zoom =
        i === 3
          ? 1
          : [4, 7, 9, 13].includes(i)
            ? point
              ? 1.035
              : i === 13
                ? 1.94
                : i === 7
                  ? 1.015
                  : 1.014
            : 1.018;
      const z = 1 + (zoom - 1) * ease(pan * 1.45);
      const w = 1752 * z,
        h = 985.5 * z,
        x = 84 - (w - 1752) * cx,
        y = 64 - (h - 985.5) * cy;
      g.drawImage(s.image, x, y, w, h);
      const focus = {
        "1-2": [390, 83, 498, 397],
        "2-2": [36, 242, 1206, 290],
        "5-2": [40, 79, 535, 608],
        "6-2": [771, 4, 505, 710],
        "8-1": [635, 170, 610, 425],
        "10-4": [34, 308, 1212, 318],
        "11-2": [350, 81, 580, 466],
        "12-2": [774, 5, 500, 710],
        "14-3": [270, 120, 850, 328],
      }[i + "-" + idx];
      if (active && focus) {
        const [l, b, r, h] = focus,
          mask = ease((pan - 0.08) * 3) * ease((1 - pan) * 6);
        g.save();
        g.globalAlpha = mask * 0.5;
        g.beginPath();
        g.rect(84, 64, 1752, 986);
        g.roundRect(
          x + (l * w) / 1280,
          y + (b * 985.5 * z) / 720,
          (r * w) / 1280,
          (h * 985.5 * z) / 720,
          14,
        );
        g.fillStyle = navy;
        g.fill("evenodd");
        g.restore();
      }
      if (active && point) {
        let q = ease((pan - 0.08) / 0.57);
        const mx = x + (s.x / 1280) * w + (1 - q) * (s.x > 640 ? -255 : 255),
          my =
            y +
            (s.y / 720) * h +
            (1 - q) * (s.y > 340 ? -135 : 135) +
            42 * Math.sin(q * 3.14);
        g.globalAlpha = ease(pan * 6);
        const pulse = clamp(1 - (until - t) / 0.38);
        circle(mx, my, 29 + 32 * pulse, "#ff6a404a");
        circle(mx, my, 28 + 32 * pulse, "#ee5021", 4);
        circle(mx, my, 12 - 5 * Math.sin(pulse * Math.PI), navy);
        circle(mx, my, 12 - 5 * Math.sin(pulse * Math.PI), cream, 3);
        g.globalAlpha = 1;
      }
    }
    g.save();
    g.beginPath();
    g.roundRect(84, 64, 1752, 985.5, 22);
    g.clip();
    const f = ease((t - shot.time) / 0.33);
    if (idx && f < 1) {
      view(shots[idx - 1], 1, false);
      g.beginPath();
      g.rect(84 + 1752 * (1 - f), 64, 1752, 986);
      g.clip();
    }
    view(shot, u, true);
    // Enlarge the verified salmon fillet cell on the December flyer.
    if (i === 3 && idx === 0) {
      const lift = ease((u - 0.14) / 0.22) * ease((0.94 - u) / 0.18);
      const x = 852 - 272 * lift,
        y = 842 - 214 * lift;
      const w = 154 + 386 * lift,
        h = (w * 126) / 168;
      g.save();
      g.globalAlpha = lift;
      g.shadowColor = navy;
      g.shadowBlur = 42;
      g.beginPath();
      g.roundRect(x - w / 2, y - h / 2, w, h, 18);
      g.lineWidth = 16;
      g.strokeStyle = coral;
      g.stroke();
      g.shadowBlur = 0;
      g.clip();
      g.drawImage(shot.image, 754, 773, 168, 126, x - w / 2, y - h / 2, w, h);
      g.restore();
    }
    if (idx && f < 1 && !quick) line(84 + 1752 * (1 - f), 64, 16, 986, coral);
    g.restore();
    text(
      "FILET    /    " + no + "     +     " + (a + " " + b).toUpperCase(),
      87,
      41,
      21,
      "Sans",
      650,
      cream,
    );
    text("27 DEC 2026", 1687, 41, 21, "Sans", 600, cream);
    line(84, 1063, 1752 * clamp((t - start) / (end - start)), 4, coral);
  }
  function source() {
    const dt = t - end;
    line(0, 0, W, H, navy);
    for (let j = 0; j < 10; j++)
      circle(1878, 0, 300 + j * 19 + dt * 12, "#21424b", 2);
    g.drawImage(white, 108, 87, 248, 58);
    text("INSIDE   /   " + no, 1590, 128, 27, "Sans", 600, cream);
    text(file.split("/").pop(), 102, 314, 91, "Italic", 500, coral);
    line(110, 362, 1700, 2, "#507079");
    g.save();
    g.globalAlpha = ease(dt / 0.44);
    const z = 0.89 + 0.035 * ease(dt / (last - end));
    g.drawImage(
      code,
      960 - 960 * z,
      623 - 540 * z + (1 - ease(dt / 0.65)) * 75,
      W * z,
      H * z,
    );
    g.restore();
    line(110, 901, 1700, 2, "#507079");
    text(file, 110, 971, 28, "Sans", 500, cream);
    text("TYPESCRIPT", 1602, 971, 27, "Sans", 650, gold);
  }
  function signoff() {
    line(0, 0, W, H, cream);
    for (let j = 0; j < 8; j++)
      circle(960, 540, 670 + j * 27 + (t - last) * 47, coral, 3);
    const w = 700 + 52 * ease((t - last) / 2);
    g.drawImage(logo, 960 - w / 2, 490 - w * 0.116, w, w * 0.232);
    text(
      "M I S S I S S A U G A     /     L 5 A   4 E 6",
      714,
      691,
      28,
      "Sans",
      600,
      navy,
    );
  }
  const scenes = [open, screen, source, signoff],
    cuts = [0, start, end, last];
  const n = cuts.findLastIndex((x) => x <= t);
  const v = ease((t - cuts[n]) / 0.55);
  if (n && v < 1) {
    scenes[n - 1]();
    g.save();
    g.beginPath();
    const x = 2200 * (1 - v) - 190;
    g.moveTo(x + 170, 0);
    g.lineTo(2200, 0);
    g.lineTo(2200, H);
    g.lineTo(x, H);
    g.closePath();
    g.clip();
    scenes[n]();
    g.strokeStyle = coral;
    g.lineWidth = 46;
    g.beginPath();
    g.moveTo(x + 170, 0);
    g.lineTo(x, H);
    g.stroke();
    g.restore();
  } else scenes[n]();
}
window.film = async ({ i, meta, ts, shots, preview }) => {
  const [name, a, b, file] = meta;
  stage.make(i);
  const code = await img(i + "-code.png");
  for (const s of shots) {
    s.image = await img(s.src);
    const j = Math.floor(s.at);
    s.time = ts[j] + (ts[j + 1] - ts[j]) * (s.at - j);
  }
  const draw = (t) => frame(i, a, b, file, ts, shots, code, t);
  if (preview) {
    for (const [j, t] of [
      1.84,
      ts[1] + (i === 3 ? 3 : 1.3),
      ts[3] - 1.25,
      ts[3] + 1.8,
      ts[4] - 1,
    ].entries()) {
      draw(t);
      await window.save(
        i + "-p" + j + ".jpg",
        c.toDataURL("image/jpeg", 0.9).split(",")[1],
      );
    }
    return;
  }
  const mux = new Muxer({
    target: new ArrayBufferTarget(),
    video: { codec: "avc", width: W, height: H },
    fastStart: "in-memory",
  });
  let failure;
  const enc = new VideoEncoder({
    output: (chunk, meta) => mux.addVideoChunk(chunk, meta),
    error: (e) => (failure = e),
  });
  enc.configure({
    codec: "avc1.640028",
    width: W,
    height: H,
    bitrate: 11500000,
    framerate: F,
    hardwareAcceleration: "prefer-hardware",
    latencyMode: "realtime",
  });
  for (let f = 0; f < Math.ceil(ts[4] * F); f++) {
    draw(f / F);
    const vf = new VideoFrame(c, {
      timestamp: Math.round((f * 1e6) / F),
      duration: Math.round(1e6 / F),
    });
    enc.encode(vf, { keyFrame: f % 60 === 0 });
    vf.close();
    if (enc.encodeQueueSize > 9)
      await new Promise((resolve) =>
        enc.addEventListener("dequeue", resolve, { once: true }),
      );
    if (failure) throw failure;
  }
  await enc.flush();
  enc.close();
  mux.finalize();
  const bytes = new Uint8Array(mux.target.buffer);
  for (let j = 0; j < bytes.length; j += 524288) {
    let s = "";
    for (let k = j; k < Math.min(j + 524288, bytes.length); k += 16384)
      s += String.fromCharCode(...bytes.subarray(k, k + 16384));
    await window.save(name + ".mp4", btoa(s), j > 0);
  }
};
