import * as T from "/vendor/three/build/three.webgpu.js";

// Tableware and the tokens on it are modelled in local plate coordinates.
export async function table() {
  const renderer = new T.WebGPURenderer({ alpha: true, antialias: true });
  renderer.setSize(1100, 1100);
  await renderer.init();
  if (!renderer.backend.isWebGPUBackend)
    throw Error("This edition requires WebGPU");
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(36, 1, 0.1, 100);
  camera.position.z = 13;
  const key = new T.DirectionalLight(0xffead5, 3.2);
  key.position.set(-4, 6, 7);
  const rim = new T.DirectionalLight(0xff9663, 4);
  rim.position.set(4, -2, -1);
  scene.add(key, rim, new T.HemisphereLight(0xfffaff, 0xa5d8ff, 1.6));
  const cream = 0xffebcd,
    gold = 0xffab4a,
    ink = 0x102831,
    coral = 0xf6502c,
    green = 0x207666;
  let plate, prop, sweep;
  function mesh(geometry, color, x, y, z, parent = prop) {
    const m = new T.Mesh(
      geometry,
      new T.MeshStandardMaterial({
        color,
        roughness: 0.28,
        metalness: color === gold ? 0.46 : 0.07,
      }),
    );
    m.position.set(x, y, z);
    parent.add(m);
    return m;
  }
  const ring = (r, w, c, x = 0, y = 0, z = 0.13, parent) =>
    mesh(new T.TorusGeometry(r, w, 12, 144), c, x, y, z, parent);
  const disk = (r, c, x, y, z, h = 0.14, parent) => {
    let m = mesh(new T.CylinderGeometry(r, r, h, 96), c, x, y, z, parent);
    m.rotation.x = Math.PI / 2;
    return m;
  };
  function bar(x, y, w, h, c = gold, z = 0.25, angle = 0) {
    const s = new T.Shape(),
      r = Math.min(w, h, 0.32) / 2,
      l = -w / 2,
      b = -h / 2;
    s.moveTo(l + r, b);
    s.lineTo(-l - r, b);
    s.quadraticCurveTo(-l, b, -l, b + r);
    s.lineTo(-l, -b - r);
    s.quadraticCurveTo(-l, -b, -l - r, -b);
    s.lineTo(l + r, -b);
    s.quadraticCurveTo(l, -b, l, -b - r);
    s.lineTo(l, b + r);
    s.quadraticCurveTo(l, b, l + r, b);
    return shape(s, c, x, y, z, angle);
  }
  function shape(s, c, x, y, z, angle = 0) {
    let m = mesh(
      new T.ExtrudeGeometry(s, {
        depth: 0.16,
        bevelSize: 0.032,
        bevelThickness: 0.04,
        bevelSegments: 4,
        curveSegments: 32,
      }),
      c,
      x,
      y,
      z,
    );
    m.rotation.z = angle;
    return m;
  }
  function salmon(x, y, size) {
    const s = new T.Shape();
    s.moveTo(-1.84, -0.68);
    s.bezierCurveTo(-2, 0.5, -1.35, 1.05, -0.5, 0.93);
    s.bezierCurveTo(0.45, 0.8, 1.75, 0.14, 1.96, -0.46);
    s.bezierCurveTo(2.1, -0.96, -1.6, -0.96, -1.84, -0.68);
    let g = prop;
    prop = new T.Group();
    g.add(prop);
    prop.position.set(x, y, 0.19);
    prop.scale.setScalar(size);
    shape(s, ink, 0, -0.12, 0);
    shape(s, coral, 0, 0, 0.24);
    for (let j = 0; j < 6; j++) {
      const u = -1.46 + 0.53 * j,
        v = [0.38, 0.82, 0.84, 0.64, 0.4, 0.14][j];
      let path = new T.CatmullRomCurve3([
        new T.Vector3(u + 0.22, -0.74, 0.46),
        new T.Vector3(u, -0.14, 0.46),
        new T.Vector3(u + 0.14, v, 0.46),
      ]);
      mesh(new T.TubeGeometry(path, 24, 0.034, 8), cream, 0, 0, 0);
    }
    disk(0.64, gold, 1.15, 0.93, 0.38);
    disk(0.58, cream, 1.15, 0.93, 0.48);
    for (let j = 0; j < 8; j++) {
      let m = mesh(
        new T.CylinderGeometry(
          0.5,
          0.5,
          0.05,
          18,
          1,
          false,
          (j * Math.PI) / 4,
          0.7,
        ),
        gold,
        1.15,
        0.93,
        0.57,
      );
      m.rotation.x = 1.571;
    }
    prop = g;
  }
  function make(i) {
    if (plate) {
      scene.remove(plate);
      plate.traverse((o) => {
        o.geometry?.dispose();
        o.material?.dispose();
      });
    }
    sweep = null;
    plate = new T.Group();
    prop = new T.Group();
    scene.add(plate);
    plate.add(prop);
    disk(3.35, ink, 0, 0, -0.32, 0.5, plate);
    ring(3.27, 0.15, cream, 0, 0, -0.06, plate);
    ring(3.36, 0.037, gold, 0, 0, 0.069, plate);
    ring(2.79, 0.045, gold, 0, 0, -0.031, plate);
    for (let j = 0; j < 48; j++) {
      const t = (j * Math.PI) / 24;
      disk(
        j % 4 ? 0.02 : 0.055,
        gold,
        3 * Math.sin(t),
        3 * Math.cos(t),
        -0.04,
        0.08,
        plate,
      );
    }
    if (i === 1 || i === 14) {
      salmon(0, i === 14 ? 0.4 : -0.14, 1.1);
      if (i === 14) {
        bar(-0.62, -1.23, 2.24, 0.3, cream, 0.28);
        bar(1.12, -1.23, 1.04, 0.23, gold, 0.28);
      }
    } else if (i === 2) {
      for (let j = 0; j < 3; j++) {
        let h = [1.7, 2.56, 1.14][j];
        bar((j - 1) * 1.23, -1.24 + h / 2, 1.03, h, [cream, coral, gold][j]);
        disk(0.26, gold, (j - 1) * 1.23, h - 0.79, 0.38);
      }
    } else if (i === 7) {
      for (let j = 0; j < 3; j++) {
        bar(0, 1.12 - j * 1.12, 3.8, 0.16, cream);
        disk(
          0.39,
          coral,
          [0.88, -0.86, 0.28][i === 7 ? j : 2 - j],
          1.12 - j * 1.12,
          0.53,
          0.32,
        );
      }
    } else if ([3, 4, 11].includes(i)) {
      if (i === 3) bar(-0.12, 0, 2.92, 3.73, gold, -0.24, 0.24);
      bar(0, 0, 2.73, 3.56, cream, 0.02);
      for (let j = 0; j < 4; j++)
        bar(-0.12, 1.12 - j * 0.49, j === 0 ? 1.45 : 1.96, 0.1, ink, 0.25);
      if (i === 11) {
        bar(0.7, -0.86, 0.38, 1.13, coral, 0.53);
        bar(0.7, -0.86, 1.13, 0.38, coral, 0.54);
      } else {
        disk(0.88, i === 3 ? green : coral, 0.85, -0.88, 0.48, 0.38);
        ring(0.8, 0.046, gold, 0.85, -0.88, 0.7);
        bar(0.55, -0.97, 0.48, 0.13, cream, 0.75, -0.76);
        bar(1, -0.89, 0.86, 0.13, cream, 0.75, 0.91);
      }
    } else if (i === 6 || i === 12) {
      for (let j = 1; j <= 3; j++)
        ring(0.73 * j, 0.034, j === 3 ? gold : green, 0, 0, 0.09);
      if (i === 12) {
        disk(0.15, cream, 0, 0, 0.32);
        for (const [x, y] of [
          [1, 0.52],
          [-1.64, 0.9],
          [-0.5, -0.7],
          [1.35, -1.12],
        ])
          disk(0.18, coral, x, y, 0.36);
        sweep = bar(1.12, 0, 2.24, 0.07, gold, 0.53);
      } else {
        let s = new T.Shape();
        s.moveTo(0, -1.65);
        s.bezierCurveTo(-0.4, -0.97, -1.1, -0.21, -1.1, 0.6);
        s.bezierCurveTo(-1.1, 2.09, 1.1, 2.09, 1.1, 0.6);
        s.bezierCurveTo(1.1, -0.21, 0.4, -0.97, 0, -1.65);
        shape(s, coral, 0, 0, 0.37);
        disk(0.47, cream, 0, 0.6, 0.67);
        disk(0.33, ink, 0, 0.6, 0.79);
      }
    } else if (i === 13) {
      for (let sign of [-1, 1]) {
        bar(0, sign * 0.64, 2.96, 0.18, cream, 0.24, sign * 0.46);
        disk(0.58, coral, 1.29, sign * 1.29, 0.58, 0.4);
      }
      disk(0.58, gold, -1.29, 0, 0.58, 0.4);
    } else if (i === 9) {
      for (let j = 0; j < 10; j++) {
        const t = j * 0.628;
        bar(
          1.71 * Math.sin(t),
          1.71 * Math.cos(t),
          0.3,
          0.76,
          j < 8 ? coral : cream,
          0.18,
          -t,
        );
      }
      shape(
        new T.Shape(
          [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(
            (j) =>
              new T.Vector2(
                Math.sin(j * 0.628) * (j % 2 ? 0.53 : 1),
                Math.cos(j * 0.628) * (j % 2 ? 0.53 : 1),
              ),
          ),
        ),
        gold,
        0,
        0,
        0.37,
      );
    } else if (i === 10) {
      bar(0, -0.2, 0.2, 3, cream);
      bar(0, -1.7, 2, 0.19, gold);
      bar(0, 1.05, 3.79, 0.15, gold);
      for (let sign of [-1, 1]) {
        bar(sign * 1.32, 0.41, 0.1, 1.33, cream);
        disk(0.75, coral, sign * 1.32, -0.55, 0.48);
        ring(0.61, 0.07, gold, sign * 1.32, -0.55, 0.61);
      }
    } else {
      bar(0, -0.47, 3.12, 2.36, coral, 0.01);
      bar(0, 0.86, 3.87, 0.25, cream, 0.22);
      disk(0.88, cream, 0, -0.46, 0.33);
      ring(0.9, 0.063, gold, 0, -0.46, 0.46);
      bar(0.18, -0.17, 0.11, 0.84, ink, 0.52, -0.57);
      disk(0.14, ink, 0, -0.46, 0.74);
      if (i === 8) salmon(0, 1.32, 0.55);
    }
  }
  return {
    make,
    draw(t, entry) {
      plate.rotation.set(
        -0.28 + 0.17 * Math.cos(t * 1.4),
        0.42 * Math.sin(t * 1.13) - 1.27 * entry,
        0.16 * Math.sin(t * 0.84) - 0.78 * entry,
      );
      prop.position.z = 0.18 + 0.12 * Math.sin(t * 1.8) + entry * 1.4;
      if (sweep) {
        sweep.rotation.z = -2 * t;
        sweep.position.set(
          1.12 * Math.cos(2 * t),
          -1.12 * Math.sin(2 * t),
          0.53,
        );
      }
      renderer.render(scene, camera);
      return renderer.domElement;
    },
  };
}
