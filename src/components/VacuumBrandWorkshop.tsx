import Image from "next/image";
import Link from "next/link";
import { vacuumPath, type VacuumProfile } from "@/lib/vacuum-data";
import styles from "./vacuum-brand-workshop.module.css";

const photoDescriptions: Readonly<Record<string, string>> = {
  dyson: "Съёмный аккумулятор и направляющие его крепления",
  dreame: "Съёмные баки моющего пылесоса и уплотнение",
  samsung: "Контакты зарядной стойки и корпус аккумуляторного пылесоса",
  lg: "Два съёмных аккумулятора рядом с зарядным устройством",
  tineco: "Съёмная ёмкость грязной воды и её поплавковый узел",
  xiaomi: "Электрощётка со снятым валиком и приводом",
  bosch: "Съёмный гофрированный фильтр и контейнер для пыли",
  philips: "Моющая насадка со снятыми валиками из микрофибры",
  polaris: "Напольная щётка со снятым валиком и колёсами",
  karcher: "Два съёмных моющих валика и ёмкость для воды",
  thomas: "Контейнер водяной фильтрации в корпусе пылесоса",
  rowenta: "Сгибаемая трубка пылесоса с видимым шарниром",
  miele: "Мешок и рамка его крепления в отсеке сетевого пылесоса",
  electrolux: "Вертикальный пылесос и основание зарядной стойки",
  bissell: "Моющий валик, поддон и бак для грязной воды",
  deerma: "Съёмный фильтр и прозрачный контейнер пылесоса",
  kitfort: "Крышка бака и съёмное уплотнение поплавка",
  jimmy: "Поддон базы самоочистки и съёмный моющий валик",
};

export function VacuumBrandWorkshop({ profile }: { profile: VacuumProfile }) {
  const slug = profile.brand.toLowerCase();
  const photo = photoDescriptions[slug];
  const serviceNode = profile.kinds.includes("wet") ? "Подача и сбор воды"
    : profile.kinds.includes("stick") ? "Аккумулятор и зарядка"
    : "Сетевое питание и механика";

  return (
    <section className={photo ? styles.layout : undefined} aria-labelledby="brand-workshop">
      <div>
        <h2 id="brand-workshop">Какие узлы проверяем</h2>
        <ul>
          <li>Двигатель и воздушный тракт</li>
          <li>Управление и питание</li>
          <li>{serviceNode}</li>
        </ul>
        <p><Link href={`${vacuumPath}#workshop`}>Все узлы и описание диагностики →</Link></p>
      </div>
      {photo && (
        <figure className={styles.photo}>
          <Image src={`/service-types/vacuum-brand/${slug}.webp`} alt={photo} width={400} height={400} unoptimized />
          <figcaption>Редакционная иллюстрация. Устройство конкретной модели может отличаться.</figcaption>
        </figure>
      )}
    </section>
  );
}
