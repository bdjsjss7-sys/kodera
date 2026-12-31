// UI-only lookup. Do not use for URL slugs or canonical model identifiers.
const aliases: Record<string,string> = {
  "бош":"bosch","сименс":"siemens","самсунг":"samsung","элджи":"lg","лджи":"lg","электролюкс":"electrolux",
  "аристон":"ariston","хотпоинт":"hotpoint","индезит":"indesit","делонги":"delonghi","делонгхи":"delonghi",
  "филипс":"philips","миле":"miele","беко":"beko","канди":"candy","горенье":"gorenje","вирпул":"whirlpool",
  "крупс":"krups","саеко":"saeco","юра":"jura","роборок":"roborock","роборокк":"roborock",
  "дрим":"dreame","дреаме":"dreame","дриме":"dreame","сяоми":"xiaomi","ксиаоми":"xiaomi",
  "эковакс":"ecovacs","айробот":"irobot","иробот":"irobot","поларис":"polaris","дайсон":"dyson",
  "керхер":"karcher","кархер":"karcher","мидеа":"midea","тефаль":"tefal",
  "гефест":"gefest","ханса":"hansa","хаер":"haier","китфорт":"kitfort","тинеко":"tineco",
};
export const searchKey = (value:string) => value.normalize("NFKC").toLowerCase().replaceAll("ё","е").replace(/[^\p{L}\p{N}]/gu,"");
export function matchesSearch(query:string,...fields:string[]) {
  if (!query.trim()) return true;
  const whole=searchKey(query);
  if (!whole) return false;
  const hay=fields.map(searchKey);
  const tokens=query.trim().split(/\s+/).map(searchKey).filter(Boolean);
  return hay.join("").includes(whole) || tokens.every(token=>hay.some(field=>field.includes(aliases[token]||token)));
}
