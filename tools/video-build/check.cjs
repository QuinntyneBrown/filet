// Offline checks for the dated film series. No application or network needed.
const assert = require("node:assert/strict"),
  fs = require("node:fs");
const text = (f) => fs.readFileSync(f, "utf8");
const catalog = require("../../docs/videos/series.json");
const journeys = text("docs/journeys.md")
  .split("\n")
  .filter((line) => /^\| J\d+ \|/.test(line))
  .map((l) => l.split("|")[1].trim());
assert.deepEqual(
  catalog.map(([name]) => "J" + name.slice(0, 2)),
  journeys,
);
for (const [index, [name, a, b, file, start, end]] of catalog.entries()) {
  const d = "docs/videos/" + name + "/";
  const script = text(d + "script.md");
  const deck = text(d + "slides.html");
  const spoken = script.split("\n").filter((l) => l && !l.startsWith("#"));
  assert.equal(spoken.length, 4);
  assert.ok(script.includes(a + " " + b));
  const cues = Array.from(deck.matchAll(/data-cue="([^"]+)"/g), (m) => m[1]);
  assert.equal(cues.length, 3);
  cues.forEach((cue, i) =>
    assert.ok(spoken[i + 1].startsWith(cue) && script.split(cue).length === 2),
  );
  assert.equal(
    text(file)
      .split("\n")
      .slice(start - 1, end).length,
    end - start + 1,
  );
  assert.ok(text(d + "README.md").includes(file));
  if (process.argv.includes("--rendered")) {
    const times = JSON.parse(text(".cache/film/" + name + ".json"));
    assert.equal(times.length, 5);
    const shots = JSON.parse(
      text(".cache/film/" + (index + 1) + "-shots.json"),
    );
    assert.equal(shots[0].at, 1);
    shots.forEach(({ at, x, y, src }, j) => {
      assert.ok(fs.statSync(".cache/film/" + src).size > 5000);
      assert.ok(at < 3 && (!j || at > shots[j - 1].at));
      if (x != null) assert.ok(x >= 0 && x < 1280 && y >= 0 && y < 720);
    });
    for (let j = 1; j < 5; j++) assert.ok(times[j] - times[j - 1] > 3);
  }
  console.log(name, "OK");
}
