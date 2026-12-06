import type { MicrowaveSymptom } from "./microwave-diagnostics";

export type MicrowaveErrorCode = {
  id: string;
  brand: string;
  code: string;
  applicability: string;
  title: string;
  causes: readonly string[];
  safeActions: readonly string[];
  professionalChecks: readonly string[];
  sourceUrl: string;
  manufacturerSourceUrl?: string;
  sourceTitle: string;
  modelIds: readonly string[];
  relatedSymptomId?: MicrowaveSymptom["id"];
  aliases?: readonly string[];
};

export const microwaveErrorCodeReference = {
  title: "Руководства производителей в архиве FCC",
  projectUrl: "https://github.com/fcc-ea-mirror",
  sourceUrl: "https://github.com/fcc-ea-mirror",
  scope: "Расшифровки действуют только для моделей или вариантов, перечисленных рядом с кодом. Сверьте полный индекс на шильдике.",
  verification: "Символы, описание и применимость сверены по страницам руководств. Для документов из архива FCC проверена закреплённая копия файла.",
} as const;

type ErrorSource = {
  brand: string;
  models: string;
  sourceUrl: string;
  sourceTitle: string;
  modelIds: readonly string[];
};

const samsungSmart: ErrorSource = {
  modelIds: ["BCE1195-S/XEU"],
  brand: "Samsung",
  models: "BCE1195-S/XEU",
  sourceUrl: "https://raw.githubusercontent.com/YashS198/Appliance-Manual-RAG/59114c0ee2d162faf9472b805e19d51fecc0bba0/manuals/samsung_microwave.pdf.pdf#page=10",
  sourceTitle: "Руководство Samsung, раздел «What to Do if You are in Doubt or Have a Problem»",
};
const gaggenauBmp: ErrorSource = {
  modelIds: ["BMP 250 710", "BMP 251 710"],
  brand: "Gaggenau",
  models: "BMP 250 710 и BMP 251 710, североамериканская версия",
  sourceUrl: "https://raw.githubusercontent.com/fcc-ea-mirror/2ADUK/ff5e71774df384b321b6eaa51f8e2895f3e6da50/2ADUK-BMP250710/277b9ff56305f60095a843b84fc90c1c/3411225.pdf#page=44",
  sourceTitle: "Руководство Gaggenau BMP 250/251 710, таблица неисправностей",
};
const mideaTc: ErrorSource = {
  modelIds: ["TC044N6V", "TC044M6V", "TC044N6VN"],
  brand: "Midea",
  models: "TC044N6V, TC044M6V и TC044N6VN, модели производителя в архиве FCC",
  sourceUrl: "https://raw.githubusercontent.com/fcc-ea-mirror/VG8/6ab9b8263acbad85c522e2ca9d2ca3a49ad1f0b0/VG8TC044NYY/fc37aa010ae8bdc28d0b756bd58f0b3d/2132246.pdf#page=26",
  sourceTitle: "Руководство моделей TC044, таблица кодов ошибок",
};
const mideaTm44: ErrorSource = {
  modelIds: ["TM944E4AA-SHND", "TM944E4AB-SHND"],
  brand: "Midea",
  models: "TM944E4AA-SHND и TM944E4AB-SHND, модели производителя в архиве FCC",
  sourceUrl: "https://raw.githubusercontent.com/fcc-ea-mirror/VG8/6ab9b8263acbad85c522e2ca9d2ca3a49ad1f0b0/VG8TM944EYY-SHMD/dd3eb5e8e639ddd3f1fe2d16a3d1170f/3463236.pdf#page=22",
  sourceTitle: "Руководство моделей TM944E4, таблица неисправностей",
};
const mideaTm6: ErrorSource = {
  modelIds: ["TM944E6V-SHND", "TM944E6V-SHMD"],
  brand: "Midea",
  models: "TM944E6V-SHND и TM944E6V-SHMD, модели производителя в архиве FCC",
  sourceUrl: "https://raw.githubusercontent.com/fcc-ea-mirror/VG8/6ab9b8263acbad85c522e2ca9d2ca3a49ad1f0b0/VG8TM944EYY-SHMD/1116e188efe29092e0e620ffa9d899c2/2840370.pdf#page=22",
  sourceTitle: "Руководство моделей TM944E6V, таблица неисправностей",
};
const kenmoreD100: ErrorSource = {
  modelIds: ["D10043MSLRIIH-WP"],
  brand: "Kenmore",
  models: "D10043MSLRIIH-WP, североамериканская версия",
  sourceUrl: "https://raw.githubusercontent.com/fcc-ea-mirror/UHW/399137593e5b2ec239fb1cade11ddee1927b8f4c/UHW10043003/d3a08a6ae44f5ba4d4a336e600480dae/3159137.pdf#page=17",
  sourceTitle: "Руководство Sears/Kenmore D10043MSLRIIH-WP, защитные сообщения",
};
const sylvaniaWd1000: ErrorSource = {
  modelIds: ["WD1000ASP28RII-6"],
  brand: "Sylvania",
  models: "WD1000ASP28RII-6, североамериканская версия",
  sourceUrl: "https://raw.githubusercontent.com/fcc-ea-mirror/UHW/399137593e5b2ec239fb1cade11ddee1927b8f4c/UHW10028001/51c5851d55eb432b21d815b652a4f870/748877.pdf#page=19",
  sourceTitle: "Руководство Sylvania WD1000ASP28RII-6, таблица кодов",
};
const sylvaniaD100n30: ErrorSource = {
  modelIds: ["D100N30MSLR"],
  brand: "Sylvania",
  models: "D100N30MSLR, североамериканская версия",
  sourceUrl: "https://raw.githubusercontent.com/fcc-ea-mirror/UHW/399137593e5b2ec239fb1cade11ddee1927b8f4c/UHW10030003/5294fc18cc0a7d85dd1335cd7bfee2d8/958856.pdf#page=13",
  sourceTitle: "Руководство Sylvania D100N30MSLR, автоматическая защита",
};
const sylvaniaD10034: ErrorSource = {
  modelIds: ["D10034MSLR"],
  brand: "Sylvania",
  models: "D10034MSLR, североамериканская версия",
  sourceUrl: "https://raw.githubusercontent.com/fcc-ea-mirror/UHW/399137593e5b2ec239fb1cade11ddee1927b8f4c/UHW10034002/502d60f1ef7966b2bcbd88323586f2dc/958892.pdf#page=13",
  sourceTitle: "Руководство Sylvania D10034MSLR, автоматическая защита",
};
const galanzD100n30H3: ErrorSource = {
  modelIds: ["D100N30ASPRIII-H3"],
  brand: "Galanz",
  models: "D100N30ASPRIII-H3, OEM-модель в архиве FCC",
  sourceUrl: "https://raw.githubusercontent.com/fcc-ea-mirror/UHW/399137593e5b2ec239fb1cade11ddee1927b8f4c/UHW10030007/4738adec22247f4f3e22aa83bdb5cccb/1859446.pdf#page=15",
  sourceTitle: "Руководство D100N30ASPRIII-H3, автоматическая защита",
};
const galanzD100n30B5: ErrorSource = {
  modelIds: ["D100N30ASPKR-B5"],
  brand: "Galanz",
  models: "D100N30ASPKR-B5, OEM-модель в архиве FCC",
  sourceUrl: "https://raw.githubusercontent.com/fcc-ea-mirror/UHW/399137593e5b2ec239fb1cade11ddee1927b8f4c/UHW10030004/88d556951dad2cefcc7b7a57ad843c48/963346.pdf#page=12",
  sourceTitle: "Руководство D100N30ASPKR-B5, автоматическая защита",
};
const galanzD90: ErrorSource = {
  modelIds: ["D90N30ASLRII-T4"],
  brand: "Galanz",
  models: "D90N30ASLRII-T4, OEM-модель в архиве FCC",
  sourceUrl: "https://raw.githubusercontent.com/fcc-ea-mirror/UHW/399137593e5b2ec239fb1cade11ddee1927b8f4c/UHW9130001/daeb88b0ebf9d53fe3b43dc57fc96d86/860179.pdf#page=12",
  sourceTitle: "Руководство D90N30ASLRII-T4, автоматическая защита",
};
const galanzSed450: ErrorSource = {
  modelIds: ["SED450E3H-PA0C"],
  brand: "Galanz",
  models: "SED450E3H-PA0C, OEM-модель в архиве FCC",
  sourceUrl: "https://raw.githubusercontent.com/fcc-ea-mirror/UHW/399137593e5b2ec239fb1cade11ddee1927b8f4c/UHW10045001/c6f426b5c41e81f5bcd955737b54baa1/985061.pdf#page=12",
  sourceTitle: "Руководство SED450E3H-PA0C, автоматическая защита",
};
const weili20ux: ErrorSource = {
  modelIds: ["20UX79-L"],
  brand: "Donlim Weili",
  models: "20UX79-L, OEM-модель в архиве FCC",
  sourceUrl: "https://raw.githubusercontent.com/fcc-ea-mirror/YI4/e2048d387eb642388bb2969766a39715b8bc4234/YI4DW20UX79L/71044002480d3a8557f1ef4484a1d8ab/2019328.pdf#page=18",
  sourceTitle: "Руководство 20UX79-L, раздел обслуживания",
};
const weiliB25: ErrorSource = {
  modelIds: ["B25UXP23-A90"],
  brand: "Donlim Weili",
  models: "B25UXP23-A90, OEM-модель в архиве FCC",
  sourceUrl: "https://raw.githubusercontent.com/fcc-ea-mirror/YI4/e2048d387eb642388bb2969766a39715b8bc4234/YI4DW25UXP23/130306ccbcc1606f230d4b8cf5986d01/4572374.pdf#page=19",
  sourceTitle: "Руководство B25UXP23-A90, раздел обслуживания",
};

const additionalManualSources: readonly ErrorSource[] = [
  mideaTc, mideaTm44, mideaTm6, kenmoreD100, sylvaniaWd1000, sylvaniaD100n30, sylvaniaD10034, galanzD100n30H3, galanzD100n30B5, galanzD90, galanzSed450, weili20ux, weiliB25,
];

export const microwaveErrorManuals = additionalManualSources.flatMap(source=>
  source.modelIds.map(model=>({brand:source.brand, model, url:source.sourceUrl.split("#")[0], source:source.sourceUrl})));

type ErrorRow = readonly [
  source: ErrorSource,
  id: string,
  code: string,
  title: string,
  cause: string,
  safeAction: string,
  professionalCheck: string,
  relatedSymptomId: MicrowaveSymptom["id"],
];

const observedError =
  "Остановите программу, запишите сообщение и режим. При повторном предупреждении оставьте печь выключенной до диагностики.";
const stopForHeat =
  "Остановите программу и дайте печи остыть. При дыме или огне внутри оставьте дверцу закрытой. Не повторяйте запуск для проверки.";
const panelCheck =
  "Остановите программу. Протрите доступную внешнюю поверхность сухой мягкой салфеткой. При повторении сообщения прекратите использование.";
const checkTemperature =
  "Температуру камеры, сигнал датчика, соответствие управления режиму и работу температурной защиты.";
const checkSensor =
  "Датчик, передачу его сигнала и реакцию системы управления по документации модели.";
const sensorShort =
  "Контроллер обнаружил признак короткого замыкания в цепи датчика. Код сам по себе не различает датчик и его соединение.";
const sensorOpen =
  "Контроллер обнаружил признак обрыва в цепи датчика. Точный источник обрыва устанавливает специалист.";

const errorRows: readonly ErrorRow[] = [
  [samsungSmart, "samsung-bce1195-sxeu-plug-off-and-in", "PLUG OFF AND IN",
    "Сбой чтения Smart Code", "В руководстве сообщение связано с ошибкой сканирования Smart Code.",
    "Запишите сообщение. Для этой модели сверяйте состояние упаковки, обозначение Smart Code и чистоту доступного окна сканера по инструкции.",
    "Состояние сканера и повторяемость сообщения на совместимом Smart Code.", "pokazyvaet-oshibku"],
  [samsungSmart, "samsung-bce1195-sxeu-preheating", "PREHEATING - Er",
    "Предварительный разогрев не завершился", "Сообщение появляется, если печь не успевает завершить быстрый предварительный разогрев за 30 минут.",
    observedError, "Режим предварительного разогрева, достижение заданной температуры и цепь нагрева.", "ne-rabotaet-konvektsiya"],
  [samsungSmart, "samsung-bce1195-sxeu-sensor-open", "SENSOR OPEN - Er",
    "Система определила разрыв в цепи датчика", "Печь регистрирует разомкнутую цепь датчика. Обозначение не указывает, повреждён ли датчик или его соединение.",
    observedError, checkSensor, "pokazyvaet-oshibku"],
  [samsungSmart, "samsung-bce1195-sxeu-sensor-short", "SENSOR SHORT - Er",
    "Система определила короткое замыкание в цепи датчика", "Обнаружена неисправность контроля сигнала датчика. Причину устанавливают осмотром.",
    observedError, checkSensor, "pokazyvaet-oshibku"],
  [gaggenauBmp, "gaggenau-bmp250251710-e300", "E300",
    "Предупреждение о питании или соединении модулей", "Руководство связывает код с подключением питания при первом запуске, порядком подачи питания или сбоем сочетания модулей.",
    "Остановите использование и передайте код установщику либо сервисному специалисту. Не проверяйте схему подключения самостоятельно.",
    "Правильность подключения и работу модулей по документации конкретной версии.", "ne-vklyuchaetsya"],
  [mideaTc, "midea-tc044-e01", "E-01",
    "Разомкнута цепь терморезистора", "Управление обнаружило признак обрыва в цепи температурного датчика.",
    observedError, checkSensor, "peregrevaetsya"],
  [mideaTc, "midea-tc044-e04", "E-04",
    "Короткое замыкание в цепи терморезистора", "Контроллер зарегистрировал признак короткого замыкания в цепи температурного датчика.",
    observedError, checkSensor, "peregrevaetsya"],
  [mideaTc, "midea-tc044-e08", "E-08",
    "Сбой датчика влажности", "Управление выявило отклонение сигнала датчика влажности. Отказ конкретной детали устанавливают проверкой.",
    observedError, checkSensor, "pokazyvaet-oshibku"],
  [mideaTc, "midea-tc044-e11", "E-11",
    "Клавиша длительно нажата или на панели есть конденсат", "Для этих моделей документация указывает удержание клавиши дольше 10 секунд или конденсат на панели.",
    panelCheck, "Работу сенсорного ввода, наличие влаги и повторяемость сообщения.", "ne-rabotaet-sensor"],
  [mideaTc, "midea-tc044-e17", "E-17",
    "Предварительный разогрев занял слишком много времени", "Достижение заданного состояния при предварительном разогреве вышло за предусмотренный программой интервал.",
    observedError, checkTemperature, "ne-rabotaet-konvektsiya"],
  [mideaTm44, "midea-tm944e4-e11", "E-11",
    "Сенсорные клавиши работают некорректно", "Для этих моделей документация отмечает конденсат на клавиатуре как возможную причину.",
    panelCheck, "Работу сенсорной панели и её соединения с контроллером.", "ne-rabotaet-sensor"],
  [mideaTm6, "midea-tm944e6v-e11", "E-11",
    "Сенсорные клавиши не распознают команды", "В руководстве конденсат на клавиатуре указан как возможный фактор.",
    panelCheck, "Есть ли следы влаги и как панель передаёт команды на управление.", "ne-rabotaet-sensor"],
  [kenmoreD100, "kenmore-d10043-e01", "E01",
    "Защита от высокой температуры камеры", "Код соответствует превышению температурного порога при приготовлении.",
    stopForHeat, checkTemperature, "peregrevaetsya"],
  [kenmoreD100, "kenmore-d10043-e02", "E02",
    "Защита от слишком низкой температуры камеры", "Камера остаётся холоднее предусмотренного после непрерывной работы конвекции или комбинированного режима.",
    observedError, "Достижение температуры в конвекции, работу нагревателя и сигнал датчика.", "ne-rabotaet-konvektsiya"],
  [kenmoreD100, "kenmore-d10043-e03", "E03",
    "Сбой системы датчика", "Руководство относит сообщение к неисправности системы датчика.",
    observedError, checkSensor, "pokazyvaet-oshibku"],
  [sylvaniaWd1000, "sylvania-wd1000-e01", "E01",
    "Сработала защита от высокой температуры", "Контроллер фиксирует температуру в камере выше установленного порога модели.",
    stopForHeat, checkTemperature, "peregrevaetsya"],
  [sylvaniaWd1000, "sylvania-wd1000-e02", "E02",
    "Температура камеры слишком низкая для гриля или комбинированного режима", "Контроллер обнаружил температуру ниже предусмотренного для этих двух режимов порога.",
    observedError, "Работу гриля, набор температуры и показания датчика.", "ne-rabotaet-gril"],
  [sylvaniaWd1000, "sylvania-wd1000-e03", "E03",
    "Система зарегистрировала сбой датчика", "Документ указывает на ошибку системы датчика без уточнения отказавшего элемента.",
    observedError, checkSensor, "pokazyvaet-oshibku"],
  [sylvaniaD100n30, "sylvania-d100n30-e01", "E01",
    "Температура камеры слишком высокая в режиме конвекции", "В режиме конвекции прибор сигнализирует о выходе температуры выше порога защиты.",
    stopForHeat, checkTemperature, "peregrevaetsya"],
  [sylvaniaD100n30, "sylvania-d100n30-e03", "E03",
    "Защитное сообщение о разрыве или замыкании цепи", "По руководству срабатывает защита при разрыве либо коротком замыкании в контролируемой цепи.",
    observedError, checkSensor, "pokazyvaet-oshibku"],
  [sylvaniaD10034, "sylvania-d10034-e01", "E01",
    "Сработала защита от перегрева в конвекции", "При конвекции достигнут порог защитного сообщения о высокой температуре камеры.",
    stopForHeat, checkTemperature, "peregrevaetsya"],
  [sylvaniaD10034, "sylvania-d10034-e03", "E03",
    "Сработала защита при разрыве или замыкании цепи", "На этой модели руководство допускает обе причины срабатывания.",
    observedError, checkSensor, "pokazyvaet-oshibku"],
  [galanzD100n30H3, "galanz-d100n30aspriii-h3-e01", "E01",
    "Сработала защита от высокой температуры", "Контроллер сообщает о превышении порога температуры.",
    stopForHeat, checkTemperature, "peregrevaetsya"],
  [galanzD100n30H3, "galanz-d100n30aspriii-h3-e02", "E02",
    "Сработала защита от слишком низкой температуры", "Руководство связывает E02 со слишком низкой температурой. Одна индикация не уточняет причину.",
    observedError, checkTemperature, "slabo-nagrevaet"],
  [galanzD100n30H3, "galanz-d100n30aspriii-h3-e03", "E03",
    "Сработала защита цепи датчика", sensorShort,
    observedError, checkSensor, "pokazyvaet-oshibku"],
  [galanzD100n30B5, "galanz-d100n30aspkr-b5-e01", "E01",
    "Температура камеры достигла порога защиты", "Руководство указывает на достижение порога высокой температуры во время работы.",
    stopForHeat, checkTemperature, "peregrevaetsya"],
  [galanzD100n30B5, "galanz-d100n30aspkr-b5-e03", "E03",
    "Система обнаружила короткое замыкание в цепи датчика", sensorShort,
    observedError, checkSensor, "pokazyvaet-oshibku"],
  [galanzD90, "galanz-d90n30aslrii-t4-e03", "E03",
    "Включилась защита при замыкании цепи датчика", sensorShort,
    observedError, checkSensor, "pokazyvaet-oshibku"],
  [galanzSed450, "galanz-sed450e3h-pa0c-e03", "E03",
    "Сообщение о коротком замыкании в цепи датчика", sensorShort,
    observedError, checkSensor, "pokazyvaet-oshibku"],
  [weili20ux, "donlim-weili-20ux79-l-err0", "Err0",
    "Обнаружено короткое замыкание цепи датчика", sensorShort,
    observedError, checkSensor, "pokazyvaet-oshibku"],
  [weili20ux, "donlim-weili-20ux79-l-err1", "Err1",
    "Обнаружен обрыв цепи датчика", sensorOpen,
    observedError, checkSensor, "pokazyvaet-oshibku"],
  [weiliB25, "donlim-weili-b25uxp23-a90-err0", "Err0",
    "Сигнал о замыкании цепи датчика", sensorShort,
    observedError, checkSensor, "pokazyvaet-oshibku"],
  [weiliB25, "donlim-weili-b25uxp23-a90-err1", "Err1",
    "Сигнал об обрыве цепи датчика", sensorOpen,
    observedError, checkSensor, "pokazyvaet-oshibku"],
];

export const microwaveErrorCodes: readonly MicrowaveErrorCode[] = errorRows.map(
  ([source, id, code, title, cause, safeAction, professionalCheck, relatedSymptomId]) => ({
    id, code, title, brand: source.brand, applicability: source.models,
    causes: [cause], safeActions: [safeAction], professionalChecks: [professionalCheck],
    sourceUrl: source.sourceUrl, sourceTitle: source.sourceTitle, modelIds: source.modelIds, relatedSymptomId,
  }),
);
