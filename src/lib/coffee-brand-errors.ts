export const coffeeBrandErrors = [
  {
    "brand": "De’Longhi",
    "models": "Eletta Plus / PrimaDonna Class",
    "source": "https://support.delonghi.com/en/eletta-plus/I-see-a-displayed-message-on-my-machine-a4ec",
    "entries": [
      {
        "code": "GENERAL ALARM",
        "meaning": "Общая авария; возможны загрязнение внутреннего пространства или неисправность узла.",
        "action": "Очистить доступные части по инструкции; при повторении нужна диагностика."
      },
      {
        "code": "FILL TANK",
        "meaning": "Нет воды или бак не распознан.",
        "action": "Наполнить и правильно установить бак; проверить датчик при повторении."
      },
      {
        "code": "INSERT INFUSER ASSEMBLY",
        "meaning": "Заварочный блок отсутствует или не установлен.",
        "action": "Установить блок по инструкции, не прикладывая силу."
      },
      {
        "code": "ADD PRE-GROUND COFFEE",
        "meaning": "Не обнаружена порция молотого кофе в выбранном режиме.",
        "action": "Проверить выбранный режим и дозу."
      }
    ]
  },
  {
    "brand": "Philips",
    "models": "Автоматические модели с цифровыми кодами",
    "source": "https://dev.usa.philips.com/c-t/XC000004106/i-see-an-error-code-on-my-philips-espresso-machine",
    "entries": [
      {
        "code": "E01",
        "meaning": "Затруднена работа кофемолки или забит канал кофе.",
        "action": "Очистить доступный канал по инструкции; мастер проверит привод и жернова."
      },
      {
        "code": "E03",
        "meaning": "Заварочный блок загрязнён или движется с сопротивлением.",
        "action": "Промыть съёмный блок и обслужить по инструкции."
      },
      {
        "code": "E04",
        "meaning": "Заварочный блок не установлен в правильное положение.",
        "action": "Проверить установку без усилия; при повторении проверить привод."
      },
      {
        "code": "E05",
        "meaning": "Нарушение циркуляции воды.",
        "action": "Проверить бак и фильтр, выполнить заполнение контура по инструкции."
      },
      {
        "code": "E11 / E19",
        "meaning": "Температурные условия могут мешать запуску.",
        "action": "Дать прибору естественно достичь комнатной температуры; при повторении обратиться в сервис."
      },
      {
        "code": "E14",
        "meaning": "Перегрев машины.",
        "action": "Выключить и дать остыть; при повторении проверить систему нагрева."
      }
    ]
  },
  {
    "brand": "Saeco",
    "models": "Модели с кодами Philips/Saeco",
    "source": "https://acc.usa.philips.com/c-e/ho/coffee/coffee-care-saeco/troubleshooting.html",
    "entries": [
      {
        "code": "01",
        "meaning": "Проблема подачи молотого кофе.",
        "action": "Проверить доступный канал кофе."
      },
      {
        "code": "03 / 04",
        "meaning": "Проблема заварочного механизма.",
        "action": "Проверить чистоту и установку съёмного блока."
      },
      {
        "code": "05",
        "meaning": "Нарушение подачи воды.",
        "action": "Проверить бак и фильтр, заполнить контур по инструкции."
      },
      {
        "code": "14",
        "meaning": "Перегрев.",
        "action": "Дать прибору остыть; повторение требует диагностики."
      }
    ]
  },
  {
    "brand": "Bosch",
    "models": "VeroCafe TES50621RW",
    "source": "https://www.manualsdir.com/manuals/345458/bosch-tes50621rw-verocafe-lattepro-machine-caf-expresso-automatique-titanium.html?page=22",
    "entries": [
      {
        "code": "Clean brewing unit",
        "meaning": "Требуется проверка заварочного блока.",
        "action": "Очистить съёмный блок по руководству."
      },
      {
        "code": "Error call hotline",
        "meaning": "Общая неисправность, точный узел не определён.",
        "action": "Записать сообщение и E-Nr, обратиться за диагностикой."
      }
    ]
  },
  {
    "brand": "Siemens",
    "models": "EQ.500 / EQ.6 plus",
    "source": "https://www.siemens-home.bsh-group.com/ae/customer-service/support/troubleshooting/coffee-machines/eq-500/display-messages",
    "entries": [
      {
        "code": "Please refill water tank",
        "meaning": "Бак пуст или вода не распознана.",
        "action": "Проверить бак, посадку и доступные элементы по руководству."
      },
      {
        "code": "Please clean brewing unit",
        "meaning": "Необходима очистка или корректная установка блока.",
        "action": "Промыть и установить блок, закрыть дверцу."
      }
    ]
  },
  {
    "brand": "Jura",
    "models": "Серии с дисплеем; уточнить модель",
    "source": "https://be.jura.com/fr/support/tutorials",
    "entries": [
      {
        "code": "Error 2",
        "meaning": "Ошибка запуска; требуется сверка с руководством конкретной серии.",
        "action": "Записать код и условия появления, не разбирать прибор."
      },
      {
        "code": "Контейнер или бак не распознан",
        "meaning": "Сообщение может относиться к установке ёмкости.",
        "action": "Проверить посадку и чистоту доступных деталей."
      }
    ]
  },
  {
    "brand": "Nivona",
    "models": "CafeRomatica 930",
    "source": "https://www.manualslib.com/guide/3109552/nivona-caferomatica-930-coffee-espresso-machine-manual.html",
    "entries": [
      {
        "code": "Error 8",
        "meaning": "Привод не может правильно позиционировать заварочный блок.",
        "action": "Выключить прибор, следовать руководству; при повторении проверить механизм."
      }
    ]
  },
  {
    "brand": "Krups",
    "models": "Essential EA816031",
    "source": "https://www.krups.co.uk/instructions-for-use/csp/8000035408",
    "entries": [
      {
        "code": "Предупреждение об очистке",
        "meaning": "Требуется программа обслуживания.",
        "action": "Запустить предусмотренную очистку."
      },
      {
        "code": "Кофе недостаточно горячий",
        "meaning": "Возможны настройки температуры или холодная чашка.",
        "action": "Проверить настройки и прогреть чашку; при повторении диагностика нагрева."
      }
    ]
  },
  {
    "brand": "Melitta",
    "models": "Barista",
    "source": "https://melitta.freshdesk.com/en/support/solutions/articles/7000099154-barista-the-display-shows-system-error-8-",
    "entries": [
      {
        "code": "System error 8",
        "meaning": "Неисправность, связанная с работой заварочного механизма.",
        "action": "Следовать процедуре производителя; не извлекать блок силой."
      }
    ]
  },
  {
    "brand": "Polaris",
    "models": "PACM 2055AC / 2056AC",
    "source": "https://polaris.ru/catalog/kofemashiny/polaris-pacm-2055ac/",
    "entries": [
      {
        "code": "Сообщение на дисплее",
        "meaning": "Расшифровка зависит от модели PACM; универсальный цифровой код не подтверждён.",
        "action": "Сверить инструкцию модели, проверить бак и контейнеры, сообщить точный текст мастеру."
      }
    ]
  },
  {
    "brand": "Miele",
    "models": "CM / CVA",
    "source": "https://www.mieleusa.com/support/customer-assistance/coffee-1318/display_messages_and_light_indicators",
    "entries": [
      {
        "code": "F73",
        "meaning": "Нарушение позиционирования заварочного блока.",
        "action": "Следовать инструкции именно для настольной или встраиваемой модели."
      },
      {
        "code": "F10",
        "meaning": "Неисправность, связанная с подачей воды.",
        "action": "Проверить доступный бак и фильтр; при повторении диагностика."
      },
      {
        "code": "Check brew unit",
        "meaning": "Требуется проверка заварочного блока.",
        "action": "Проверить установку и чистоту согласно инструкции."
      }
    ]
  },
  {
    "brand": "Gaggia",
    "models": "Babila",
    "source": "https://www.gaggia-na.com/pages/babila-error-codes",
    "entries": [
      {
        "code": "01",
        "meaning": "Кофемолка заблокирована или отсутствует обратная связь.",
        "action": "Проверить доступный канал; мастер диагностирует привод."
      },
      {
        "code": "03",
        "meaning": "Заварочный блок не возвращается в исходное положение.",
        "action": "Не прикладывать силу; требуется проверка механизма."
      },
      {
        "code": "05",
        "meaning": "Не определяется циркуляция воды.",
        "action": "Проверить бак; мастер проверит расходомер и тракт."
      },
      {
        "code": "10",
        "meaning": "Короткое замыкание цепи датчика температуры кофе.",
        "action": "Прекратить использование и передать на диагностику."
      }
    ]
  },
  {
    "brand": "Nespresso",
    "models": "Vertuo Plus / Next",
    "source": "https://www.nespresso.com/us/en/machine-assistance/vertuo-plus",
    "entries": [
      {
        "code": "Мигает красный или оранжевый индикатор",
        "meaning": "Значение определяется последовательностью миганий и моделью.",
        "action": "Записать последовательность, сверить руководство, проверить закрытие головки и капсулу."
      },
      {
        "code": "Не запускает приготовление",
        "meaning": "Возможна неправильная установка капсулы или состояние блокировки.",
        "action": "Проверить установку и закрытие согласно инструкции."
      }
    ]
  },
  {
    "brand": "Smeg",
    "models": "BCC01 / BCC02",
    "source": "https://device.report/m/32ad44c4ab5b63efdb2b6ad827f6b2077e5e1fe5254baf3d5439afff00caf68c",
    "entries": [
      {
        "code": "Индикатор зёрен",
        "meaning": "Недостаточно зёрен.",
        "action": "Пополнить бункер."
      },
      {
        "code": "Мигает индикатор заварочного блока",
        "meaning": "Дверца открыта или блок установлен неправильно.",
        "action": "Проверить установку блока и закрытие дверцы."
      }
    ]
  },
  {
    "brand": "Ariete",
    "models": "Рожковые и автоматические модели",
    "source": "https://www.ariete.net/",
    "entries": [
      {
        "code": "Не идёт кофе / не образуется пар",
        "meaning": "Общие диагностические симптомы, не подтверждённые коды.",
        "action": "Проверить заполнение бака, режим и чистоту доступного фильтра; для точной диагностики нужна модель."
      }
    ]
  },
  {
    "brand": "Bork",
    "models": "C807",
    "source": "https://st.bork.ru/components/product/kitchen/for-coffee/c807/property/instruktsiya.pdf",
    "entries": [
      {
        "code": "Пар выходит из заварочного блока",
        "meaning": "Ненормальная работа парового контура.",
        "action": "Выключить прибор и обратиться за диагностикой при повторении."
      },
      {
        "code": "Включена, но не работает",
        "meaning": "Причина требует проверки конкретной модели.",
        "action": "Выключить прибор и сверить руководство."
      }
    ]
  },
  {
    "brand": "Redmond",
    "models": "RCM / CM",
    "source": "https://redmond.company/products/kofemashiny/kofemashina-redmond-cm710/",
    "entries": [
      {
        "code": "Не включается / слабый напиток",
        "meaning": "Общие симптомы, не универсальные цифровые коды.",
        "action": "Проверить питание и выбранную дозировку, не вскрывая корпус."
      }
    ]
  },
  {
    "brand": "Electrolux",
    "models": "Встраиваемые модели",
    "source": "https://support.electrolux.fr/support-articles/article/le-message-alarme-generale-saffiche-sur-lecran-de-ma-machine-a-cafe-integree",
    "entries": [
      {
        "code": "GENERAL ALARM",
        "meaning": "Возможны сильные загрязнения внутренних доступных частей.",
        "action": "Очистить согласно руководству; при повторении нужна диагностика."
      }
    ]
  },
  {
    "brand": "Tchibo",
    "models": "Esperto / Office; уточнить серию",
    "source": "https://www.tchibo.de/c/service?question=89481",
    "entries": [
      {
        "code": "Bohnenmangel",
        "meaning": "Сообщение о недостатке зёрен.",
        "action": "Проверить наличие зёрен и повторение сообщения после помола."
      },
      {
        "code": "Heizzeit überschritten",
        "meaning": "Превышено время нагрева.",
        "action": "Остановить использование при повторении, проверить нагрев в сервисе."
      }
    ]
  },
  {
    "brand": "Kenwood",
    "models": "Рожковые и капельные модели",
    "source": "https://www.kenwoodworld.com/en-gb/manuals/c/coffee-makers",
    "entries": [
      {
        "code": "Не нагревает / не подаёт воду",
        "meaning": "Общие симптомы; код зависит от модели.",
        "action": "Сверить руководство, проверить бак и доступные части, при повторении обратиться к мастеру."
      }
    ]
  },
  {
    "brand": "Kaffit",
    "models": "Nizza / A5 / E-серия",
    "source": "https://www.kaffit.ru/faq/?faq_id=2251",
    "entries": [
      {
        "code": "Добавь воды",
        "meaning": "Бак пуст либо подача воды не распознаётся.",
        "action": "Проверить источник воды и установку ёмкости согласно модели."
      },
      {
        "code": "Сообщение об ошибке",
        "meaning": "У бытовых и коммерческих серий различаются сообщения и коды.",
        "action": "Записать модель и полный текст ошибки; не переносить коды между сериями."
      }
    ]
  }
];
