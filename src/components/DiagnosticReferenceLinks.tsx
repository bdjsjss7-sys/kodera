import { gasFaultPath, gasFaults } from "@/lib/gas-range";
import { hobFaultDetails, hobFaultPath } from "@/lib/hob-content";
import { ovenFaultPath, ovenFaults } from "@/lib/oven";
import { rangeFaultPath, rangeFaults } from "@/lib/range";
import { vacuumEntries, vacuumFaultPath } from "@/lib/vacuum-data";
import { ReferenceLinks } from "./ReferenceLinks";

const groups = new Map([
  ["Пылесосы", vacuumEntries.map(({ id, title }) => ({ href: vacuumFaultPath(id), label: title }))],
  ["Духовые шкафы", ovenFaults.map(([id, title]) => ({ href: ovenFaultPath(id), label: title }))],
  ["Варочные панели", hobFaultDetails.map(([type, id, title]) => ({ href: hobFaultPath(type, id), label: title }))],
  ["Электроплиты", rangeFaults.map(([id, title]) => ({ href: rangeFaultPath(id), label: title }))],
  ["Газовые и комбинированные плиты", gasFaults.map(([id, title]) => ({ href: gasFaultPath(id), label: title }))],
]);

export function DiagnosticReferenceLinks() {
  return (
    <ReferenceLinks title="Справочники неисправностей по видам техники" groups={groups}>
      <p>Выберите технику, затем симптом или обозначение ошибки.</p>
    </ReferenceLinks>
  );
}
