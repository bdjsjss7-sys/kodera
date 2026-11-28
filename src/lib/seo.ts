export const siteUrl = "https://codera.by";
export const indexingEnabled = process.env.CODERA_ENABLE_INDEXING === "true";
export const coffeeServicePath = "/grodno/remont-kofemashin/";
export const absoluteUrl = (path: string) => new URL(path, siteUrl).href;
