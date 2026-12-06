export const brandKey = (name: string) => {
  const key = name.normalize("NFKC").toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");
  return ({ "kärcher": "karcher" } as Record<string, string>)[key] ?? key;
};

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

const sectionLogos = [
  ["LG", "/microwaves/logos/lg.svg"], ["Panasonic", "/microwaves/logos/panasonic.svg"],
  ["Gaggenau", "/microwaves/logos/gaggenau.svg"], ["Kenmore", "/microwaves/logos/kenmore.webp"],
  ["Frigidaire", "/refrigerators/logos/frigidaire.webp"], ["Liebherr", "/refrigerators/logos/liebherr.webp"],
];

const verifiedLogos = [
  ["Ariston", "ariston.webp"], ["AUX", "aux-brand.webp"], ["Daikin", "daikin.webp"],
  ["Dreame", "dreame.webp"], ["Dyson", "dyson.webp"], ["Ecovacs", "ecovacs.webp"],
  ["Eufy", "eufy.webp"], ["Fujitsu", "fujitsu.webp"], ["GE", "ge.webp"],
  ["Gree", "gree.webp"], ["iRobot", "irobot.webp"], ["Mitsubishi Electric", "mitsubishi-electric.webp"],
  ["NEFF", "neff.webp"], ["Roborock", "roborock.webp"], ["Stiebel Eltron", "stiebel-eltron.webp"],
  ["Tineco", "tineco.webp"], ["Toshiba", "toshiba.webp"], ["Vestel", "vestel.svg"],
  ["Xiaomi", "xiaomi.webp"], ["Atlantic", "atlantic.svg"], ["Kärcher", "karcher.webp"],
  ["Mitsubishi Heavy Industries", "mitsubishi-heavy-industries.webp"], ["Rowenta", "rowenta.webp", "dark"],
  ["Tefal", "tefal.webp"],
];

export const brandLogos = [
  ...sectionLogos.map(([name, asset]) => ({ name, asset, surface: "light" })),
  ...legacyLogos.map(([name, file]) => ({ name, asset: `/brands/${file}.svg`, surface: file === "kenwood" ? "mid" : "dark" })),
  ...hoodLogos.map(([name, file]) => ({ name, asset: `/range-hoods/logos/${file}`, surface: "light" })),
  ...verifiedLogos.map(([name, file, surface = "light"]) => ({ name, asset: `/brands/verified/${file}`, surface })),
];

const logoByBrand = new Map(brandLogos.map(logo => [brandKey(logo.name), logo]));
export const findBrandLogo = (name: string) => logoByBrand.get(brandKey(name));
