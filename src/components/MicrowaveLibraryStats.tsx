import { microwaveLibraryStats as stats } from "@/lib/microwave-library";

export function MicrowaveLibraryStats() {
  return <dl className="mw-library-stats">
    <div><dt>Подтверждённые модели</dt><dd>{stats.models}</dd></div>
    <div><dt>Модели с руководством</dt><dd>{stats.documentedModels}</dd></div>
    <div><dt>Уникальные руководства</dt><dd>{stats.documents}</dd></div>
    <div><dt>Руководства на русском</dt><dd>{stats.russian}</dd></div>
    <div><dt>Руководства на английском</dt><dd>{stats.english}</dd></div>
  </dl>;
}
