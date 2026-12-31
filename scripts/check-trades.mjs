import { chromium } from "playwright";
import assert from "node:assert/strict";
const browser = await chromium.launch({
  executablePath: process.env.CODERA_CHROMIUM_PATH,
});
try {
  for (const trade of ["santehnika", "elektrika"]) {
    const page = await browser.newPage({
      baseURL: process.env.BASE_URL || "http://localhost:3000",
      reducedMotion: "reduce",
    });
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (entry) => {
      if (entry.type() === "error")
        errors.push(entry.location().url + " " + entry.text());
    });
    const path = "/grodno/uslugi-" + trade + "/";
    await page.goto(path, { waitUntil: "networkidle" });
    assert.equal(
      await page.locator("link[rel=canonical]").getAttribute("href"),
      "https://www.kodera.pro" + path,
    );
    assert.match(
      await page.locator("meta[name=robots]").getAttribute("content"),
      /noindex/,
    );
    assert.equal(await page.locator("#diagnosis details").count(), 25);
    assert.equal(await page.locator("#jobs article").count(), 12);
    const jobs = await page.locator("#jobs article a").allTextContents();
    assert.ok(new Set(jobs).size >= 45);
    console.log(trade, jobs.length);
    await page.addStyleTag({ content: "html{scroll-behavior:auto!important}" });
    for (const width of [320, 375, 390, 430, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: 900 });
      assert.equal(
        await page.evaluate(() => document.documentElement.scrollWidth),
        width,
      );
      if (process.env.SHOTS)
        await page.screenshot({
          path: process.env.SHOTS + "/" + trade + width + ".png",
        });
    }
    await page.evaluate(async () => {
      await Promise.all(
        [...document.images].map((img) => {
          img.loading = "eager";
          return img.decode();
        }),
      );
    });
    for (const detail of await page.locator("main details").all()) {
      const initial=await detail.evaluate(d=>d.open);
      await detail.locator("summary").click();
      assert.equal(await detail.evaluate((d) => d.open),!initial);
      await detail.locator("summary").click();
    }
    const search = page.getByRole("searchbox");
    await search.fill("хххххххх");
    await page.getByText("Показать все симптомы").click();
    await search.fill(
      await page.locator("#diagnosis details:not(:has([data-urgent])) summary").first().innerText(),
    );
    await page.locator("#diagnosis summary").first().click();
    await page.locator("#diagnosis details[open] a").click();
    const selects = page.locator("#estimate select");
    assert.notEqual(await selects.first().inputValue(), "-1");
    await selects.first().selectOption("1");
    await selects.nth(1).selectOption({ index: 1 });
    await selects.last().selectOption("3");
    assert.match(await page.locator("output").innerText(), /согласованию/);
    await page.locator("#estimate a").click();
    await page.getByText("Подготовить описание", { exact: true }).click();
    assert.match(await page.locator("textarea[readonly]").inputValue(), /× 3/);
    await page.locator("#jobs summary").first().click();
    await page.locator("#jobs article a").first().click();
    assert.equal(await selects.nth(1).inputValue(), jobs[0].replace(" ↘", ""));
    for (const link of await page.locator("main nav a").all()) {
      const response = await page.request.get(await link.getAttribute("href"));
      assert.equal(response.status(), 200);
    }
    assert.deepEqual(errors, []);
    await page.close();
  }
} finally {
  await browser.close();
}
