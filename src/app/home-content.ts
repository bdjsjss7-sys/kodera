import { coffeeManualCatalog } from "@/lib/coffee-manual-catalog";
import { dishwasherBrands } from "@/lib/dishwasher-routes";
import { dishwasherPrices } from "@/lib/dishwasher";
import { dryerErrors } from "@/lib/dryer-errors";
import { gasBrands } from "@/lib/gas-range";
import { hobBrands } from "@/lib/hob";
import { manuals } from "@/lib/manual-library";
import { ovenBrands } from "@/lib/oven";
import { rangeBrands } from "@/lib/range";
import { rangeHoodBrands } from "@/lib/range-hood-routes";
import { robotPrices } from "@/lib/robot-data";
import { robotBrands } from "@/lib/robot-routes";
import { vacuumBrands, vacuumPrices } from "@/lib/vacuum-data";
import { washerErrors, washerPrices } from "@/lib/washer";

const brandKey = (name: string) => name.toLowerCase().replace(/[^a-z0-9]/g, "");

const confirmed = new Set([
  ...coffeeManualCatalog.map(model => model.brand), ...manuals.map(model => model.brand),
  ...dishwasherBrands, ...dryerErrors.map(group => group.brand), ...gasBrands, ...hobBrands,
  ...ovenBrands.map(([, brand]) => brand), ...rangeBrands, ...rangeHoodBrands, ...robotBrands,
  ...vacuumBrands, ...washerErrors.map(group => group.brand),
].map(brand => brandKey(typeof brand === "string" ? brand : brand.name)));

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
].filter(({ name }) => confirmed.has(brandKey(name)));

const priceSelections = [
  ["Стиральные машины", "/grodno/remont-stiralnyh-mashin/#prices", washerPrices, "Устранение засора сливной системы"],
  ["Посудомоечные машины", "/grodno/remont-posudomoechnyh-mashin/#prices", dishwasherPrices, "Замена сливной помпы"],
  ["Роботы-пылесосы", "/grodno/remont-robotov-pylesosov/#prices", robotPrices, "Ремонт привода колеса"],
  ["Пылесосы", "/grodno/remont-pylesosov/#prices", vacuumPrices, "Ремонт электрощётки"],
] as const;

export const homepagePrices = priceSelections.flatMap(([category, href, prices, name]) =>
  prices.filter(row => row.name === name).map(row => ({ category, href, ...row })));

export const homepageFaults = [
  ["Не сливает воду", "Стиральные машины", "/grodno/remont-stiralnyh-mashin/#problems"],
  ["Не набирает воду", "Посудомоечные машины", "/grodno/remont-posudomoechnyh-mashin/#problems"],
  ["Не возвращается на базу", "Роботы-пылесосы", "/grodno/remont-robotov-pylesosov/#problems"],
  ["Слабая тяга", "Вытяжки", "/grodno/remont-vytyazhek/#problems"],
] as const;
