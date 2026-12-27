const { chromium } = require("playwright");
const { expect } = require("@playwright/test");
const path = require("node:path"),
  { pathToFileURL } = require("node:url");
const films = require("../../docs/videos/series.json");
class Gallery {
  constructor(page) {
    this.page = page;
    this.dialog = page.getByRole("dialog");
    this.video = page.locator("video");
    this.next = page.getByRole("button", { name: /Next/ });
    this.back = page.getByRole("button", { name: /Previous/ });
    this.all = page.getByRole("button", { name: /Play all/ });
    this.cards = page.getByRole("link");
  }
  async open() {
    const dir =
      process.env.FILET_MOVIES ||
      path.join(require("node:os").homedir(), "Movies/Filet");
    await this.page.goto(pathToFileURL(path.join(dir, "index.html")).href);
    await this.page.evaluate(() => document.fonts.ready);
  }
  async checkPlayer(i) {
    const [name, a, b] = films[i];
    await expect(this.dialog).toHaveAccessibleName(a + " " + b);
    await expect(this.video).toHaveAttribute(
      "src",
      new RegExp(name + "\\.mp4$"),
    );
    await expect
      .poll(() =>
        this.video.evaluate(
          (v) =>
            !v.paused &&
            v.currentTime > 0 &&
            v.videoWidth === 1920 &&
            v.videoHeight === 1080,
        ),
      )
      .toBe(true);
  }
  async finish() {
    await this.video.evaluate((v) => (v.currentTime = v.duration - 0.1));
  }
  async escape() {
    await this.page.keyboard.press("Escape");
  }
}
(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    const page = await browser.newPage();
    const gallery = new Gallery(page);
    await gallery.open();
    for (const width of [360, 768, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBe(width);
    }
    await expect(gallery.cards).toHaveCount(films.length);
    await gallery.cards.last().click();
    await gallery.checkPlayer(13);
    await gallery.escape();
    await gallery.all.click();
    await gallery.checkPlayer(0);
    await expect(gallery.back).toBeDisabled();
    await gallery.finish();
    await gallery.checkPlayer(1);
    for (let i = 2; i < films.length; i++) {
      await gallery.next.click();
      await gallery.checkPlayer(i);
    }
    await expect(gallery.next).toBeDisabled();
    await gallery.back.click();
    await gallery.checkPlayer(12);
    await gallery.escape();
    await expect(gallery.dialog).not.toBeVisible();
    await expect.poll(() => gallery.video.evaluate((v) => v.paused)).toBe(true);
    console.log(
      "14 films played. Automatic advance, previous, next, Escape and responsive widths passed.",
    );
  } finally {
    await browser.close();
  }
})();
