// Scope of each manufacturer source is explicit; checked 2026-12-30.
export type CleanerScenario={id:string;title:string;contrast:string;observation:string;diagnosis:string;sources:{title:string;url:string;appliesTo:string}[];article?:string};
export const robotExpertScenarios:CleanerScenario[]=[
  {
    "id": "robot-map",
    "title": "Карта пропала, повернулась или наложилась",
    "contrast": "После переноса, проскальзывания или застревания проблема позиционирования не обязательно означает отказ LiDAR.",
    "observation": "Сообщите, когда изменилось положение карты, переносили ли робот или базу, повторяется ли проблема в одном помещении. Сохраните скриншот карты; не сбрасывайте настройки до фиксации симптома.",
    "diagnosis": "Мастер различает механическое движение, датчики навигации и программное состояние карты. Лазер, камера и одометрия зависят от конструкции.",
    "sources": [
      {
        "title": "Dreame: потеря или наложение карты",
        "url": "https://support.dreametech.com/hc/en-us/articles/11741471996559-Robot-map-lost-or-overlapping",
        "appliesTo": "Роботы Dreame с сохранением карты"
      }
    ],
    "article": "robot-map-vs-navigation"
  },
  {
    "id": "robot-dock",
    "title": "Робот находит станцию, но не заряжается",
    "contrast": "Неудачный поиск базы отличается от ситуации, когда робот уже состыковался, но заряд не растёт.",
    "observation": "Запишите, доезжает ли робот до станции, есть ли индикация и изменяется ли уровень заряда. Не трогайте повреждённые или нагретые контакты.",
    "diagnosis": "Оценивают навигацию при парковке, контактную группу, питание станции и реакцию зарядной системы; не назначают батарею только по отсутствию заряда.",
    "sources": [
      {
        "title": "Roborock: робот не находит базу",
        "url": "https://support.roborock.com/hc/en-us/articles/360035732031-What-should-I-do-when-the-robot-cleaner-cannot-find-its-dock",
        "appliesTo": "Роботы Roborock, к которым относится справка"
      },
      {
        "title": "iRobot: контакты зарядки",
        "url": "https://homesupport.irobot.com/s/article/10530",
        "appliesTo": "Roomba Mini, 100/1000, Plus 400/500 и Max 700"
      }
    ],
    "article": "robot-dock-troubleshooting"
  },
  {
    "id": "robot-power",
    "title": "Заряд отображается, но робот рано завершает уборку",
    "contrast": "Ранний возврат при работающем моторе может быть связан с нагрузкой или доступным зарядом; остановка с ошибкой требует отдельного анализа.",
    "observation": "Сообщите режим мощности, площадь, момент остановки, начальный и конечный заряд. Не проводите повторные циклы при необычном нагреве.",
    "diagnosis": "Различают питание под нагрузкой, состояние защиты и механическое сопротивление движению; показание процентов не заменяет проверку.",
    "sources": [
      {
        "title": "US Fire Administration: безопасность аккумуляторов",
        "url": "https://www.usfa.fema.gov/prevention/home-fires/prevent-fires/batteries/",
        "appliesTo": "Общие признаки опасности литий-ионных батарей"
      },
      {
        "title": "iRobot: контакты зарядки",
        "url": "https://homesupport.irobot.com/s/article/10530",
        "appliesTo": "Roomba Mini, 100/1000, Plus 400/500 и Max 700"
      }
    ],
    "article": "robot-dock-troubleshooting"
  },
  {
    "id": "robot-air",
    "title": "Робот движется, но собирает мало мусора",
    "contrast": "Вращение колёс и щёток не доказывает нормальное всасывание. Результат зависит и от воздушного тракта.",
    "observation": "Уточните, остаётся ли мусор после прохода, выключается ли всасывание, какой режим выбран; проверяйте только доступные детали выключенного робота согласно инструкции.",
    "diagnosis": "Специалист отдельно оценивает фильтрацию, герметичность, щёточный модуль и мотор. Мойка фильтра допустима не для всех моделей.",
    "sources": [
      {
        "title": "iRobot: недостаточный воздушный поток",
        "url": "https://homesupport.irobot.com/articles/en_US/Knowledge/31106",
        "appliesTo": "Roomba i, j, Combo 10 Max"
      },
      {
        "title": "Roborock Qrevo S: руководство, устранение неполадок",
        "url": "https://support.roborock.com/hc/de/article_attachments/33699139997209#page=14",
        "appliesTo": "Qrevo S"
      }
    ]
  },
  {
    "id": "robot-empty",
    "title": "Робот убирает, но станция не выгружает мусор",
    "contrast": "Всасывание при уборке и выгрузка контейнера на базе — разные операции, со своими каналами подачи воздуха и условиями запуска.",
    "observation": "Уточните, включена ли выгрузка в приложении, происходит ли она после уборки, какой звук слышен, есть ли уведомление о мешке или крышке.",
    "diagnosis": "Оценивают состояние доступных расходников, герметичность пути между роботом и станцией, работу самой станции. Не разбирайте док и не перекрывайте блокировки.",
    "sources": [
      {
        "title": "Roborock Qrevo S: руководство, устранение неполадок",
        "url": "https://support.roborock.com/hc/de/article_attachments/33699139997209#page=14",
        "appliesTo": "Qrevo S"
      }
    ],
    "article": "robot-station-water-and-dust"
  },
  {
    "id": "robot-mop",
    "title": "Салфетки сухие, хотя станция их промывает",
    "contrast": "Станция может намочить салфетки при промывке, но это не доказывает дозирование воды роботом во время движения.",
    "observation": "Опишите, сухие ли салфетки сразу после старта или к концу прохода, какой режим влажной уборки выбран, есть ли предупреждение об уровне воды.",
    "diagnosis": "Различают наполнение внутреннего бака, подачу в процессе уборки и распознавание деталей. Не прокалывайте отверстия и не подавайте воду принудительно.",
    "sources": [
      {
        "title": "Dreame: отсутствие воды из внутреннего бака",
        "url": "https://support.dreametech.com/hc/en-us/articles/12949118430991-How-to-Troubleshoot-No-Water-Coming-Out-of-the-Inner-Water-Tank-When-Mopping",
        "appliesTo": "L10s Ultra, L10 Ultra, L20 Ultra, L30 Ultra"
      },
      {
        "title": "Roborock Qrevo S: руководство, устранение неполадок",
        "url": "https://support.roborock.com/hc/de/article_attachments/33699139997209#page=14",
        "appliesTo": "Qrevo S"
      }
    ],
    "article": "robot-station-water-and-dust"
  },
  {
    "id": "robot-tray",
    "title": "Грязная вода остаётся в промывочном поддоне",
    "contrast": "Остаточная вода в поддоне или сообщение о переполнении могут относиться к разным узлам, а не только к сливному насосу.",
    "observation": "Назовите модель станции, сообщите, пуст ли бак грязной воды и на каком этапе возникает ошибка. При наружной течи прекратите работу и безопасно обесточьте станцию.",
    "diagnosis": "Проверяются установка съёмных частей, уплотнения, путь отведения воды и индикация уровня по конструкции конкретной станции.",
    "sources": [
      {
        "title": "Ecovacs: необычное состояние поддона",
        "url": "https://help.ecovacs.com/global/support/deebot-x9-pro-omni-black/faq-detail?id=1567&product_id=134",
        "appliesTo": "DEEBOT X9 PRO OMNI"
      },
      {
        "title": "Roborock Qrevo S: руководство, устранение неполадок",
        "url": "https://support.roborock.com/hc/de/article_attachments/33699139997209#page=14",
        "appliesTo": "Qrevo S"
      }
    ],
    "article": "robot-station-water-and-dust"
  },
  {
    "id": "robot-dry",
    "title": "Салфетки остаются влажными после возвращения",
    "contrast": "Окончание уборки, промывка и сушка могут запускаться в разные моменты. Наличие сушки зависит от комплектации.",
    "observation": "Уточните, поддерживает ли станция сушку, включён ли режим, закончен ли цикл, есть ли предупреждение и менялась ли влажность помещения.",
    "diagnosis": "Специалист различает отсутствие команды, прерывание цикла и неисправность воздушного или нагревательного узла. Не вскрывайте станцию.",
    "sources": [
      {
        "title": "Roborock Qrevo S: руководство, устранение неполадок",
        "url": "https://support.roborock.com/hc/de/article_attachments/33699139997209#page=14",
        "appliesTo": "Qrevo S"
      }
    ],
    "article": "robot-station-water-and-dust"
  }
];
export const vacuumExpertScenarios:CleanerScenario[]=[
  {
    "id": "vacuum-pulse",
    "title": "Мотор пульсирует или полностью отключается",
    "contrast": "У некоторых аккумуляторных пылесосов пульсация при ограничении воздушного потока похожа на отказ двигателя.",
    "observation": "Запишите режим, индикацию и разрешённые ранее чистки. Выключите прибор, отключите питание и после остывания осмотрите только доступные каналы по инструкции.",
    "diagnosis": "Мастер различает ограничение потока, перегрузку и отказ питания или двигателя. Не устанавливает причину по длительности работы.",
    "sources": [
      {
        "title": "Dyson SV24: руководство, засоры",
        "url": "https://www.dyson.com/content/dam/dyson/maintenance/user-guides/en_US/vacuumcleaners/cordlessstickvacuums/sv24/447923-01.pdf#page=11",
        "appliesTo": "Dyson cordless SV24"
      }
    ],
    "article": "vacuum-stops-during-cleaning"
  },
  {
    "id": "vacuum-runtime",
    "title": "Сократилось время работы или нет зарядки",
    "contrast": "Режим максимальной мощности штатно расходует заряд иначе, чем обычный; постепенное снижение автономности отличается от внезапного отключения.",
    "observation": "Сообщите режим, насадку, индикацию и изменение длительности. Не заряжайте повреждённую или вздутую батарею.",
    "diagnosis": "Различают состояние аккумулятора, адаптер, защиту и нагрузку. Условия тестирования должны соответствовать модели.",
    "sources": [
      {
        "title": "Dyson: уход за аккумулятором",
        "url": "https://www.dyson.com/support/vacuum-cleaners/cordless/battery-care",
        "appliesTo": "Аккумуляторные Dyson, с учётом руководства модели"
      }
    ],
    "article": "vacuum-stops-during-cleaning"
  },
  {
    "id": "vacuum-brush",
    "title": "Щётка не вращается, но всасывание есть",
    "contrast": "Вращение валика и всасывание — разные функции. Отказ насадки не доказывает неисправность основного двигателя.",
    "observation": "На отключённом приборе визуально оцените доступную зону валика и сообщите тип насадки, трубу, режим и характер остановки. Не вращайте включённый валик вручную.",
    "diagnosis": "Специалист различает механическое заклинивание, привод щётки, связь с трубой и воздушный тракт.",
    "sources": [
      {
        "title": "Dyson: щётка не вращается",
        "url": "https://www.dyson.com/support/journey/troubleshooting/Brush-bar-not-spinning",
        "appliesTo": "Диагностика насадки по выбранной модели Dyson"
      }
    ],
    "article": "vacuum-stops-during-cleaning"
  },
  {
    "id": "vacuum-dust",
    "title": "Снизилась тяга или пыль выходит наружу",
    "contrast": "У сетевого мешкового аппарата слабая тяга может относиться к воздушному тракту; выброс пыли требует проверки фильтрации и посадки деталей.",
    "observation": "Выключите прибор и сообщите, меняли ли мешок, фильтр или насадку, где выходит пыль. Не используйте прибор без предусмотренных фильтров.",
    "diagnosis": "Различают засор, негерметичность и отказ двигателя; учитывают конструкцию мешка, циклона и фильтра.",
    "sources": [
      {
        "title": "Kärcher: вопросы по пылесосам",
        "url": "https://www.karcher.com/ie/en/services/home-and-garden-service/faqs-c1509",
        "appliesTo": "Мешковые/сетевые и экстракторы Kärcher из справки"
      }
    ]
  },
  {
    "id": "vacuum-tank",
    "title": "Пустой бак, но моющий пылесос сообщает о заполнении",
    "contrast": "У FLOOR ONE S5 полный бак грязной воды может штатно останавливать работу. Повторное предупреждение при пустой ёмкости требует отдельной проверки.",
    "observation": "Сообщите текст индикации, какой бак установлен, уровень воды и была ли предусмотренная очистка. Не отключайте датчики и не обходите защиту.",
    "diagnosis": "Мастер оценивает посадку съёмных частей, состояние канала и распознавание уровня по модели.",
    "sources": [
      {
        "title": "Tineco FLOOR ONE S5: руководство",
        "url": "https://static-ussite.tineco.com/Floor%20One%20S5%20CL2019%20Instruction%20Manual%20EU%2020220322.pdf_1ccada2c-6.pdf#page=27",
        "appliesTo": "FLOOR ONE S5 CL2019"
      }
    ],
    "article": "wet-vacuum-water-flow"
  },
  {
    "id": "vacuum-wet",
    "title": "Не подаёт чистую воду или не собирает грязную",
    "contrast": "Подача раствора и сбор воды отличаются. Не каждая модель для сухой уборки рассчитана на жидкость.",
    "observation": "Для моющей модели укажите режим, состояние обеих ёмкостей, где остаётся вода и когда началась проблема. При наружной течи прекратите работу.",
    "diagnosis": "Проверяются канал подачи, отвод жидкости, герметичность и механика насадки. Экстрактор с отдельной ёмкостью и вертикальный моющий аппарат различаются.",
    "sources": [
      {
        "title": "Kärcher: вопросы по пылесосам",
        "url": "https://www.karcher.com/ie/en/services/home-and-garden-service/faqs-c1509",
        "appliesTo": "Мешковые/сетевые и экстракторы Kärcher из справки"
      },
      {
        "title": "Tineco FLOOR ONE S5: двухбаковая система",
        "url": "https://global.tineco.com/products/floor-one-s5.html",
        "appliesTo": "FLOOR ONE S5/S5 Pro"
      }
    ],
    "article": "wet-vacuum-water-flow"
  }
];
