export const electricalExpertScenarios=[
  {
    "id": "el-arc-no-trip",
    "title": "Автомат не отключился, но слышен треск или пахнет гарью",
    "contrast": "Отсутствие срабатывания защиты не подтверждает безопасность. Некоторые дуговые дефекты могут не обнаруживаться обычным автоматом.",
    "observation": "Не приближайтесь к источнику треска, прекратите использование линии. Если есть дым или огонь, покиньте опасное место и звоните 112.",
    "diagnosis": "Квалифицированный специалист проверяет повреждения, соединения и назначение аппаратов защиты при безопасно снятом напряжении.",
    "sources": [
      {
        "title": "Schneider Electric: дуговая защита",
        "url": "https://www.se.com/ie/en/faqs/FAQ000222890/",
        "sourceType": "manufacturer",
        "checkedOn": "2026-12-31",
        "appliesTo": "Назначение AFDD; без утверждения обязательности установки"
      },
      {
        "title": "Госэнергогазнадзор: памятка населению",
        "url": "https://www.region.by/news/pamyatka-po-elektrobezopasnosti-dlya-naseleniya/",
        "sourceType": "government",
        "checkedOn": "2026-12-31",
        "appliesTo": "Рекомендации инспектора по бытовой электробезопасности"
      }
    ],
    "article": "elektrik-avtomat-uzo-difavtomat"
  },
  {
    "id": "el-rcd-test",
    "title": "УЗО не сработало при ранее выполненном штатном тесте",
    "contrast": "УЗО отслеживает дифференциальный ток; аппарат с функцией защиты от перегрузки отличается по назначению. Неудачный тест нельзя считать штатным состоянием.",
    "observation": "Сообщите модель с видимой внешней маркировки и уже наблюдавшийся результат. Не повторяйте испытание, не вскрывайте щит и не обходите защиту.",
    "diagnosis": "Специалист проверяет тип, состояние аппарата и правильность его подключения предусмотренными измерениями.",
    "sources": [
      {
        "title": "Schneider Electric: RCCB и RCBO",
        "url": "https://www.se.com/us/en/faqs/FA89258/",
        "sourceType": "manufacturer",
        "checkedOn": "2026-12-31",
        "appliesTo": "Различия функций УЗО и дифавтомата; не местные правила монтажа"
      },
      {
        "title": "Schneider Electric: инструкция защитного устройства",
        "url": "https://download.se.com/files?p_Doc_Ref=CA9UG000E#page=2",
        "sourceType": "manufacturer",
        "checkedOn": "2026-12-31",
        "appliesTo": "Только модели из документа; проверка и подключение"
      }
    ],
    "article": "elektrik-avtomat-uzo-difavtomat"
  },
  {
    "id": "el-reel",
    "title": "Питание пропало только на удлинителе или катушке",
    "contrast": "Ограничения нагрузки зависят от маркировки, условий и конструкции удлинителя. Нельзя считать его пригодным для мощной техники по числу розеток.",
    "observation": "Назовите приборы и маркировку удлинителя. При нагреве или повреждении прекратите использование, не сбрасывайте защиту для проверки.",
    "diagnosis": "Оценивают состояние удлинителя, нагрузки и соответствие питающей линии требованиям прибора.",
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
      }
    ],
    "article": "elektrik-podklyuchenie-moshchnoy-tehniki"
  },
  {
    "id": "el-water",
    "title": "Розетки и стена были залиты водой, затем высохли",
    "contrast": "Внешнее высыхание не подтверждает состояние изоляции и контактов. Вода рядом с электричеством опасна.",
    "observation": "Не входите в мокрую зону и не трогайте щит либо приборы, не восстанавливайте питание до проверки. При непосредственной опасности звоните 112.",
    "diagnosis": "Электрик оценивает повреждённое оборудование, состояние изоляции и возможность его дальнейшего использования.",
    "sources": [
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
      }
    ],
    "article": "elektrik-avtomat-uzo-difavtomat"
  },
  {
    "id": "el-voltage-wide",
    "title": "Свет неожиданно стал ярче или тусклее в нескольких комнатах",
    "contrast": "Одновременное изменение нескольких независимых источников отличается от дефекта одной лампы. Возможны нарушения напряжения или общего соединения.",
    "observation": "Запишите уже наблюдавшиеся помещения и время. Не испытывайте другие приборы. При общей проблеме дома сообщите обслуживающей организации; сетевой диспетчер — 144.",
    "diagnosis": "Специалист сопоставляет состояние ввода, питающей сети и соединений, не устанавливая причину по яркости света.",
    "sources": [
      {
        "title": "Schneider Electric: защита LED-систем",
        "url": "https://blog.se.com/energy-management-energy-efficiency/2016/12/07/dont-get-zapped-protect-led-lighting-systems/",
        "sourceType": "manufacturer",
        "checkedOn": "2026-12-31",
        "appliesTo": "Примеры перенапряжений; не универсальная диагностика"
      },
      {
        "title": "Гродноэнерго: диспетчеризация нарушений",
        "url": "https://t.me/s/grodnoenergo_official/2596",
        "sourceType": "utility",
        "checkedOn": "2026-12-31",
        "appliesTo": "Контакты 144 и 115 в Гродно"
      }
    ],
    "article": "elektrik-mertsanie-i-osveshchenie"
  },
  {
    "id": "el-strip",
    "title": "Светодиодная лента тускнеет к дальнему концу",
    "contrast": "У лент допустимая длина секции, способ питания и падение напряжения зависят от модели. Тусклый конец не доказывает неисправность источника питания.",
    "observation": "Сообщите модель драйвера и ленты, приблизительную длину и расположение потери яркости без вскрытия.",
    "diagnosis": "Оценивают допустимые параметры секции, источник питания и соединения, учитывают теплоотвод.",
    "sources": [
      {
        "title": "LEDVANCE: системы светодиодных лент",
        "url": "https://www.ledvance.com/00_Free_To_Use/asset-13063836_led_strip_system-assortment-ledvance-2022_03_-en-.pdf#page=74",
        "sourceType": "manufacturer",
        "checkedOn": "2026-12-31",
        "appliesTo": "Модельные ограничения длины и питания"
      },
      {
        "title": "Schneider Electric: светодиодные лампы с диммером",
        "url": "https://productinfo.se.com/universal_dimmer_master_secure_app/universal-dimmer-master-secure-sw-user-guide/English/BM_Dimmer_Switch_Blind_Secure_3300_DD00749796.xml/%24/UsingLEDAndESLCFLLamps-BBB1CE07",
        "sourceType": "manufacturer",
        "checkedOn": "2026-12-31",
        "appliesTo": "Модельные требования к совместимости и нагрузке"
      }
    ],
    "article": "elektrik-mertsanie-i-osveshchenie"
  },
  {
    "id": "el-floor-cover",
    "title": "Тёплый пол изменил нагрев после смены покрытия или мебели",
    "contrast": "Тепловой режим зависит от покрытия и условий теплоотвода. Локальный перегрев нельзя исправлять увеличением заданной температуры.",
    "observation": "Запишите тип покрытия, где изменился нагрев и показания терморегулятора. При перегреве прекратите эксплуатацию.",
    "diagnosis": "Специалист сверяет требования системы, состояние датчика, управления и нагревательной секции.",
    "sources": [
      {
        "title": "DEVI: вопросы эксплуатации тёплых полов",
        "url": "https://www.devi.com/uk/service-and-support/frequently-asked-questions",
        "sourceType": "manufacturer",
        "checkedOn": "2026-12-31",
        "appliesTo": "Электрический тёплый пол, покрытие и теплоотвод"
      }
    ],
    "article": "elektrik-podklyuchenie-moshchnoy-tehniki"
  },
  {
    "id": "el-motion",
    "title": "Датчик движения включает свет без явного движения или не гасит",
    "contrast": "Зону обнаружения и время работы определяют модель и условия среды; окружающее движение, погода или освещённость могут влиять на результат.",
    "observation": "Укажите модель, помещение и обстоятельства уже наблюдавшихся включений. Не перемещайте датчик на высоте и не разбирайте его.",
    "diagnosis": "Сопоставляют зону обнаружения, настройки, совместимость светильников и схему подключения.",
    "sources": [
      {
        "title": "STEINEL sensIQ S: руководство",
        "url": "https://www.steinel.de/110071488.pdf#page=10",
        "sourceType": "manufacturer",
        "checkedOn": "2026-12-31",
        "appliesTo": "Параметры зоны обнаружения и факторов среды только для моделей инструкции"
      }
    ],
    "article": "elektrik-mertsanie-i-osveshchenie"
  }
];
