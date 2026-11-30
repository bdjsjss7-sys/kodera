import { rangeHoodLibraryStats as stats } from "@/lib/range-hood-library";

export function RangeHoodLibraryStats() {
  return <dl className="rh-library-stats">
    <div><dt>Подтверждённые модели</dt><dd>{stats.models}</dd></div>
    <div><dt>Модели с руководством</dt><dd>{stats.documentedModels}</dd></div>
    <div><dt>Уникальные руководства</dt><dd>{stats.documents}</dd></div>
    <div><dt>Руководства на русском</dt><dd>{stats.russian}</dd></div>
    <div><dt>Руководства на английском</dt><dd>{stats.english}</dd></div>
  </dl>;
}
