import Link from "next/link";
import {DishwasherSeoPage,dishwasherMetadata} from "@/components/DishwasherSeoPage";
import {DishwasherErrorSearch} from "@/components/DishwasherTools";
import {dishwasherGroups,dishwasherGuidePath,dishwasherErrorPath} from "@/lib/dishwasher-routes";
export const metadata=dishwasherMetadata("Коды ошибок посудомоечных машин","Справочник по маркам и сериям: значение кодов, возможные причины, безопасная проверка и заводские источники.",dishwasherGuidePath);
export default function Page(){return <DishwasherSeoPage title="Коды ошибок посудомоечных машин" description="Выберите производителя и сверяйте код с инструкцией конкретной модели. Код не доказывает неисправность отдельной детали." path={dishwasherGuidePath} crumbs={[]}><div className="dw-seo-grid">{dishwasherGroups.map(b=><Link key={b.slug} href={dishwasherErrorPath(b.slug)}><strong>{b.brand}</strong><p>{b.entries.length} обозначений</p></Link>)}</div><section className="dw-seo-search"><h2>Поиск по справочнику</h2><DishwasherErrorSearch groups={dishwasherGroups}/></section></DishwasherSeoPage>}
