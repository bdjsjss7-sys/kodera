import type {Article} from '@/lib/articles';
export const electricalExpertArticles:Article[]=[
  {
    "category": "electrical",
    "slug": "elektrik-avtomat-uzo-difavtomat",
    "title": "Автомат, УЗО и дифавтомат: разные функции защиты",
    "kind": "Безопасность",
    "description": "Почему отсутствие отключения не доказывает исправность электропроводки.",
    "sections": [
      {
        "heading": "Различайте назначение",
        "text": "Обычный автомат защищает цепь от сверхтоков, УЗО отслеживает дифференциальный ток, а дифавтомат совмещает соответствующие функции. Конкретный аппарат определяют по маркировке."
      },
      {
        "heading": "Не увеличивайте номинал",
        "text": "Повторное отключение требует поиска причины. Не заменяйте аппарат более мощным, не обходите защиту и не проверяйте повторным включением."
      },
      {
        "heading": "Отсутствие отключения не равно безопасности",
        "text": "Треск, искры, запах гари или удар током требуют прекращения эксплуатации даже при включённом автомате. При дыме или пожаре покиньте опасное место и звоните 112."
      },
      {
        "heading": "После воды или ремонта",
        "text": "Внешний вид не подтверждает исправность изоляции. После затопления не восстанавливайте питание до квалифицированной проверки; результаты проверки защиты согласуйте при приёмке."
      }
    ],
    "sources": [
      {
        "title": "Schneider Electric: RCCB и RCBO",
        "url": "https://www.se.com/us/en/faqs/FA89258/",
        "sourceType": "manufacturer",
        "checkedOn": "2026-12-31",
        "appliesTo": "Различия функций УЗО и дифавтомата; не местные правила монтажа"
      },
      {
        "title": "Schneider Electric: дуговая защита",
        "url": "https://www.se.com/ie/en/faqs/FAQ000222890/",
        "sourceType": "manufacturer",
        "checkedOn": "2026-12-31",
        "appliesTo": "Назначение AFDD; без утверждения обязательности установки"
      },
      {
        "title": "Schneider Electric: инструкция защитного устройства",
        "url": "https://download.se.com/files?p_Doc_Ref=CA9UG000E#page=2",
        "sourceType": "manufacturer",
        "checkedOn": "2026-12-31",
        "appliesTo": "Только модели из документа; проверка и подключение"
      },
      {
        "title": "Schneider Electric: электрооборудование после воды",
        "url": "https://www.se.com/us/en/work/services/water-damaged-electrical-equipment/storm-response-faq/",
        "sourceType": "manufacturer",
        "checkedOn": "2026-12-31",
        "appliesTo": "Оборудование после затопления; требуется квалифицированная оценка"
      },
      {
        "title": "CDC: защита при электрических опасностях",
        "url": "https://www.cdc.gov/natural-disasters/response/what-to-do-protect-yourself-from-electrical-hazards.html",
        "sourceType": "government",
        "checkedOn": "2026-12-31",
        "appliesTo": "Общие меры при воде и поражении током, не местные номера"
      },
      {
        "title": "Госэнергогазнадзор: памятка населению",
        "url": "https://www.region.by/news/pamyatka-po-elektrobezopasnosti-dlya-naseleniya/",
        "sourceType": "government",
        "checkedOn": "2026-12-31",
        "appliesTo": "Рекомендации инспектора по бытовой электробезопасности"
      }
    ]
  },
  {
    "category": "electrical",
    "slug": "elektrik-mertsanie-i-osveshchenie",
    "title": "Мерцание света: одна лампа, диммер и несколько комнат",
    "kind": "Диагностика",
    "description": "Как отличить локальную несовместимость от возможной проблемы питания.",
    "sections": [
      {
        "heading": "Сначала область симптома",
        "text": "Отметьте, изменились ли одна лампа, группа или несколько помещений одновременно. Не включайте новые приборы ради проверки."
      },
      {
        "heading": "Совместимость света",
        "text": "Тип нагрузки и допустимый диапазон диммера определяются документацией. Мерцание только в режиме регулирования отличается от изменения света по всей квартире."
      },
      {
        "heading": "Ленты и датчики",
        "text": "Длина световой секции и характеристики питания влияют на яркость; датчик движения зависит от зоны обнаружения. Назовите модели, не меняйте соединения самостоятельно."
      },
      {
        "heading": "Когда остановиться",
        "text": "Если свет резко меняется сразу в нескольких помещениях, есть запах гари, треск или нагрев, прекратите использование. При общей сетевой проблеме сообщите в диспетчерскую."
      }
    ],
    "sources": [
      {
        "title": "Schneider Electric: защита LED-систем",
        "url": "https://blog.se.com/energy-management-energy-efficiency/2016/12/07/dont-get-zapped-protect-led-lighting-systems/",
        "sourceType": "manufacturer",
        "checkedOn": "2026-12-31",
        "appliesTo": "Примеры перенапряжений; не универсальная диагностика"
      },
      {
        "title": "Schneider Electric: светодиодные лампы с диммером",
        "url": "https://productinfo.se.com/universal_dimmer_master_secure_app/universal-dimmer-master-secure-sw-user-guide/English/BM_Dimmer_Switch_Blind_Secure_3300_DD00749796.xml/%24/UsingLEDAndESLCFLLamps-BBB1CE07",
        "sourceType": "manufacturer",
        "checkedOn": "2026-12-31",
        "appliesTo": "Модельные требования к совместимости и нагрузке"
      },
      {
        "title": "LEDVANCE: системы светодиодных лент",
        "url": "https://www.ledvance.com/00_Free_To_Use/asset-13063836_led_strip_system-assortment-ledvance-2022_03_-en-.pdf#page=74",
        "sourceType": "manufacturer",
        "checkedOn": "2026-12-31",
        "appliesTo": "Модельные ограничения длины и питания"
      },
      {
        "title": "STEINEL sensIQ S: руководство",
        "url": "https://www.steinel.de/110071488.pdf#page=10",
        "sourceType": "manufacturer",
        "checkedOn": "2026-12-31",
        "appliesTo": "Параметры зоны обнаружения и факторов среды только для моделей инструкции"
      },
      {
        "title": "Гродноэнерго: диспетчеризация нарушений",
        "url": "https://t.me/s/grodnoenergo_official/2596",
        "sourceType": "utility",
        "checkedOn": "2026-12-31",
        "appliesTo": "Контакты 144 и 115 в Гродно"
      }
    ]
  },
  {
    "category": "electrical",
    "slug": "elektrik-podklyuchenie-moshchnoy-tehniki",
    "title": "Подключение мощной техники: что согласовать до электромонтажа",
    "kind": "Подготовка",
    "description": "Паспортная мощность, состояние линии, защита, удлинители и тёплый пол.",
    "sections": [
      {
        "heading": "Паспорт и проект",
        "text": "Подготовьте точную модель, документацию и план размещения. Не выбирайте сечение и защиту только по мощности из рекламного описания."
      },
      {
        "heading": "Ограничения удлинителей",
        "text": "Количество гнёзд не значит допустимую суммарную нагрузку. Катушки и удлинители имеют модельные ограничения; повреждение, нагрев и запах гари — повод остановить использование."
      },
      {
        "heading": "Тёплые полы и отделка",
        "text": "Согласуйте совместимость нагревательной системы с покрытием и мебелью. До закрытия работ уточните документацию и результаты предусмотренных измерений."
      },
      {
        "heading": "Приёмка без экспериментов",
        "text": "Согласуйте схему, материалы, доступ и стоимость до работ. Попросите мастера зафиксировать проверку линии и защиты. Не пробуйте перегружать цепь для самостоятельного теста."
      }
    ],
    "sources": [
      {
        "title": "Brennenstuhl: нагрев кабельных катушек",
        "url": "https://www.brennenstuhl.com/en-DE/selection-of-themes/safety/why-you-should-always-unwind-a-cable-reel-completely-and-untangle-an-extension-cable-completely",
        "sourceType": "manufacturer",
        "checkedOn": "2026-12-31",
        "appliesTo": "Паспортные ограничения катушек и удлинителей"
      },
      {
        "title": "Electrical Safety First: перегрузка розеток",
        "url": "https://www.electricalsafetyfirst.org.uk/safety-advice/home-and-people/house-maintenance/overloading-sockets",
        "sourceType": "safety",
        "checkedOn": "2026-12-31",
        "appliesTo": "Общие риски удлинителей; не британские номиналы"
      },
      {
        "title": "DEVI: вопросы эксплуатации тёплых полов",
        "url": "https://www.devi.com/uk/service-and-support/frequently-asked-questions",
        "sourceType": "manufacturer",
        "checkedOn": "2026-12-31",
        "appliesTo": "Электрический тёплый пол, покрытие и теплоотвод"
      },
      {
        "title": "Schneider Electric: RCCB и RCBO",
        "url": "https://www.se.com/us/en/faqs/FA89258/",
        "sourceType": "manufacturer",
        "checkedOn": "2026-12-31",
        "appliesTo": "Различия функций УЗО и дифавтомата; не местные правила монтажа"
      },
      {
        "title": "Госэнергогазнадзор: памятка населению",
        "url": "https://www.region.by/news/pamyatka-po-elektrobezopasnosti-dlya-naseleniya/",
        "sourceType": "government",
        "checkedOn": "2026-12-31",
        "appliesTo": "Рекомендации инспектора по бытовой электробезопасности"
      }
    ]
  }
];
