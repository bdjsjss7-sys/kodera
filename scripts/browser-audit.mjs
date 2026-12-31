import { spawn } from "node:child_process";
import { once } from "node:events";
import { createServer } from "node:net";
import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { parseArgs } from "node:util";
import { chromium } from "playwright";
import pixelmatch from "pixelmatch";
import { PNG } from "pngjs";
import { exercisePage, inspectImages, inspectLayout } from "./browser-checks.mjs";

const { values } = parseArgs({ options: {
  full: { type: "boolean" },
  final: { type: "boolean" },
  route: { type: "string", multiple: true },
  url: { type: "string" },
  "baseline-url": { type: "string" },
  width: { type: "string", multiple: true },
  jobs: { type: "string", default: "2" },
  output: { type: "string", default: "qa-artifacts/browser" },
} });
const defaultWidths = [320, 360, 390, 430, 768, 1024, 1440, 1920];
const widths = values.width ? [...new Set(values.width.map(Number))] : defaultWidths;
if (widths.some(width => !Number.isInteger(width) || width < 320 || width > 1920)) {
  throw new Error("--width: целое значение от 320 до 1920");
}
const output = resolve(values.output);
const jobs = Number(values.jobs);
if (!Number.isInteger(jobs) || jobs < 1 || jobs > 4) throw new Error("--jobs: 1–4");
const manifest = JSON.parse(await readFile(".next/prerender-manifest.json", "utf8"));
const paths = Object.keys(manifest.routes).map(path => path === "/" ? path : path.replace(/\/$/, "") + "/");
const inventory = (await Promise.all(["grodno", "spravochnik"].map(async prefix =>
  (await readdir(join("src/app", prefix), { withFileTypes: true }))
    .filter(entry => entry.isDirectory())
    .map(entry => `/${prefix}/${entry.name}/`)))).flat();
const smoke = ["/", "/grodno/remont-kofemashin/", "/grodno/remont-pylesosov/",
  "/grodno/remont-robotov-pylesosov/", "/grodno/remont-stiralnyh-mashin/",
  "/grodno/remont-sushilnyh-mashin/", "/grodno/remont-posudomoechnyh-mashin/", "/grodno/remont-elektroplit/", "/instrukcii/",
  "/spravochnik/posudomoechnye-mashiny/", "/grodno/remont-vytyazhek/", "/grodno/remont-gazovyh-plit/", "/grodno/remont-duhovyh-shkafov/", "/grodno/remont-varochnyh-paneley/", "/grodno/remont-varochnyh-paneley/indukcionnye/", "/grodno/remont-varochnyh-paneley/elektricheskie/", "/grodno/remont-varochnyh-paneley/gazovye/", "/grodno/remont-holodilnikov/", "/grodno/remont-mikrovolnovok/", "/grodno/remont-parogeneratorov/", "/grodno/remont-kondicionerov/", "/grodno/remont-vodonagrevateley/", "/grodno/uslugi-santehnika/", "/grodno/uslugi-elektrika/", "/poleznoe/", "/instrukcii/kofemashiny/", "/poleznoe/coffee-beans-and-ground-coffee/", "/poleznoe/mikrovolnovka-kondensat-i-uhod/", "/privacy/"];
const brandPages = paths.filter(path => /^\/grodno\/remont-pylesosov\/brand\/[^/]+\/$/.test(path));
// Final audit: every static page template and deterministic representatives of dynamic templates.
async function pageTemplates(dir="src/app", prefix="") {
 const entries=await readdir(dir,{withFileTypes:true});
 const result=entries.some(e=>e.isFile()&&e.name==="page.tsx")?[prefix||"/"]:[];
 for(const e of entries.filter(e=>e.isDirectory()&&!e.name.startsWith("_")&&!e.name.startsWith(".")))result.push(...await pageTemplates(join(dir,e.name),prefix+"/"+e.name));
 return result;
}
const templates=values.final?await pageTemplates():[];
const staticTemplates=templates.filter(p=>!p.includes("[")).map(p=>p==="/"?p:p+"/");
const dynamicTemplates=templates.filter(p=>p.includes("["));
const dynamicCoverage=dynamicTemplates.map(template=>{
 const pattern=new RegExp("^"+template.split("/").map(segment=>segment.startsWith("[")?"[^/]+":segment.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("/")+"/$");
 const matches=paths.filter(path=>pattern.test(path)).sort();
 if(!matches.length)throw new Error("Missing prerendered dynamic family: "+template);
 return {template,generated:matches.length,sample:matches[0]};
});
const fullRoutes=[...new Set([...smoke,...inventory.sort(),...paths.filter(path=>/^\/instrukcii\/[^/]+\/$/.test(path)),...brandPages,...staticTemplates])];
const routes = [...new Set(values.route ?? (values.full||values.final
  ? [...fullRoutes,...dynamicCoverage.map(x=>x.sample)]
  : smoke))];
if (routes.some(route => !route.startsWith("/") || route.startsWith("//") || !paths.includes(route))) {
  throw new Error("Маршруты должны присутствовать в production-манифесте.");
}
const brandRoutes = new Map([
  ["/grodno/remont-vytyazhek/", /^\/grodno\/remont-vytyazhek\/brand\/[^/]+\/$/],
  ["/grodno/remont-kofemashin/", /^\/grodno\/remont-kofemashin\/[^/]+\/$/],
  ["/grodno/remont-pylesosov/", /^\/grodno\/remont-pylesosov\/brand\/[^/]+\/$/],
  ["/grodno/remont-robotov-pylesosov/", /^\/grodno\/remont-robotov-pylesosov\/brand\/[^/]+\/$/],
]);
async function checkBrandLinks(page, route) {
  const pattern = brandRoutes.get(route);
  if (!pattern) return;
  const expected = paths.filter(path => pattern.test(path)).sort();
  const actual = await page.locator(".brand-logo-card a, .robot-logo-card a").evaluateAll(links =>
    links.map(link => link.getAttribute("href")).sort());
  if (JSON.stringify(actual) !== JSON.stringify(expected)) {
    const missing = expected.filter(path => !actual.includes(path));
    const extra = actual.filter(path => !expected.includes(path));
    throw new Error(`Карточки брендов: ${actual.length}/${expected.length}; отсутствуют: ${missing}; лишние: ${extra}`);
  }
}
const known = JSON.parse(await readFile(new URL("./browser-known-issues.json", import.meta.url), "utf8"));
const report = { mode: values.final?"final":values.full ? "full" : "smoke", routes, widths, staticTemplates, dynamicCoverage, cases: [], visualChanges: 0 };
await mkdir(output, { recursive: true });

function collectNetwork(page, origin, result) {
  const { issues } = result;
  function record(code, address, detail) {
    const url = new URL(address);
    const internal = url.origin === origin;
    if (internal && detail === "net::ERR_ABORTED" && url.searchParams.has("_rsc")) return;
    issues.push({ code: internal ? code : "external-" + code,
      target: internal ? url.pathname : url.href, detail });
  }
  page.on("pageerror", error => issues.push({ code: "pageerror", detail: error.message }));
  page.on("console", message => {
    if (message.type() !== "error") return;
    // Chromium also logs resource failures. Response/requestfailed events retain the real URL.
    result.consoleErrors.push({ text: message.text(), location: message.location() });
    if (/^Failed to load resource:/.test(message.text())) return;
    issues.push({ code: "console", detail: message.text(), target: message.location().url });
  });
  page.on("requestfailed", request => record("request", request.url(), request.failure()?.errorText));
  page.on("response", response => {
    if (response.status() >= 400) record("http", response.url(), String(response.status()));
  });
}

async function startSite() {
  const socket = createServer();
  socket.listen(0, "127.0.0.1");
  await once(socket, "listening");
  const { port } = socket.address();
  await new Promise(resolve => socket.close(resolve));
  const child = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-H", "127.0.0.1", "-p", String(port)],
    { stdio: "inherit", env: { ...process.env, CODERA_ENABLE_INDEXING: "false", NEXT_TELEMETRY_DISABLED: "1" } });
  return { origin: `http://127.0.0.1:${port}`, child };
}

async function ready(origin) {
  for (let attempt = 0; attempt < 30; attempt++) {
    try {
      if ((await fetch(origin, { signal: AbortSignal.timeout(2000) })).ok) return;
    } catch { /* Retry startup. */ }
    await new Promise(resolve => setTimeout(resolve, 500));
  }
  throw new Error(`Production-сервер недоступен: ${origin}`);
}

function contextOptions(width) {
  return { viewport: { width, height: 900 }, deviceScaleFactor: 1, locale: "ru-BY",
    timezoneId: "Europe/Minsk", colorScheme: "light", reducedMotion: "reduce",
    serviceWorkers: "block" };
}

async function screenshot(page, path) {
  await page.evaluate(() => document.fonts.ready.then(() => undefined));
  await page.screenshot({ path, fullPage: true, animations: "disabled", caret: "hide", timeout: 15000 });
}

const transparentImage = PNG.sync.write(new PNG({ width: 1, height: 1 }));

async function visualShot(browser, origin, route, width, path) {
  const context = await browser.newContext(contextOptions(width));
  try {
    await context.route("**/*", request => {
      if (new URL(request.request().url()).origin === origin) return request.continue();
      // Keep React image fallbacks from racing hydration when outside hosts are unavailable.
      if (request.request().resourceType() === "image") {
        return request.fulfill({ contentType: "image/png", body: transparentImage });
      }
      return request.abort();
    });
    const page = await context.newPage();
    const response = await page.goto(origin + route, { waitUntil: "domcontentloaded" });
    if (!response?.ok()) throw new Error(`Снимок ${route}: HTTP ${response?.status()}`);
    await inspectImages(page);
    await screenshot(page, path);
  } finally {
    await context.close();
  }
}

async function compare(first, second, difference) {
  const before = PNG.sync.read(await readFile(first));
  const after = PNG.sync.read(await readFile(second));
  const width = Math.max(before.width, after.width);
  const height = Math.max(before.height, after.height);
  const padded = image => {
    if (image.width === width && image.height === height) return image.data;
    const target = new PNG({ width, height });
    target.data.fill(255);
    PNG.bitblt(image, target, 0, 0, image.width, image.height, 0, 0);
    return target.data;
  };
  const diff = new PNG({ width, height });
  const changedPixels = pixelmatch(padded(before), padded(after), diff.data, width, height, { threshold: 0.1 });
  const dimensionsChanged = before.width !== after.width || before.height !== after.height;
  if (changedPixels || dimensionsChanged) await writeFile(difference, PNG.sync.write(diff));
  return { changedPixels, dimensionsChanged, comparedPixels: width * height };
}

function classify(issue, route, width) {
  if (issue.code.startsWith("external-")) return "external";
  return known.some(entry => entry.route === route && entry.widths.includes(width) && entry.code === issue.code
    && entry.target === (issue.target ?? null) && entry.detail === (issue.detail ?? null)) ? "known" : "failure";
}

let child;
let browser;
try {
  const site = values.url ? { origin: new URL(values.url).origin } : await startSite();
  child = site.child;
  const baseline = values["baseline-url"] && new URL(values["baseline-url"]).origin;
  if (baseline === site.origin) throw new Error("Для сравнения нужны два разных сервера.");
  await ready(site.origin);
  if (baseline) await ready(baseline);
  browser = await chromium.launch({ executablePath: process.env.CODERA_CHROMIUM_PATH });
  report.browser = browser.version();
  const matrix = routes.flatMap(route => (values.final&&!fullRoutes.includes(route)?widths.filter(w=>w===390||w===1440):widths).map(width => ({ route, width })));
  async function runCase({ route, width }, index) {
    const dir = join(output, (route === "/" ? "home" : route.slice(1, -1).replaceAll("/", "__")), String(width));
    await mkdir(dir, { recursive: true });
    const result = { route, width, issues: [], images: [], consoleErrors: [] };
    report.cases[index] = result;
    const context = await browser.newContext(contextOptions(width));
    const page = await context.newPage();
    page.setDefaultTimeout(5000);
    collectNetwork(page, site.origin, result);
    try {
      const response = await page.goto(site.origin + route, { waitUntil: "domcontentloaded" });
      if (!response?.ok()) throw new Error(`HTTP ${response?.status()}`);
      if (await page.locator("main h1").count() !== 1) throw new Error("Ожидался один H1 в main.");
      result.images = await inspectImages(page, { scrollToLazyImages: route === "/" });
      result.issues.push(...result.images.flatMap(image => image.issues));
      result.issues.push(...await inspectLayout(page));
      result.performance = await page.evaluate(() => {
        const nav=performance.getEntriesByType("navigation")[0];
        const local=performance.getEntriesByType("resource").filter(e=>new URL(e.name).origin===location.origin);
        return {domContentLoadedMs:Math.round(nav.domContentLoadedEventEnd),responseStartMs:Math.round(nav.responseStart),documentEncodedBytes:nav.encodedBodySize,documentDecodedBytes:nav.decodedBodySize,localResourceCount:local.length,localTransferBytes:local.reduce((sum,e)=>sum+e.transferSize,0)};
      });
      const footer = page.locator("body > .site-legal-footer nav");
      for(const href of ["/#services","/instrukcii/","/poleznoe/","/privacy/"])if(await footer.locator(`a[href="${href}"]`).count()!==1)throw new Error(`Missing shared navigation: ${href}`);
      if(!values.final||[390,1440].includes(width)) {
        if(values.final){await page.screenshot({path:join(dir,"page.jpg"),type:"jpeg",quality:72,fullPage:false,animations:"disabled",caret:"hide"});if(route==="/grodno/remont-gazovyh-plit/"&&width===1440)await page.locator("#gallery").screenshot({path:join(dir,"gas-gallery.png"),animations:"disabled"});}
        else await screenshot(page, join(dir, "page.png"));
      }
      const manuals = route === "/instrukcii/" ? paths.filter(path => /^\/instrukcii\/[^/]+\/[^/]+\/$/.test(path)).length
        : /^\/instrukcii\/[^/]+\/$/.test(route) ? paths.filter(path => path.startsWith(route) && path !== route).length
        : undefined;
      await checkBrandLinks(page, route);
      await exercisePage(page, route, width, manuals);
    } catch (error) {
      result.issues.push({ code: "scenario", detail: error.message });
      if(values.final) await page.screenshot({path:join(dir,"failure.png"),fullPage:false,timeout:5000}).catch(()=>{});
    } finally {
      await context.close();
    }
    if (baseline) {
      try {
        const before = join(dir, "before.png");
        const after = join(dir, "after.png");
        await visualShot(browser, baseline, route, width, before);
        await visualShot(browser, site.origin, route, width, after);
        result.visual = await compare(before, after, join(dir, "diff.png"));
        if (result.visual.changedPixels || result.visual.dimensionsChanged) report.visualChanges++;
      } catch (error) {
        result.issues.push({ code: "visual", detail: error.message });
      }
    }
    for (const issue of result.issues) issue.status = classify(issue, route, width);
    await writeFile(join(dir, "result.json"), JSON.stringify(result, null, 2) + "\n");
    const counts = ["failure", "known", "external"].map(status => result.issues.filter(issue => issue.status === status).length);
    console.log(`${width} ${route} — failures ${counts[0]}, known ${counts[1]}, external ${counts[2]}`);
  }
  let next = 0;
  await Promise.all(Array.from({ length: jobs }, async () => {
    while (next < matrix.length) {
      const index = next++;
      await runCase(matrix[index], index);
    }
  }));
} catch (error) {
  report.error = error.message;
  console.error(error);
} finally {
  await browser?.close();
  child?.kill();
  const issues = report.cases.flatMap(item => item.issues);
  report.summary = Object.fromEntries(["failure", "known", "external"].map(status =>
    [status, issues.filter(issue => issue.status === status).length]));
  await writeFile(join(output, "report.json"), JSON.stringify(report, null, 2) + "\n");
  console.log(JSON.stringify({ cases: report.cases.length, ...report.summary, visualChanges: report.visualChanges }));
  if (report.error || report.summary.failure || report.visualChanges) process.exitCode = 1;
}
