import { refrigeratorLibraryStats as stats } from "@/lib/refrigerator-library";

export function RefrigeratorLibraryStats() {
  return <dl className="fr-library-stats">
    <div><dt>Подтверждённые модели</dt><dd>{stats.models}</dd></div>
    <div><dt>Модели с руководством</dt><dd>{stats.documentedModels}</dd></div>
    <div><dt>Уникальные руководства</dt><dd>{stats.documents}</dd></div>
    <div><dt>Руководства на русском</dt><dd>{stats.russian}</dd></div>
  </dl>;
}
