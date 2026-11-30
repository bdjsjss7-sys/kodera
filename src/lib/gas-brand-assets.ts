/** Local marks for identification. A missing entry renders the brand name as text. */
export const gasBrandAssets: Readonly<Record<string, string>> = {
  // Original color PNG marks from Home Assistant Brands, converted to lossless WebP.
  // Source revision, exact file paths and trademark notice are in the asset README.
  Bosch: "/gas-range/logos/bosch.webp",
  Electrolux: "/gas-range/logos/electrolux.webp",
  AEG: "/gas-range/logos/aeg.webp",
  Whirlpool: "/gas-range/logos/whirlpool.webp",
  // Original vector mark extracted from the manufacturer catalogue cover.
  Beko: "/gas-range/logos/beko.svg",
  // Existing vector contours in Codera, using the documented Siemens color.
  Siemens: "/gas-range/logos/siemens.svg",
  Smeg: "/brands/oven-smeg.svg",
  // Existing local seller-catalogue mark.
  GEFEST: "/gas-range/gefest.webp",
};
