import { coffeeBrandErrors } from "./coffee-brand-errors";
const translit: Record<string,string> = {"а":"a","б":"b","в":"v","г":"g","д":"d","е":"e","ё":"yo","ж":"zh","з":"z","и":"i","й":"y","к":"k","л":"l","м":"m","н":"n","о":"o","п":"p","р":"r","с":"s","т":"t","у":"u","ф":"f","х":"kh","ц":"ts","ч":"ch","ш":"sh","щ":"shch","ъ":"","ы":"y","ь":"","э":"e","ю":"yu","я":"ya"};
export const brandSlug = (name: string) => name.toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
export const diagnosticSlug=(value:string)=>value.toLowerCase().replace(/[а-яё]/g,c=>translit[c]??c).normalize("NFKD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
export const errorBrands = coffeeBrandErrors.map(b => ({...b, slug:brandSlug(b.brand),entries:b.entries.map(e=>({...e,slug:diagnosticSlug(e.code+" "+e.model)}))}));
export const findBrand = (slug:string) => errorBrands.find(b=>b.slug===slug);
export const guidePath = (brand:string, error?:string) => "/spravochnik/kofemashiny/"+brand+"/"+(error?error+"/":"");
export const brandServicePath = (brand:string) => "/grodno/remont-kofemashin/"+brand+"/";
// Only reviewed, distinct, genuinely useful pages should enter the sitemap.
export const publishedErrorPages: string[] = [];
export const publishedBrandPages: string[] = [];
export const publishedGuidePages: string[] = [];
export const guideIndexApproved = false;
