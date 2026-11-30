import assert from "node:assert/strict";

const interactive = "a[href], button, select, input:not([type=hidden]), summary, textarea";
const calculators = ".dw-calculator, .hob-calc, .oven-calculator, .dryer-calculator";

export async function inspectLayout(page) {
  return page.evaluate(async (selector) => {
    const issues = [];
    const root = document.documentElement;
    if (root.scrollWidth > root.clientWidth + 2) {
      issues.push({ code: "overflow", detail: `${root.scrollWidth - root.clientWidth}px` });
    }
    const previousBehavior = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    const controls = [...document.querySelectorAll(selector)].filter(element => {
      const rect = element.getBoundingClientRect();
      for (let ancestor = element.parentElement; ancestor; ancestor = ancestor.parentElement) {
        if (ancestor.matches("details:not([open])") && !ancestor.querySelector(":scope > summary")?.contains(element)) {
          return false;
        }
      }
      return rect.width >= 8 && rect.height >= 8 && getComputedStyle(element).visibility === "visible"
        && !element.closest("[inert], [hidden]") && !element.matches(":disabled");
    });
    const describe = element => element.getAttribute("href") || element.getAttribute("aria-label")
      || element.textContent.trim().replace(/\s+/g, " ").slice(0, 100) || element.tagName;
    function hitTargets(element) {
      const points = [...element.getClientRects()].flatMap(rect => {
        const left = Math.max(0, rect.left);
        const right = Math.min(innerWidth, rect.right);
        const top = Math.max(0, rect.top);
        const bottom = Math.min(innerHeight, rect.bottom);
        if (right <= left || bottom <= top) return [];
        return [0.25, 0.5, 0.75].map(fraction =>
          document.elementFromPoint(left + (right - left) * fraction, (top + bottom) / 2));
      }).filter(Boolean);
      return points.some(hit => element.contains(hit) || hit.closest("label")?.control === element)
        ? null : points[0];
    }
    for (const element of controls) {
      element.scrollIntoView({ block: "center", inline: "nearest", behavior: "instant" });
      if (!hitTargets(element)) continue;
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      const blocker = hitTargets(element);
      if (blocker) {
        issues.push({
          code: "overlap",
          target: describe(element),
          detail: `${blocker.tagName.toLowerCase()}.${String(blocker.className).split(" ")[0]}`,
        });
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    root.style.scrollBehavior = previousBehavior;
    return issues;
  }, interactive);
}

export async function inspectImages(page) {
  const sample = () => page.locator("main img").evaluateAll(async images => {
    return Promise.all(images.filter(image => image.getClientRects().length).map(async image => {
      image.loading = "eager";
      let decoded = true;
      let timeout;
      try {
        await Promise.race([
          image.decode(),
          new Promise((_, reject) => { timeout = setTimeout(reject, 5000); }),
        ]);
      } catch {
        decoded = false;
      } finally {
        clearTimeout(timeout);
      }
      if (!image.isConnected) return null;
      const source = image.currentSrc || image.src;
      const card = image.closest("a, article");
      const label = card?.getAttribute("aria-label") || card?.innerText.trim();
      const relative = source.startsWith(location.origin + "/");
      const url = relative ? source.slice(location.origin.length) : source;
      const rect = image.getBoundingClientRect();
      const issues = [];
      if (image.closest(".brand-logo-card, .robot-logo-card, .oven-brand-card")
        && (!image.alt.trim() || (label && !label.toLowerCase().includes(image.alt.toLowerCase())))) {
        issues.push({ code: "logo-label", target: url, detail: `${image.alt} / ${label}` });
      }
      if (!decoded || !image.naturalWidth || !image.naturalHeight) {
        issues.push({ code: relative ? "image" : "external-image", target: url });
      } else if (rect.width < 2 || rect.height < 2) {
        issues.push({ code: "image-size", target: url, detail: `${rect.width}x${rect.height}` });
      }
      return { source: url, alt: image.alt, natural: [image.naturalWidth, image.naturalHeight],
        rendered: [Math.round(rect.width), Math.round(rect.height)], issues };
    }));
  });
  const first = await sample();
  return first.includes(null) ? (await sample()).filter(Boolean) : first;
}

async function checkManuals(page, expectedManuals) {
  const panel = page.locator(".manual-directory").first();
  const status = panel.getByRole("status");
  const cards = panel.locator(".manual-card");
  const readCounts = async () => {
    const match = (await status.innerText()).match(/Найдено:\s*(\d+)\s*из\s*(\d+)/);
    assert.ok(match, "Формат счётчика инструкций");
    return match.slice(1).map(Number);
  };
  const [total, pool] = await readCounts();
  assert.equal(total, pool);
  const pageSize = await panel.evaluate(e => e.classList.contains("manual-directory-compact") ? 8 : 24);
  assert.equal(await cards.count(), Math.min(pool, pageSize));
  if (expectedManuals !== undefined) assert.equal(total, expectedManuals);
  const tabs = panel.locator(".manual-type-switch button");
  if (await tabs.count()) {
    const totals = (await tabs.locator("span").allTextContents()).map(Number);
    assert.equal(totals[0], totals[1] + totals[2]);
    for (let index = 1; index < totals.length; index++) {
      await tabs.nth(index).click();
      assert.deepEqual(await readCounts(), [totals[index], totals[index]]);
    }
    await tabs.first().click();
  }
  const more = panel.locator(".manual-more");
  if (pool > pageSize) {
    await more.click();
    assert.equal(await cards.count(), Math.min(pool, pageSize * 2));
    assert.deepEqual(await readCounts(), [pool, pool]);
  }
  const input = panel.getByPlaceholder("Введите номер модели");
  const sample = await cards.first().locator("strong").innerText();
  await input.fill(sample);
  const [matches] = await readCounts();
  assert.ok(matches > 0);
  for (let displayed = pageSize; displayed < matches; displayed += pageSize) {
    await more.click();
    assert.equal(await cards.count(), Math.min(matches, displayed + pageSize));
  }
  assert.equal(await more.isVisible(), false);
  const links = await cards.evaluateAll(elements => elements.map(element => element.getAttribute("href")));
  assert.equal(links.length, matches);
  assert.equal(new Set(links).size, matches);
  await input.fill("codera-qa-несуществующая-модель-8ac7");
  assert.deepEqual(await readCounts(), [0, pool]);
  assert.equal(await cards.count(), 0);
  await input.fill("");
  const brand = panel.getByLabel("Производитель");
  await brand.selectOption({ index: 1 });
  const selected = await brand.locator("option:checked").innerText();
  const brandNames = await cards.locator("small").allTextContents();
  const [brandCount] = await readCounts();
  assert.ok(brandNames.length && brandNames.length <= brandCount
    && brandNames.every(name => name.split(" · ")[0].trim() === selected));
  const language = panel.getByLabel("Язык инструкции");
  if (await language.count()) {
    await brand.selectOption({ index: 0 });
    for (const [value, labels] of [["ru", /Русский · руководство/], ["en", /(?:English|Русский) · руководство/]]) {
      await language.selectOption(value);
      const [filtered, totalAfterFilter] = await readCounts();
      assert.equal(totalAfterFilter, pool);
      assert.ok(filtered <= pool);
      assert.equal(await cards.count(), Math.min(filtered, pageSize));
      assert.ok((await cards.allTextContents()).every(text => labels.test(text)));
    }
  }
  const reset = panel.getByRole("button", { name: "Сбросить фильтры" });
  if (await reset.count()) {
    await reset.click();
    assert.deepEqual(await readCounts(), [pool, pool]);
  }
}

async function checkCalculators(page) {
  for (const calculator of await page.locator(calculators).all()) {
    const result = calculator.locator("output, .dw-calc-result strong, .hob-calc-result strong").first();
    assert.ok(await result.count(), "Результат калькулятора существует");
    const amount = async () => {
      const match = (await result.innerText()).match(/([\d\s]+)(?:[,.](\d+))?\s*BYN/);
      return match && Number(match[1].replace(/\s/g, "") + "." + (match[2] ?? "0"));
    };
    const seen = new Set([await amount()]);
    const selects = await calculator.locator("select").all();
    for (const select of selects) {
      const selected = await select.inputValue();
      const options = await select.locator("option:not(:disabled)").evaluateAll(elements =>
        elements.map(option => option.value).filter(Boolean));
      for (const option of options.filter(value => value !== selected).slice(0, 3)) {
        await select.selectOption(option);
        seen.add(await amount());
      }
    }
    const parts = calculator.locator("input[type=number]").first();
    const before = await amount();
    if (await parts.count() && before !== null) {
      await parts.fill("37");
      assert.equal(await amount(), before + 37, "Запчасти прибавляются к сумме в BYN");
    } else {
      assert.ok([...seen].filter(value => value !== null).length > 1, "Опции меняют сумму в BYN");
    }

  }
}

async function checkFaultSearch(page) {
  const panel = page.locator("#diagnostics");
  const input = panel.locator(".oven-search-box input");
  if (!(await input.count())) return;
  const rows = panel.locator(".oven-fault-grid a");
  const count = async () => parseInt((await panel.getByRole("status").innerText()).replace("Найдено:", ""), 10);
  const expanded = panel.locator(".oven-show-all");
  const total = await count();
  if (await expanded.count()) await expanded.click();
  assert.equal(await rows.count(), total);
  const title = await rows.first().locator("strong").innerText();
  await input.fill(title);
  assert.ok(await count() > 0);
  assert.equal(await rows.count(), await count());
  assert.ok((await rows.locator("strong").allTextContents()).includes(title));
  await input.fill("coderaqaunknown8ac7");
  assert.equal(await count(), 0);
  assert.equal(await rows.count(), 0);
  await input.fill("");
}

async function checkGasCatalog(page) {
  const panel = page.locator("#models");
  const count = async () => {
    const status = await panel.getByRole("status").innerText();
    const matches = status.match(/Найдено: (\d+) из (\d+) · руководств: (\d+)/);
    assert.ok(matches, status);
    return matches.slice(1).map(Number);
  };
  if (!await panel.getByRole("status").count()) return;
  const [results, total, manuals] = await count();
  assert.ok(total > 0 && results === total && manuals <= total);
  const cards = panel.locator(".manual-card");
  assert.equal(await cards.count(), Math.min(12, total));
  const more = panel.getByRole("button", { name: /Показать ещё/ });
  if (total > 12) {
    await more.click();
    assert.equal(await cards.count(), Math.min(24, total));
  }
  const input = panel.getByRole("searchbox");
  const model = await cards.first().locator("strong").innerText();
  const modelPath = await cards.first().getAttribute("href");
  assert.match(modelPath, /^\/instrukcii\/gazovye-i-kombinirovannye-plity\/[a-z0-9-]+\/$/);
  const modelResponse = await page.request.get(new URL(modelPath, page.url()).href);
  assert.equal(modelResponse.status(), 200, modelPath);
  assert.match(await modelResponse.text(), /<h1(?:\s[^>]*)?>/);
  await input.fill(model);
  assert.ok((await count())[0] > 0);
  assert.ok((await cards.locator("strong").allTextContents()).includes(model));
  await input.fill("coderaqaunknown8ac7");
  assert.deepEqual(await count(), [0, total, 0]);
  assert.equal(await cards.count(), 0);
  await panel.getByRole("button", { name: "Сбросить фильтры" }).click();
  assert.deepEqual(await count(), [total, total, manuals]);
  await panel.getByLabel("Тип духовки").selectOption("mixed");
  assert.ok((await cards.locator("small").allTextContents()).every(text => text.includes("электрическая духовка")));
  await panel.getByLabel("Язык инструкции").selectOption("ru");
  assert.ok((await cards.locator("span").allTextContents()).every(text => text.includes("на русском")));
  const [found, , documents] = await count();
  assert.ok(documents <= found);
  if (found) assert.ok(documents > 0);
  await panel.getByRole("button", { name: "Сбросить фильтры" }).click();
  assert.deepEqual(await count(), [total, total, manuals]);
}

async function checkGasEstimate(page) {
  const estimate = page.locator("#prices .hob-calc");
  if (!await estimate.count()) return;
  const result = estimate.locator(".hob-calc-result");
  const type = estimate.getByLabel("Тип плиты");
  const symptom = estimate.getByLabel("Неисправность");
  await type.selectOption("mixed");
  await symptom.selectOption("ignition");
  assert.match(await result.innerText(), /Стоимость по согласованию/);
  assert.equal(await result.locator("output").count(), 0);
  await symptom.selectOption("electric");
  const labor = estimate.getByLabel("Работы по согласованной смете, BYN");
  await labor.fill("89,50");
  await estimate.getByLabel("Детали, BYN").fill("34,15");
  await estimate.getByLabel("Выезд, BYN").fill("10");
  assert.match(await result.locator("output").innerText(), /^133[,.]65 BYN$/);
  await labor.fill("-1");
  assert.match(await result.locator("output").innerText(), /Проверьте суммы/);
  await type.selectOption("gas");
  assert.equal(await result.locator("output").count(), 0);
  await symptom.selectOption("smell");
  assert.match(await result.innerText(), /Аварийная ситуация/);
  assert.match(await result.innerText(), /104 или 112 из безопасного места/);
  assert.equal(await result.getByRole("link").count(), 0);
}

export async function exercisePage(page, route, width, expectedManuals) {
  const mobile = page.locator(".codera-mobile-menu summary").first();
  if (await mobile.isVisible()) {
    await mobile.click();
    assert.ok(await mobile.evaluate(element => element.parentElement.open));
    await mobile.click();
    assert.equal(await mobile.evaluate(element => element.parentElement.open), false);
  }
  const isGasRoute = route.startsWith("/grodno/remont-gazovyh-plit/") || route === "/spravochnik/gazovye-plity/";
  const contact = page.locator("main a[href^='tel:']:visible").first();
  if (await contact.count()) {
    assert.match(await contact.getAttribute("href"), isGasRoute ? /^tel:(?:\+375\d{9}|104|112)$/ : /^tel:\+375\d{9}$/);
    await contact.click({ trial: true });
  }
  const details = page.locator("main summary:visible").first();
  if (await details.count()) {
    const initiallyOpen = await details.evaluate(element => element.parentElement.open);
    await details.click();
    assert.equal(await details.evaluate(element => element.parentElement.open), !initiallyOpen);
    await details.click();
  }
  if (![390, 1440].includes(width)) return;
  if (await page.locator(".manual-directory").count()) {
    await checkManuals(page, expectedManuals);
  }
  await checkFaultSearch(page);
  if (route === "/grodno/remont-gazovyh-plit/") {
    const expected = ["brands", "symptoms", "diagnostics", "types", "conditions", "prices", "models", "manuals", "service", "care", "faq", "related", "contact"];
    const sections = await page.locator("main section[id]").evaluateAll(elements => elements.map(element => element.id));
    assert.deepEqual(sections.filter(id => expected.includes(id)), expected);
    const emergency = page.locator(".gas-hero a[href='#gas-emergency']");
    await emergency.click();
    assert.equal(new URL(page.url()).hash, "#gas-emergency");
    assert.equal(await page.locator("#gas-emergency a[href='tel:104']").count(), 1);
    const editorial = await page.locator(".gas-type-media img, .gas-media-card img, .gas-media-split figure img").evaluateAll(items =>
      items.map(item => ({ src: item.getAttribute("src"), width: item.naturalWidth, alt: item.alt })));
    assert.equal(editorial.length, 6);
    const hero = page.locator(".gas-hero");
    assert.match(await hero.locator("h1").innerText(), /^Ремонт газовых плит\s+в Гродно$/);
    assert.equal(await hero.locator(".hero-proofbar > div").count(), 4);
    assert.equal(await hero.locator(".hero-contact a.contact-number[href^='tel:']").count(), 1);
    const photo = await hero.evaluate(element => getComputedStyle(element).backgroundImage);
    assert.ok(photo.includes(width <= 600 ? "/gas-range/hero-v2-small.webp" : "/gas-range/hero-v2.webp"));
    assert.equal(await hero.evaluate(element => element.nextElementSibling?.id), "brands");
    assert.equal(new Set(editorial.map(image => image.src)).size, editorial.length);
    assert.ok(editorial.every(image => image.width >= 500 && image.alt.trim()));
    assert.equal(await page.locator("#manuals a[href='/instrukcii/gazovye-i-kombinirovannye-plity/']").count(), 1);
  }
  if (isGasRoute) {
    await checkGasCatalog(page);
    await checkGasEstimate(page);
    assert.match(await page.locator('meta[name="robots"]').getAttribute("content"), /noindex/);
    const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
    assert.equal(new URL(canonical).pathname, route);
    if (route.endsWith("/diagnostika/smell/")) {
      assert.equal(await page.locator('a[href^="tel:+375"]').count(), 0);
      assert.match(await page.locator("main").innerText(), /104 или 112 из безопасного места/);
    }
  } else {
    await checkCalculators(page);
  }
  if (route === "/") {
    const primary = page.locator(".home-hero a[href]").first();
    const destination = await primary.getAttribute("href");
    assert.match(destination, /^\/grodno\/[^/]+\/$/);
    await primary.click();
    await page.waitForURL(url => url.pathname === destination);
    assert.equal(await page.locator("h1").count(), 1);
  }
  for (const search of await page.locator(".codera-error-search").all()) {
    const input = search.locator("input[type=search]");
    const rows = search.locator(".ces-list details");
    const total = parseInt(await search.locator(".ces-total").innerText(), 10);
    assert.equal(await rows.count(), total);
    await input.fill("coderaqaunknown8ac7");
    assert.match(await search.locator(".ces-count").innerText(), /Найдено: 0/);
    assert.equal(await search.locator(".ces-list details:not([hidden])").count(), 0);
    await input.fill("");
  }
  if (/^\/grodno\/remont-pylesosov\/brand\//.test(route)) {
    assert.ok(await page.locator(".vacuum-search").isVisible());
    assert.ok(await page.locator(".dw-calculator").isVisible());
    assert.match(await page.locator('meta[name="robots"]').getAttribute("content"), /noindex/);
  }
  if (route.includes("/remont-pylesosov/") && !route.includes("/brand/")) {
    const panel = page.locator(".vacuum-search").first();
    const input = panel.locator("input");
    for (const [query, expected] of [["не тянет","Слабое всасывание"], ["не берет заряд","Не заряжается"],
      ["щетка не крутится","Валик не вращается"], ["не брызгает","Не подаётся чистая вода"]]) {
      await input.fill(query);
      assert.match(await panel.locator(".robot-system summary:visible").first().innerText(),
        new RegExp(expected));
      const count = parseInt((await panel.locator(".vacuum-result-count").innerText()).replace("Найдено:", ""), 10);
      assert.equal(await panel.locator(".robot-system").count(), Math.min(6, count));
    }
    await panel.getByRole("button", { name: "Сбросить" }).click();
    assert.equal(await input.inputValue(), "");
  }
  if (route === "/grodno/remont-robotov-pylesosov/") {
    const search = page.locator(".codera-error-search").first();
    await search.locator(".ces-controls select").selectOption("Xiaomi");
    await search.locator(".ces-model-filter select").selectOption("Mi Robot Vacuum-Mop Essential");
    await search.locator("input").fill("Error 01");
    const results = await search.locator(".ces-list details:not([hidden])").allTextContents();
    assert.ok(results.length && results.every(result => /Mi Robot Vacuum-Mop Essential/.test(result)));
    const calculator = page.locator(".dw-calculator");
    await calculator.locator("select").nth(1).selectOption("robot");
    assert.ok(!(await calculator.locator("select").nth(2).locator("option").allTextContents()).some(x => /станци/i.test(x)));
  }
}
