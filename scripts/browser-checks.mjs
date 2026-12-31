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

export async function inspectImages(page, { scrollToLazyImages = false } = {}) {
  const sample = () => page.locator("main img").evaluateAll(async (images, scrollToLazyImages) => {
    const visible = images.filter(image => {
      if (!image.getClientRects().length) return false;
      if (!scrollToLazyImages) return true;
      const closed = image.closest("details:not([open])");
      return !closed || closed.querySelector(":scope > summary")?.contains(image);
    });
    if (scrollToLazyImages) {
      const position = window.scrollY;
      for (const image of visible.filter(image => image.loading === "lazy")) {
        image.scrollIntoView({ block: "nearest", behavior: "instant" });
        await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      }
      window.scrollTo({ top: position, behavior: "instant" });
    }
    return Promise.all(visible.map(async image => {
      if (!scrollToLazyImages) image.loading = "eager";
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
  }, scrollToLazyImages);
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
  const sampleBrand=(await cards.first().locator("small").innerText()).split(" · ")[0].trim();
  await input.fill(sample+" "+sampleBrand);
  assert.ok((await readCounts())[0]>0);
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
    for (const [value, labels] of [["ru", /Русский · руководство/], ["en", /(?:English|Русский) · руководство/], ["lookup", /Русский · запись каталога/]]) {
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
    } else if (await parts.count()) {
      assert.match(await result.innerText(),/согласованию/);
      await parts.fill("37");assert.match(await calculator.innerText(),/37\s*BYN/);assert.doesNotMatch(await result.innerText(),/\d+\s*BYN/);
    } else {
      assert.ok([...seen].filter(value => value !== null).length > 1, "Опции меняют сумму в BYN");
    }
    const copy=calculator.getByRole("button",{name:"Скопировать данные для мастера"});
    if(await copy.count()){await copy.click();await calculator.getByText(/Данные скопированы|Скопируйте описание вручную/).waitFor();}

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

async function checkRangeHoods(page) {
  const count = async panel => (await panel.getByRole("status").innerText()).match(/\d+/g).map(Number);
  const catalog = page.locator("#models");
  const [initial, total] = await count(catalog);
  assert.equal(initial,total);
  assert.equal(await catalog.locator(".rh-results li").count(),Math.min(total,24));
  const more = catalog.getByRole("button",{name:/Показать ещё/});
  if (await more.count()) {
    await more.click();
    assert.equal(await catalog.locator(".rh-results li").count(),Math.min(total,48));
  }
  await catalog.getByLabel("Конструкция").selectOption("telescopic");
  await catalog.getByLabel("Монтаж").selectOption("built-in");
  const [filtered, retainedTotal] = await count(catalog);
  assert.ok(filtered>0 && filtered<total);
  assert.equal(retainedTotal,total);
  assert.ok((await catalog.locator(".rh-results li").allTextContents()).every(text=>
    text.includes("Телескопическая")&&text.includes("Встраиваемая")));
  await catalog.getByLabel("Марка или модель").fill("coderaqa-unknown-range-hood");
  assert.deepEqual(await count(catalog),[0,total]);
  await catalog.getByRole("button",{name:"Сбросить фильтры"}).click();
  assert.deepEqual(await count(catalog),[total,total]);
  await catalog.getByLabel("Режим вентиляции").selectOption("recirculation");
  const [recirculation] = await count(catalog);
  assert.ok(recirculation>0 && recirculation<total);
  assert.ok((await catalog.locator(".rh-results li").allTextContents()).some(text=>text.includes("Отвод и рециркуляция")));
  await catalog.getByRole("button",{name:"Сбросить фильтры"}).click();

  const diagnostics = page.locator("#diagnostics");
  const search = diagnostics.getByLabel("Опишите симптом");
  await search.fill("гари");
  const [matches, symptomTotal] = await count(diagnostics);
  assert.ok(matches>0 && matches<symptomTotal);
  await search.fill("coderaqa-unknown-range-hood");
  assert.deepEqual(await count(diagnostics),[0,symptomTotal]);

  const calculator = page.locator("#prices");
  await calculator.getByLabel("Конструкция").selectOption("telescopic");
  await calculator.getByLabel("Монтаж").selectOption("built-in");
  await calculator.getByLabel("Режим вентиляции").selectOption("recirculation");
  const work = calculator.getByLabel("Направление диагностики");
  assert.equal(await work.locator('option[value="slide"]').count(),1);
  assert.equal(await work.locator('option[value="touch"]').count(),0);
  await work.selectOption("slide");
  await calculator.getByLabel("Основной симптом").selectOption("zapah-gari");
  assert.equal(await work.inputValue(),"");
  assert.equal(await work.locator("option").count(),2);
  const estimate = await calculator.getByRole("status").innerText();
  assert.match(estimate,/Прекратите эксплуатацию/);
  assert.match(estimate,/Стоимость уточняется после диагностики/);
  assert.doesNotMatch(estimate,/\d+[,.]?\d*\s*BYN/);

  const indicators = page.locator("#error-codes");
  if (await indicators.getByRole("status").count()) {
    const [found, all] = await count(indicators);
    assert.equal(found,all);
    await indicators.getByLabel("Тип индикации").selectOption({index:1});
    assert.ok((await count(indicators))[0]>0);
    await indicators.getByLabel("Код или описание").fill("coderaqa-unknown-range-hood");
    assert.deepEqual(await count(indicators),[0,all]);
  }
}

async function checkRemainingCatalog(page, route) {
  const panel = route.startsWith("/instrukcii/") ? page.locator("main") : page.locator("#models");
  const search = panel.getByRole("searchbox", { name: "Модель" });
  const result = panel.getByRole("status");
  const counts = async () => (await result.innerText()).match(/\d+/g).map(Number);
  const [total, pool] = await counts();
  assert.ok(pool > 0);
  assert.equal(total, pool);
  const sources = panel.getByRole("link", { name: /^Источник обозначения модели/ });
  assert.equal(await sources.count(), Math.min(8, pool));
  const firstModel = await sources.first().locator("..").getByRole("heading").innerText();
  await search.fill(firstModel);
  assert.ok((await counts())[0] > 0);
  await search.fill("coderaqa-inexistent-appliance");
  assert.deepEqual(await counts(), [0, pool]);
  const reset = panel.getByRole("button", { name: "Сбросить фильтры" });
  await reset.click();
  const brands = panel.getByLabel("Производитель");
  await brands.selectOption({ index: 1 });
  const [filtered] = await counts();
  assert.ok(filtered > 0 && filtered < pool);
  assert.equal(await sources.count(), Math.min(8, filtered));
  await reset.click();
  const documented = panel.getByRole("checkbox", { name: "Только модели с документом (включая краткие руководства)" });
  if (await documented.count()) {
    await documented.check();
    const [matches] = await counts();
    assert.ok(matches > 0 && matches < pool);
    assert.equal(await panel.getByRole("link", { name: /^(Краткое руководство|Руководство)/ }).filter({
      hasNotText: /^Подтверждённые/
    }).count() >= Math.min(8, matches), true);
    await reset.click();
  }
  assert.deepEqual(await counts(), [pool, pool]);
  if (route.startsWith("/instrukcii/")) return;
  const estimate = page.locator("#prices");
  await estimate.getByLabel("Тип прибора").selectOption({ index: 1 });
  await estimate.getByLabel("Что случилось").selectOption({ index: 1 });
  assert.match(await estimate.getByRole("status").innerText(), /Стоимость по согласованию/);
  const symptom = estimate.getByRole("link", { name: "Читать о симптоме" });
  const url = new URL(await symptom.getAttribute("href"), page.url());
  const response = await page.request.get(url.href);
  assert.ok(response.ok());
  assert.ok((await response.text()).includes(`id="${url.hash.slice(1)}"`));
}

async function checkKitchenTools(page, microwave) {
  const panel = page.locator("#models");
  const search = panel.getByLabel("Марка или модель");
  const counts = async () => (await panel.getByRole("status").innerText()).match(/\d+/g).map(Number);
  const [total, pool] = await counts();
  assert.ok(pool > 0);
  assert.equal(total, pool);
  await panel.getByLabel("Производитель").selectOption({ index: 1 });
  const [filtered] = await counts();
  assert.ok(filtered > 0 && filtered < pool);
  await search.fill("coderaqa-inexistent-appliance");
  assert.deepEqual(await counts(), [0, pool]);

  const estimate = page.locator(microwave ? ".mw-calculator" : ".fr-calculator");
  const model = estimate.locator("label").filter({ hasText: /^Модель/ }).locator("select");
  assert.equal(await model.isDisabled(), true);
  await estimate.getByLabel("Производитель").selectOption({ index: 1 });
  await model.selectOption({ index: 1 });
  const symptoms = estimate.getByLabel("Основной симптом");
  await symptoms.selectOption(microwave ? "iskrit" : { index: 1 });
  const works = estimate.getByLabel("Направление диагностики");
  if (microwave) {
    assert.deepEqual(await works.locator("option").evaluateAll(items => items.map(item => item.value)), ["", "diagnostics"]);
  }
  await works.selectOption({ index: 1 });
  const status = await estimate.getByRole("status").innerText();
  assert.match(status, /Стоимость уточняется|Работа от [\d\s]+ BYN/);
  if (microwave) assert.match(status, /Прекратите эксплуатацию/);
}

export async function exercisePage(page, route, width, expectedManuals) {
  const mobile = page.locator('.codera-mobile-menu summary, summary[aria-label="Меню"]').first();
  if (await mobile.isVisible()) {
    await mobile.click();
    assert.ok(await mobile.evaluate(element => element.parentElement.open));
    await mobile.click();
    assert.equal(await mobile.evaluate(element => element.parentElement.open), false);
  }
  const contact = page.locator("main a[href^='tel:']:visible").filter({ hasText: /375/ }).first();
  if (await contact.count()) {
    assert.match(await contact.getAttribute("href"), /^tel:\+375\d{9}$/);
    await contact.click({ trial: true });
  }
  const details = page.locator("main summary:visible").first();
  if (await details.count()) {
    const initiallyOpen = await details.evaluate(element => element.parentElement.open);
    await details.click();
    assert.equal(await details.evaluate(element => element.parentElement.open), !initiallyOpen);
    await details.click();
  }
  if (/^\/grodno\/remont-(stiralnyh|sushilnyh|posudomoechnyh)-mashin\/$/.test(route)) {
    const guide = page.locator("#expert-guide");
    assert.equal(await guide.count(), 1);
    const cards = guide.locator("details");
    assert.equal(await cards.count(), route.includes("posudomoechnyh") ? 8 : 7);
    assert.equal(await cards.first().evaluate(element => element.open), true);
    const summary = cards.nth(1).locator("summary");
    if ([390, 1440].includes(width)) {
      await summary.focus();
      await page.keyboard.press("Enter");
    } else await summary.click();
    assert.equal(await cards.nth(1).evaluate(element => element.open), true);
    assert.ok(await cards.nth(1).getByText("Что сообщить мастеру").isVisible());
    await summary.click();
    assert.equal(await cards.nth(1).evaluate(element => element.open), false);
  }
  const kitchenCounts = {"remont-duhovyh-shkafov":6,"remont-varochnyh-paneley":6,"remont-elektroplit":5,"remont-gazovyh-plit":5,"remont-vytyazhek":5,"remont-varochnyh-paneley/indukcionnye":4,"remont-varochnyh-paneley/elektricheskie":4,"remont-varochnyh-paneley/gazovye":5,"remont-holodilnikov":6,"remont-mikrovolnovok":6,"remont-parogeneratorov":6,"remont-kondicionerov":6,"remont-vodonagrevateley":6,"uslugi-santehnika":8,"uslugi-elektrika":8};
  const kitchenCount = kitchenCounts[route.replace(/^\/grodno\//,"").replace(/\/$/,"")];
  if (kitchenCount) {
    const guide = page.locator("#expert-guide");
    assert.equal(await guide.count(),1);
    const cards = guide.locator("details");
    assert.equal(await cards.count(),kitchenCount);
    assert.equal(await cards.first().evaluate(element=>element.open),true);
    const summary=cards.nth(1).locator("summary");
    if ([390,1440].includes(width)){await summary.focus();await page.keyboard.press("Enter");}else await summary.click();
    assert.equal(await cards.nth(1).evaluate(element=>element.open),true);
    assert.ok(await cards.nth(1).getByText("Что сообщить мастеру").isVisible());
    await summary.click();
    assert.equal(await cards.nth(1).evaluate(element=>element.open),false);
  }
  if (route === "/grodno/remont-parogeneratorov/") {const recall=page.locator("#steam-recall");assert.equal(await recall.count(),1);assert.equal(await recall.locator("a").getAttribute("href"),"https://www.versunihome.ru/Recall/Index");assert.ok(await recall.isVisible());}
  if (route === "/grodno/remont-vodonagrevateley/") assert.match(await page.locator("#expert-guide").innerText(),/не отключайте циркуляционный насос/);
  if (![390, 1440].includes(width)) return;
  if (/^\/grodno\/uslugi-(santehnika|elektrika)\/$/.test(route)) {
    const diagnosis=page.locator("#diagnosis"), rows=diagnosis.locator("details"), urgent=rows.filter({has:page.locator("[data-urgent]")});
    assert.equal(await rows.count(),25);assert.equal(await page.locator("#jobs article").count(),12);
    assert.equal(await urgent.count(),route.includes("santehnika")?4:13);
    await urgent.first().locator("summary").click();
    assert.equal(await urgent.first().locator('a[href="#estimate"]').count(),0);
    assert.ok(await urgent.first().locator('a[href="#trade-emergency"]').isVisible());
    await urgent.first().locator("summary").click();
    const search=diagnosis.getByRole("searchbox");
    await search.fill("coderaqa-inexistent-trade");assert.equal(await rows.count(),0);
    await diagnosis.getByRole("button",{name:"Показать все симптомы"}).click();
    const normal=diagnosis.locator("details:not(:has([data-urgent]))").first();
    await search.fill(await normal.locator("summary").innerText());
    await normal.locator("summary").click();await normal.locator('a[href="#estimate"]').click();
    const select=page.locator("#estimate select");assert.notEqual(await select.first().inputValue(),"-1");
    await select.first().selectOption("1");await select.nth(1).selectOption({index:1});await select.last().selectOption("3");
    assert.match(await page.locator("#estimate output").innerText(),/согласованию/);
    await page.locator("#estimate a").click();await page.getByText("Подготовить описание",{exact:true}).click();
    assert.match(await page.locator("textarea[readonly]").inputValue(),/× 3/);
    await page.locator("#contact textarea[name=issue]").fill("Дополнение клиента");assert.equal(await page.locator("#contact textarea[readonly]").count(),0);
    await page.getByText("Подготовить описание",{exact:true}).click();assert.match(await page.locator("#contact textarea[readonly]").inputValue(),/Дополнение клиента/);
    const original=await select.nth(1).inputValue();await select.nth(1).selectOption({index:2});assert.equal(await select.last().inputValue(),"1");assert.equal(await page.locator("#contact textarea[readonly]").count(),0);await select.nth(1).selectOption(original);await select.last().selectOption("3");assert.equal(await page.locator("#contact textarea[readonly]").count(),0);
  }
  if (/^\/(?:grodno\/remont-(?:parogeneratorov|kondicionerov|vodonagrevateley)|instrukcii\/(?:parogeneratory|kondicionery|vodonagrevateli))\/$/.test(route)) {
    await checkRemainingCatalog(page, route);
  }
  if (await page.locator(".manual-directory").count()) {
    await checkManuals(page, expectedManuals);
  }
  await checkFaultSearch(page);
  if (route === "/grodno/remont-vytyazhek/") await checkRangeHoods(page);
  if (route === "/grodno/remont-holodilnikov/" || route === "/grodno/remont-mikrovolnovok/") {
    await checkKitchenTools(page, route.endsWith("/remont-mikrovolnovok/"));
  }
  if (route === "/grodno/remont-gazovyh-plit/" || /^\/grodno\/remont-gazovyh-plit\/brand\//.test(route)) {
    const estimate = page.locator(".hob-calc");
    const result = estimate.locator(".hob-calc-result");
    await estimate.getByLabel("Тип плиты").selectOption("mixed");
    const symptom = estimate.getByLabel("Неисправность");
    const ordinary = await symptom.locator("option").evaluateAll(options =>
      options.find(option => option.value && option.value !== "smell")?.value);
    await symptom.selectOption(ordinary);
    assert.match(await result.innerText(), /Стоимость по согласованию/);
    await symptom.selectOption("smell");
    assert.match(await result.innerText(), /Аварийная ситуация/);
    assert.equal(await result.getByRole("link").count(), 0);
  } else if (route.startsWith("/grodno/remont-varochnyh-paneley/diagnostika/")) {
    // Fault detail pages deliberately link to the service calculator instead of embedding it.
    assert.equal(await page.locator(".hob-calc").count(),0);
    assert.ok(await page.getByRole("heading",{name:"Что можно сделать безопасно"}).isVisible());
    assert.ok(await page.locator('a[href="/grodno/remont-varochnyh-paneley/#prices"]').isVisible());
  } else if (route.startsWith("/grodno/remont-varochnyh-paneley/")) {
    const calc=page.locator(".hob-calc"), type=calc.locator("select").first(), output=calc.locator("output");
    await type.selectOption("gazovye");assert.match(await output.innerText(),/газовой службой/);assert.equal(await calc.locator("input").first().isDisabled(),true);assert.equal(await calc.locator('a[href="#contact"]').count(),0);
    await type.selectOption("indukcionnye");assert.match(await output.innerText(),/согласованию/);assert.equal(await calc.locator("input").first().isEnabled(),true);
    await calc.locator("input").first().fill("37");assert.match(await calc.innerText(),/37\s*BYN/);assert.doesNotMatch(await output.innerText(),/\d+\s*BYN/);await type.selectOption("elektricheskie");assert.equal(await calc.locator("input").first().inputValue(),"");
  } else {
    if (!route.includes("remont-gazovyh-plit")) await checkCalculators(page);
  }
  if (route === "/poleznoe/") {
    const search=page.getByRole("searchbox");
    const status=page.getByRole("status");
    const total=Number((await status.innerText()).replace("Найдено материалов: ",""));
    assert(total>=18);
    await page.getByRole("group",{name:"Категории"}).getByRole("button",{name:"Кофемашины",exact:true}).click();
    await page.getByRole("group",{name:"Темы журнала"}).getByRole("button",{name:/^Эксплуатация ·/}).click();
    assert.equal(await page.locator('a.cd-article-card[href="/poleznoe/coffee-beans-and-ground-coffee/"]').count(),1);
    assert.ok((await page.locator(".cd-article-card small").allTextContents()).every(t=>t.startsWith("Кофемашины")));
    await search.fill("coderaqa-inexistent-article");assert.match(await status.innerText(),/Найдено материалов: 0/);
    await page.getByRole("button",{name:"Сбросить фильтры"}).click();
    assert.equal(await search.inputValue(),"");
    assert.equal(Number((await status.innerText()).replace("Найдено материалов: ","")),total);
  }
  if (route==="/poleznoe/coffee-beans-and-ground-coffee/"||route==="/poleznoe/mikrovolnovka-kondensat-i-uhod/"){
    assert.equal(await page.getByRole("navigation",{name:"Содержание"}).locator("a").count(),4);
    assert.equal(await page.locator('section[id^="part-"]').count(),4);
    assert.match(await page.locator('meta[name="robots"]').getAttribute("content"),/noindex/);
  }
  if (route === "/") {
    const menu = page.locator('summary[aria-label="Меню"]');
    if (await menu.isVisible()) {
      await menu.focus();
      await page.keyboard.press("Enter");
      const mobileNav = page.getByRole("navigation", { name: "Мобильная навигация" });
      assert.equal(await mobileNav.isVisible(), true);
      assert.equal(await mobileNav.getByRole("link", { name: "Инструкции" }).getAttribute("href"), "/instrukcii/");
      assert.equal(await mobileNav.getByRole("link", { name: "Журнал" }).getAttribute("href"), "/poleznoe/");
      await page.keyboard.press("Enter");
      assert.equal(await mobileNav.isVisible(), false);
    }
    await page.getByRole("link", { name: "Выбрать услугу" }).click();
    assert.equal(new URL(page.url()).hash, "#services");
    const service = page.locator('#services a[href="/grodno/remont-kofemashin/"]');
    const destination = await service.getAttribute("href");
    assert.match(destination, /^\/grodno\/[^/]+\/$/);
    await service.click();
    await page.waitForURL(url => url.pathname === destination);
    assert.equal(await page.locator("h1").count(), 1);
  }
  for (const search of await page.locator(".codera-error-search").all()) {
    const input = search.locator("input[type=search]");
    const rows = search.locator(".ces-list details");
    const total = parseInt(await search.locator(".ces-total").innerText(), 10);
    assert.equal(await rows.count(), total);
    const brands=search.locator(".ces-controls select");
    if(await brands.locator("option").count()>2){await brands.selectOption("");const code=await rows.last().locator(".ces-code").innerText();await input.fill(code);assert.ok(parseInt((await search.locator(".ces-count").innerText()).replace("Найдено: ",""),10)>0);await search.locator(".ces-tabs button").last().click();assert.equal(await input.inputValue(),code);await search.getByRole("button",{name:"Сбросить",exact:true}).click();}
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
  if (route === "/grodno/remont-pylesosov/") {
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
    await panel.getByLabel("Производитель").selectOption("Dyson");await input.fill("Samsung не тянет");assert.match(await panel.locator(".vacuum-result-count").innerText(),/Найдено: 0/);
    await panel.getByRole("button", { name: "Сбросить" }).click();assert.equal(await input.inputValue(), "");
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
