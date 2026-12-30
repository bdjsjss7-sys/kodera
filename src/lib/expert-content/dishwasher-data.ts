export const dishwasherExpertScenarios=[
  {
    "id": "dishwasher-start",
    "title": "Ожидание запуска или отсутствие набора воды",
    "contrast": "Светящийся дисплей не гарантирует начало программы: возможны отсрочка, незакрытая дверь или отсутствие разрешения на заполнение.",
    "observation": "Укажите выбранную программу, индикацию и звуки уже состоявшейся попытки. Не обходите замок.",
    "diagnosis": "Разделяем условия запуска, поступление воды, сигнал уровня и управление клапаном.",
    "sources": [
      {
        "title": "Electrolux: запуск программы",
        "url": "https://support.electrolux.co.uk/support-articles/article/dishwasher-does-not-will-not-start-but-the-power-is-on?locale=en-GB",
        "appliesTo": "Встраиваемые и отдельностоящие Electrolux; настройки зависят от модели."
      },
      {
        "title": "Bosch: отсутствие набора воды",
        "url": "https://www.bosch-home.com/us/owner-support/get-support/support-selfhelp-dishwasher-not-drawing-water",
        "appliesTo": "Посудомоечные Bosch (рынок США); требования к установке по местной инструкции."
      }
    ],
    "article": "dishwasher-cycle-stages"
  },
  {
    "id": "dishwasher-pump",
    "title": "Короткий слив или непрерывная работа помпы",
    "contrast": "Слив может быть штатным, например при отмене программы. Непрерывное гудение без перехода к мойке требует исключить срабатывание защиты.",
    "observation": "Сообщите, когда началось гудение, была ли вода у цоколя и какой код. При подозрении на протечку остановите эксплуатацию, не наклоняйте машину.",
    "diagnosis": "Проверяем наличие воды в поддоне и источник, сигналы уровня и защиты, слив и управление.",
    "sources": [
      {
        "title": "Electrolux: запуск программы",
        "url": "https://support.electrolux.co.uk/support-articles/article/dishwasher-does-not-will-not-start-but-the-power-is-on?locale=en-GB",
        "appliesTo": "Встраиваемые и отдельностоящие Electrolux; настройки зависят от модели."
      },
      {
        "title": "Electrolux: i30 и защита от протечки",
        "url": "https://support.electrolux.co.uk/support-articles/article/dishwasher-displays-error-code-i30?locale=en-GB",
        "appliesTo": "Electrolux с индикацией i30; код не универсален."
      }
    ],
    "article": "dishwasher-water-remains-returns"
  },
  {
    "id": "dishwasher-racks",
    "title": "Плохо моется одна корзина или вся загрузка",
    "contrast": "Результат только на одном уровне может зависеть от препятствия струям, размещения посуды и распределения воды. Общий плохой результат требует более широкой проверки.",
    "observation": "Отметьте проблемную корзину, положение крупных предметов и предыдущий результат.",
    "diagnosis": "Различаем подачу воды к уровням, состояние разбрызгивателей, циркуляцию и нагрев; учитываем переключение зон при наличии.",
    "sources": [
      {
        "title": "Electrolux: неудовлетворительная мойка",
        "url": "https://support.electrolux.co.uk/support-articles/article/dishwasher-not-cleaning-properly",
        "appliesTo": "ПММ Electrolux; конфигурация разбрызгивателей зависит от исполнения."
      }
    ],
    "article": "dishwasher-wash-quality"
  },
  {
    "id": "dishwasher-tablet",
    "title": "Дозатор закрыт или таблетка выпущена, но осталась",
    "contrast": "Неоткрытый дозатор отличается от остатка средства в камере. Короткая программа, слабое омывание и недостаточный нагрев также влияют на растворение.",
    "observation": "После остановки и остывания отметьте состояние крышки и остатка средства. Не подклинивайте дозатор.",
    "diagnosis": "Проверяем открытие дозатора, поток воды и условия растворения.",
    "sources": [
      {
        "title": "Electrolux: таблетка не растворяется",
        "url": "https://support.electrolux.co.uk/support-articles/article/dishwasher-tablets-do-not-fully-dissolve-left-in-the-base",
        "appliesTo": "Встраиваемые и отдельностоящие Electrolux."
      },
      {
        "title": "Electrolux: неудовлетворительная мойка",
        "url": "https://support.electrolux.co.uk/support-articles/article/dishwasher-not-cleaning-properly",
        "appliesTo": "ПММ Electrolux; конфигурация разбрызгивателей зависит от исполнения."
      }
    ],
    "article": "dishwasher-wash-quality"
  },
  {
    "id": "dishwasher-heating",
    "title": "Жирный налёт или недостаточный нагрев",
    "contrast": "Жирный налёт не доказывает поломку нагревателя: важны программа, загрузка, омывание и температура.",
    "observation": "Назовите привычный режим, изменение результата, код. Не открывайте дверцу во время цикла ради проверки температуры.",
    "diagnosis": "Различаем тепловой контур, температурный контроль, циркуляцию и условия разрешения нагрева.",
    "sources": [
      {
        "title": "Electrolux: отсутствие нагрева воды",
        "url": "https://support.electrolux.co.uk/support-articles/article/dishwasher-is-not-heating-up-water",
        "appliesTo": "Electrolux; оценка зависит от программы."
      },
      {
        "title": "Electrolux: неудовлетворительная мойка",
        "url": "https://support.electrolux.co.uk/support-articles/article/dishwasher-not-cleaning-properly",
        "appliesTo": "ПММ Electrolux; конфигурация разбрызгивателей зависит от исполнения."
      }
    ],
    "article": "dishwasher-wash-quality"
  },
  {
    "id": "dishwasher-time",
    "title": "Длительный Eco или зависание программы",
    "contrast": "Экономичный режим может продолжаться долго, а автоматические программы меняют длительность. Повторяющаяся остановка без окончания или ошибка — отдельный признак.",
    "observation": "Запишите режим, время на дисплее, последний наблюдаемый этап и код ошибки.",
    "diagnosis": "Уточняем, какое условие завершения фазы не подтверждается: заполнение, нагрев, слив или другое.",
    "sources": [
      {
        "title": "Electrolux: программы и индикаторы",
        "url": "https://support.electrolux.co.uk/support-articles/article/symbols-and-programmes-on-your-electrolux-dishwasher",
        "appliesTo": "Electrolux; отдельные режимы поддерживаются не всеми моделями."
      },
      {
        "title": "Electrolux: отсутствие нагрева воды",
        "url": "https://support.electrolux.co.uk/support-articles/article/dishwasher-is-not-heating-up-water",
        "appliesTo": "Electrolux; оценка зависит от программы."
      }
    ],
    "article": "dishwasher-cycle-stages"
  },
  {
    "id": "dishwasher-water",
    "title": "Вода осталась или вернулась после слива",
    "contrast": "Вода выше фильтра сразу после завершения отличается от повторного поступления в выключенную машину. Возможен обратный поток из канализации или нештатное заполнение.",
    "observation": "Сообщите, когда появилась вода и связано ли это с использованием мойки. При нарастании уровня перекройте подачу, безопасно обесточьте и не запускайте.",
    "diagnosis": "Различаем сливную систему, монтаж, обратный клапан при наличии и герметичность системы наполнения.",
    "sources": [
      {
        "title": "Electrolux: возврат воды в камеру",
        "url": "https://support.electrolux.co.uk/support-articles/article/water-is-flowing-back-into-the-dishwasher",
        "appliesTo": "Electrolux; параметры монтажа по инструкции."
      },
      {
        "title": "Electrolux: вода поступает в выключенную машину",
        "url": "https://support.electrolux.co.uk/support-articles/article/water-is-being-filled-into-the-dishwasher-even-when-it-is-turned-off?locale=en-GB",
        "appliesTo": "Встраиваемые и отдельностоящие Electrolux."
      }
    ],
    "article": "dishwasher-water-remains-returns"
  },
  {
    "id": "dishwasher-drying",
    "title": "Мокрый пластик или ухудшение сушки всей посуды",
    "contrast": "Капли на пластике и в углублениях возможны при штатной сушке. Резкое изменение результата стекла и керамики на прежней программе — повод для проверки.",
    "observation": "Назовите материалы, программу, настройки ополаскивателя и прежний результат.",
    "diagnosis": "Уточняем конструкцию сушки и проверяем соответствующие узлы, дозирование и тепловой режим.",
    "sources": [
      {
        "title": "Whirlpool: причины плохой сушки",
        "url": "https://www.whirlpool.com/blog/kitchen/dishwasher-not-drying.html",
        "appliesTo": "Whirlpool, рынок США; режимы различаются."
      },
      {
        "title": "Electrolux: неудовлетворительная мойка",
        "url": "https://support.electrolux.co.uk/support-articles/article/dishwasher-not-cleaning-properly",
        "appliesTo": "ПММ Electrolux; конфигурация разбрызгивателей зависит от исполнения."
      }
    ],
    "article": "dishwasher-cycle-stages"
  }
];
