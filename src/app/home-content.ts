import { rangeHoodSymptoms } from "@/lib/range-hood-diagnostics";
import { coffeeManualCatalog } from "@/lib/coffee-manual-catalog";
import { dishwasherBrands } from "@/lib/dishwasher-routes";
import { dishwasherPrices, dishwasherFaults } from "@/lib/dishwasher";
import { dryerErrors } from "@/lib/dryer-errors";
import { gasBrands, gasFaults } from "@/lib/gas-range";
import { hobBrands } from "@/lib/hob";
import { manuals, manualCategories } from "@/lib/manual-library";
import { ovenBrands, ovenPrices, ovenFaults } from "@/lib/oven";
import { rangeBrands, rangeJobs, rangeFaults } from "@/lib/range";
import { rangeHoodBrands } from "@/lib/range-hood-routes";
import { robotPrices, robotFaultGroups } from "@/lib/robot-data";
import { robotBrands } from "@/lib/robot-routes";
import { vacuumBrands, vacuumPrices, vacuumEntries } from "@/lib/vacuum-data";
import { washerErrors, washerPrices, washerFaults } from "@/lib/washer";

const brandKey = (name: string) => {
  const key = name.normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
  return ({ "kärcher": "karcher" } as Record<string, string>)[key] ?? key;
};

const categories = [
  ["remont-kofemashin", "Кофемашины", coffeeManualCatalog.map(model => model.brand)],
  ["remont-stiralnyh-mashin", "Стиральные машины", washerErrors.map(group => group.brand)],
  ["remont-posudomoechnyh-mashin", "Посудомоечные машины", dishwasherBrands],
  ["remont-sushilnyh-mashin", "Сушильные машины", dryerErrors.map(group => group.brand)],
  ["remont-duhovyh-shkafov", "Духовые шкафы", ovenBrands.map(([, brand]) => brand)],
  ["remont-varochnyh-paneley", "Варочные панели", hobBrands],
  ["remont-elektroplit", "Электроплиты", rangeBrands],
  ["remont-gazovyh-plit", "Газовые плиты", gasBrands],
  ["remont-vytyazhek", "Вытяжки", rangeHoodBrands],
  ["remont-robotov-pylesosov", "Роботы-пылесосы", robotBrands],
  ["remont-pylesosov", "Пылесосы", vacuumBrands],
] as const;

export const homepageBrandCategories = categories.map(([id, name]) => ({ id, name }));
const brandIndex = new Map<string, {name: string; categories: string[]}>();
for (const [id, , entries] of categories) {
  const libraryCategories = manualCategories.filter(category => category[3] === id).map(category => category[0]);
  const names = [...entries, ...manuals.filter(model => libraryCategories.some(category => model.category === category)).map(model => model.brand)];
  for (const entry of names) {
    const name = typeof entry === "string" ? entry : entry.name;
    const key = brandKey(name);
    if (!key) continue;
    const brand = brandIndex.get(key) ?? { name, categories: [] };
    if (!brand.categories.includes(id)) brand.categories.push(id);
    brandIndex.set(key, brand);
  }
}

const legacyLogos = [
  ["Bosch", "bosch"], ["Siemens", "siemens"], ["Electrolux", "electrolux"],
  ["Miele", "miele"], ["De’Longhi", "delonghi"], ["Philips", "philips"],
  ["Nivona", "nivona"], ["Nespresso", "nespresso"], ["Melitta", "melitta"],
  ["Krups", "krups"], ["Kenwood", "kenwood"], ["Jura", "jura"],
  ["Gaggia", "gaggia"], ["Bork", "bork"], ["Ariete", "ariete"],
  ["Saeco", "saeco"], ["Redmond", "redmond"], ["Polaris", "polaris"],
  ["Smeg", "smeg"], ["Tchibo", "tchibo"],
];

const hoodLogos = [
  ["Samsung", "samsung.svg"], ["Whirlpool", "whirlpool.svg"], ["Beko", "beko.svg"],
  ["AEG", "aeg.webp"], ["Gorenje", "gorenje.webp"], ["Haier", "haier.svg"],
  ["Candy", "candy.svg"], ["Midea", "midea.webp"], ["Hisense", "hisense.webp"],
  ["Elica", "elica.svg"], ["ELBA", "elba.svg"], ["Faber", "faber.webp"],
];

export const homepageBrands = [
  ...legacyLogos.map(([name, file]) => ({ name, asset: `/brands/${file}.svg`, surface: file === "kenwood" ? "mid" : "dark" })),
  ...hoodLogos.map(([name, file]) => ({ name, asset: `/range-hoods/logos/${file}`, surface: "light" })),
].flatMap(logo => {
  const brand = brandIndex.get(brandKey(logo.name));
  return brand ? [{ ...logo, categories: brand.categories }] : [];
});
const logos = new Set(homepageBrands.map(brand => brandKey(brand.name)));
export const homepageMissingLogos = [...brandIndex.entries()]
  .filter(([key]) => !logos.has(key))
  .map(([, brand]) => brand)
  .sort((a, b) => a.name.localeCompare(b.name, "ru"));

const positiveWork = (rows: readonly { name: string; price: number }[]) =>
  rows.filter(row => row.price > 0 && !/^диагностик/i.test(row.name)).slice(0, 4);
const tuplePrices = (rows: readonly (readonly [string, number])[]) => rows.map(([name, price]) => ({ name, price }));

export const homepagePrices = [
  ["Стиральные машины", "/grodno/remont-stiralnyh-mashin/#prices", positiveWork(washerPrices)],
  ["Посудомоечные машины", "/grodno/remont-posudomoechnyh-mashin/#prices", positiveWork(dishwasherPrices)],
  ["Роботы-пылесосы", "/grodno/remont-robotov-pylesosov/#prices", positiveWork(robotPrices)],
  ["Пылесосы", "/grodno/remont-pylesosov/#prices", positiveWork(vacuumPrices)],
  ["Духовые шкафы", "/grodno/remont-duhovyh-shkafov/#prices", positiveWork(tuplePrices(ovenPrices))],
  ["Электроплиты", "/grodno/remont-elektroplit/#prices", positiveWork(tuplePrices(rangeJobs))],
] as const;

export const homepageFaults = [
  ["Стиральные машины", "/grodno/remont-stiralnyh-mashin/#problems", washerFaults.slice(0, 3).map(([title]) => title)],
  ["Посудомоечные машины", "/grodno/remont-posudomoechnyh-mashin/#problems", dishwasherFaults.slice(0, 3).map(([title]) => title)],
  ["Роботы-пылесосы", "/grodno/remont-robotov-pylesosov/#problems", robotFaultGroups.slice(0, 3).map(group => group.entries[0][0])],
  ["Пылесосы", "/grodno/remont-pylesosov/#problems", vacuumEntries.slice(0, 3).map(entry => entry.title)],
  ["Духовые шкафы", "/grodno/remont-duhovyh-shkafov/#diagnostics", ovenFaults.slice(0, 3).map(([, title]) => title)],
  ["Электроплиты", "/grodno/remont-elektroplit/#diagnostics", rangeFaults.slice(0, 3).map(([, title]) => title)],
  ["Газовые плиты", "/grodno/remont-gazovyh-plit/#diagnostics", gasFaults.slice(0, 3).map(([, title]) => title)],
  ["Кухонные вытяжки", "/grodno/remont-vytyazhek/#problems", rangeHoodSymptoms.slice(0, 3).map(entry => entry.title)],
] as const;
