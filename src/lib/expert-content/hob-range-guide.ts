export const inductionExpertScenarios=[
  {
    "id": "hob-power",
    "title": "Две зоны делят мощность или одна действительно перестала работать",
    "contrast": "На отдельных индукционных панелях автоматика ограничивает суммарную мощность связанных зон. Чередование двух значений на дисплее может быть штатным. Постоянная потеря зоны при привычных условиях — другой признак.",
    "observation": "Назовите модель, два номера зон, показанные значения и режимы уже наблюдавшейся ситуации.",
    "diagnosis": "Специалист сопоставляет алгоритм распределения мощности с конфигурацией панели, состоянием силовых и управляющих цепей.",
    "sources": [
      {
        "title": "Electrolux: распределение мощности между зонами",
        "url": "https://support.electrolux.co.uk/support-articles/article/hob-display-flashes-between-two-figures-stuck-on-simmer-unable-to-use-all-zones-at-the-same-time",
        "appliesTo": "Индукционные панели Electrolux с ограничением совместной мощности."
      }
    ],
    "article": "hob-power-sharing"
  },
  {
    "id": "hob-noise",
    "title": "Гул посуды или новый необычный шум",
    "contrast": "Гудение, щелчки и свист могут зависеть от материала посуды, уровня мощности и зоны. Необычный резкий звук с ухудшением работы или перегревом требует проверки.",
    "observation": "Сообщите, с какой посудой и на каких настройках слышался звук. При гари, трещине или искрении не включайте прибор.",
    "diagnosis": "Различаем вклад посуды, механические звуки вентилятора и поведение силового модуля; точная оценка по модели.",
    "sources": [
      {
        "title": "Electrolux: звуки индукционной панели",
        "url": "https://support.electrolux.co.uk/support-articles/article/induction-hob-emits-an-unusual-sound?locale=en-GB",
        "appliesTo": "Индукционные панели Electrolux; звук зависит от посуды, режима и модели."
      }
    ],
    "article": "hob-auto-stop-noise"
  }
];
export const radiantExpertScenarios=[
  {
    "id": "hob-cycling",
    "title": "Стеклокерамика периодически краснеет или нагрев не управляется",
    "contrast": "Радиантный нагреватель может включаться и выключаться по предусмотренному алгоритму, даже при высокой настройке. Неконтролируемый нагрев или невозможность выключения не являются штатной цикличностью.",
    "observation": "Назовите тип поверхности и реакцию регулятора, не проверяйте температуру касанием. При неконтролируемом нагреве прекратите эксплуатацию.",
    "diagnosis": "Специалист различает регулирование, температурные ограничения и отказ управляющего контура.",
    "sources": [
      {
        "title": "Whirlpool: циклическая работа электрических зон",
        "url": "https://producthelp.whirlpool.com/Cooking/Wall_Ovens_and_Ranges/Product_Info/Oven_Product_Assistance/Cooktop_Element%28s%29_Cycle_Off_and_On",
        "appliesTo": "Радиантные электрические зоны Whirlpool (рынок США); не индукция."
      },
      {
        "title": "Bosch: руководство NEM, лучистый нагрев",
        "url": "https://media3.bosch-home.com/Documents/5060003492_A.pdf#page=7",
        "appliesTo": "Модели Bosch NEM, описанные в руководстве."
      }
    ],
    "article": "hob-radiant-cycling"
  },
  {
    "id": "hob-touch",
    "title": "Краткий сигнал сенсора или повторное выключение без понятной причины",
    "contrast": "Влага или предмет на сенсорной панели, ограничение времени и защитные функции могут влиять на управление. Повторяемый отказ после штатных условий требует диагностики.",
    "observation": "Зафиксируйте сообщение дисплея, состояние панели и обстоятельства сбоя. Не удерживайте и не обходите защиту.",
    "diagnosis": "Проверяем условия принятия команд, температурный контроль и работу интерфейса по схеме модели.",
    "sources": [
      {
        "title": "Electrolux: сенсорная панель подаёт сигнал и выключается",
        "url": "https://support.electrolux.co.uk/support-articles/article/touch-control-induction-or-ceramic-hob-beeps-and-then-switches-off",
        "appliesTo": "Сенсорные индукционные и стеклокерамические панели Electrolux."
      }
    ],
    "article": "hob-auto-stop-noise"
  }
];
export const hobCommonScenarios=[
  {
    "id": "hob-clock",
    "title": "Панель не реагирует после перебоя питания или не включается постоянно",
    "contrast": "Отдельные модели могут требовать штатного восстановления настройки. Повторяющийся отказ после нормального питания требует проверки.",
    "observation": "Сообщите точную индикацию и обстоятельства; не сбрасывайте сработавший автомат повторным запуском.",
    "diagnosis": "Различаем настройку, электропитание и электронное управление, учитывая способ монтажа.",
    "sources": [
      {
        "title": "Electrolux: прибор не включается",
        "url": "https://support.electrolux.co.uk/support-articles/article/my-hob-does-not-turn-on-ignite-light?locale=en-GB",
        "appliesTo": "Панели и плиты Electrolux; условия запуска по модели."
      },
      {
        "title": "Electrolux: защитное отключение",
        "url": "https://support.electrolux.co.uk/support-articles/article/oven-blows-trips-fuses?locale=en-GB",
        "appliesTo": "Электрические плиты и духовки Electrolux."
      }
    ],
    "article": "hob-auto-stop-noise"
  },
  {
    "id": "hob-group",
    "title": "Одна зона не работает или пропала целая группа",
    "contrast": "Локальный дефект зоны и общий сбой нескольких зон могут иметь разные причины. Для индукционных панелей дополнительно учитывают ограничения совместной мощности.",
    "observation": "Назовите номера зон, код и состояние остальных зон; не повторяйте опасный симптом.",
    "diagnosis": "Проверку цепей питания и управления выполняет специалист, с учётом устройства конкретной панели.",
    "sources": [
      {
        "title": "Electrolux: распределение мощности между зонами",
        "url": "https://support.electrolux.co.uk/support-articles/article/hob-display-flashes-between-two-figures-stuck-on-simmer-unable-to-use-all-zones-at-the-same-time",
        "appliesTo": "Индукционные панели Electrolux с ограничением совместной мощности."
      },
      {
        "title": "Electrolux: прибор не включается",
        "url": "https://support.electrolux.co.uk/support-articles/article/my-hob-does-not-turn-on-ignite-light?locale=en-GB",
        "appliesTo": "Панели и плиты Electrolux; условия запуска по модели."
      }
    ],
    "article": "hob-power-sharing"
  }
];
export const rangeExpertScenarios=[
  {
    "id": "range-clock",
    "title": "После отключения света не работает духовка, но конфорки доступны",
    "contrast": "В комбинированном электрическом приборе функции управления духовкой могут зависеть от часов. Это не доказывает отказ нагревательных элементов.",
    "observation": "Запишите индикацию, какие функции остались доступными, и момент перебоя. Настройки — только штатно по инструкции.",
    "diagnosis": "Оцениваем условия разрешения нагрева духовки и локальные цепи управления, а не исправные конфорки.",
    "sources": [
      {
        "title": "Electrolux: прибор не включается",
        "url": "https://support.electrolux.co.uk/support-articles/article/my-hob-does-not-turn-on-ignite-light?locale=en-GB",
        "appliesTo": "Панели и плиты Electrolux; условия запуска по модели."
      }
    ],
    "article": "range-clock-controls"
  },
  {
    "id": "range-zones",
    "title": "Не работает одна конфорка или погасла группа",
    "contrast": "Различайте локальное изменение зоны и отказ нескольких функций одновременно; на индукционных моделях учитывается ограничение общей мощности.",
    "observation": "Назовите тип плиты, номера зон, какие функции духовки работали, показания дисплея. При опасных признаках не включайте.",
    "diagnosis": "Специалист проверяет общие условия питания и отдельные цепи зон, исходя из конструкции.",
    "sources": [
      {
        "title": "Electrolux: распределение мощности между зонами",
        "url": "https://support.electrolux.co.uk/support-articles/article/hob-display-flashes-between-two-figures-stuck-on-simmer-unable-to-use-all-zones-at-the-same-time",
        "appliesTo": "Индукционные панели Electrolux с ограничением совместной мощности."
      },
      {
        "title": "Electrolux: прибор не включается",
        "url": "https://support.electrolux.co.uk/support-articles/article/my-hob-does-not-turn-on-ignite-light?locale=en-GB",
        "appliesTo": "Панели и плиты Electrolux; условия запуска по модели."
      }
    ],
    "article": "range-clock-controls"
  },
  {
    "id": "range-radiant",
    "title": "Конфорка циклически светится или не выключается",
    "contrast": "У радиантных нагревателей предусмотрено периодическое включение и отключение. Если нагрев не реагирует на выключение, это иной и потенциально опасный симптом.",
    "observation": "Не касайтесь стекла или нагревателей. Сообщите положение регулятора и уже наблюдавшийся результат; безопасно отключите питание при невозможности выключить.",
    "diagnosis": "Различаем нормальный алгоритм нагрева и отказ управления; проверяем соответствующие цепи.",
    "sources": [
      {
        "title": "Whirlpool: циклическая работа электрических зон",
        "url": "https://producthelp.whirlpool.com/Cooking/Wall_Ovens_and_Ranges/Product_Info/Oven_Product_Assistance/Cooktop_Element%28s%29_Cycle_Off_and_On",
        "appliesTo": "Радиантные электрические зоны Whirlpool (рынок США); не индукция."
      },
      {
        "title": "Bosch: руководство NEM, лучистый нагрев",
        "url": "https://media3.bosch-home.com/Documents/5060003492_A.pdf#page=7",
        "appliesTo": "Модели Bosch NEM, описанные в руководстве."
      }
    ],
    "article": "range-radiant-vs-fault"
  },
  {
    "id": "range-fan",
    "title": "Вентилятор после выключения духовки или необычный шум в режиме конвекции",
    "contrast": "Охлаждение корпуса и конвекция внутри духовки — разные функции, даже если слышится похожий шум.",
    "observation": "Укажите момент появления звука и прекращается ли он после полного остывания. Не перекрывайте выходные отверстия.",
    "diagnosis": "Сопоставляем тип вентилятора, программу, температурный контроль и признаки механического износа.",
    "sources": [
      {
        "title": "Electrolux: вентилятор охлаждения духовки",
        "url": "https://support.electrolux.co.uk/support-articles/article/oven-cooling-fan-runs-all-the-time",
        "appliesTo": "Духовки и отдельно стоящие плиты Electrolux."
      }
    ],
    "article": "range-cooling-vs-convection"
  },
  {
    "id": "range-trip",
    "title": "Автомат срабатывает на конфорке, в духовке или без нагрева",
    "contrast": "Момент защитного отключения указывает на направление проверки, но не устанавливает неисправную деталь.",
    "observation": "Сообщите ранее наблюдавшийся режим и момент отключения; не воспроизводите его.",
    "diagnosis": "Электрическую безопасность, установку и соответствующую цепь проверяет специалист.",
    "sources": [
      {
        "title": "Electrolux: защитное отключение",
        "url": "https://support.electrolux.co.uk/support-articles/article/oven-blows-trips-fuses?locale=en-GB",
        "appliesTo": "Электрические плиты и духовки Electrolux."
      }
    ],
    "article": "range-clock-controls"
  }
];
