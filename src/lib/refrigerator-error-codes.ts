import type { RefrigeratorSymptom } from "./refrigerator-diagnostics";

export type RefrigeratorErrorCode = {
  id: string;
  brand: string;
  code: string;
  applicability: string;
  title: string;
  causes: readonly string[];
  safeActions: readonly string[];
  professionalChecks: readonly string[];
  sourceUrl: string;
  manufacturerSourceUrl: string;
  sourceTitle: string;
  relatedSymptomId?: RefrigeratorSymptom["id"];
  aliases?: readonly string[];
};

export const refrigeratorErrorCodeReference = {
  title: "База кодов BlinkingCode · CC BY 4.0",
  projectUrl: "https://blinkingcode.com/look-up/",
  sourceUrl: "https://raw.githubusercontent.com/indragni/appliance-error-codes/ddbe00ea7ae5bdccb3bcad75c59478066fbabb48/appliance-error-codes.csv",
  scope: "Справочник охватывает перечисленные североамериканские серии и комплектации. Для других модификаций проверьте руководство точной модели.",
  verification: "Сверено с опубликованными строками BlinkingCode. Прямые ссылки авторов на документы производителей сохранены для дополнительной сверки.",
} as const;

const samsungSupport = "https://www.samsung.com/us/support/troubleshoot/TSG10007315/";
const geSupport = "https://products.geappliances.com/appliance/gea-support-search-content?contentId=16912";
const kenmoreManual = "https://i.sears.com/s/d/pdf/mp-tc/10672251/prod_27973161812";
const frigidaireFourDoor =
  "https://owner.frigidaire.com/support-articles/article/1853034-what-do-the-alarms-or-error-messages-mean-on-my-four-door-refrigerator-";
const frigidaireSupport = "https://owner.frigidaire.com/support-articles/article/1847088-refrigerators-error-codes-and-alarms";
const maytagPowerWarning =
  "https://producthelp.maytag.com/Refrigeration/Full-size_Refrigerators/Side_By_Side_Refrigerator/Control_Concerns/Error_Codes,_Blinking,_Flashing_Lights/PO_Error_Code_-_Side_by_Side_Refrigerator";

const geModels = "Холодильники с электронным управлением на панели диспенсера (США)";
const kenmoreModels = "Холодильники с нижней морозильной камерой серии 263.7547# (США)";

type CodeDetails = Omit<RefrigeratorErrorCode, "sourceUrl" | "sourceTitle">;

const reviewedCodes: readonly CodeDetails[] = [
  {
    id: "samsung-family-hub-41",
    brand: "Samsung",
    code: "41",
    applicability: "Холодильники Family Hub с мигающим синим внутренним освещением (США)",
    title: "Ошибка Family Hub при мигающем синем освещении",
    causes: ["Указанная комбинация относится к системе Family Hub. Номер сам по себе не определяет отказавшую деталь."],
    safeActions: ["Запишите точную модель и сочетание символов и индикации; сверьте рекомендации по Family Hub для неё."],
    professionalChecks: ["Состояние интерфейса Family Hub и повторяемость сообщения, когда обычные действия из руководства не помогают."],
    relatedSymptomId: "sboy-elektronnogo-upravleniya",
    manufacturerSourceUrl: samsungSupport,
  },
  {
    id: "samsung-autofill-76c",
    brand: "Samsung",
    code: "76C",
    applicability: "Холодильники с кувшином Autofill (США)",
    title: "В отсеке кувшина Autofill обнаружена вода",
    causes: ["В отсек могла попасть вода. Если сообщение возвращается после удаления видимой влаги, возможна течь или сбой контроля."],
    safeActions: ["Проверьте положение кувшина. При сухом доступе вытрите воду с доступных поверхностей по руководству."],
    professionalChecks: ["Источник воды, состояние отсека, соединений и датчика обнаружения воды."],
    relatedSymptomId: "voda-vnutri",
    manufacturerSourceUrl: samsungSupport,
  },
  {
    id: "samsung-family-hub-85c",
    brand: "Samsung",
    code: "85C",
    applicability: "Холодильники Family Hub (США)",
    title: "Система зафиксировала низкое напряжение питания",
    causes: ["Сообщение может появиться после краткого перебоя. Само предупреждение о питании не указывает на поломку детали."],
    safeActions: ["Уточните, был ли перебой электроснабжения. Запишите код и проконтролируйте, восстанавливается ли температура камер."],
    professionalChecks: ["При повторении предупреждения — стабильность питания и работу системы управления после восстановления питания."],
    relatedSymptomId: "ne-vklyuchaetsya",
    manufacturerSourceUrl: samsungSupport,
  },
  {
    id: "frigidaire-dispenser-di-sp",
    brand: "Frigidaire",
    code: "DI SP",
    applicability: "Холодильники с диспенсером льда (США)",
    title: "Лёд застрял в канале выдачи диспенсера",
    causes: ["Выдачу льда может перекрывать застрявший фрагмент или слипшиеся кубики."],
    safeActions: ["Прекратите пользоваться диспенсером. Проверьте раздел руководства о застрявшем льде; не вставляйте руки или инструменты в канал выдачи."],
    professionalChecks: ["Состояние канала, затвора, привода и возврат сообщения после обслуживания по инструкции."],
    relatedSymptomId: "ne-rabotaet-ldogenerator",
    manufacturerSourceUrl: frigidaireSupport,
  },
  {
    id: "frigidaire-four-door-er-ce",
    brand: "Frigidaire",
    code: "Er CE",
    applicability: "Четырёхдверные холодильники (США)",
    title: "Сообщение, для которого производитель направляет в сервис",
    causes: ["Доступный справочный материал не уточняет причину. Определить сбой по знакам Er CE без модельной диагностики нельзя."],
    safeActions: ["Запишите сообщение и измерьте температуру. При её росте переместите продукты в исправный прибор."],
    professionalChecks: ["Условия появления, точную модель и работу системы по документации для этой серии."],
    relatedSymptomId: "sboy-elektronnogo-upravleniya",
    manufacturerSourceUrl: frigidaireFourDoor,
  },
  {
    id: "frigidaire-four-door-pf",
    brand: "Frigidaire",
    code: "PF",
    applicability: "Четырёхдверные холодильники (США)",
    title: "Предупреждение после перебоя питания",
    causes: ["Питание прерывалось. Если камера успела нагреться, предупреждение о высокой температуре может сохраняться, пока охлаждение восстанавливается."],
    safeActions: ["Держите дверь закрытой, отслеживайте температуру и оцените пригодность продуктов, если допустимые условия хранения были нарушены."],
    professionalChecks: ["При повторении сообщения или отсутствии охлаждения проверяют стабильность питания и работу прибора после запуска."],
    relatedSymptomId: "narushen-temperaturnyy-rezhim",
    manufacturerSourceUrl: frigidaireFourDoor,
  },
  {
    id: "frigidaire-refrigerator-h",
    brand: "Frigidaire",
    code: "H",
    applicability: "Холодильники с индикацией высокой температуры H (США)",
    title: "Сработало предупреждение о высокой температуре",
    causes: ["Холодильная или морозильная камера оставалась слишком тёплой больше часа. Само предупреждение причину потепления не уточняет."],
    safeActions: ["Проверьте закрытие дверей и фактическую температуру. При устойчивом потеплении перенесите скоропортящиеся продукты."],
    professionalChecks: ["Причину потепления оценивают по состоянию двери, режиму работы охлаждения и показаниям датчиков."],
    relatedSymptomId: "nedostatochnoe-ohlazhdenie",
    manufacturerSourceUrl: frigidaireSupport,
  },
  {
    id: "ge-electronic-dispenser-ff",
    brand: "GE",
    code: "FF",
    applicability: geModels,
    title: "Температура поднимается выше рабочего диапазона",
    causes: ["Причина может быть связана с внешним нагревом, открытой дверью или нарушением охлаждения."],
    safeActions: ["Убедитесь, что дверь закрыта, зафиксируйте показания термометра и переместите продукты при потере холода."],
    professionalChecks: ["Температуру камер, цикл охлаждения, прилегание двери и работу контроля температуры."],
    relatedSymptomId: "nedostatochnoe-ohlazhdenie",
    manufacturerSourceUrl: geSupport,
  },
  {
    id: "ge-electronic-dispenser-pf",
    brand: "GE",
    code: "PF",
    applicability: geModels,
    title: "Зафиксирован перебой питания холодильника",
    causes: ["Управление зарегистрировало прерывание питания. При регулярном повторении необходима отдельная проверка."],
    safeActions: ["Уточните, отключалось ли электричество, и проверьте восстановление температуры. При видимом повреждении вилки или розетки оставьте прибор обесточенным."],
    professionalChecks: ["При повторении сообщения оценивают внешнее питание, реакцию управления и запуск охлаждения."],
    relatedSymptomId: "ne-vklyuchaetsya",
    manufacturerSourceUrl: geSupport,
  },
  {
    id: "ge-electronic-dispenser-ci",
    brand: "GE",
    code: "CI",
    applicability: geModels,
    title: "Требуется проверка льдогенератора",
    causes: ["Контроллер обнаружил проблему в работе льдогенератора. Код не указывает, связана ли она с подачей воды, температурой или узлом выдачи."],
    safeActions: ["Сверьте состояние льдогенератора и подачу воды с указаниями руководства. При протечке прекратите пользоваться диспенсером."],
    professionalChecks: ["Работу льдогенератора, линию подачи воды и температуру морозильной камеры."],
    relatedSymptomId: "ne-rabotaet-ldogenerator",
    manufacturerSourceUrl: geSupport,
  },
  {
    id: "ge-electronic-dispenser-defrost-de",
    brand: "GE",
    code: "dE",
    applicability: geModels,
    title: "Система оттайки работала с нарушением",
    causes: ["В справочном источнике указано нарушение оттайки в течение предыдущих 24 часов. Возможную причину определяют проверкой датчиков, системы нагрева и управления."],
    safeActions: ["Запишите регистр символов: dE относится к оттайке, а DE у этих аппаратов отображает другой режим. Сфотографируйте видимый иней и запишите температуру."],
    professionalChecks: ["Запуск автоматической оттайки, её завершение и работу элементов, предусмотренных конструкцией."],
    relatedSymptomId: "ne-rabotaet-ottayka",
    manufacturerSourceUrl: geSupport,
  },
  {
    id: "ge-electronic-dispenser-cc",
    brand: "GE",
    code: "CC",
    applicability: geModels,
    title: "Температура холодильной камеры вне рабочего режима",
    causes: ["На температуру влияют настройки, дверь, загрузка, а также возможные сбои охлаждения или управления."],
    safeActions: ["Измерьте температуру отдельным термометром, проверьте закрытие двери и уберите продукты при устойчивом нарушении условий хранения."],
    professionalChecks: ["Отклик системы на уставку, показания датчиков и сохранение заданной температуры при закрытой двери."],
    relatedSymptomId: "narushen-temperaturnyy-rezhim",
    manufacturerSourceUrl: geSupport,
  },
  {
    id: "maytag-side-by-side-po",
    brand: "Maytag",
    code: "PO",
    applicability: "Холодильники Side-by-Side (США)",
    title: "После отключения питания морозильная камера потеплела",
    causes: ["Питание прерывалось и температура морозильной камеры достигла порога предупреждения. PO не указывает на отказ детали."],
    safeActions: ["Оценивайте пригодность продуктов отдельно. Держите дверь закрытой и проконтролируйте, возвращается ли температура к установленному режиму."],
    professionalChecks: ["Если камера не восстанавливает температуру или предупреждение появляется без известного перебоя, проверяют питание и работу охлаждения."],
    relatedSymptomId: "ne-morozit",
    manufacturerSourceUrl: maytagPowerWarning,
  },
];

const kenmoreSensorWarnings = ["E01", "E02", "E03", "E06", "E07"] as const;

const kenmoreSensorCodes: readonly CodeDetails[] = kenmoreSensorWarnings.map((code) => ({
  id: `kenmore-263-7547-${code.toLowerCase()}`,
  brand: "Kenmore",
  code,
  applicability: kenmoreModels,
  title: "Предупреждение о датчике",
  causes: ["Доступное описание относит код к группе предупреждений о датчике. Для определения конкретного узла требуется документация модификации."],
  safeActions: ["Перепишите код целиком, включая ноль, и запишите замеры температуры в обеих камерах."],
  professionalChecks: ["Проверку области применимости к точной модификации, соответствующего датчика и сигнала к контроллеру."],
  relatedSymptomId: "problemy-datchikov-temperatury",
  manufacturerSourceUrl: kenmoreManual,
}));

const kenmoreTemperatureCodes: readonly CodeDetails[] = [
  {
    id: "kenmore-263-7547-e09",
    brand: "Kenmore",
    code: "E09",
    applicability: kenmoreModels,
    title: "Недостаточно холода в морозильной камере",
    causes: ["Предупреждение может появиться после длительного отключения питания. Если камера не восстанавливает температуру, причину проверяют отдельно."],
    safeActions: ["Проверьте, закрыта ли дверь, и перенесите размягчённые продукты из неисправной камеры для оценки пригодности."],
    professionalChecks: ["Восстановление температуры после штатного запуска, прилегание двери и работу охлаждения."],
    relatedSymptomId: "ne-morozit",
    manufacturerSourceUrl: kenmoreManual,
  },
  {
    id: "kenmore-263-7547-e10",
    brand: "Kenmore",
    code: "E10",
    applicability: kenmoreModels,
    title: "Холодильная камера слишком тёплая",
    causes: ["Причину потепления определяют по температуре, режиму, положению двери и состоянию циркуляции воздуха."],
    safeActions: ["Освободите доступные вентиляционные отверстия, измерьте температуру и перенесите скоропортящиеся продукты при устойчивом потеплении."],
    professionalChecks: ["Герметичность камеры, распределение воздуха, датчики и команду охлаждения."],
    relatedSymptomId: "ne-ohlazhdaet-kamera",
    manufacturerSourceUrl: kenmoreManual,
  },
  {
    id: "kenmore-263-7547-e11",
    brand: "Kenmore",
    code: "E11",
    applicability: kenmoreModels,
    title: "Холодильная камера переохлаждается",
    causes: ["Возможны слишком холодная уставка, нарушение температурного регулирования или неравномерное распределение воздуха."],
    safeActions: ["Уточните уставку по инструкции и уберите напитки в закрытой стеклянной таре из зоны возможного замерзания."],
    professionalChecks: ["Фактические температуры в разных зонах, работу датчиков и исполнительных элементов."],
    relatedSymptomId: "zamorazhivaet-produkty",
    manufacturerSourceUrl: kenmoreManual,
  },
];

// Russian summaries with safe actions. The attributed CC BY 4.0 source
// retains the original table and each reference to manufacturer documentation.
export const refrigeratorErrorCodes: readonly RefrigeratorErrorCode[] = [
  ...reviewedCodes,
  ...kenmoreSensorCodes,
  ...kenmoreTemperatureCodes,
].map((entry) => ({
  ...entry,
  sourceTitle: refrigeratorErrorCodeReference.title,
  sourceUrl: refrigeratorErrorCodeReference.sourceUrl,
}));
