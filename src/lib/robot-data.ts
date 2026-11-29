export const robotErrors=[
  {
    "brand": "Roborock",
    "entries": [
      {
        "code": "1 / Error 1",
        "title": "Ошибка лазерной навигации",
        "cause": "Заклинивание башни, загрязнение, отказ привода или оптического модуля.",
        "action": "Уберите внешние препятствия вокруг башни. Не вскрывайте лазерный модуль.",
        "diagnosis": "Проверяем вращение, питание и обмен с LDS.",
        "model": "Модели с соответствующей LDS-индикацией",
        "source": "https://support.roborock.com/hc/en-us/articles/360035369092-What-should-I-do-when-error-1-occurs"
      },
      {
        "code": "Error 2",
        "title": "Бампер заблокирован",
        "cause": "Мусор между бампером и корпусом, механическое заедание или нарушение сигнала датчика.",
        "action": "Выключите робот и очистите доступные зазоры без усилия.",
        "diagnosis": "Проверка хода бампера и датчиков.",
        "model": "Roborock Q7",
        "source": "https://support.roborock.com/hc/en-us/article_attachments/6681974092569"
      },
      {
        "code": "Error 3",
        "title": "Робот потерял опору",
        "cause": "Колесо вывешено, неровная поверхность или препятствие.",
        "action": "Перенесите робот на ровный пол.",
        "diagnosis": "Проверка подвески и датчиков положения.",
        "model": "Roborock Q7",
        "source": "https://support.roborock.com/hc/en-us/article_attachments/6681974092569"
      },
      {
        "code": "Error 4",
        "title": "Ошибка датчиков перепада высоты",
        "cause": "Загрязнение оптических окон, край ступени или нарушение сигнала.",
        "action": "Протрите доступные окна сухой мягкой салфеткой, перенесите робот на ровный пол.",
        "diagnosis": "Проверка оптики и цепей датчиков.",
        "model": "Roborock Q7",
        "source": "https://support.roborock.com/hc/en-us/article_attachments/6681974092569"
      },
      {
        "code": "Error 5",
        "title": "Основная щётка заблокирована",
        "cause": "Волосы, нитки, загрязнение подшипников или привод.",
        "action": "При выключенном роботе снимите и очистите щётку согласно инструкции.",
        "diagnosis": "Проверка вращения, редуктора и управляющей цепи.",
        "model": "Roborock Q7",
        "source": "https://support.roborock.com/hc/en-us/article_attachments/6681974092569"
      },
      {
        "code": "Error 6",
        "title": "Ошибка боковой щётки",
        "cause": "Загрязнение, намотка волос или нарушение работы привода.",
        "action": "Очистите съёмную щётку по инструкции.",
        "diagnosis": "Проверка двигателя и редуктора.",
        "model": "Roborock Q7",
        "source": "https://support.roborock.com/hc/en-us/article_attachments/6681974092569"
      },
      {
        "code": "Error 7",
        "title": "Нарушение работы колеса",
        "cause": "Намотанные волосы, препятствие, привод или обратная связь.",
        "action": "Выключите робот, осмотрите доступные колёса.",
        "diagnosis": "Проверка редуктора, двигателя и энкодера.",
        "model": "Roborock Q7",
        "source": "https://support.roborock.com/hc/en-us/article_attachments/6681974092569"
      },
      {
        "code": "Error 8",
        "title": "Робот застрял",
        "cause": "Препятствия возле корпуса или под колёсами.",
        "action": "Освободите пространство и перенесите робот.",
        "diagnosis": "Проверка проходимости и датчиков при повторении.",
        "model": "Roborock Q7",
        "source": "https://support.roborock.com/hc/en-us/article_attachments/6681974092569"
      },
      {
        "code": "Error 9",
        "title": "Контейнер или фильтр не распознан",
        "cause": "Неправильная посадка, отсутствующий фильтр или нарушение распознавания.",
        "action": "Установите контейнер и фильтр по руководству.",
        "diagnosis": "Проверка датчика присутствия по конструкции.",
        "model": "Roborock Q7",
        "source": "https://support.roborock.com/hc/en-us/article_attachments/6681974092569"
      },
      {
        "code": "Error 12",
        "title": "Низкий заряд",
        "cause": "Недостаточно энергии для продолжения уборки.",
        "action": "Зарядите штатным устройством.",
        "diagnosis": "При повторении проверяем ёмкость и потребление.",
        "model": "Roborock Q7",
        "source": "https://support.roborock.com/hc/en-us/article_attachments/6681974092569"
      },
      {
        "code": "Error 13",
        "title": "Ошибка зарядки",
        "cause": "Загрязнение контактов, питание станции, несовместимость или неисправность зарядной цепи.",
        "action": "Осмотрите доступные контакты, очистите сухой салфеткой согласно инструкции.",
        "diagnosis": "Проверка станции, контактов и цепи зарядки.",
        "model": "Roborock Q7",
        "source": "https://support.roborock.com/hc/en-us/article_attachments/6681974092569"
      },
      {
        "code": "Error 14",
        "title": "Ошибка аккумулятора",
        "cause": "Нарушение состояния батареи, температурного контроля или связи.",
        "action": "Не заряжайте повреждённую или вздутую батарею; обратитесь в сервис.",
        "diagnosis": "Проверка батареи и её управления.",
        "model": "Roborock Q7",
        "source": "https://support.roborock.com/hc/en-us/article_attachments/6681974092569"
      },
      {
        "code": "Error 16",
        "title": "Робот наклонён",
        "cause": "Колесо вывешено, неровная поверхность или препятствие.",
        "action": "Перенесите робот на ровный пол.",
        "diagnosis": "Проверка подвески и датчиков положения.",
        "model": "Roborock Q7",
        "source": "https://support.roborock.com/hc/en-us/article_attachments/6681974092569"
      },
      {
        "code": "Error 17",
        "title": "Ошибка боковой щётки",
        "cause": "Загрязнение, намотка волос или нарушение работы привода.",
        "action": "Очистите съёмную щётку по инструкции.",
        "diagnosis": "Проверка двигателя и редуктора.",
        "model": "Roborock Q7",
        "source": "https://support.roborock.com/hc/en-us/article_attachments/6681974092569"
      },
      {
        "code": "Error 18",
        "title": "Ошибка турбины",
        "cause": "Загрязнение воздушного тракта или отказ вентилятора.",
        "action": "Проверьте контейнер и фильтр по инструкции.",
        "diagnosis": "Проверка турбины и её управления.",
        "model": "Roborock Q7",
        "source": "https://support.roborock.com/hc/en-us/article_attachments/6681974092569"
      },
      {
        "code": "Error 21",
        "title": "Нажат вертикальный бампер",
        "cause": "Мусор между бампером и корпусом, механическое заедание или нарушение сигнала датчика.",
        "action": "Выключите робот и очистите доступные зазоры без усилия.",
        "diagnosis": "Проверка хода бампера и датчиков.",
        "model": "Roborock Q7",
        "source": "https://support.roborock.com/hc/en-us/article_attachments/6681974092569"
      },
      {
        "code": "Error 22",
        "title": "Ошибка датчика станции",
        "cause": "Препятствие, загрязнение оптических элементов или нарушение позиционирования.",
        "action": "Освободите пространство вокруг базы, очистите доступные окна.",
        "diagnosis": "Проверка сигналов базы и робота.",
        "model": "Roborock Q7",
        "source": "https://support.roborock.com/hc/en-us/article_attachments/6681974092569"
      },
      {
        "code": "Error 23",
        "title": "Не удалось вернуться на базу",
        "cause": "Препятствие, загрязнение оптических элементов или нарушение позиционирования.",
        "action": "Освободите пространство вокруг базы, очистите доступные окна.",
        "diagnosis": "Проверка сигналов базы и робота.",
        "model": "Roborock Q7",
        "source": "https://support.roborock.com/hc/en-us/article_attachments/6681974092569"
      },
      {
        "code": "Error 26",
        "title": "Загрязнён датчик стены",
        "cause": "Загрязнение окна, препятствие либо нарушение измерения.",
        "action": "Очистите доступное окно по инструкции.",
        "diagnosis": "Проверка сигнала соответствующего датчика.",
        "model": "Roborock Q7",
        "source": "https://support.roborock.com/hc/en-us/article_attachments/6681974092569"
      }
    ]
  },
  {
    "brand": "Xiaomi",
    "entries": [
      {
        "code": "Error 1",
        "title": "Ошибка лазерного датчика",
        "cause": "Препятствие вращению LDS или неисправность модуля.",
        "action": "Проверьте отсутствие внешнего препятствия.",
        "diagnosis": "Диагностика LDS и его питания.",
        "model": "Mi Robot Vacuum; не Essential",
        "source": "https://www.mi.com/global/support/faq/details/KA-07725/"
      },
      {
        "code": "Error 7",
        "title": "Заклинило ведущее колесо",
        "cause": "Мусор, механическое сопротивление, привод.",
        "action": "Уберите доступный мусор при выключенном роботе.",
        "diagnosis": "Проверка двигателя, редуктора и обратной связи.",
        "model": "Mi Robot Vacuum; не Essential",
        "source": "https://www.mi.com/global/support/faq/details/KA-07725/"
      },
      {
        "code": "Error 18",
        "title": "Ошибка вентилятора всасывания",
        "cause": "Засор воздушного тракта или отказ турбины.",
        "action": "Проверьте контейнер и фильтр по инструкции.",
        "diagnosis": "Проверка турбины и цепи управления.",
        "model": "Mi Robot Vacuum; не Essential",
        "source": "https://www.mi.com/global/support/faq/details/KA-07725/"
      },
      {
        "code": "Error 01",
        "title": "Ошибка левого колеса",
        "cause": "Блокировка или неисправность левого привода.",
        "action": "Очистите доступную часть колеса.",
        "diagnosis": "Проверка двигателя и обратной связи.",
        "model": "Mi Robot Vacuum-Mop Essential",
        "source": "https://www.mi.com/global/support/faq/details/KA-07589/"
      },
      {
        "code": "Error 09",
        "title": "Контейнер или бак не распознан",
        "cause": "Неправильная установка либо нарушение распознавания.",
        "action": "Установите контейнер согласно инструкции.",
        "diagnosis": "Проверка датчика присутствия и его цепей.",
        "model": "Mi Robot Vacuum-Mop Essential",
        "source": "https://www.mi.com/global/support/faq/details/KA-07589/"
      },
      {
        "code": "Error 1",
        "title": "Бампер заблокирован",
        "cause": "Мусор между бампером и корпусом, механическое заедание или нарушение сигнала датчика.",
        "action": "Выключите робот и очистите доступные зазоры без усилия.",
        "diagnosis": "Проверка хода бампера и датчиков.",
        "model": "Mi Robot Vacuum-Mop (не Essential и не LDS Mi Robot Vacuum)",
        "source": "https://www.mi.com/global/support/faq/details/KA-07588/"
      },
      {
        "code": "Error 2",
        "title": "Робот потерял опору",
        "cause": "Колесо вывешено, неровная поверхность или препятствие.",
        "action": "Перенесите робот на ровный пол.",
        "diagnosis": "Проверка подвески и датчиков положения.",
        "model": "Mi Robot Vacuum-Mop (не Essential и не LDS Mi Robot Vacuum)",
        "source": "https://www.mi.com/global/support/faq/details/KA-07588/"
      },
      {
        "code": "Error 3",
        "title": "Ошибка датчиков перепада высоты",
        "cause": "Загрязнение оптических окон, край ступени или нарушение сигнала.",
        "action": "Протрите доступные окна сухой мягкой салфеткой, перенесите робот на ровный пол.",
        "diagnosis": "Проверка оптики и цепей датчиков.",
        "model": "Mi Robot Vacuum-Mop (не Essential и не LDS Mi Robot Vacuum)",
        "source": "https://www.mi.com/global/support/faq/details/KA-07588/"
      },
      {
        "code": "Error 4",
        "title": "Основная щётка заблокирована",
        "cause": "Волосы, нитки, загрязнение подшипников или привод.",
        "action": "При выключенном роботе снимите и очистите щётку согласно инструкции.",
        "diagnosis": "Проверка вращения, редуктора и управляющей цепи.",
        "model": "Mi Robot Vacuum-Mop (не Essential и не LDS Mi Robot Vacuum)",
        "source": "https://www.mi.com/global/support/faq/details/KA-07588/"
      },
      {
        "code": "Error 5",
        "title": "Ошибка боковой щётки",
        "cause": "Загрязнение, намотка волос или нарушение работы привода.",
        "action": "Очистите съёмную щётку по инструкции.",
        "diagnosis": "Проверка двигателя и редуктора.",
        "model": "Mi Robot Vacuum-Mop (не Essential и не LDS Mi Robot Vacuum)",
        "source": "https://www.mi.com/global/support/faq/details/KA-07588/"
      },
      {
        "code": "Error 6",
        "title": "Нарушение работы колеса",
        "cause": "Намотанные волосы, препятствие, привод или обратная связь.",
        "action": "Выключите робот, осмотрите доступные колёса.",
        "diagnosis": "Проверка редуктора, двигателя и энкодера.",
        "model": "Mi Robot Vacuum-Mop (не Essential и не LDS Mi Robot Vacuum)",
        "source": "https://www.mi.com/global/support/faq/details/KA-07588/"
      },
      {
        "code": "Error 7",
        "title": "Робот застрял",
        "cause": "Препятствия возле корпуса или под колёсами.",
        "action": "Освободите пространство и перенесите робот.",
        "diagnosis": "Проверка проходимости и датчиков при повторении.",
        "model": "Mi Robot Vacuum-Mop (не Essential и не LDS Mi Robot Vacuum)",
        "source": "https://www.mi.com/global/support/faq/details/KA-07588/"
      },
      {
        "code": "Error 8",
        "title": "Контейнер или фильтр не распознан",
        "cause": "Неправильная посадка, отсутствующий фильтр или нарушение распознавания.",
        "action": "Установите контейнер и фильтр по руководству.",
        "diagnosis": "Проверка датчика присутствия по конструкции.",
        "model": "Mi Robot Vacuum-Mop (не Essential и не LDS Mi Robot Vacuum)",
        "source": "https://www.mi.com/global/support/faq/details/KA-07588/"
      },
      {
        "code": "Error 9",
        "title": "Обнаружено сильное магнитное поле",
        "cause": "Робот находится у виртуального ограничения или магнитной ленты.",
        "action": "Перенесите робот за пределы ограничения.",
        "diagnosis": "Проверка настроек карты и датчиков.",
        "model": "Mi Robot Vacuum-Mop (не Essential и не LDS Mi Robot Vacuum)",
        "source": "https://www.mi.com/global/support/faq/details/KA-07588/"
      },
      {
        "code": "Error 10",
        "title": "Ошибка зарядки",
        "cause": "Загрязнение контактов, питание станции, несовместимость или неисправность зарядной цепи.",
        "action": "Осмотрите доступные контакты, очистите сухой салфеткой согласно инструкции.",
        "diagnosis": "Проверка станции, контактов и цепи зарядки.",
        "model": "Mi Robot Vacuum-Mop (не Essential и не LDS Mi Robot Vacuum)",
        "source": "https://www.mi.com/global/support/faq/details/KA-07588/"
      },
      {
        "code": "Error 11",
        "title": "Недопустимая температура батареи",
        "cause": "Аккумулятор слишком холодный или горячий.",
        "action": "Дождитесь нормальной температуры в пределах инструкции, не нагревайте батарею принудительно.",
        "diagnosis": "Проверка температурного контроля и состояния батареи.",
        "model": "Mi Robot Vacuum-Mop (не Essential и не LDS Mi Robot Vacuum)",
        "source": "https://www.mi.com/global/support/faq/details/KA-07588/"
      },
      {
        "code": "Error 12",
        "title": "Обнаружена запрещённая зона",
        "cause": "Робот находится у виртуального ограничения или магнитной ленты.",
        "action": "Перенесите робот за пределы ограничения.",
        "diagnosis": "Проверка настроек карты и датчиков.",
        "model": "Mi Robot Vacuum-Mop (не Essential и не LDS Mi Robot Vacuum)",
        "source": "https://www.mi.com/global/support/faq/details/KA-07588/"
      },
      {
        "code": "Error 13",
        "title": "Загрязнён датчик визуальной навигации",
        "cause": "Загрязнение окна, препятствие либо нарушение измерения.",
        "action": "Очистите доступное окно по инструкции.",
        "diagnosis": "Проверка сигнала соответствующего датчика.",
        "model": "Mi Robot Vacuum-Mop (не Essential и не LDS Mi Robot Vacuum)",
        "source": "https://www.mi.com/global/support/faq/details/KA-07588/"
      },
      {
        "code": "Error 14",
        "title": "Внутренняя ошибка управления",
        "cause": "Возможен программный сбой или нарушение питания и связи.",
        "action": "Запишите код и модель; используйте только штатный перезапуск.",
        "diagnosis": "Проверка питания, интерфейсов и управления.",
        "model": "Mi Robot Vacuum-Mop (не Essential и не LDS Mi Robot Vacuum)",
        "source": "https://www.mi.com/global/support/faq/details/KA-07588/"
      }
    ]
  },
  {
    "brand": "iRobot",
    "entries": [
      {
        "code": "Error 1",
        "title": "Ошибка левого колеса",
        "cause": "Колесо не опирается на пол или заблокировано.",
        "action": "Перенесите робот на ровный пол.",
        "diagnosis": "Проверка подвески и привода.",
        "model": "Roomba j и Combo 10 Max",
        "source": "https://answers.irobot.com/en-GB/knowledge/31103"
      },
      {
        "code": "Error 2",
        "title": "Ошибка щёток",
        "cause": "Намотанные волосы или сопротивление вращению.",
        "action": "Очистите съёмные щётки.",
        "diagnosis": "Диагностика чистящего модуля.",
        "model": "Roomba j и Combo 10 Max",
        "source": "https://answers.irobot.com/en-GB/knowledge/31103"
      },
      {
        "code": "Error 6",
        "title": "Датчики перепада высоты",
        "cause": "Загрязнение датчиков или край ступени.",
        "action": "Протрите датчики по инструкции, перенесите робот на ровный пол.",
        "diagnosis": "Проверка оптики и сигналов.",
        "model": "Roomba j и Combo 10 Max",
        "source": "https://answers.irobot.com/en-GB/knowledge/31103"
      },
      {
        "code": "Error 9",
        "title": "Ошибка бампера",
        "cause": "Загрязнение или заклинивание бампера.",
        "action": "Проверьте свободный ход без усилия.",
        "diagnosis": "Проверка механизма и датчиков.",
        "model": "Roomba j и Combo 10 Max",
        "source": "https://answers.irobot.com/en-GB/knowledge/31103"
      },
      {
        "code": "Error 14",
        "title": "Контейнер или фильтр",
        "cause": "Контейнер не распознаётся.",
        "action": "Установите контейнер правильно.",
        "diagnosis": "Проверка механизма распознавания.",
        "model": "Roomba j и Combo 10 Max",
        "source": "https://answers.irobot.com/en-GB/knowledge/31103"
      },
      {
        "code": "Error 26",
        "title": "Ограничение воздушного потока",
        "cause": "Загрязнение фильтра или воздушного тракта.",
        "action": "Очистите контейнер и обслужите фильтр по инструкции.",
        "diagnosis": "Проверка воздушного тракта и чистящего модуля.",
        "model": "Roomba j и Combo 10 Max",
        "source": "https://answers.irobot.com/en-GB/knowledge/31103"
      },
      {
        "code": "Charging Error 19",
        "title": "Ошибка зарядки",
        "cause": "Загрязнение контактов, питание станции, несовместимость или неисправность зарядной цепи.",
        "action": "Осмотрите доступные контакты, очистите сухой салфеткой согласно инструкции.",
        "diagnosis": "Проверка станции, контактов и цепи зарядки.",
        "model": "Roomba, совместимые модели с указанным кодом зарядки",
        "source": "https://answers.irobot.com/knowledge/19562"
      },
      {
        "code": "Charging Error 119",
        "title": "Ошибка зарядки",
        "cause": "Загрязнение контактов, питание станции, несовместимость или неисправность зарядной цепи.",
        "action": "Осмотрите доступные контакты, очистите сухой салфеткой согласно инструкции.",
        "diagnosis": "Проверка станции, контактов и цепи зарядки.",
        "model": "Roomba, совместимые модели с указанным кодом зарядки",
        "source": "https://answers.irobot.com/knowledge/10619"
      }
    ]
  },
  {
    "brand": "Dreame",
    "entries": [
      {
        "code": "LDS Abnormal",
        "title": "Ошибка LDS",
        "cause": "Препятствие или неисправность лазерного модуля.",
        "action": "Проверьте доступную область башни без разборки.",
        "diagnosis": "Проверка питания, привода и связи.",
        "model": "Модели с сообщением LDS Abnormal",
        "source": "https://dreametech.zendesk.com/hc/en-us/articles/56992461043609-Robot-Vacuum-and-Mop-LDS-Abnormal"
      }
    ]
  },
  {
    "brand": "Ecovacs",
    "entries": [
      {
        "code": "Driving wheels is stuck",
        "title": "Заклинили ведущие колёса",
        "cause": "Мусор или сопротивление привода.",
        "action": "Выключите робот, очистите доступные колёса.",
        "diagnosis": "Проверка привода.",
        "model": "DEEBOT N20e Plus",
        "source": "https://help.ecovacs.com/ch-it/support/deebot-n20e-plus-white"
      },
      {
        "code": "LDS component error",
        "title": "Ошибка лазерной навигации",
        "cause": "Препятствие или отказ LDS.",
        "action": "Проверьте отсутствие внешних препятствий.",
        "diagnosis": "Диагностика LDS.",
        "model": "DEEBOT N20e Plus",
        "source": "https://help.ecovacs.com/ch-it/support/deebot-n20e-plus-white"
      }
    ]
  },
  {
    "brand": "Samsung",
    "entries": [
      {
        "code": "C01",
        "title": "Основная щётка заблокирована",
        "cause": "Волосы, нитки, загрязнение подшипников или привод.",
        "action": "При выключенном роботе снимите и очистите щётку согласно инструкции.",
        "diagnosis": "Проверка вращения, редуктора и управляющей цепи.",
        "model": "POWERbot, модели с C-индикацией",
        "source": "https://www.samsung.com/latin_en/support/home-appliances/check-the-information-codes-on-my-powerbot/"
      },
      {
        "code": "C02",
        "title": "Заблокировано левое колесо",
        "cause": "Намотанные волосы, препятствие, привод или обратная связь.",
        "action": "Выключите робот, осмотрите доступные колёса.",
        "diagnosis": "Проверка редуктора, двигателя и энкодера.",
        "model": "POWERbot, модели с C-индикацией",
        "source": "https://www.samsung.com/latin_en/support/home-appliances/check-the-information-codes-on-my-powerbot/"
      },
      {
        "code": "C03",
        "title": "Заблокировано правое колесо",
        "cause": "Намотанные волосы, препятствие, привод или обратная связь.",
        "action": "Выключите робот, осмотрите доступные колёса.",
        "diagnosis": "Проверка редуктора, двигателя и энкодера.",
        "model": "POWERbot, модели с C-индикацией",
        "source": "https://www.samsung.com/latin_en/support/home-appliances/check-the-information-codes-on-my-powerbot/"
      },
      {
        "code": "C05",
        "title": "Бампер заблокирован",
        "cause": "Мусор между бампером и корпусом, механическое заедание или нарушение сигнала датчика.",
        "action": "Выключите робот и очистите доступные зазоры без усилия.",
        "diagnosis": "Проверка хода бампера и датчиков.",
        "model": "POWERbot, модели с C-индикацией",
        "source": "https://www.samsung.com/latin_en/support/home-appliances/check-the-information-codes-on-my-powerbot/"
      },
      {
        "code": "C06",
        "title": "Загрязнён датчик препятствий",
        "cause": "Загрязнение окна, препятствие либо нарушение измерения.",
        "action": "Очистите доступное окно по инструкции.",
        "diagnosis": "Проверка сигнала соответствующего датчика.",
        "model": "POWERbot, модели с C-индикацией",
        "source": "https://www.samsung.com/latin_en/support/home-appliances/check-the-information-codes-on-my-powerbot/"
      },
      {
        "code": "C07",
        "title": "Ошибка датчиков перепада высоты",
        "cause": "Загрязнение оптических окон, край ступени или нарушение сигнала.",
        "action": "Протрите доступные окна сухой мягкой салфеткой, перенесите робот на ровный пол.",
        "diagnosis": "Проверка оптики и цепей датчиков.",
        "model": "POWERbot, модели с C-индикацией",
        "source": "https://www.samsung.com/latin_en/support/home-appliances/check-the-information-codes-on-my-powerbot/"
      },
      {
        "code": "C11",
        "title": "Требуется проверка основной платы",
        "cause": "Возможен программный сбой или нарушение питания и связи.",
        "action": "Запишите код и модель; используйте только штатный перезапуск.",
        "diagnosis": "Проверка питания, интерфейсов и управления.",
        "model": "POWERbot, модели с C-индикацией",
        "source": "https://www.samsung.com/latin_en/support/home-appliances/check-the-information-codes-on-my-powerbot/"
      },
      {
        "code": "C00 / !",
        "title": "Робот застрял",
        "cause": "Препятствия возле корпуса или под колёсами.",
        "action": "Освободите пространство и перенесите робот.",
        "diagnosis": "Проверка проходимости и датчиков при повторении.",
        "model": "POWERbot, модели с C-индикацией",
        "source": "https://www.samsung.com/latin_en/support/home-appliances/check-the-information-codes-on-my-powerbot/"
      },
      {
        "code": "No batt",
        "title": "Ошибка аккумулятора",
        "cause": "Нарушение состояния батареи, температурного контроля или связи.",
        "action": "Не заряжайте повреждённую или вздутую батарею; обратитесь в сервис.",
        "diagnosis": "Проверка батареи и её управления.",
        "model": "POWERbot, модели с C-индикацией",
        "source": "https://www.samsung.com/latin_en/support/home-appliances/check-the-information-codes-on-my-powerbot/"
      }
    ]
  }
];
export const robotFaults=[["Не включается","Аккумулятор, питание платы, кнопки, зарядная цепь","Проверяем питание и условия запуска."],["Не заряжается","Контакты, база, аккумулятор, BMS","Различаем отказ станции и робота."],["Быстро разряжается","Износ батареи или повышенная нагрузка","Проверяем ёмкость и потребление."],["Не видит базу","ИК-ориентиры, карта, загрязнение датчиков","Проверяем сигналы и условия размещения."],["Вращается на месте","Колесо, энкодер, датчики перепада","Сравниваем работу приводов."],["Не строит карту","LDS, камера, одометрия, программный сбой","Определяем источник нарушения навигации."],["Не вращается LiDAR","Привод, заклинивание, питание","Проверяем модуль без подмены диагноза."],["Не всасывает мусор","Фильтр, воздуховод, турбина","Проверяем проходимость и тягу."],["Не вращается основная щётка","Намотанные волосы, редуктор, двигатель","Диагностика механики и управления."],["Не вращается боковая щётка","Загрязнение, мотор, редуктор","Проверяем привод."],["Не подаёт воду","Бак, клапан, насос, засор","Проверяем водяной тракт."],["Не видит контейнер","Посадка, магнит, датчик Холла или другая система распознавания","Уточняем конструкцию по модели."],["Не видит бак воды","Датчик присутствия, поплавок, контакты","Проверяем сигнал распознавания."],["Не поднимает салфетки","Привод подъёма, позиционирование","Проверяем механизм."],["Не вращает салфетки","Редуктор, мотор, механическое сопротивление","Проверяем привод влажной уборки."],["Не подключается к Wi-Fi","Настройки сети, регион, приложение, модуль","Исключаем программные и сетевые причины."],["Перезагружается","Питание, батарея, программный сбой","Проверяем стабильность питания."],["Не загружается после обновления","Сбой программного обеспечения или аппаратная неисправность","Проверяем доступные штатные способы восстановления."],["Попала вода внутрь","Коррозия, замыкание, повреждение соединений","Не включать и не заряжать; необходим осмотр."],["Станция не забирает мусор","Мешок, канал, турбина, уплотнение","Проверяем герметичность и воздушный тракт."],["Станция не набирает воду","Бак, клапан, насос, датчик","Проверяем систему подачи."],["Станция не откачивает грязную воду","Уплотнение бака, засор, насос, контроль уровня","Диагностируем слив."],["Станция не сушит салфетки","Вентилятор, нагреватель, программа","Проверяем систему сушки."],["Вода остаётся в поддоне","Засор, насос, датчик уровня","Прекращаем промывку до проверки."]];
export const robotPrices=[{"name":"Диагностика","price":30},{"name":"Чистка механизмов","price":35},{"name":"Замена боковой щётки (работа)","price":30},{"name":"Ремонт привода колеса","price":45},{"name":"Ремонт основной щётки","price":45},{"name":"Замена аккумулятора (работа)","price":35},{"name":"Диагностика LiDAR","price":45},{"name":"Ремонт подачи воды","price":45},{"name":"Ремонт турбины","price":55},{"name":"Диагностика станции","price":45},{"name":"Ремонт откачки мусора","price":60},{"name":"Ремонт системы промывки","price":60},{"name":"Ремонт платы управления","price":85}];
