const { chromium } = require("playwright"),
  fs = require("fs"),
  { execSync } = require("child_process");
const dir = ".cache/film/",
  hl = require("../../.cache/film/node_modules/highlight.js");
const read = (f) => fs.readFileSync(f, "utf8");
async function capture(browser, i) {
  const [, , , file, start, end] = require("../../docs/videos/series.json")[
    i - 1
  ];
  const p = await browser.newPage({
    viewport: { width: 1280, height: 720 },
    deviceScaleFactor: 1.5,
    reducedMotion: "reduce",
    timezoneId: "America/Toronto",
  });
  p.setDefaultTimeout(5000);
  const role = (r, name) => p.getByRole(r, { name }).first(),
    btn = (n) => role("button", n),
    link = (n) => role("link", n);
  const shots = [];
  async function shot(at, target, act = "click") {
    let x, y;
    if (target) {
      await target.scrollIntoViewIfNeeded();
      const box = await target.boundingBox();
      x = box.x + box.width * 0.52;
      y = box.y + box.height * 0.54;
    }
    await p.evaluate(() => document.fonts.ready);
    const src = i + "-" + shots.length + ".png";
    await p.screenshot({ path: dir + src, animations: "disabled" });
    shots.push({ at, x, y, src });
    if (target && act === "click") await target.click();
    if (typeof act === "function") await act(target);
  }
  const top = async (l, y = 100) =>
    l.evaluate(
      (el, y) =>
        window.scrollBy({
          top: el.getBoundingClientRect().top - y,
          behavior: "instant",
        }),
      y,
    );
  const board = () => top(role("heading", "Salmon price leaderboard"));
  const steak = btn(/^More about Fresh Salmon Steak at Fresh Palace/);
  const sort = role("combobox", "Sort by");
  const dialog = () => role("dialog").waitFor();
  const facts = async (at) => {
    await p
      .getByTestId("fact-road-distance")
      .evaluate((e) =>
        e.scrollIntoView({ block: "center", behavior: "instant" }),
      );
    await shot(
      at,
      role("dialog")
        .getByRole("link", { name: /Google Maps/ })
        .first(),
      "hold",
    );
  };
  const deal = link(/^Deal card/);
  if (i !== 3) {
    await p.clock.setFixedTime(new Date("2026-12-27T12:00:00-05:00"));
    await p.goto("http://127.0.0.1:4173/");
    await p.locator("[data-drawn]").first().waitFor({ state: "attached" });
    await p.evaluate(() => document.fonts.ready);
  }
  switch (i) {
    case 1:
      await shot(1, deal);
      await btn("Share").waitFor();
      await shot(2);
      await top(btn("Share"), 550);
      await shot(2.47);
      break;
    case 2:
      await board();
      await shot(1);
      await top(steak, 310);
      await shot(1.72, steak);
      await shot(2.22);
      break;
    case 3: {
      const flyer = fs
        .readFileSync(
          "docs/research/filet-v1/r03-l5a-refresh-2026-12-27/screenshots/freshpalace-flyer-dec25-31.jpg",
        )
        .toString("base64");
      const record = JSON.parse(read("data/catalog.source.json")).offers.find(
        (o) => o.id === "freshpalace-fresh-fillet-999",
      );
      const { productName, price, basis, window, verifiedAt } = record;
      const style =
        "<style>body{margin:0;background:#122823;color:#fff8e9;display:flex;align-items:center;justify-content:space-evenly;height:100vh}pre{font:23px/1.45 monospace}b{color:#ff9864}img{width:590px}</style>";
      await p.setContent(
        style +
          '<img src="data:image/jpeg;base64,' +
          flyer +
          '"><pre><b>catalog.source.json</b>\n\n' +
          JSON.stringify(
            { productName, price, basis, window, verifiedAt },
            null,
            2,
          ) +
          "</pre>",
      );
      await shot(1);
      const run = (cmd) =>
        "<b>$ " +
        cmd +
        "</b>\n" +
        execSync(cmd)
          .toString()
          .split("\n")
          .filter((l) => l && !l.startsWith(">"))
          .join("\n");
      const checks = run("npm run catalog:validate");
      for (const [at, out] of [
        [2, checks],
        [2.44, checks + "\n\n" + run("npm run catalog:build")],
      ]) {
        await p.setContent(style + "<pre>" + out + "</pre>");
        await shot(at);
      }
      break;
    }
    case 4:
      await shot(1, btn(/^Proof for/));
      await dialog();
      await shot(2);
      break;
    case 5:
      await shot(1, role("radio", "$/lb"));
      await shot(1.35, role("radio", "$/100g"));
      await shot(2.24);
      break;
    case 6:
      await shot(1, btn(/^Store dossier/));
      await dialog();
      await shot(1.7);
      await facts(2.04);
      break;
    case 7:
      await board();
      await shot(1, btn(/^Fillet or side/));
      await shot(1.44, sort, (l) => l.selectOption({ label: "Closest drive" }));
      await shot(2.28);
      await top(btn(/^More about/), 270);
      await shot(2.62);
      break;
    case 8:
      await top(role("heading", "Truth Calculator"));
      await shot(1, btn(/^Metro 113/));
      await shot(1.73);
      break;
    case 9:
      await board();
      await shot(1, sort, (l) =>
        l.selectOption({ label: "Highest Il Taglio" }),
      );
      await shot(1.45, btn(/Il Taglio score/));
      await dialog();
      await shot(2.21);
      break;
    case 10:
      await shot(1, btn(/^Compare :/));
      await top(steak, 290);
      await shot(1.29, steak);
      await shot(1.56, btn(/^Compare.*Fresh Salmon Steak/));
      await top(link(/^Compare/));
      await shot(1.81, link(/^Compare/));
      await role("heading", "Compare deals").waitFor();
      await shot(2.19);
      await top(p.getByText("Drive (estimate)", { exact: true }).first(), 450);
      await shot(2.65);
      break;
    case 11:
      await shot(1, btn(/^Add to La Mia Lista/));
      await shot(1.42, link(/^La Mia Lista/));
      await p.waitForURL("**/lista");
      await role("heading", /La Mia Lista/).waitFor();
      await shot(2.2);
      break;
    case 12: {
      await top(role("heading", "Store radar"));
      const map = role("group", /Map of audited/);
      await top(map, 95);
      await shot(1, map.getByRole("button", { name: /Fresh Palace/ }).first());
      await dialog();
      await shot(2.23);
      await facts(2.5);
      break;
    }
    case 13:
      await p.evaluate(() => {
        for (const key of ["share", "clipboard"])
          Object.defineProperty(navigator, key, { value: undefined });
      });
      await shot(1, deal);
      await btn("Share").waitFor();
      await top(btn("Share"), 540);
      await shot(1.46, btn("Share"));
      await dialog();
      await shot(2.2);
      break;
    case 14:
      await shot(1, link(/^Guide$/));
      await role("heading", "At the fish counter").waitFor();
      await shot(1.2);
      const topic = link(/^Sockeye$/);
      await top(topic, 200);
      await shot(1.72, topic);
      await top(role("heading", "Sockeye"), 140);
      await shot(2.15);
      break;
  }
  const fragment = read(file)
    .split("\n")
    .slice(start - 1, end)
    .join("\n");
  const size = Math.min(
    31,
    Math.floor(
      1720 / (Math.max(...fragment.split("\n").map((s) => s.length)) * 0.61),
    ),
  );
  const editor = await browser.newPage({
    viewport: { width: 1920, height: 1080 },
  });
  await editor.setContent(
    "<style>body{background:transparent;margin:0;height:100vh;display:grid;place-items:center}pre{font:" +
      size +
      "px/1.7 Menlo,monospace;color:#fff4dd}.hljs-keyword,.hljs-number,.hljs-literal{color:#ff956e}.hljs-string,.hljs-title{color:#a9e4b9}.hljs-comment{color:#cbc2ab}</style><pre>" +
      hl.highlight(fragment, { language: "typescript" }).value +
      "</pre>",
  );
  await editor.screenshot({
    path: dir + i + "-code.png",
    omitBackground: true,
  });
  await editor.close();
  fs.writeFileSync(dir + i + "-shots.json", JSON.stringify(shots));
  console.log(
    i,
    shots.map((s) => [s.at, Math.round(s.x), Math.round(s.y)]),
  );
  await p.close();
}
(async () => {
  const b = await chromium.launch({ channel: "chrome" });
  for (let i of process.argv.length > 2
    ? process.argv.slice(2).map(Number)
    : Array.from({ length: 14 }, (_, i) => i + 1))
    try {
      await capture(b, i);
    } catch (e) {
      console.error(i, e);
      process.exitCode = 1;
    }
  await b.close();
})();
