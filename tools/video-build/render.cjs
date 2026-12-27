const { chromium } = require("playwright"),
  fs = require("fs"),
  path = require("path");
const cache = ".cache/film/",
  read = (f) => JSON.parse(fs.readFileSync(cache + f + ".json"));
(async () => {
  const b = await chromium.launch({
    channel: "chrome",
    args: ["--ignore-gpu-blocklist", "--enable-unsafe-webgpu"],
  });
  try {
    const p = await b.newPage();
    p.on("pageerror", console.error);
    p.on("console", (m) => {
      if (m.type() === "error") console.error(m.text());
    });
    await p.exposeFunction("save", (name, data, append) =>
      fs.writeFileSync(
        cache + path.basename(name),
        Buffer.from(data, "base64"),
        { flag: append ? "a" : "w" },
      ),
    );
    await p.route("**/*", (route) => {
      const f = new URL(route.request().url()).pathname.slice(1);
      if (!f)
        return route.fulfill({
          contentType: "text/html",
          body: '<script type="module" src="/film.js"></script>',
        });
      let src = f.startsWith("vendor/")
        ? cache + "node_modules/" + f.slice(7)
        : f.startsWith("logo-")
          ? "dist/brand/" + f
          : f.endsWith("woff2")
            ? "dist/media/" +
              fs
                .readdirSync("dist/media")
                .find((n) => n.startsWith(f.split(".")[0]))
            : f.endsWith(".js")
              ? "tools/video-build/" + f
              : cache + f;
      return fs.existsSync(src) ? route.fulfill({ path: src }) : route.abort();
    });
    await p.goto("http://localhost:4173/");
    await p.waitForFunction(() => window.film !== undefined);
    for (let i of process.argv
      .slice(2)
      .filter((x) => !x.startsWith("--"))
      .map(Number)) {
      const meta = require("../../docs/videos/series.json")[i - 1],
        ts = read(meta[0]),
        shots = read(i + "-shots");
      console.log(new Date(), meta[0]);
      await p.evaluate((o) => window.film(o), {
        i,
        meta,
        ts,
        shots,
        preview: process.argv.includes("--slides-only"),
      });
    }
  } finally {
    await b.close();
  }
})();
