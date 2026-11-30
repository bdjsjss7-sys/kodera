import type { RangeHoodSymptom } from "./range-hood-diagnostics";

export const rangeHoodIndicatorKinds = {
  fault: "Код неисправности",
  "grease-filter": "Жировой фильтр",
  "charcoal-filter": "Угольный фильтр",
  service: "Сервисная индикация",
  automatic: "Автоматический режим",
  lock: "Блокировка управления",
  normal: "Штатная индикация",
} as const;

export type RangeHoodIndicatorKind = keyof typeof rangeHoodIndicatorKinds;

export type RangeHoodErrorCode = {
  id: string;
  brand: string;
  code: string;
  kind: RangeHoodIndicatorKind;
  applicability: string;
  modelIds?: readonly string[];
  title: string;
  causes: readonly string[];
  safeActions: readonly string[];
  professionalChecks: readonly string[];
  sourceUrl: string;
  manufacturerSourceUrl?: string;
  sourceTitle: string;
  relatedSymptomId?: RangeHoodSymptom["id"];
  aliases?: readonly string[];
};

export const rangeHoodErrorCodeReference = {
  title: "Руководства и каталоги производителей",
  scope: "Сигналы относятся только к перечисленным моделям. Световой сигнал, индикация фильтра и штатный режим сами по себе не подтверждают неисправность.",
  verification: "Сверено по точным страницам документов. Если каталог описывает функцию без рисунка сигнала, конкретный ритм мигания не указан.",
} as const;

const electroluxManual =
  "https://raw.githubusercontent.com/a-favier/kitchen/245d9199a95d3cb3f8c082fd8653a8348b38f114/files/Electrolux%20LFG716X2%20-%20hotte%20-%20Notice.pdf";
const faberManual =
  "https://raw.githubusercontent.com/Bobsilvio/faber-smoke-hood-esp32/606915b047b7b9c4277e68f1a26228cc96c627ea/manual/FABER%20ILMA%20X%20A90.pdf";
const elicaCatalogue =
  "https://raw.githubusercontent.com/regonlykc-debug/ShowRoom/6ac09f3c8a2d4cb08fc40765dd2fff0d0f953da7/pdfs/elica/Elica_Catalogo_ITA_21X28_web_Senza%20prezzi.pdf";

type IndicatorSource = {
  brand: string;
  models: readonly string[];
  applicability: string;
  sourceTitle: string;
  sourceUrl: string;
};

const electrolux: IndicatorSource = {
  brand: "Electrolux",
  models: ["LFG716X"],
  applicability: "LFG716X",
  sourceTitle: "Руководство Electrolux LFG716X, Daily use",
  sourceUrl: electroluxManual,
};
const faber: IndicatorSource = {
  brand: "Faber",
  models: ["ILMA X A90"],
  applicability: "ILMA X A90",
  sourceTitle: "Руководство Faber ILMA X A90, Control panel и Filters alarm",
  sourceUrl: faberManual,
};

const elicaOpen: IndicatorSource = {
  brand: "Elica",
  models: ["PRF0166703A", "PRF0167007A"],
  applicability: "Open Suite BL MAT/F/80 и /160 (PRF0166703A, PRF0167007A)",
  sourceTitle: "Каталог Elica, Open Suite",
  sourceUrl: elicaCatalogue,
};
const elicaMajestic: IndicatorSource = {
  brand: "Elica",
  models: ["PRF0147731", "PRF0147732"],
  applicability: "Majestic No Drip BL/A/60 и BL/A/90 (PRF0147731, PRF0147732)",
  sourceTitle: "Каталог Elica, Majestic No Drip",
  sourceUrl: elicaCatalogue,
};
const elicaHaiku: IndicatorSource = {
  brand: "Elica",
  models: ["PRF0196763", "PRF0197397"],
  applicability: "Haiku Dry BLRO/A/60 и BLRO/A/90 (PRF0196763, PRF0197397)",
  sourceTitle: "Каталог Elica, Haiku Dry",
  sourceUrl: elicaCatalogue,
};

type IndicatorRow = readonly [
  source: IndicatorSource,
  page: number,
  id: string,
  code: string,
  kind: RangeHoodIndicatorKind,
  title: string,
  cause: string,
  safeAction: string,
  professionalCheck: string,
  relatedSymptomId: RangeHoodSymptom["id"],
];

const greaseCare = "После отключения и остывания обслужите доступный жировой фильтр по руководству. Сбросьте сигнал только после обслуживания.";
const charcoalCare = "Сверьте маркировку угольного фильтра. Обслужите или замените его по руководству фильтра и вытяжки.";
const confirmSettings = "При непонятной индикации сверяйте выбранное действие и соответствующую клавишу с руководством.";
const checkFilter = "Если сигнал не исчез после обслуживания, проверяют клавишу сброса, настройки и сохранение состояния счётчика.";
const checkBoost = "Если скорость не снижается в указанный срок или режим не запускается, проверяют приём команды и завершение интенсивного режима.";
const checkRemote = "Если местное управление исправно, проверяют совместимость, питание пульта, настройку приёмника и передачу команды.";
const checkRoutineStatus = "Штатный сигнал не требует ремонта. Диагностика нужна, если результат операции расходится с индикацией.";

const rows: readonly IndicatorRow[] = [
  [electrolux, 7, "electrolux-lfg716x-grease", "Значок фильтра горит 30 секунд", "grease-filter",
    "Пора очистить жировой фильтр",
    "Непрерывное свечение индикатора в течение 30 секунд означает напоминание об очистке жирового фильтра.",
    greaseCare, checkFilter, "oshibka-filtra"],
  [electrolux, 7, "electrolux-lfg716x-charcoal", "Значок фильтра мигает 30 секунд", "charcoal-filter",
    "Пора обслужить угольный фильтр",
    "Мигание того же значка в течение 30 секунд относится к угольному фильтру, если он предусмотрен конфигурацией.",
    charcoalCare, checkFilter, "oshibka-filtra"],
  [electrolux, 8, "electrolux-lfg716x-filter-setting", "Индикатор фильтра мигает 1 или 2 раза после настройки", "service",
    "Результат настройки уведомления о фильтре",
    "При включении функции индикатор мигает дважды, при выключении — один раз. Важно, какая функция настраивалась перед сигналом.",
    confirmSettings, checkRoutineStatus, "ne-sbrasyvaetsya-indikator-filtra"],
  [electrolux, 8, "electrolux-lfg716x-remote-setting", "1 или 2 вспышки после настройки пульта", "service",
    "Результат настройки подключения пульта",
    "При включении удалённого управления индикатор мигает дважды, при отключении — один раз. Это относится к процедуре настройки пульта.",
    confirmSettings, checkRemote, "ne-rabotaet-pult"],
  [electrolux, 7, "electrolux-lfg716x-hob2hood", "Hob²Hood", "automatic",
    "Используется управление от совместимой варочной панели",
    "По инфракрасному каналу панель может передавать команды. В автоматическом режиме скорость зависит от настроек и нагрева посуды.",
    "При неожиданной скорости проверьте настройки функции на обеих моделях. Для ручного управления следуйте руководству.",
    "Совместимость пары, настройки и прохождение оптической команды.", "ne-rabotaet-svyaz-s-plitoy"],
  [electrolux, 7, "electrolux-lfg716x-max-speed", "Максимальная скорость (6 минут)", "normal",
    "Включена максимальная скорость",
    "Через шесть минут вытяжка штатно возвращается к предыдущей настройке скорости.",
    "Сравните длительность с руководством. Остановка ускорения сама по себе не требует вмешательства.",
    checkBoost, "ne-rabotaet-turbo"],
  [faber, 26, "faber-ilma-x-a90-grease", "Светодиод первой кнопки мигает каждые 1 с", "grease-filter",
    "Пора очистить металлический жировой фильтр",
    "Счётчик достиг 100 рабочих часов. Мигает светодиод кнопки включения и первой скорости.",
    greaseCare, checkFilter, "oshibka-filtra"],
  [faber, 26, "faber-ilma-x-a90-charcoal", "Светодиод первой кнопки мигает каждые 0,5 с", "charcoal-filter",
    "Пора обслужить угольный фильтр",
    "При активном уведомлении об угольном фильтре счётчик достигает 200 рабочих часов. Мигает светодиод кнопки включения и первой скорости.",
    charcoalCare, checkFilter, "oshibka-filtra"],
  [faber, 26, "faber-ilma-x-a90-filter-reset", "Все светодиоды мигают 3 раза", "service",
    "Подтверждён сброс сигнала фильтра",
    "Три вспышки всех светодиодов описаны для штатной процедуры сброса при выключенном моторе и свете.",
    "Сбрасывайте уведомление после обслуживания, по инструкции для модели. Запишите, если сигнал сразу возвращается.",
    checkFilter, "ne-sbrasyvaetsya-indikator-filtra"],
  [faber, 26, "faber-ilma-x-a90-charcoal-setting", "1 или 2 вспышки после настройки угольного фильтра", "service",
    "Результат настройки сигнала угольного фильтра",
    "При включении уведомления светодиод кнопки включения мигает дважды, при отключении — один раз.",
    confirmSettings, checkRoutineStatus, "ne-sbrasyvaetsya-indikator-filtra"],
  [faber, 26, "faber-ilma-x-a90-remote-setting", "1 или 2 вспышки после настройки пульта", "service",
    "Результат настройки дистанционного управления",
    "Во время настройки пульта светодиод кнопки включения мигает один раз при отключении пульта и два при включении.",
    confirmSettings, checkRemote, "ne-rabotaet-pult"],
  [faber, 26, "faber-ilma-x-a90-intensive", "Светодиод третьей скорости мигает каждые 0,5 с", "normal",
    "Работает интенсивный режим",
    "Интенсивная ступень работает шесть минут. Затем возвращается прежняя скорость, а при запуске интенсивного режима с выключенным мотором вытяжка выключается.",
    "Проверьте, какая кнопка мигает. Сигнал интенсивной скорости и напоминание об угольном фильтре относятся к разным кнопкам.",
    checkBoost, "ne-rabotaet-turbo"],
  [faber, 26, "faber-ilma-x-a90-steam", "Горит индикатор Steam System", "normal",
    "Включена функция Steam System",
    "Светодиод рядом с клавишей Steam System горит, пока эта функция включена при работающем моторе. После остановки мотора функция выключается.",
    "Для оценки сигнала сверьте значок и состояние мотора с руководством.",
    checkRoutineStatus, "migayut-indikatory"],
  [elicaOpen, 98, "elica-open-suite-maintenance", "Maintenance Alarm", "service",
    "Напоминание об обслуживании фильтра",
    "Каталог подтверждает наличие Maintenance Alarm на этих исполнениях Open Suite. Тип фильтра и рисунок сигнала уточняются в руководстве.",
    "Сверьте точный PRF-индекс и определите нужный фильтр по инструкции. У этих исполнений предусмотрен фильтрующий режим.",
    checkFilter, "oshibka-filtra"],
  [elicaMajestic, 111, "elica-majestic-no-drip-maintenance", "Maintenance Alarm", "service",
    "Напоминание системы обслуживания фильтров",
    "Каталог отмечает Maintenance Alarm у двух исполнений Majestic No Drip. Одного названия функции недостаточно для различения сигналов жирового и угольного фильтров.",
    "Определите, установлена вытяжка на отвод или с комплектом рециркуляции. Сверьте индикацию и порядок ухода с руководством.",
    checkFilter, "oshibka-filtra"],
  [elicaHaiku, 120, "elica-haiku-dry-maintenance", "Maintenance Alarm", "service",
    "Предупреждение о необходимости обслуживания",
    "Наличие Maintenance Alarm указано для настенных Haiku Dry с этими PRF-индексами. Описание в каталоге не устанавливает длительность или частоту светового сигнала.",
    "Сверьте значение индикатора по руководству именно настенной версии.",
    checkFilter, "oshibka-filtra"],
];

export const rangeHoodErrorCodes: readonly RangeHoodErrorCode[] = rows.map(
  ([source, page, id, code, kind, title, cause, safeAction, professionalCheck, relatedSymptomId]) => ({
    id, code, kind, title, brand: source.brand, applicability: source.applicability, modelIds: source.models,
    causes: [cause], safeActions: [safeAction], professionalChecks: [professionalCheck],
    sourceUrl: `${source.sourceUrl}#page=${page}`, sourceTitle: source.sourceTitle, relatedSymptomId,
  }),
);
