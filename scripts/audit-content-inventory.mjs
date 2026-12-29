import { readdir, readFile } from "node:fs/promises";
import { dirname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const read = (path) => readFile(join(root, path), "utf8");
const inventory = JSON.parse(await read("docs/content-inventory.json"));
const errors = [];
const normalize = (path) => path.split(sep).join("/");
async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const result = await Promise.all(entries.map(async (entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return walk(path);
    return entry.isFile() && entry.name === "page.tsx" ? [normalize(relative(root, path))] : [];
  }));
  return result.flat().sort();
}
function compare(label, actual, expected) {
  const a = new Set(actual), b = new Set(expected);
  for (const value of a) if (!b.has(value)) errors.push(label + ": unexpected " + value);
  for (const value of b) if (!a.has(value)) errors.push(label + ": missing " + value);
  if (actual.length !== a.size || expected.length !== b.size) errors.push(label + ": duplicate entries");
}
const actual = await walk(join(root, "src/app"));
const expected = [...inventory.services.flatMap((s) => s.templates), ...inventory.otherTemplates];
compare("page templates", actual, expected);
const registry = await read("src/lib/service-registry.ts");
// Read the current literal array declarations. Fail clearly if their representation changes;
// this is a source inventory, not a TypeScript evaluator or a rendering/SEO audit.
function registryArray(name) {
  const match = registry.match(new RegExp("const\\s+" + name + "\\s*=\\s*\\[([\\s\\S]*?)\\]"));
  if (!match) { errors.push("registry declaration not found: " + name); return []; }
  const tokens = [...match[1].matchAll(/["']([^"']+)["']/g)].map((m) => m[1]);
  if (match[1].replace(/["'][^"']+["']/g, "").replace(/[\s,]/g, "")) errors.push("nonliteral registry declaration: " + name);
  return tokens;
}
const published = registryArray("publishedServiceSlugs");
const preview = registryArray("previewServiceSlugs");
const indexed = registryArray("indexed");
compare("published", published, inventory.published);
compare("preview", preview, inventory.preview);
compare("index approved", indexed, inventory.indexApproved);
const serviceSlugs = actual.filter((p) => /^src\/app\/grodno\/[^/]+\/page\.tsx$/.test(p)).map((p) => p.split("/")[3]);
compare("service registry coverage", serviceSlugs, [...published, ...preview]);
compare("inventory service coverage", serviceSlugs, inventory.services.map((s) => s.slug));
for (const service of inventory.services) {
  compare(service.slug + " template membership", actual.filter((p) => p.startsWith("src/app/grodno/" + service.slug + "/")), service.templates);
  if (!["published", "preview"].includes(service.status) || (service.status === "published" ? !published.includes(service.slug) : !preview.includes(service.slug))) errors.push(service.slug + ": inconsistent status");
  if (service.indexApproved !== indexed.includes(service.slug)) errors.push(service.slug + ": inconsistent index approval");
}
for (const slug of indexed) if (!published.includes(slug)) errors.push("index approval without published status: " + slug);
let metadataExports = 0, staticParamExports = 0;
const dynamic = actual.filter((p) => p.includes("["));
for (const path of actual) {
  const source = await read(path);
  if (/\b(?:generateMetadata|export\s+const\s+metadata)\b/.test(source)) metadataExports++;
  else errors.push("metadata marker absent: " + path);
  if (path.includes("[")) {
    if (/\bgenerateStaticParams\b/.test(source)) staticParamExports++;
    else errors.push("static params marker absent: " + path);
  }
}
console.log(JSON.stringify({ templates: actual.length, staticTemplates: actual.length - dynamic.length, dynamicTemplates: dynamic.length, metadataMarkers: metadataExports, staticParamMarkers: staticParamExports, services: serviceSlugs.length, published: published.length, preview: preview.length, indexApproved: indexed.length, errors }, null, 2));
if (errors.length) {
  console.error("Inventory drift: review actual changes and update the audited manifest intentionally. This script does not check rendered HTML.");
  process.exitCode = 1;
}
