import {manualCategories,manuals} from "@/lib/manual-library";
import {rangeHoodLibraryStats} from "@/lib/range-hood-library";
import {refrigeratorLibraryStats} from "@/lib/refrigerator-library";
import {microwaveLibraryStats} from "@/lib/microwave-library";
import {steamSection} from "@/lib/remaining-steam";
import {acSection} from "@/lib/remaining-ac";
import {waterSection} from "@/lib/remaining-water";
export const remainingCatalogs=[
 {path:"/instrukcii/parogeneratory/",title:"Парогенераторы и гладильные системы",image:"/manual-covers/parogeneratory.webp",models:steamSection.models},
 {path:"/instrukcii/kondicionery/",title:"Кондиционеры",image:"/manual-covers/kondicionery.webp",models:acSection.models},
 {path:"/instrukcii/vodonagrevateli/",title:"Водонагреватели",image:"/manual-covers/vodonagrevateli.webp",models:waterSection.models},
] as const;
export function getLibraryOverview(){
 const byCategory:Record<string,number>=Object.fromEntries(manualCategories.map(c=>[c[0],manuals.filter(m=>m.category===c[0]).length]));
 // These three general catalog counts already include the linked manual cards.
 Object.assign(byCategory,{rangeHood:rangeHoodLibraryStats.models,refrigerator:refrigeratorLibraryStats.models,microwave:microwaveLibraryStats.models});
 return {byCategory,categories:manualCategories.length+remainingCatalogs.length,catalogEntries:Object.values(byCategory).reduce((a,b)=>a+b,0)+remainingCatalogs.reduce((n,c)=>n+c.models.length,0)};
}
