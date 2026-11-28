import { coffeeBrandErrors } from "./coffee-brand-errors";
export const brandSlug = (name: string) => name.toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
export const errorBrands = coffeeBrandErrors.map(b => ({...b, slug: brandSlug(b.brand), entries: b.entries.map((e,i)=>({...e, slug: "error-"+String(i+1).padStart(2,"0")}))}));
export const findBrand = (slug:string) => errorBrands.find(b=>b.slug===slug);
export const guidePath = (brand:string, error?:string) => "/spravochnik/kofemashiny/"+brand+"/"+(error?error+"/":"");
export const brandServicePath = (brand:string) => "/grodno/remont-kofemashin/"+brand+"/";
// Publish individual guides only after source and editorial verification.
export const publishedErrorPages: string[] = [];
export const publishedBrandPages: string[] = [];
