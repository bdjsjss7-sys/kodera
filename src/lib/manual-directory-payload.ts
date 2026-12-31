export type DirectoryRow = { category:string; brand:string; model:string; href:string; exact:boolean; russianLookup:boolean; english:boolean; catalog:boolean; source:boolean };
export type PackedDirectoryRow = [category:string, brand:string, model:string, href:string, flags:number];

export function packDirectoryRow(m:DirectoryRow):PackedDirectoryRow {
  return [m.category,m.brand,m.model,m.href,Number(m.exact)|Number(m.russianLookup)<<1|Number(m.english)<<2|Number(m.catalog)<<3|Number(m.source)<<4];
}
export function unpackDirectoryRow([category,brand,model,href,flags]:PackedDirectoryRow):DirectoryRow {
  return {category,brand,model,href,exact:Boolean(flags&1),russianLookup:Boolean(flags&2),english:Boolean(flags&4),catalog:Boolean(flags&8),source:Boolean(flags&16)};
}
