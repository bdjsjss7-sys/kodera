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
        "source": "https://support.roborock.com/hc/en-us/articles/360035369092-What-should-I-do-when-error-1-occurs",
        "id": "1"
      },
      {
        "code": "Error 2",
        "title": "Бампер заблокирован",
        "cause": "Мусор между бампером и корпусом, механическое заедание или нарушение сигнала датчика.",
        "action": "Выключите робот и очистите доступные зазоры без усилия.",
        "diagnosis": "Проверка хода бампера и датчиков.",
        "model": "Roborock Q7",
        "source": "https://support.roborock.com/hc/en-us/article_attachments/6681974092569",
        "id": "2"
      },
      {
        "code": "Error 3",
        "title": "Робот потерял опору",
        "cause": "Колесо вывешено, неровная поверхность или препятствие.",
        "action": "Перенесите робот на ровный пол.",
        "diagnosis": "Проверка подвески и датчиков положения.",
        "model": "Roborock Q7",
        "source": "https://support.roborock.com/hc/en-us/article_attachments/6681974092569",
        "id": "3"
      },
      {
        "code": "Error 4",
        "title": "Ошибка датчиков перепада высоты",
        "cause": "Загрязнение оптических окон, край ступени или нарушение сигнала.",
        "action": "Протрите доступные окна сухой мягкой салфеткой, перенесите робот на ровный пол.",
        "diagnosis": "Проверка оптики и цепей датчиков.",
        "model": "Roborock Q7",
        "source": "https://support.roborock.com/hc/en-us/article_attachments/6681974092569",
        "id": "4"
      },
      {
        "code": "Error 5",
        "title": "Основная щётка заблокирована",
        "cause": "Волосы, нитки, загрязнение подшипников или привод.",
        "action": "При выключенном роботе снимите и очистите щётку согласно инструкции.",
        "diagnosis": "Проверка вращения, редуктора и управляющей цепи.",
        "model": "Roborock Q7",
        "source": "https://support.roborock.com/hc/en-us/article_attachments/6681974092569",
        "id": "5"
      },
      {
        "code": "Error 6",
        "title": "Ошибка боковой щётки",
        "cause": "Загрязнение, намотка волос или нарушение работы привода.",
        "action": "Очистите съёмную щётку по инструкции.",
        "diagnosis": "Проверка двигателя и редуктора.",
        "model": "Roborock Q7",
        "source": "https://support.roborock.com/hc/en-us/article_attachments/6681974092569",
        "id": "6"
      },
      {
        "code": "Error 7",
        "title": "Нарушение работы колеса",
        "cause": "Намотанные волосы, препятствие, привод или обратная связь.",
        "action": "Выключите робот, осмотрите доступные колёса.",
        "diagnosis": "Проверка редуктора, двигателя и энкодера.",
        "model": "Roborock Q7",
        "source": "https://support.roborock.com/hc/en-us/article_attachments/6681974092569",
        "id": "7"
      },
      {
        "code": "Error 8",
        "title": "Робот застрял",
        "cause": "Препятствия возле корпуса или под колёсами.",
        "action": "Освободите пространство и перенесите робот.",
        "diagnosis": "Проверка проходимости и датчиков при повторении.",
        "model": "Roborock Q7",
        "source": "https://support.roborock.com/hc/en-us/article_attachments/6681974092569",
        "id": "8"
      },
      {
        "code": "Error 9",
        "title": "Контейнер или фильтр не распознан",
        "cause": "Неправильная посадка, отсутствующий фильтр или нарушение распознавания.",
        "action": "Установите контейнер и фильтр по руководству.",
        "diagnosis": "Проверка датчика присутствия по конструкции.",
        "model": "Roborock Q7",
        "source": "https://support.roborock.com/hc/en-us/article_attachments/6681974092569",
        "id": "9"
      },
      {
        "code": "Error 12",
        "title": "Низкий заряд",
        "cause": "Недостаточно энергии для продолжения уборки.",
        "action": "Зарядите штатным устройством.",
        "diagnosis": "При повторении проверяем ёмкость и потребление.",
        "model": "Roborock Q7",
        "source": "https://support.roborock.com/hc/en-us/article_attachments/6681974092569",
        "id": "10"
      },
      {
        "code": "Error 13",
        "title": "Ошибка зарядки",
        "cause": "Загрязнение контактов, питание станции, несовместимость или неисправность зарядной цепи.",
        "action": "Осмотрите доступные контакты, очистите сухой салфеткой согласно инструкции.",
        "diagnosis": "Проверка станции, контактов и цепи зарядки.",
        "model": "Roborock Q7",
        "source": "https://support.roborock.com/hc/en-us/article_attachments/6681974092569",
        "id": "11"
      },
      {
        "code": "Error 14",
        "title": "Ошибка аккумулятора",
        "cause": "Нарушение состояния батареи, температурного контроля или связи.",
        "action": "Не заряжайте повреждённую или вздутую батарею; обратитесь в сервис.",
        "diagnosis": "Проверка батареи и её управления.",
        "model": "Roborock Q7",
        "source": "https://support.roborock.com/hc/en-us/article_attachments/6681974092569",
        "id": "12"
      },
      {
        "code": "Error 16",
        "title": "Робот наклонён",
        "cause": "Колесо вывешено, неровная поверхность или препятствие.",
        "action": "Перенесите робот на ровный пол.",
        "diagnosis": "Проверка подвески и датчиков положения.",
        "model": "Roborock Q7",
        "source": "https://support.roborock.com/hc/en-us/article_attachments/6681974092569",
        "id": "13"
      },
      {
        "code": "Error 17",
        "title": "Ошибка боковой щётки",
        "cause": "Загрязнение, намотка волос или нарушение работы привода.",
        "action": "Очистите съёмную щётку по инструкции.",
        "diagnosis": "Проверка двигателя и редуктора.",
        "model": "Roborock Q7",
        "source": "https://support.roborock.com/hc/en-us/article_attachments/6681974092569",
        "id": "14"
      },
      {
        "code": "Error 18",
        "title": "Ошибка турбины",
        "cause": "Загрязнение воздушного тракта или отказ вентилятора.",
        "action": "Проверьте контейнер и фильтр по инструкции.",
        "diagnosis": "Проверка турбины и её управления.",
        "model": "Roborock Q7",
        "source": "https://support.roborock.com/hc/en-us/article_attachments/6681974092569",
        "id": "15"
      },
      {
        "code": "Error 21",
        "title": "Нажат вертикальный бампер",
        "cause": "Мусор между бампером и корпусом, механическое заедание или нарушение сигнала датчика.",
        "action": "Выключите робот и очистите доступные зазоры без усилия.",
        "diagnosis": "Проверка хода бампера и датчиков.",
        "model": "Roborock Q7",
        "source": "https://support.roborock.com/hc/en-us/article_attachments/6681974092569",
        "id": "16"
      },
      {
        "code": "Error 22",
        "title": "Ошибка датчика станции",
        "cause": "Препятствие, загрязнение оптических элементов или нарушение позиционирования.",
        "action": "Освободите пространство вокруг базы, очистите доступные окна.",
        "diagnosis": "Проверка сигналов базы и робота.",
        "model": "Roborock Q7",
        "source": "https://support.roborock.com/hc/en-us/article_attachments/6681974092569",
        "id": "17"
      },
      {
        "code": "Error 23",
        "title": "Не удалось вернуться на базу",
        "cause": "Препятствие, загрязнение оптических элементов или нарушение позиционирования.",
        "action": "Освободите пространство вокруг базы, очистите доступные окна.",
        "diagnosis": "Проверка сигналов базы и робота.",
        "model": "Roborock Q7",
        "source": "https://support.roborock.com/hc/en-us/article_attachments/6681974092569",
        "id": "18"
      },
      {
        "code": "Error 26",
        "title": "Загрязнён датчик стены",
        "cause": "Загрязнение окна, препятствие либо нарушение измерения.",
        "action": "Очистите доступное окно по инструкции.",
        "diagnosis": "Проверка сигнала соответствующего датчика.",
        "model": "Roborock Q7",
        "source": "https://support.roborock.com/hc/en-us/article_attachments/6681974092569",
        "id": "19"
      },
      {
        "code": "Error 10",
        "title": "Проблема фильтра",
        "cause": "Загрязнённый или влажный фильтр ограничивает поток воздуха.",
        "action": "Очистите фильтр по руководству и полностью высушите перед установкой.",
        "diagnosis": "Проверка воздушного тракта и фильтра.",
        "model": "Модели из справочной статьи Roborock Error 10",
        "source": "https://support.roborock.com/hc/en-us/articles/360035731571-What-should-I-do-when-error-10-occurs",
        "id": "20"
      },
      {
        "code": "Error 42",
        "title": "Заблокирована щётка обслуживания станции",
        "cause": "Препятствие в механизме промывки.",
        "action": "Отключите станцию от сети и очистите доступный узел по инструкции.",
        "diagnosis": "Проверяем привод щётки и положение механизма.",
        "model": "S7 MaxV Ultra и совместимые станции с моющей щёткой",
        "source": "https://support.roborock.com/hc/en-us/articles/6569168939033-What-should-I-do-if-the-robot-alerts-Error-42-Maintenance-brush-jammed",
        "id": "21"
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
        "source": "https://www.mi.com/global/support/faq/details/KA-07725/",
        "id": "1"
      },
      {
        "code": "Error 7",
        "title": "Заклинило ведущее колесо",
        "cause": "Мусор, механическое сопротивление, привод.",
        "action": "Уберите доступный мусор при выключенном роботе.",
        "diagnosis": "Проверка двигателя, редуктора и обратной связи.",
        "model": "Mi Robot Vacuum; не Essential",
        "source": "https://www.mi.com/global/support/faq/details/KA-07725/",
        "id": "2"
      },
      {
        "code": "Error 18",
        "title": "Ошибка вентилятора всасывания",
        "cause": "Засор воздушного тракта или отказ турбины.",
        "action": "Проверьте контейнер и фильтр по инструкции.",
        "diagnosis": "Проверка турбины и цепи управления.",
        "model": "Mi Robot Vacuum; не Essential",
        "source": "https://www.mi.com/global/support/faq/details/KA-07725/",
        "id": "3"
      },
      {
        "code": "Error 01",
        "title": "Ошибка левого колеса",
        "cause": "Блокировка или неисправность левого привода.",
        "action": "Очистите доступную часть колеса.",
        "diagnosis": "Проверка двигателя и обратной связи.",
        "model": "Mi Robot Vacuum-Mop Essential",
        "source": "https://www.mi.com/global/support/faq/details/KA-07589/",
        "id": "4"
      },
      {
        "code": "Error 09",
        "title": "Контейнер или бак не распознан",
        "cause": "Неправильная установка либо нарушение распознавания.",
        "action": "Установите контейнер согласно инструкции.",
        "diagnosis": "Проверка датчика присутствия и его цепей.",
        "model": "Mi Robot Vacuum-Mop Essential",
        "source": "https://www.mi.com/global/support/faq/details/KA-07589/",
        "id": "5"
      },
      {
        "code": "Error 1",
        "title": "Бампер заблокирован",
        "cause": "Мусор между бампером и корпусом, механическое заедание или нарушение сигнала датчика.",
        "action": "Выключите робот и очистите доступные зазоры без усилия.",
        "diagnosis": "Проверка хода бампера и датчиков.",
        "model": "Mi Robot Vacuum-Mop (не Essential и не LDS Mi Robot Vacuum)",
        "source": "https://www.mi.com/global/support/faq/details/KA-07588/",
        "id": "6"
      },
      {
        "code": "Error 2",
        "title": "Робот потерял опору",
        "cause": "Колесо вывешено, неровная поверхность или препятствие.",
        "action": "Перенесите робот на ровный пол.",
        "diagnosis": "Проверка подвески и датчиков положения.",
        "model": "Mi Robot Vacuum-Mop (не Essential и не LDS Mi Robot Vacuum)",
        "source": "https://www.mi.com/global/support/faq/details/KA-07588/",
        "id": "7"
      },
      {
        "code": "Error 3",
        "title": "Ошибка датчиков перепада высоты",
        "cause": "Загрязнение оптических окон, край ступени или нарушение сигнала.",
        "action": "Протрите доступные окна сухой мягкой салфеткой, перенесите робот на ровный пол.",
        "diagnosis": "Проверка оптики и цепей датчиков.",
        "model": "Mi Robot Vacuum-Mop (не Essential и не LDS Mi Robot Vacuum)",
        "source": "https://www.mi.com/global/support/faq/details/KA-07588/",
        "id": "8"
      },
      {
        "code": "Error 4",
        "title": "Основная щётка заблокирована",
        "cause": "Волосы, нитки, загрязнение подшипников или привод.",
        "action": "При выключенном роботе снимите и очистите щётку согласно инструкции.",
        "diagnosis": "Проверка вращения, редуктора и управляющей цепи.",
        "model": "Mi Robot Vacuum-Mop (не Essential и не LDS Mi Robot Vacuum)",
        "source": "https://www.mi.com/global/support/faq/details/KA-07588/",
        "id": "9"
      },
      {
        "code": "Error 5",
        "title": "Ошибка боковой щётки",
        "cause": "Загрязнение, намотка волос или нарушение работы привода.",
        "action": "Очистите съёмную щётку по инструкции.",
        "diagnosis": "Проверка двигателя и редуктора.",
        "model": "Mi Robot Vacuum-Mop (не Essential и не LDS Mi Robot Vacuum)",
        "source": "https://www.mi.com/global/support/faq/details/KA-07588/",
        "id": "10"
      },
      {
        "code": "Error 6",
        "title": "Нарушение работы колеса",
        "cause": "Намотанные волосы, препятствие, привод или обратная связь.",
        "action": "Выключите робот, осмотрите доступные колёса.",
        "diagnosis": "Проверка редуктора, двигателя и энкодера.",
        "model": "Mi Robot Vacuum-Mop (не Essential и не LDS Mi Robot Vacuum)",
        "source": "https://www.mi.com/global/support/faq/details/KA-07588/",
        "id": "11"
      },
      {
        "code": "Error 7",
        "title": "Робот застрял",
        "cause": "Препятствия возле корпуса или под колёсами.",
        "action": "Освободите пространство и перенесите робот.",
        "diagnosis": "Проверка проходимости и датчиков при повторении.",
        "model": "Mi Robot Vacuum-Mop (не Essential и не LDS Mi Robot Vacuum)",
        "source": "https://www.mi.com/global/support/faq/details/KA-07588/",
        "id": "12"
      },
      {
        "code": "Error 8",
        "title": "Контейнер или фильтр не распознан",
        "cause": "Неправильная посадка, отсутствующий фильтр или нарушение распознавания.",
        "action": "Установите контейнер и фильтр по руководству.",
        "diagnosis": "Проверка датчика присутствия по конструкции.",
        "model": "Mi Robot Vacuum-Mop (не Essential и не LDS Mi Robot Vacuum)",
        "source": "https://www.mi.com/global/support/faq/details/KA-07588/",
        "id": "13"
      },
      {
        "code": "Error 9",
        "title": "Обнаружено сильное магнитное поле",
        "cause": "Робот находится у виртуального ограничения или магнитной ленты.",
        "action": "Перенесите робот за пределы ограничения.",
        "diagnosis": "Проверка настроек карты и датчиков.",
        "model": "Mi Robot Vacuum-Mop (не Essential и не LDS Mi Robot Vacuum)",
        "source": "https://www.mi.com/global/support/faq/details/KA-07588/",
        "id": "14"
      },
      {
        "code": "Error 10",
        "title": "Ошибка зарядки",
        "cause": "Загрязнение контактов, питание станции, несовместимость или неисправность зарядной цепи.",
        "action": "Осмотрите доступные контакты, очистите сухой салфеткой согласно инструкции.",
        "diagnosis": "Проверка станции, контактов и цепи зарядки.",
        "model": "Mi Robot Vacuum-Mop (не Essential и не LDS Mi Robot Vacuum)",
        "source": "https://www.mi.com/global/support/faq/details/KA-07588/",
        "id": "15"
      },
      {
        "code": "Error 11",
        "title": "Недопустимая температура батареи",
        "cause": "Аккумулятор слишком холодный или горячий.",
        "action": "Дождитесь нормальной температуры в пределах инструкции, не нагревайте батарею принудительно.",
        "diagnosis": "Проверка температурного контроля и состояния батареи.",
        "model": "Mi Robot Vacuum-Mop (не Essential и не LDS Mi Robot Vacuum)",
        "source": "https://www.mi.com/global/support/faq/details/KA-07588/",
        "id": "16"
      },
      {
        "code": "Error 12",
        "title": "Обнаружена запрещённая зона",
        "cause": "Робот находится у виртуального ограничения или магнитной ленты.",
        "action": "Перенесите робот за пределы ограничения.",
        "diagnosis": "Проверка настроек карты и датчиков.",
        "model": "Mi Robot Vacuum-Mop (не Essential и не LDS Mi Robot Vacuum)",
        "source": "https://www.mi.com/global/support/faq/details/KA-07588/",
        "id": "17"
      },
      {
        "code": "Error 13",
        "title": "Загрязнён датчик визуальной навигации",
        "cause": "Загрязнение окна, препятствие либо нарушение измерения.",
        "action": "Очистите доступное окно по инструкции.",
        "diagnosis": "Проверка сигнала соответствующего датчика.",
        "model": "Mi Robot Vacuum-Mop (не Essential и не LDS Mi Robot Vacuum)",
        "source": "https://www.mi.com/global/support/faq/details/KA-07588/",
        "id": "18"
      },
      {
        "code": "Error 14",
        "title": "Внутренняя ошибка управления",
        "cause": "Возможен программный сбой или нарушение питания и связи.",
        "action": "Запишите код и модель; используйте только штатный перезапуск.",
        "diagnosis": "Проверка питания, интерфейсов и управления.",
        "model": "Mi Robot Vacuum-Mop (не Essential и не LDS Mi Robot Vacuum)",
        "source": "https://www.mi.com/global/support/faq/details/KA-07588/",
        "id": "19"
      },
      {
        "code": "Error 02",
        "title": "Ошибка правого колеса",
        "cause": "Перегрузка или блокировка правого привода.",
        "action": "Очистите доступное колесо при выключенном роботе.",
        "diagnosis": "Проверка привода и обратной связи.",
        "model": "Mi Robot Vacuum-Mop Essential",
        "source": "https://www.mi.com/global/support/faq/details/KA-07589/",
        "id": "20"
      },
      {
        "code": "Error 03",
        "title": "Ошибка датчика перепада высоты",
        "cause": "Загрязнение или препятствие перед датчиком.",
        "action": "Очистите доступное окно датчика.",
        "diagnosis": "Проверка оптики.",
        "model": "Mi Robot Vacuum-Mop Essential",
        "source": "https://www.mi.com/global/support/faq/details/KA-07589/",
        "id": "21"
      },
      {
        "code": "Error 04",
        "title": "Низкий заряд",
        "cause": "Недостаточный заряд батареи.",
        "action": "Установите робот на штатную базу.",
        "diagnosis": "При повторении проверяем батарею.",
        "model": "Mi Robot Vacuum-Mop Essential",
        "source": "https://www.mi.com/global/support/faq/details/KA-07589/",
        "id": "22"
      },
      {
        "code": "Error 05",
        "title": "Ошибка бампера",
        "cause": "Бампер заедает или не распознаётся.",
        "action": "Осмотрите доступные зазоры.",
        "diagnosis": "Проверка хода и датчиков.",
        "model": "Mi Robot Vacuum-Mop Essential",
        "source": "https://www.mi.com/global/support/faq/details/KA-07589/",
        "id": "23"
      },
      {
        "code": "Error 06",
        "title": "Ошибка основной щётки",
        "cause": "Щётка перегружена или заблокирована.",
        "action": "Очистите съёмную щётку.",
        "diagnosis": "Проверка привода.",
        "model": "Mi Robot Vacuum-Mop Essential",
        "source": "https://www.mi.com/global/support/faq/details/KA-07589/",
        "id": "24"
      },
      {
        "code": "Error 07",
        "title": "Ошибка боковой щётки",
        "cause": "Щётка заблокирована или перегружена.",
        "action": "Очистите щётку.",
        "diagnosis": "Проверка привода.",
        "model": "Mi Robot Vacuum-Mop Essential",
        "source": "https://www.mi.com/global/support/faq/details/KA-07589/",
        "id": "25"
      },
      {
        "code": "Error 08",
        "title": "Ошибка вентилятора",
        "cause": "Вентилятор не вращается или потребляет повышенный ток.",
        "action": "Выполните штатный перезапуск; при повторении обратитесь в сервис.",
        "diagnosis": "Проверка турбины и управления.",
        "model": "Mi Robot Vacuum-Mop Essential",
        "source": "https://www.mi.com/global/support/faq/details/KA-07589/",
        "id": "26"
      },
      {
        "code": "Error 10",
        "title": "Ошибка зарядки",
        "cause": "Нет нормального контакта с базой.",
        "action": "Проверьте установку робота на станцию.",
        "diagnosis": "Проверка питания и зарядной цепи.",
        "model": "Mi Robot Vacuum-Mop Essential",
        "source": "https://www.mi.com/global/support/faq/details/KA-07589/",
        "id": "27"
      },
      {
        "code": "Error 11",
        "title": "Недостаточно воды",
        "cause": "Бак не заполнен.",
        "action": "Заполните бак по инструкции.",
        "diagnosis": "При повторении проверяем контроль воды.",
        "model": "Mi Robot Vacuum-Mop Essential",
        "source": "https://www.mi.com/global/support/faq/details/KA-07589/",
        "id": "28"
      },
      {
        "code": "Error 12",
        "title": "Робот потерял опору",
        "cause": "Робот поднят над поверхностью.",
        "action": "Поставьте на ровный пол.",
        "diagnosis": "Проверка подвески и датчиков.",
        "model": "Mi Robot Vacuum-Mop Essential",
        "source": "https://www.mi.com/global/support/faq/details/KA-07589/",
        "id": "29"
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
        "source": "https://answers.irobot.com/en-GB/knowledge/31103",
        "id": "1"
      },
      {
        "code": "Error 2",
        "title": "Ошибка щёток",
        "cause": "Намотанные волосы или сопротивление вращению.",
        "action": "Очистите съёмные щётки.",
        "diagnosis": "Диагностика чистящего модуля.",
        "model": "Roomba j и Combo 10 Max",
        "source": "https://answers.irobot.com/en-GB/knowledge/31103",
        "id": "2"
      },
      {
        "code": "Error 6",
        "title": "Датчики перепада высоты",
        "cause": "Загрязнение датчиков или край ступени.",
        "action": "Протрите датчики по инструкции, перенесите робот на ровный пол.",
        "diagnosis": "Проверка оптики и сигналов.",
        "model": "Roomba j и Combo 10 Max",
        "source": "https://answers.irobot.com/en-GB/knowledge/31103",
        "id": "3"
      },
      {
        "code": "Error 9",
        "title": "Ошибка бампера",
        "cause": "Загрязнение или заклинивание бампера.",
        "action": "Проверьте свободный ход без усилия.",
        "diagnosis": "Проверка механизма и датчиков.",
        "model": "Roomba j и Combo 10 Max",
        "source": "https://answers.irobot.com/en-GB/knowledge/31103",
        "id": "4"
      },
      {
        "code": "Error 14",
        "title": "Контейнер или фильтр",
        "cause": "Контейнер не распознаётся.",
        "action": "Установите контейнер правильно.",
        "diagnosis": "Проверка механизма распознавания.",
        "model": "Roomba j и Combo 10 Max",
        "source": "https://answers.irobot.com/en-GB/knowledge/31103",
        "id": "5"
      },
      {
        "code": "Error 26",
        "title": "Ограничение воздушного потока",
        "cause": "Загрязнение фильтра или воздушного тракта.",
        "action": "Очистите контейнер и обслужите фильтр по инструкции.",
        "diagnosis": "Проверка воздушного тракта и чистящего модуля.",
        "model": "Roomba j и Combo 10 Max",
        "source": "https://answers.irobot.com/en-GB/knowledge/31103",
        "id": "6"
      },
      {
        "code": "Charging Error 19",
        "title": "Ошибка зарядки",
        "cause": "Загрязнение контактов, питание станции, несовместимость или неисправность зарядной цепи.",
        "action": "Осмотрите доступные контакты, очистите сухой салфеткой согласно инструкции.",
        "diagnosis": "Проверка станции, контактов и цепи зарядки.",
        "model": "Roomba, совместимые модели с указанным кодом зарядки",
        "source": "https://answers.irobot.com/knowledge/19562",
        "id": "7"
      },
      {
        "code": "Charging Error 119",
        "title": "Ошибка зарядки",
        "cause": "Загрязнение контактов, питание станции, несовместимость или неисправность зарядной цепи.",
        "action": "Осмотрите доступные контакты, очистите сухой салфеткой согласно инструкции.",
        "diagnosis": "Проверка станции, контактов и цепи зарядки.",
        "model": "Roomba, совместимые модели с указанным кодом зарядки",
        "source": "https://answers.irobot.com/knowledge/10619",
        "id": "8"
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
        "source": "https://dreametech.zendesk.com/hc/en-us/articles/56992461043609-Robot-Vacuum-and-Mop-LDS-Abnormal",
        "id": "1"
      },
      {
        "code": "Abnormal Washboard Water Level",
        "title": "Ненормальный уровень воды в поддоне",
        "cause": "Нарушение герметичности бака грязной воды, засор или неправильная установка поддона.",
        "action": "Отключите станцию, проверьте посадку бака, уплотнение и съёмный поддон.",
        "diagnosis": "Проверяем откачку, герметичность и контроль уровня.",
        "model": "Роботы со станцией промывки, применимость по руководству",
        "source": "https://dreametech.zendesk.com/hc/en-us/articles/55645216613401-Robot-Vacuum-and-Mop-Abnormal-Washboard-Water-Level",
        "id": "2"
      },
      {
        "code": "Washboard Water Level Abnormal",
        "title": "Ошибка уровня воды при промывке ролика",
        "cause": "Нарушение уплотнения соединения бака грязной воды или отвода воды.",
        "action": "Проверьте посадку и состояние доступного уплотнения по инструкции.",
        "diagnosis": "Проверяем герметичность тракта и откачку.",
        "model": "Aqua 10 Roller",
        "source": "https://dreametech.zendesk.com/hc/en-us/articles/52091825769753-Aqua-10-Roller-Washboard-Water-Level-Abnormal",
        "id": "3"
      },
      {
        "code": "Please Add Detergent",
        "title": "Требуется пополнение моющего средства",
        "cause": "Пустой отсек дозатора; при повторении сообщения после заполнения возможна проблема распознавания.",
        "action": "Проверьте отсек и используйте только разрешённое производителем средство.",
        "diagnosis": "Проверка дозатора и его контроля.",
        "model": "Модели Dreame с автоматическим дозированием, сверить руководство",
        "source": "https://dreametech.zendesk.com/hc/en-us/articles/58044750118297-Robot-Vacuum-APP-Prompts-Please-Add-Detergent",
        "id": "4"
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
        "source": "https://help.ecovacs.com/ch-it/support/deebot-n20e-plus-white",
        "id": "1"
      },
      {
        "code": "LDS component error",
        "title": "Ошибка лазерной навигации",
        "cause": "Препятствие или отказ LDS.",
        "action": "Проверьте отсутствие внешних препятствий.",
        "diagnosis": "Диагностика LDS.",
        "model": "DEEBOT N20e Plus",
        "source": "https://help.ecovacs.com/ch-it/support/deebot-n20e-plus-white",
        "id": "2"
      },
      {
        "code": "Water tank not installed or low water level",
        "title": "Бак не установлен или мало воды",
        "cause": "Посадка бака, недостаток воды или распознавание.",
        "action": "Проверьте уровень и установите бак по инструкции.",
        "diagnosis": "Проверяем контроль уровня и присутствия.",
        "model": "DEEBOT T80S OMNI",
        "source": "https://help.ecovacs.com/us/support/deebot-t80s-omni",
        "id": "3"
      },
      {
        "code": "Bumper is stuck",
        "title": "Заклинил бампер",
        "cause": "Механическое препятствие или нарушение сигнала.",
        "action": "Выключите робот и осмотрите зазоры.",
        "diagnosis": "Проверяем ход и датчики.",
        "model": "DEEBOT T80S OMNI",
        "source": "https://help.ecovacs.com/us/support/deebot-t80s-omni",
        "id": "4"
      },
      {
        "code": "Dust Bag installation error",
        "title": "Ошибка установки мешка",
        "cause": "Мешок отсутствует, установлен неправильно или не распознаётся.",
        "action": "Установите совместимый мешок по инструкции.",
        "diagnosis": "Проверяем посадку и распознавание.",
        "model": "DEEBOT T80S OMNI",
        "source": "https://help.ecovacs.com/us/support/deebot-t80s-omni",
        "id": "5"
      },
      {
        "code": "Water Tray Not Installed",
        "title": "Поддон не установлен",
        "cause": "Посадка поддона или распознавание.",
        "action": "Установите поддон по руководству.",
        "diagnosis": "Проверяем датчик и соединения.",
        "model": "DEEBOT X9 PRO OMNI",
        "source": "https://help.ecovacs.com/fr/support/deebot-x9-pro-omni",
        "id": "6"
      },
      {
        "code": "Clean Water Tank Anomaly",
        "title": "Ошибка бака чистой воды",
        "cause": "Недостаток воды, посадка бака или нарушение контроля.",
        "action": "Проверьте бак по инструкции.",
        "diagnosis": "Проверяем подачу и контроль уровня.",
        "model": "DEEBOT X9 PRO OMNI",
        "source": "https://help.ecovacs.com/fr/support/deebot-x9-pro-omni",
        "id": "7"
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
        "source": "https://www.samsung.com/latin_en/support/home-appliances/check-the-information-codes-on-my-powerbot/",
        "id": "1"
      },
      {
        "code": "C02",
        "title": "Заблокировано левое колесо",
        "cause": "Намотанные волосы, препятствие, привод или обратная связь.",
        "action": "Выключите робот, осмотрите доступные колёса.",
        "diagnosis": "Проверка редуктора, двигателя и энкодера.",
        "model": "POWERbot, модели с C-индикацией",
        "source": "https://www.samsung.com/latin_en/support/home-appliances/check-the-information-codes-on-my-powerbot/",
        "id": "2"
      },
      {
        "code": "C03",
        "title": "Заблокировано правое колесо",
        "cause": "Намотанные волосы, препятствие, привод или обратная связь.",
        "action": "Выключите робот, осмотрите доступные колёса.",
        "diagnosis": "Проверка редуктора, двигателя и энкодера.",
        "model": "POWERbot, модели с C-индикацией",
        "source": "https://www.samsung.com/latin_en/support/home-appliances/check-the-information-codes-on-my-powerbot/",
        "id": "3"
      },
      {
        "code": "C05",
        "title": "Бампер заблокирован",
        "cause": "Мусор между бампером и корпусом, механическое заедание или нарушение сигнала датчика.",
        "action": "Выключите робот и очистите доступные зазоры без усилия.",
        "diagnosis": "Проверка хода бампера и датчиков.",
        "model": "POWERbot, модели с C-индикацией",
        "source": "https://www.samsung.com/latin_en/support/home-appliances/check-the-information-codes-on-my-powerbot/",
        "id": "4"
      },
      {
        "code": "C06",
        "title": "Загрязнён датчик препятствий",
        "cause": "Загрязнение окна, препятствие либо нарушение измерения.",
        "action": "Очистите доступное окно по инструкции.",
        "diagnosis": "Проверка сигнала соответствующего датчика.",
        "model": "POWERbot, модели с C-индикацией",
        "source": "https://www.samsung.com/latin_en/support/home-appliances/check-the-information-codes-on-my-powerbot/",
        "id": "5"
      },
      {
        "code": "C07",
        "title": "Ошибка датчиков перепада высоты",
        "cause": "Загрязнение оптических окон, край ступени или нарушение сигнала.",
        "action": "Протрите доступные окна сухой мягкой салфеткой, перенесите робот на ровный пол.",
        "diagnosis": "Проверка оптики и цепей датчиков.",
        "model": "POWERbot, модели с C-индикацией",
        "source": "https://www.samsung.com/latin_en/support/home-appliances/check-the-information-codes-on-my-powerbot/",
        "id": "6"
      },
      {
        "code": "C11",
        "title": "Требуется проверка основной платы",
        "cause": "Возможен программный сбой или нарушение питания и связи.",
        "action": "Запишите код и модель; используйте только штатный перезапуск.",
        "diagnosis": "Проверка питания, интерфейсов и управления.",
        "model": "POWERbot, модели с C-индикацией",
        "source": "https://www.samsung.com/latin_en/support/home-appliances/check-the-information-codes-on-my-powerbot/",
        "id": "7"
      },
      {
        "code": "C00 / !",
        "title": "Робот застрял",
        "cause": "Препятствия возле корпуса или под колёсами.",
        "action": "Освободите пространство и перенесите робот.",
        "diagnosis": "Проверка проходимости и датчиков при повторении.",
        "model": "POWERbot, модели с C-индикацией",
        "source": "https://www.samsung.com/latin_en/support/home-appliances/check-the-information-codes-on-my-powerbot/",
        "id": "8"
      },
      {
        "code": "No batt",
        "title": "Ошибка аккумулятора",
        "cause": "Нарушение состояния батареи, температурного контроля или связи.",
        "action": "Не заряжайте повреждённую или вздутую батарею; обратитесь в сервис.",
        "diagnosis": "Проверка батареи и её управления.",
        "model": "POWERbot, модели с C-индикацией",
        "source": "https://www.samsung.com/latin_en/support/home-appliances/check-the-information-codes-on-my-powerbot/",
        "id": "9"
      }
    ]
  },
  {
    "brand": "ILIFE",
    "entries": [
      {
        "code": "E11",
        "title": "Левое колесо",
        "cause": "Препятствие или нарушение привода.",
        "action": "Выключите робот, проверьте доступный механизм колеса.",
        "diagnosis": "Проверяем привод и обратную связь.",
        "model": "V80",
        "source": "https://manuals.plus/ilife/v80-robotic-vacuum-cleaner-manual",
        "id": "1"
      },
      {
        "code": "E12",
        "title": "Правое колесо",
        "cause": "Препятствие или нарушение привода.",
        "action": "Выключите робот, проверьте доступный механизм колеса.",
        "diagnosis": "Проверяем привод и обратную связь.",
        "model": "V80",
        "source": "https://manuals.plus/ilife/v80-robotic-vacuum-cleaner-manual",
        "id": "2"
      },
      {
        "code": "E13",
        "title": "Левая боковая щётка",
        "cause": "Загрязнение или перегрузка щётки.",
        "action": "При выключенном приборе очистите доступную щётку.",
        "diagnosis": "Проверяем двигатель и редуктор.",
        "model": "V80",
        "source": "https://manuals.plus/ilife/v80-robotic-vacuum-cleaner-manual",
        "id": "3"
      },
      {
        "code": "E14",
        "title": "Правая боковая щётка",
        "cause": "Загрязнение или перегрузка щётки.",
        "action": "При выключенном приборе очистите доступную щётку.",
        "diagnosis": "Проверяем двигатель и редуктор.",
        "model": "V80",
        "source": "https://manuals.plus/ilife/v80-robotic-vacuum-cleaner-manual",
        "id": "4"
      },
      {
        "code": "E21",
        "title": "Робот поднят",
        "cause": "Робот потерял опору.",
        "action": "Поставьте робот на ровный пол.",
        "diagnosis": "Проверяем подвеску и сигналы датчиков.",
        "model": "V80",
        "source": "https://manuals.plus/ilife/v80-robotic-vacuum-cleaner-manual",
        "id": "5"
      },
      {
        "code": "E22",
        "title": "Нижние датчики",
        "cause": "Датчики зарегистрировали перепад высоты или загрязнены.",
        "action": "Очистите оптические окна мягкой сухой салфеткой и поставьте робот на ровный пол.",
        "diagnosis": "Проверяем оптику; защиту от падения не отключаем.",
        "model": "V80",
        "source": "https://manuals.plus/ilife/v80-robotic-vacuum-cleaner-manual",
        "id": "6"
      },
      {
        "code": "E23",
        "title": "Бампер",
        "cause": "Механическое препятствие или нарушение сигнала.",
        "action": "Осмотрите свободный ход бампера при выключенном роботе.",
        "diagnosis": "Проверяем датчики и механику.",
        "model": "V80",
        "source": "https://manuals.plus/ilife/v80-robotic-vacuum-cleaner-manual",
        "id": "7"
      },
      {
        "code": "E31",
        "title": "Робот застрял",
        "cause": "Движение ограничено препятствиями.",
        "action": "Перенесите робот в свободную зону.",
        "diagnosis": "Проверяем проходимость и приводы.",
        "model": "V80",
        "source": "https://manuals.plus/ilife/v80-robotic-vacuum-cleaner-manual",
        "id": "8"
      },
      {
        "code": "E32",
        "title": "Пылесборник",
        "cause": "Контейнер отсутствует, установлен неверно или не распознаётся.",
        "action": "Установите контейнер по руководству.",
        "diagnosis": "Проверяем посадку и распознавание.",
        "model": "V80",
        "source": "https://manuals.plus/ilife/v80-robotic-vacuum-cleaner-manual",
        "id": "9"
      },
      {
        "code": "E33",
        "title": "Ёмкость воды",
        "cause": "Бак установлен неверно или не распознаётся.",
        "action": "Проверьте посадку бака по инструкции.",
        "diagnosis": "Проверяем датчики бака.",
        "model": "V80",
        "source": "https://manuals.plus/ilife/v80-robotic-vacuum-cleaner-manual",
        "id": "10"
      },
      {
        "code": "E41",
        "title": "Аккумулятор",
        "cause": "Нарушение работы аккумулятора или его контроля.",
        "action": "Выполните штатный перезапуск; повреждённую батарею не заряжайте.",
        "diagnosis": "Проверяем питание и состояние батареи.",
        "model": "V80",
        "source": "https://manuals.plus/ilife/v80-robotic-vacuum-cleaner-manual",
        "id": "11"
      },
      {
        "code": "E42",
        "title": "Передний датчик",
        "cause": "Препятствие, загрязнение или нарушение сигнала переднего датчика.",
        "action": "Очистите доступные окна датчиков.",
        "diagnosis": "Проверяем оптическую систему.",
        "model": "V80",
        "source": "https://manuals.plus/ilife/v80-robotic-vacuum-cleaner-manual",
        "id": "12"
      },
      {
        "code": "E43",
        "title": "Гироскоп",
        "cause": "Нарушение работы гироскопического модуля.",
        "action": "Выполните штатный перезапуск на ровной поверхности.",
        "diagnosis": "Проверяем питание и обмен с датчиком.",
        "model": "V80",
        "source": "https://manuals.plus/ilife/v80-robotic-vacuum-cleaner-manual",
        "id": "13"
      },
      {
        "code": "LO",
        "title": "Низкий заряд",
        "cause": "Заряд недостаточен.",
        "action": "Зарядите штатным устройством.",
        "diagnosis": "При повторении проверяем ёмкость и потребление.",
        "model": "V80",
        "source": "https://manuals.plus/ilife/v80-robotic-vacuum-cleaner-manual",
        "id": "14"
      }
    ]
  },
  {
    "brand": "Polaris",
    "entries": [
      {
        "code": "AUBF",
        "title": "Заблокирован воздушный вход",
        "cause": "Затруднён воздушный поток или перегружен вентилятор.",
        "action": "Очистите контейнер и фильтр согласно инструкции.",
        "diagnosis": "Проверяем воздушный тракт и турбину.",
        "model": "PVCR 0920WV Rufer",
        "source": "https://e52e3ee2-628b-49a9-9e26-e5a61fd72b20.selcdn.net/upload/iblock/ffe/%D0%B8%D0%BD%D1%81%D1%82%D1%80%D1%83%D0%BA%D1%86%D0%B8%D1%8F%20%D0%A0%D0%BE%D0%B1%D0%BE%D1%82-%D0%BF%D1%8B%D0%BB%D0%B5%D1%81%D0%BE%D1%81%20Polaris%20PVCR%200920WV%20Rufer.pdf",
        "id": "1"
      },
      {
        "code": "AUBN",
        "title": "Не установлен пылесборник",
        "cause": "Контейнер отсутствует, установлен неверно или не распознаётся.",
        "action": "Установите контейнер по руководству.",
        "diagnosis": "Проверяем посадку и распознавание.",
        "model": "PVCR 0920WV Rufer",
        "source": "https://e52e3ee2-628b-49a9-9e26-e5a61fd72b20.selcdn.net/upload/iblock/ffe/%D0%B8%D0%BD%D1%81%D1%82%D1%80%D1%83%D0%BA%D1%86%D0%B8%D1%8F%20%D0%A0%D0%BE%D0%B1%D0%BE%D1%82-%D0%BF%D1%8B%D0%BB%D0%B5%D1%81%D0%BE%D1%81%20Polaris%20PVCR%200920WV%20Rufer.pdf",
        "id": "2"
      },
      {
        "code": "E1xx",
        "title": "левый датчик удара",
        "cause": "Сработали указанные датчики или колёса не опираются на пол.",
        "action": "Поставьте робот на ровный пол и проверьте ход бампера.",
        "diagnosis": "Проверяем указанные датчики и подвеску. Символ x обозначает переменную позицию кода.",
        "model": "PVCR 0920WV Rufer",
        "source": "https://e52e3ee2-628b-49a9-9e26-e5a61fd72b20.selcdn.net/upload/iblock/ffe/%D0%B8%D0%BD%D1%81%D1%82%D1%80%D1%83%D0%BA%D1%86%D0%B8%D1%8F%20%D0%A0%D0%BE%D0%B1%D0%BE%D1%82-%D0%BF%D1%8B%D0%BB%D0%B5%D1%81%D0%BE%D1%81%20Polaris%20PVCR%200920WV%20Rufer.pdf",
        "id": "3"
      },
      {
        "code": "E2xx",
        "title": "правый датчик удара",
        "cause": "Сработали указанные датчики или колёса не опираются на пол.",
        "action": "Поставьте робот на ровный пол и проверьте ход бампера.",
        "diagnosis": "Проверяем указанные датчики и подвеску. Символ x обозначает переменную позицию кода.",
        "model": "PVCR 0920WV Rufer",
        "source": "https://e52e3ee2-628b-49a9-9e26-e5a61fd72b20.selcdn.net/upload/iblock/ffe/%D0%B8%D0%BD%D1%81%D1%82%D1%80%D1%83%D0%BA%D1%86%D0%B8%D1%8F%20%D0%A0%D0%BE%D0%B1%D0%BE%D1%82-%D0%BF%D1%8B%D0%BB%D0%B5%D1%81%D0%BE%D1%81%20Polaris%20PVCR%200920WV%20Rufer.pdf",
        "id": "4"
      },
      {
        "code": "E3xx",
        "title": "левый датчик удара; правый датчик удара",
        "cause": "Сработали указанные датчики или колёса не опираются на пол.",
        "action": "Поставьте робот на ровный пол и проверьте ход бампера.",
        "diagnosis": "Проверяем указанные датчики и подвеску. Символ x обозначает переменную позицию кода.",
        "model": "PVCR 0920WV Rufer",
        "source": "https://e52e3ee2-628b-49a9-9e26-e5a61fd72b20.selcdn.net/upload/iblock/ffe/%D0%B8%D0%BD%D1%81%D1%82%D1%80%D1%83%D0%BA%D1%86%D0%B8%D1%8F%20%D0%A0%D0%BE%D0%B1%D0%BE%D1%82-%D0%BF%D1%8B%D0%BB%D0%B5%D1%81%D0%BE%D1%81%20Polaris%20PVCR%200920WV%20Rufer.pdf",
        "id": "5"
      },
      {
        "code": "E4xx",
        "title": "левое колесо без опоры",
        "cause": "Сработали указанные датчики или колёса не опираются на пол.",
        "action": "Поставьте робот на ровный пол и проверьте ход бампера.",
        "diagnosis": "Проверяем указанные датчики и подвеску. Символ x обозначает переменную позицию кода.",
        "model": "PVCR 0920WV Rufer",
        "source": "https://e52e3ee2-628b-49a9-9e26-e5a61fd72b20.selcdn.net/upload/iblock/ffe/%D0%B8%D0%BD%D1%81%D1%82%D1%80%D1%83%D0%BA%D1%86%D0%B8%D1%8F%20%D0%A0%D0%BE%D0%B1%D0%BE%D1%82-%D0%BF%D1%8B%D0%BB%D0%B5%D1%81%D0%BE%D1%81%20Polaris%20PVCR%200920WV%20Rufer.pdf",
        "id": "6"
      },
      {
        "code": "E5xx",
        "title": "левый датчик удара; левое колесо без опоры",
        "cause": "Сработали указанные датчики или колёса не опираются на пол.",
        "action": "Поставьте робот на ровный пол и проверьте ход бампера.",
        "diagnosis": "Проверяем указанные датчики и подвеску. Символ x обозначает переменную позицию кода.",
        "model": "PVCR 0920WV Rufer",
        "source": "https://e52e3ee2-628b-49a9-9e26-e5a61fd72b20.selcdn.net/upload/iblock/ffe/%D0%B8%D0%BD%D1%81%D1%82%D1%80%D1%83%D0%BA%D1%86%D0%B8%D1%8F%20%D0%A0%D0%BE%D0%B1%D0%BE%D1%82-%D0%BF%D1%8B%D0%BB%D0%B5%D1%81%D0%BE%D1%81%20Polaris%20PVCR%200920WV%20Rufer.pdf",
        "id": "7"
      },
      {
        "code": "E6xx",
        "title": "правый датчик удара; левое колесо без опоры",
        "cause": "Сработали указанные датчики или колёса не опираются на пол.",
        "action": "Поставьте робот на ровный пол и проверьте ход бампера.",
        "diagnosis": "Проверяем указанные датчики и подвеску. Символ x обозначает переменную позицию кода.",
        "model": "PVCR 0920WV Rufer",
        "source": "https://e52e3ee2-628b-49a9-9e26-e5a61fd72b20.selcdn.net/upload/iblock/ffe/%D0%B8%D0%BD%D1%81%D1%82%D1%80%D1%83%D0%BA%D1%86%D0%B8%D1%8F%20%D0%A0%D0%BE%D0%B1%D0%BE%D1%82-%D0%BF%D1%8B%D0%BB%D0%B5%D1%81%D0%BE%D1%81%20Polaris%20PVCR%200920WV%20Rufer.pdf",
        "id": "8"
      },
      {
        "code": "E7xx",
        "title": "левый датчик удара; правый датчик удара; левое колесо без опоры",
        "cause": "Сработали указанные датчики или колёса не опираются на пол.",
        "action": "Поставьте робот на ровный пол и проверьте ход бампера.",
        "diagnosis": "Проверяем указанные датчики и подвеску. Символ x обозначает переменную позицию кода.",
        "model": "PVCR 0920WV Rufer",
        "source": "https://e52e3ee2-628b-49a9-9e26-e5a61fd72b20.selcdn.net/upload/iblock/ffe/%D0%B8%D0%BD%D1%81%D1%82%D1%80%D1%83%D0%BA%D1%86%D0%B8%D1%8F%20%D0%A0%D0%BE%D0%B1%D0%BE%D1%82-%D0%BF%D1%8B%D0%BB%D0%B5%D1%81%D0%BE%D1%81%20Polaris%20PVCR%200920WV%20Rufer.pdf",
        "id": "9"
      },
      {
        "code": "E8xx",
        "title": "правое колесо без опоры",
        "cause": "Сработали указанные датчики или колёса не опираются на пол.",
        "action": "Поставьте робот на ровный пол и проверьте ход бампера.",
        "diagnosis": "Проверяем указанные датчики и подвеску. Символ x обозначает переменную позицию кода.",
        "model": "PVCR 0920WV Rufer",
        "source": "https://e52e3ee2-628b-49a9-9e26-e5a61fd72b20.selcdn.net/upload/iblock/ffe/%D0%B8%D0%BD%D1%81%D1%82%D1%80%D1%83%D0%BA%D1%86%D0%B8%D1%8F%20%D0%A0%D0%BE%D0%B1%D0%BE%D1%82-%D0%BF%D1%8B%D0%BB%D0%B5%D1%81%D0%BE%D1%81%20Polaris%20PVCR%200920WV%20Rufer.pdf",
        "id": "10"
      },
      {
        "code": "E9xx",
        "title": "левый датчик удара; правое колесо без опоры",
        "cause": "Сработали указанные датчики или колёса не опираются на пол.",
        "action": "Поставьте робот на ровный пол и проверьте ход бампера.",
        "diagnosis": "Проверяем указанные датчики и подвеску. Символ x обозначает переменную позицию кода.",
        "model": "PVCR 0920WV Rufer",
        "source": "https://e52e3ee2-628b-49a9-9e26-e5a61fd72b20.selcdn.net/upload/iblock/ffe/%D0%B8%D0%BD%D1%81%D1%82%D1%80%D1%83%D0%BA%D1%86%D0%B8%D1%8F%20%D0%A0%D0%BE%D0%B1%D0%BE%D1%82-%D0%BF%D1%8B%D0%BB%D0%B5%D1%81%D0%BE%D1%81%20Polaris%20PVCR%200920WV%20Rufer.pdf",
        "id": "11"
      },
      {
        "code": "EAxx",
        "title": "правый датчик удара; правое колесо без опоры",
        "cause": "Сработали указанные датчики или колёса не опираются на пол.",
        "action": "Поставьте робот на ровный пол и проверьте ход бампера.",
        "diagnosis": "Проверяем указанные датчики и подвеску. Символ x обозначает переменную позицию кода.",
        "model": "PVCR 0920WV Rufer",
        "source": "https://e52e3ee2-628b-49a9-9e26-e5a61fd72b20.selcdn.net/upload/iblock/ffe/%D0%B8%D0%BD%D1%81%D1%82%D1%80%D1%83%D0%BA%D1%86%D0%B8%D1%8F%20%D0%A0%D0%BE%D0%B1%D0%BE%D1%82-%D0%BF%D1%8B%D0%BB%D0%B5%D1%81%D0%BE%D1%81%20Polaris%20PVCR%200920WV%20Rufer.pdf",
        "id": "12"
      },
      {
        "code": "EBxx",
        "title": "левый датчик удара; правый датчик удара; правое колесо без опоры",
        "cause": "Сработали указанные датчики или колёса не опираются на пол.",
        "action": "Поставьте робот на ровный пол и проверьте ход бампера.",
        "diagnosis": "Проверяем указанные датчики и подвеску. Символ x обозначает переменную позицию кода.",
        "model": "PVCR 0920WV Rufer",
        "source": "https://e52e3ee2-628b-49a9-9e26-e5a61fd72b20.selcdn.net/upload/iblock/ffe/%D0%B8%D0%BD%D1%81%D1%82%D1%80%D1%83%D0%BA%D1%86%D0%B8%D1%8F%20%D0%A0%D0%BE%D0%B1%D0%BE%D1%82-%D0%BF%D1%8B%D0%BB%D0%B5%D1%81%D0%BE%D1%81%20Polaris%20PVCR%200920WV%20Rufer.pdf",
        "id": "13"
      },
      {
        "code": "ECxx",
        "title": "левое колесо без опоры; правое колесо без опоры",
        "cause": "Сработали указанные датчики или колёса не опираются на пол.",
        "action": "Поставьте робот на ровный пол и проверьте ход бампера.",
        "diagnosis": "Проверяем указанные датчики и подвеску. Символ x обозначает переменную позицию кода.",
        "model": "PVCR 0920WV Rufer",
        "source": "https://e52e3ee2-628b-49a9-9e26-e5a61fd72b20.selcdn.net/upload/iblock/ffe/%D0%B8%D0%BD%D1%81%D1%82%D1%80%D1%83%D0%BA%D1%86%D0%B8%D1%8F%20%D0%A0%D0%BE%D0%B1%D0%BE%D1%82-%D0%BF%D1%8B%D0%BB%D0%B5%D1%81%D0%BE%D1%81%20Polaris%20PVCR%200920WV%20Rufer.pdf",
        "id": "14"
      },
      {
        "code": "EDxx",
        "title": "левый датчик удара; левое колесо без опоры; правое колесо без опоры",
        "cause": "Сработали указанные датчики или колёса не опираются на пол.",
        "action": "Поставьте робот на ровный пол и проверьте ход бампера.",
        "diagnosis": "Проверяем указанные датчики и подвеску. Символ x обозначает переменную позицию кода.",
        "model": "PVCR 0920WV Rufer",
        "source": "https://e52e3ee2-628b-49a9-9e26-e5a61fd72b20.selcdn.net/upload/iblock/ffe/%D0%B8%D0%BD%D1%81%D1%82%D1%80%D1%83%D0%BA%D1%86%D0%B8%D1%8F%20%D0%A0%D0%BE%D0%B1%D0%BE%D1%82-%D0%BF%D1%8B%D0%BB%D0%B5%D1%81%D0%BE%D1%81%20Polaris%20PVCR%200920WV%20Rufer.pdf",
        "id": "15"
      },
      {
        "code": "EExx",
        "title": "правый датчик удара; левое колесо без опоры; правое колесо без опоры",
        "cause": "Сработали указанные датчики или колёса не опираются на пол.",
        "action": "Поставьте робот на ровный пол и проверьте ход бампера.",
        "diagnosis": "Проверяем указанные датчики и подвеску. Символ x обозначает переменную позицию кода.",
        "model": "PVCR 0920WV Rufer",
        "source": "https://e52e3ee2-628b-49a9-9e26-e5a61fd72b20.selcdn.net/upload/iblock/ffe/%D0%B8%D0%BD%D1%81%D1%82%D1%80%D1%83%D0%BA%D1%86%D0%B8%D1%8F%20%D0%A0%D0%BE%D0%B1%D0%BE%D1%82-%D0%BF%D1%8B%D0%BB%D0%B5%D1%81%D0%BE%D1%81%20Polaris%20PVCR%200920WV%20Rufer.pdf",
        "id": "16"
      },
      {
        "code": "EFxx",
        "title": "левый датчик удара; правый датчик удара; левое колесо без опоры; правое колесо без опоры",
        "cause": "Сработали указанные датчики или колёса не опираются на пол.",
        "action": "Поставьте робот на ровный пол и проверьте ход бампера.",
        "diagnosis": "Проверяем указанные датчики и подвеску. Символ x обозначает переменную позицию кода.",
        "model": "PVCR 0920WV Rufer",
        "source": "https://e52e3ee2-628b-49a9-9e26-e5a61fd72b20.selcdn.net/upload/iblock/ffe/%D0%B8%D0%BD%D1%81%D1%82%D1%80%D1%83%D0%BA%D1%86%D0%B8%D1%8F%20%D0%A0%D0%BE%D0%B1%D0%BE%D1%82-%D0%BF%D1%8B%D0%BB%D0%B5%D1%81%D0%BE%D1%81%20Polaris%20PVCR%200920WV%20Rufer.pdf",
        "id": "17"
      },
      {
        "code": "Exx1",
        "title": "левый нижний датчик",
        "cause": "Срабатывание указанных оптических датчиков.",
        "action": "Очистите соответствующие доступные окна; поставьте робот на ровную поверхность.",
        "diagnosis": "Проверяем оптику и сигналы. x — переменная позиция.",
        "model": "PVCR 0920WV Rufer",
        "source": "https://e52e3ee2-628b-49a9-9e26-e5a61fd72b20.selcdn.net/upload/iblock/ffe/%D0%B8%D0%BD%D1%81%D1%82%D1%80%D1%83%D0%BA%D1%86%D0%B8%D1%8F%20%D0%A0%D0%BE%D0%B1%D0%BE%D1%82-%D0%BF%D1%8B%D0%BB%D0%B5%D1%81%D0%BE%D1%81%20Polaris%20PVCR%200920WV%20Rufer.pdf",
        "id": "18"
      },
      {
        "code": "Exx2",
        "title": "передний нижний датчик",
        "cause": "Срабатывание указанных оптических датчиков.",
        "action": "Очистите соответствующие доступные окна; поставьте робот на ровную поверхность.",
        "diagnosis": "Проверяем оптику и сигналы. x — переменная позиция.",
        "model": "PVCR 0920WV Rufer",
        "source": "https://e52e3ee2-628b-49a9-9e26-e5a61fd72b20.selcdn.net/upload/iblock/ffe/%D0%B8%D0%BD%D1%81%D1%82%D1%80%D1%83%D0%BA%D1%86%D0%B8%D1%8F%20%D0%A0%D0%BE%D0%B1%D0%BE%D1%82-%D0%BF%D1%8B%D0%BB%D0%B5%D1%81%D0%BE%D1%81%20Polaris%20PVCR%200920WV%20Rufer.pdf",
        "id": "19"
      },
      {
        "code": "Exx3",
        "title": "левый нижний датчик; передний нижний датчик",
        "cause": "Срабатывание указанных оптических датчиков.",
        "action": "Очистите соответствующие доступные окна; поставьте робот на ровную поверхность.",
        "diagnosis": "Проверяем оптику и сигналы. x — переменная позиция.",
        "model": "PVCR 0920WV Rufer",
        "source": "https://e52e3ee2-628b-49a9-9e26-e5a61fd72b20.selcdn.net/upload/iblock/ffe/%D0%B8%D0%BD%D1%81%D1%82%D1%80%D1%83%D0%BA%D1%86%D0%B8%D1%8F%20%D0%A0%D0%BE%D0%B1%D0%BE%D1%82-%D0%BF%D1%8B%D0%BB%D0%B5%D1%81%D0%BE%D1%81%20Polaris%20PVCR%200920WV%20Rufer.pdf",
        "id": "20"
      },
      {
        "code": "Exx4",
        "title": "правый нижний датчик",
        "cause": "Срабатывание указанных оптических датчиков.",
        "action": "Очистите соответствующие доступные окна; поставьте робот на ровную поверхность.",
        "diagnosis": "Проверяем оптику и сигналы. x — переменная позиция.",
        "model": "PVCR 0920WV Rufer",
        "source": "https://e52e3ee2-628b-49a9-9e26-e5a61fd72b20.selcdn.net/upload/iblock/ffe/%D0%B8%D0%BD%D1%81%D1%82%D1%80%D1%83%D0%BA%D1%86%D0%B8%D1%8F%20%D0%A0%D0%BE%D0%B1%D0%BE%D1%82-%D0%BF%D1%8B%D0%BB%D0%B5%D1%81%D0%BE%D1%81%20Polaris%20PVCR%200920WV%20Rufer.pdf",
        "id": "21"
      },
      {
        "code": "Exx5",
        "title": "левый нижний датчик; правый нижний датчик",
        "cause": "Срабатывание указанных оптических датчиков.",
        "action": "Очистите соответствующие доступные окна; поставьте робот на ровную поверхность.",
        "diagnosis": "Проверяем оптику и сигналы. x — переменная позиция.",
        "model": "PVCR 0920WV Rufer",
        "source": "https://e52e3ee2-628b-49a9-9e26-e5a61fd72b20.selcdn.net/upload/iblock/ffe/%D0%B8%D0%BD%D1%81%D1%82%D1%80%D1%83%D0%BA%D1%86%D0%B8%D1%8F%20%D0%A0%D0%BE%D0%B1%D0%BE%D1%82-%D0%BF%D1%8B%D0%BB%D0%B5%D1%81%D0%BE%D1%81%20Polaris%20PVCR%200920WV%20Rufer.pdf",
        "id": "22"
      },
      {
        "code": "Exx6",
        "title": "передний нижний датчик; правый нижний датчик",
        "cause": "Срабатывание указанных оптических датчиков.",
        "action": "Очистите соответствующие доступные окна; поставьте робот на ровную поверхность.",
        "diagnosis": "Проверяем оптику и сигналы. x — переменная позиция.",
        "model": "PVCR 0920WV Rufer",
        "source": "https://e52e3ee2-628b-49a9-9e26-e5a61fd72b20.selcdn.net/upload/iblock/ffe/%D0%B8%D0%BD%D1%81%D1%82%D1%80%D1%83%D0%BA%D1%86%D0%B8%D1%8F%20%D0%A0%D0%BE%D0%B1%D0%BE%D1%82-%D0%BF%D1%8B%D0%BB%D0%B5%D1%81%D0%BE%D1%81%20Polaris%20PVCR%200920WV%20Rufer.pdf",
        "id": "23"
      },
      {
        "code": "Exx7",
        "title": "левый нижний датчик; передний нижний датчик; правый нижний датчик",
        "cause": "Срабатывание указанных оптических датчиков.",
        "action": "Очистите соответствующие доступные окна; поставьте робот на ровную поверхность.",
        "diagnosis": "Проверяем оптику и сигналы. x — переменная позиция.",
        "model": "PVCR 0920WV Rufer",
        "source": "https://e52e3ee2-628b-49a9-9e26-e5a61fd72b20.selcdn.net/upload/iblock/ffe/%D0%B8%D0%BD%D1%81%D1%82%D1%80%D1%83%D0%BA%D1%86%D0%B8%D1%8F%20%D0%A0%D0%BE%D0%B1%D0%BE%D1%82-%D0%BF%D1%8B%D0%BB%D0%B5%D1%81%D0%BE%D1%81%20Polaris%20PVCR%200920WV%20Rufer.pdf",
        "id": "24"
      },
      {
        "code": "Exx8",
        "title": "правый передний ИК-датчик",
        "cause": "Срабатывание указанных оптических датчиков.",
        "action": "Очистите соответствующие доступные окна; поставьте робот на ровную поверхность.",
        "diagnosis": "Проверяем оптику и сигналы. x — переменная позиция.",
        "model": "PVCR 0920WV Rufer",
        "source": "https://e52e3ee2-628b-49a9-9e26-e5a61fd72b20.selcdn.net/upload/iblock/ffe/%D0%B8%D0%BD%D1%81%D1%82%D1%80%D1%83%D0%BA%D1%86%D0%B8%D1%8F%20%D0%A0%D0%BE%D0%B1%D0%BE%D1%82-%D0%BF%D1%8B%D0%BB%D0%B5%D1%81%D0%BE%D1%81%20Polaris%20PVCR%200920WV%20Rufer.pdf",
        "id": "25"
      },
      {
        "code": "Exx9",
        "title": "левый нижний датчик; правый передний ИК-датчик",
        "cause": "Срабатывание указанных оптических датчиков.",
        "action": "Очистите соответствующие доступные окна; поставьте робот на ровную поверхность.",
        "diagnosis": "Проверяем оптику и сигналы. x — переменная позиция.",
        "model": "PVCR 0920WV Rufer",
        "source": "https://e52e3ee2-628b-49a9-9e26-e5a61fd72b20.selcdn.net/upload/iblock/ffe/%D0%B8%D0%BD%D1%81%D1%82%D1%80%D1%83%D0%BA%D1%86%D0%B8%D1%8F%20%D0%A0%D0%BE%D0%B1%D0%BE%D1%82-%D0%BF%D1%8B%D0%BB%D0%B5%D1%81%D0%BE%D1%81%20Polaris%20PVCR%200920WV%20Rufer.pdf",
        "id": "26"
      },
      {
        "code": "ExxA",
        "title": "передний нижний датчик; правый передний ИК-датчик",
        "cause": "Срабатывание указанных оптических датчиков.",
        "action": "Очистите соответствующие доступные окна; поставьте робот на ровную поверхность.",
        "diagnosis": "Проверяем оптику и сигналы. x — переменная позиция.",
        "model": "PVCR 0920WV Rufer",
        "source": "https://e52e3ee2-628b-49a9-9e26-e5a61fd72b20.selcdn.net/upload/iblock/ffe/%D0%B8%D0%BD%D1%81%D1%82%D1%80%D1%83%D0%BA%D1%86%D0%B8%D1%8F%20%D0%A0%D0%BE%D0%B1%D0%BE%D1%82-%D0%BF%D1%8B%D0%BB%D0%B5%D1%81%D0%BE%D1%81%20Polaris%20PVCR%200920WV%20Rufer.pdf",
        "id": "27"
      },
      {
        "code": "ExxB",
        "title": "левый нижний датчик; передний нижний датчик; правый передний ИК-датчик",
        "cause": "Срабатывание указанных оптических датчиков.",
        "action": "Очистите соответствующие доступные окна; поставьте робот на ровную поверхность.",
        "diagnosis": "Проверяем оптику и сигналы. x — переменная позиция.",
        "model": "PVCR 0920WV Rufer",
        "source": "https://e52e3ee2-628b-49a9-9e26-e5a61fd72b20.selcdn.net/upload/iblock/ffe/%D0%B8%D0%BD%D1%81%D1%82%D1%80%D1%83%D0%BA%D1%86%D0%B8%D1%8F%20%D0%A0%D0%BE%D0%B1%D0%BE%D1%82-%D0%BF%D1%8B%D0%BB%D0%B5%D1%81%D0%BE%D1%81%20Polaris%20PVCR%200920WV%20Rufer.pdf",
        "id": "28"
      },
      {
        "code": "ExxC",
        "title": "правый нижний датчик; правый передний ИК-датчик",
        "cause": "Срабатывание указанных оптических датчиков.",
        "action": "Очистите соответствующие доступные окна; поставьте робот на ровную поверхность.",
        "diagnosis": "Проверяем оптику и сигналы. x — переменная позиция.",
        "model": "PVCR 0920WV Rufer",
        "source": "https://e52e3ee2-628b-49a9-9e26-e5a61fd72b20.selcdn.net/upload/iblock/ffe/%D0%B8%D0%BD%D1%81%D1%82%D1%80%D1%83%D0%BA%D1%86%D0%B8%D1%8F%20%D0%A0%D0%BE%D0%B1%D0%BE%D1%82-%D0%BF%D1%8B%D0%BB%D0%B5%D1%81%D0%BE%D1%81%20Polaris%20PVCR%200920WV%20Rufer.pdf",
        "id": "29"
      },
      {
        "code": "ExxD",
        "title": "левый нижний датчик; правый нижний датчик; правый передний ИК-датчик",
        "cause": "Срабатывание указанных оптических датчиков.",
        "action": "Очистите соответствующие доступные окна; поставьте робот на ровную поверхность.",
        "diagnosis": "Проверяем оптику и сигналы. x — переменная позиция.",
        "model": "PVCR 0920WV Rufer",
        "source": "https://e52e3ee2-628b-49a9-9e26-e5a61fd72b20.selcdn.net/upload/iblock/ffe/%D0%B8%D0%BD%D1%81%D1%82%D1%80%D1%83%D0%BA%D1%86%D0%B8%D1%8F%20%D0%A0%D0%BE%D0%B1%D0%BE%D1%82-%D0%BF%D1%8B%D0%BB%D0%B5%D1%81%D0%BE%D1%81%20Polaris%20PVCR%200920WV%20Rufer.pdf",
        "id": "30"
      },
      {
        "code": "ExxE",
        "title": "передний нижний датчик; правый нижний датчик; правый передний ИК-датчик",
        "cause": "Срабатывание указанных оптических датчиков.",
        "action": "Очистите соответствующие доступные окна; поставьте робот на ровную поверхность.",
        "diagnosis": "Проверяем оптику и сигналы. x — переменная позиция.",
        "model": "PVCR 0920WV Rufer",
        "source": "https://e52e3ee2-628b-49a9-9e26-e5a61fd72b20.selcdn.net/upload/iblock/ffe/%D0%B8%D0%BD%D1%81%D1%82%D1%80%D1%83%D0%BA%D1%86%D0%B8%D1%8F%20%D0%A0%D0%BE%D0%B1%D0%BE%D1%82-%D0%BF%D1%8B%D0%BB%D0%B5%D1%81%D0%BE%D1%81%20Polaris%20PVCR%200920WV%20Rufer.pdf",
        "id": "31"
      },
      {
        "code": "ExxF",
        "title": "левый нижний датчик; передний нижний датчик; правый нижний датчик; правый передний ИК-датчик",
        "cause": "Срабатывание указанных оптических датчиков.",
        "action": "Очистите соответствующие доступные окна; поставьте робот на ровную поверхность.",
        "diagnosis": "Проверяем оптику и сигналы. x — переменная позиция.",
        "model": "PVCR 0920WV Rufer",
        "source": "https://e52e3ee2-628b-49a9-9e26-e5a61fd72b20.selcdn.net/upload/iblock/ffe/%D0%B8%D0%BD%D1%81%D1%82%D1%80%D1%83%D0%BA%D1%86%D0%B8%D1%8F%20%D0%A0%D0%BE%D0%B1%D0%BE%D1%82-%D0%BF%D1%8B%D0%BB%D0%B5%D1%81%D0%BE%D1%81%20Polaris%20PVCR%200920WV%20Rufer.pdf",
        "id": "32"
      },
      {
        "code": "Ex1x",
        "title": "левый ИК-датчик",
        "cause": "Срабатывание передних оптических датчиков.",
        "action": "Очистите передние окна датчиков.",
        "diagnosis": "Проверяем сигналы указанных датчиков. x — переменная позиция.",
        "model": "PVCR 0920WV Rufer",
        "source": "https://e52e3ee2-628b-49a9-9e26-e5a61fd72b20.selcdn.net/upload/iblock/ffe/%D0%B8%D0%BD%D1%81%D1%82%D1%80%D1%83%D0%BA%D1%86%D0%B8%D1%8F%20%D0%A0%D0%BE%D0%B1%D0%BE%D1%82-%D0%BF%D1%8B%D0%BB%D0%B5%D1%81%D0%BE%D1%81%20Polaris%20PVCR%200920WV%20Rufer.pdf",
        "id": "33"
      },
      {
        "code": "Ex2x",
        "title": "центральный ИК-датчик",
        "cause": "Срабатывание передних оптических датчиков.",
        "action": "Очистите передние окна датчиков.",
        "diagnosis": "Проверяем сигналы указанных датчиков. x — переменная позиция.",
        "model": "PVCR 0920WV Rufer",
        "source": "https://e52e3ee2-628b-49a9-9e26-e5a61fd72b20.selcdn.net/upload/iblock/ffe/%D0%B8%D0%BD%D1%81%D1%82%D1%80%D1%83%D0%BA%D1%86%D0%B8%D1%8F%20%D0%A0%D0%BE%D0%B1%D0%BE%D1%82-%D0%BF%D1%8B%D0%BB%D0%B5%D1%81%D0%BE%D1%81%20Polaris%20PVCR%200920WV%20Rufer.pdf",
        "id": "34"
      },
      {
        "code": "Ex3x",
        "title": "левый ИК-датчик; центральный ИК-датчик",
        "cause": "Срабатывание передних оптических датчиков.",
        "action": "Очистите передние окна датчиков.",
        "diagnosis": "Проверяем сигналы указанных датчиков. x — переменная позиция.",
        "model": "PVCR 0920WV Rufer",
        "source": "https://e52e3ee2-628b-49a9-9e26-e5a61fd72b20.selcdn.net/upload/iblock/ffe/%D0%B8%D0%BD%D1%81%D1%82%D1%80%D1%83%D0%BA%D1%86%D0%B8%D1%8F%20%D0%A0%D0%BE%D0%B1%D0%BE%D1%82-%D0%BF%D1%8B%D0%BB%D0%B5%D1%81%D0%BE%D1%81%20Polaris%20PVCR%200920WV%20Rufer.pdf",
        "id": "35"
      },
      {
        "code": "Ex4x",
        "title": "правый ИК-датчик",
        "cause": "Срабатывание передних оптических датчиков.",
        "action": "Очистите передние окна датчиков.",
        "diagnosis": "Проверяем сигналы указанных датчиков. x — переменная позиция.",
        "model": "PVCR 0920WV Rufer",
        "source": "https://e52e3ee2-628b-49a9-9e26-e5a61fd72b20.selcdn.net/upload/iblock/ffe/%D0%B8%D0%BD%D1%81%D1%82%D1%80%D1%83%D0%BA%D1%86%D0%B8%D1%8F%20%D0%A0%D0%BE%D0%B1%D0%BE%D1%82-%D0%BF%D1%8B%D0%BB%D0%B5%D1%81%D0%BE%D1%81%20Polaris%20PVCR%200920WV%20Rufer.pdf",
        "id": "36"
      },
      {
        "code": "Ex5x",
        "title": "левый ИК-датчик; правый ИК-датчик",
        "cause": "Срабатывание передних оптических датчиков.",
        "action": "Очистите передние окна датчиков.",
        "diagnosis": "Проверяем сигналы указанных датчиков. x — переменная позиция.",
        "model": "PVCR 0920WV Rufer",
        "source": "https://e52e3ee2-628b-49a9-9e26-e5a61fd72b20.selcdn.net/upload/iblock/ffe/%D0%B8%D0%BD%D1%81%D1%82%D1%80%D1%83%D0%BA%D1%86%D0%B8%D1%8F%20%D0%A0%D0%BE%D0%B1%D0%BE%D1%82-%D0%BF%D1%8B%D0%BB%D0%B5%D1%81%D0%BE%D1%81%20Polaris%20PVCR%200920WV%20Rufer.pdf",
        "id": "37"
      },
      {
        "code": "Ex6x",
        "title": "центральный ИК-датчик; правый ИК-датчик",
        "cause": "Срабатывание передних оптических датчиков.",
        "action": "Очистите передние окна датчиков.",
        "diagnosis": "Проверяем сигналы указанных датчиков. x — переменная позиция.",
        "model": "PVCR 0920WV Rufer",
        "source": "https://e52e3ee2-628b-49a9-9e26-e5a61fd72b20.selcdn.net/upload/iblock/ffe/%D0%B8%D0%BD%D1%81%D1%82%D1%80%D1%83%D0%BA%D1%86%D0%B8%D1%8F%20%D0%A0%D0%BE%D0%B1%D0%BE%D1%82-%D0%BF%D1%8B%D0%BB%D0%B5%D1%81%D0%BE%D1%81%20Polaris%20PVCR%200920WV%20Rufer.pdf",
        "id": "38"
      },
      {
        "code": "Ex7x",
        "title": "левый ИК-датчик; центральный ИК-датчик; правый ИК-датчик",
        "cause": "Срабатывание передних оптических датчиков.",
        "action": "Очистите передние окна датчиков.",
        "diagnosis": "Проверяем сигналы указанных датчиков. x — переменная позиция.",
        "model": "PVCR 0920WV Rufer",
        "source": "https://e52e3ee2-628b-49a9-9e26-e5a61fd72b20.selcdn.net/upload/iblock/ffe/%D0%B8%D0%BD%D1%81%D1%82%D1%80%D1%83%D0%BA%D1%86%D0%B8%D1%8F%20%D0%A0%D0%BE%D0%B1%D0%BE%D1%82-%D0%BF%D1%8B%D0%BB%D0%B5%D1%81%D0%BE%D1%81%20Polaris%20PVCR%200920WV%20Rufer.pdf",
        "id": "39"
      },
      {
        "code": "Ex8x",
        "title": "датчик стены",
        "cause": "Срабатывание передних оптических датчиков.",
        "action": "Очистите передние окна датчиков.",
        "diagnosis": "Проверяем сигналы указанных датчиков. x — переменная позиция.",
        "model": "PVCR 0920WV Rufer",
        "source": "https://e52e3ee2-628b-49a9-9e26-e5a61fd72b20.selcdn.net/upload/iblock/ffe/%D0%B8%D0%BD%D1%81%D1%82%D1%80%D1%83%D0%BA%D1%86%D0%B8%D1%8F%20%D0%A0%D0%BE%D0%B1%D0%BE%D1%82-%D0%BF%D1%8B%D0%BB%D0%B5%D1%81%D0%BE%D1%81%20Polaris%20PVCR%200920WV%20Rufer.pdf",
        "id": "40"
      },
      {
        "code": "Ex9x",
        "title": "левый ИК-датчик; датчик стены",
        "cause": "Срабатывание передних оптических датчиков.",
        "action": "Очистите передние окна датчиков.",
        "diagnosis": "Проверяем сигналы указанных датчиков. x — переменная позиция.",
        "model": "PVCR 0920WV Rufer",
        "source": "https://e52e3ee2-628b-49a9-9e26-e5a61fd72b20.selcdn.net/upload/iblock/ffe/%D0%B8%D0%BD%D1%81%D1%82%D1%80%D1%83%D0%BA%D1%86%D0%B8%D1%8F%20%D0%A0%D0%BE%D0%B1%D0%BE%D1%82-%D0%BF%D1%8B%D0%BB%D0%B5%D1%81%D0%BE%D1%81%20Polaris%20PVCR%200920WV%20Rufer.pdf",
        "id": "41"
      },
      {
        "code": "ExAx",
        "title": "центральный ИК-датчик; датчик стены",
        "cause": "Срабатывание передних оптических датчиков.",
        "action": "Очистите передние окна датчиков.",
        "diagnosis": "Проверяем сигналы указанных датчиков. x — переменная позиция.",
        "model": "PVCR 0920WV Rufer",
        "source": "https://e52e3ee2-628b-49a9-9e26-e5a61fd72b20.selcdn.net/upload/iblock/ffe/%D0%B8%D0%BD%D1%81%D1%82%D1%80%D1%83%D0%BA%D1%86%D0%B8%D1%8F%20%D0%A0%D0%BE%D0%B1%D0%BE%D1%82-%D0%BF%D1%8B%D0%BB%D0%B5%D1%81%D0%BE%D1%81%20Polaris%20PVCR%200920WV%20Rufer.pdf",
        "id": "42"
      },
      {
        "code": "ExBx",
        "title": "левый ИК-датчик; центральный ИК-датчик; датчик стены",
        "cause": "Срабатывание передних оптических датчиков.",
        "action": "Очистите передние окна датчиков.",
        "diagnosis": "Проверяем сигналы указанных датчиков. x — переменная позиция.",
        "model": "PVCR 0920WV Rufer",
        "source": "https://e52e3ee2-628b-49a9-9e26-e5a61fd72b20.selcdn.net/upload/iblock/ffe/%D0%B8%D0%BD%D1%81%D1%82%D1%80%D1%83%D0%BA%D1%86%D0%B8%D1%8F%20%D0%A0%D0%BE%D0%B1%D0%BE%D1%82-%D0%BF%D1%8B%D0%BB%D0%B5%D1%81%D0%BE%D1%81%20Polaris%20PVCR%200920WV%20Rufer.pdf",
        "id": "43"
      },
      {
        "code": "ExCx",
        "title": "правый ИК-датчик; датчик стены",
        "cause": "Срабатывание передних оптических датчиков.",
        "action": "Очистите передние окна датчиков.",
        "diagnosis": "Проверяем сигналы указанных датчиков. x — переменная позиция.",
        "model": "PVCR 0920WV Rufer",
        "source": "https://e52e3ee2-628b-49a9-9e26-e5a61fd72b20.selcdn.net/upload/iblock/ffe/%D0%B8%D0%BD%D1%81%D1%82%D1%80%D1%83%D0%BA%D1%86%D0%B8%D1%8F%20%D0%A0%D0%BE%D0%B1%D0%BE%D1%82-%D0%BF%D1%8B%D0%BB%D0%B5%D1%81%D0%BE%D1%81%20Polaris%20PVCR%200920WV%20Rufer.pdf",
        "id": "44"
      },
      {
        "code": "ExDx",
        "title": "левый ИК-датчик; правый ИК-датчик; датчик стены",
        "cause": "Срабатывание передних оптических датчиков.",
        "action": "Очистите передние окна датчиков.",
        "diagnosis": "Проверяем сигналы указанных датчиков. x — переменная позиция.",
        "model": "PVCR 0920WV Rufer",
        "source": "https://e52e3ee2-628b-49a9-9e26-e5a61fd72b20.selcdn.net/upload/iblock/ffe/%D0%B8%D0%BD%D1%81%D1%82%D1%80%D1%83%D0%BA%D1%86%D0%B8%D1%8F%20%D0%A0%D0%BE%D0%B1%D0%BE%D1%82-%D0%BF%D1%8B%D0%BB%D0%B5%D1%81%D0%BE%D1%81%20Polaris%20PVCR%200920WV%20Rufer.pdf",
        "id": "45"
      },
      {
        "code": "ExEx",
        "title": "центральный ИК-датчик; правый ИК-датчик; датчик стены",
        "cause": "Срабатывание передних оптических датчиков.",
        "action": "Очистите передние окна датчиков.",
        "diagnosis": "Проверяем сигналы указанных датчиков. x — переменная позиция.",
        "model": "PVCR 0920WV Rufer",
        "source": "https://e52e3ee2-628b-49a9-9e26-e5a61fd72b20.selcdn.net/upload/iblock/ffe/%D0%B8%D0%BD%D1%81%D1%82%D1%80%D1%83%D0%BA%D1%86%D0%B8%D1%8F%20%D0%A0%D0%BE%D0%B1%D0%BE%D1%82-%D0%BF%D1%8B%D0%BB%D0%B5%D1%81%D0%BE%D1%81%20Polaris%20PVCR%200920WV%20Rufer.pdf",
        "id": "46"
      },
      {
        "code": "ExFx",
        "title": "левый ИК-датчик; центральный ИК-датчик; правый ИК-датчик; датчик стены",
        "cause": "Срабатывание передних оптических датчиков.",
        "action": "Очистите передние окна датчиков.",
        "diagnosis": "Проверяем сигналы указанных датчиков. x — переменная позиция.",
        "model": "PVCR 0920WV Rufer",
        "source": "https://e52e3ee2-628b-49a9-9e26-e5a61fd72b20.selcdn.net/upload/iblock/ffe/%D0%B8%D0%BD%D1%81%D1%82%D1%80%D1%83%D0%BA%D1%86%D0%B8%D1%8F%20%D0%A0%D0%BE%D0%B1%D0%BE%D1%82-%D0%BF%D1%8B%D0%BB%D0%B5%D1%81%D0%BE%D1%81%20Polaris%20PVCR%200920WV%20Rufer.pdf",
        "id": "47"
      },
      {
        "code": "L01x",
        "title": "Перегрузка вентилятора",
        "cause": "Затруднён воздушный поток или перегружен вентилятор.",
        "action": "Очистите контейнер и фильтр согласно инструкции.",
        "diagnosis": "Проверяем воздушный тракт и турбину.",
        "model": "PVCR 0920WV Rufer",
        "source": "https://e52e3ee2-628b-49a9-9e26-e5a61fd72b20.selcdn.net/upload/iblock/ffe/%D0%B8%D0%BD%D1%81%D1%82%D1%80%D1%83%D0%BA%D1%86%D0%B8%D1%8F%20%D0%A0%D0%BE%D0%B1%D0%BE%D1%82-%D0%BF%D1%8B%D0%BB%D0%B5%D1%81%D0%BE%D1%81%20Polaris%20PVCR%200920WV%20Rufer.pdf",
        "id": "48"
      },
      {
        "code": "L0x1",
        "title": "Перегрузка: левое колесо",
        "cause": "Повышенная механическая нагрузка на указанные узлы.",
        "action": "Выключите прибор и очистите доступные механизмы.",
        "diagnosis": "Проверяем привод каждого указанного узла. x — переменная позиция.",
        "model": "PVCR 0920WV Rufer",
        "source": "https://e52e3ee2-628b-49a9-9e26-e5a61fd72b20.selcdn.net/upload/iblock/ffe/%D0%B8%D0%BD%D1%81%D1%82%D1%80%D1%83%D0%BA%D1%86%D0%B8%D1%8F%20%D0%A0%D0%BE%D0%B1%D0%BE%D1%82-%D0%BF%D1%8B%D0%BB%D0%B5%D1%81%D0%BE%D1%81%20Polaris%20PVCR%200920WV%20Rufer.pdf",
        "id": "49"
      },
      {
        "code": "L0x2",
        "title": "Перегрузка: правое колесо",
        "cause": "Повышенная механическая нагрузка на указанные узлы.",
        "action": "Выключите прибор и очистите доступные механизмы.",
        "diagnosis": "Проверяем привод каждого указанного узла. x — переменная позиция.",
        "model": "PVCR 0920WV Rufer",
        "source": "https://e52e3ee2-628b-49a9-9e26-e5a61fd72b20.selcdn.net/upload/iblock/ffe/%D0%B8%D0%BD%D1%81%D1%82%D1%80%D1%83%D0%BA%D1%86%D0%B8%D1%8F%20%D0%A0%D0%BE%D0%B1%D0%BE%D1%82-%D0%BF%D1%8B%D0%BB%D0%B5%D1%81%D0%BE%D1%81%20Polaris%20PVCR%200920WV%20Rufer.pdf",
        "id": "50"
      },
      {
        "code": "L0x3",
        "title": "Перегрузка: левое колесо, правое колесо",
        "cause": "Повышенная механическая нагрузка на указанные узлы.",
        "action": "Выключите прибор и очистите доступные механизмы.",
        "diagnosis": "Проверяем привод каждого указанного узла. x — переменная позиция.",
        "model": "PVCR 0920WV Rufer",
        "source": "https://e52e3ee2-628b-49a9-9e26-e5a61fd72b20.selcdn.net/upload/iblock/ffe/%D0%B8%D0%BD%D1%81%D1%82%D1%80%D1%83%D0%BA%D1%86%D0%B8%D1%8F%20%D0%A0%D0%BE%D0%B1%D0%BE%D1%82-%D0%BF%D1%8B%D0%BB%D0%B5%D1%81%D0%BE%D1%81%20Polaris%20PVCR%200920WV%20Rufer.pdf",
        "id": "51"
      },
      {
        "code": "L0x4",
        "title": "Перегрузка: левая боковая щётка",
        "cause": "Повышенная механическая нагрузка на указанные узлы.",
        "action": "Выключите прибор и очистите доступные механизмы.",
        "diagnosis": "Проверяем привод каждого указанного узла. x — переменная позиция.",
        "model": "PVCR 0920WV Rufer",
        "source": "https://e52e3ee2-628b-49a9-9e26-e5a61fd72b20.selcdn.net/upload/iblock/ffe/%D0%B8%D0%BD%D1%81%D1%82%D1%80%D1%83%D0%BA%D1%86%D0%B8%D1%8F%20%D0%A0%D0%BE%D0%B1%D0%BE%D1%82-%D0%BF%D1%8B%D0%BB%D0%B5%D1%81%D0%BE%D1%81%20Polaris%20PVCR%200920WV%20Rufer.pdf",
        "id": "52"
      },
      {
        "code": "L0x5",
        "title": "Перегрузка: левое колесо, левая боковая щётка",
        "cause": "Повышенная механическая нагрузка на указанные узлы.",
        "action": "Выключите прибор и очистите доступные механизмы.",
        "diagnosis": "Проверяем привод каждого указанного узла. x — переменная позиция.",
        "model": "PVCR 0920WV Rufer",
        "source": "https://e52e3ee2-628b-49a9-9e26-e5a61fd72b20.selcdn.net/upload/iblock/ffe/%D0%B8%D0%BD%D1%81%D1%82%D1%80%D1%83%D0%BA%D1%86%D0%B8%D1%8F%20%D0%A0%D0%BE%D0%B1%D0%BE%D1%82-%D0%BF%D1%8B%D0%BB%D0%B5%D1%81%D0%BE%D1%81%20Polaris%20PVCR%200920WV%20Rufer.pdf",
        "id": "53"
      },
      {
        "code": "L0x6",
        "title": "Перегрузка: правое колесо, левая боковая щётка",
        "cause": "Повышенная механическая нагрузка на указанные узлы.",
        "action": "Выключите прибор и очистите доступные механизмы.",
        "diagnosis": "Проверяем привод каждого указанного узла. x — переменная позиция.",
        "model": "PVCR 0920WV Rufer",
        "source": "https://e52e3ee2-628b-49a9-9e26-e5a61fd72b20.selcdn.net/upload/iblock/ffe/%D0%B8%D0%BD%D1%81%D1%82%D1%80%D1%83%D0%BA%D1%86%D0%B8%D1%8F%20%D0%A0%D0%BE%D0%B1%D0%BE%D1%82-%D0%BF%D1%8B%D0%BB%D0%B5%D1%81%D0%BE%D1%81%20Polaris%20PVCR%200920WV%20Rufer.pdf",
        "id": "54"
      },
      {
        "code": "L0x7",
        "title": "Перегрузка: левое колесо, правое колесо, левая боковая щётка",
        "cause": "Повышенная механическая нагрузка на указанные узлы.",
        "action": "Выключите прибор и очистите доступные механизмы.",
        "diagnosis": "Проверяем привод каждого указанного узла. x — переменная позиция.",
        "model": "PVCR 0920WV Rufer",
        "source": "https://e52e3ee2-628b-49a9-9e26-e5a61fd72b20.selcdn.net/upload/iblock/ffe/%D0%B8%D0%BD%D1%81%D1%82%D1%80%D1%83%D0%BA%D1%86%D0%B8%D1%8F%20%D0%A0%D0%BE%D0%B1%D0%BE%D1%82-%D0%BF%D1%8B%D0%BB%D0%B5%D1%81%D0%BE%D1%81%20Polaris%20PVCR%200920WV%20Rufer.pdf",
        "id": "55"
      },
      {
        "code": "L0x8",
        "title": "Перегрузка: правая боковая щётка",
        "cause": "Повышенная механическая нагрузка на указанные узлы.",
        "action": "Выключите прибор и очистите доступные механизмы.",
        "diagnosis": "Проверяем привод каждого указанного узла. x — переменная позиция.",
        "model": "PVCR 0920WV Rufer",
        "source": "https://e52e3ee2-628b-49a9-9e26-e5a61fd72b20.selcdn.net/upload/iblock/ffe/%D0%B8%D0%BD%D1%81%D1%82%D1%80%D1%83%D0%BA%D1%86%D0%B8%D1%8F%20%D0%A0%D0%BE%D0%B1%D0%BE%D1%82-%D0%BF%D1%8B%D0%BB%D0%B5%D1%81%D0%BE%D1%81%20Polaris%20PVCR%200920WV%20Rufer.pdf",
        "id": "56"
      },
      {
        "code": "L0x9",
        "title": "Перегрузка: левое колесо, правая боковая щётка",
        "cause": "Повышенная механическая нагрузка на указанные узлы.",
        "action": "Выключите прибор и очистите доступные механизмы.",
        "diagnosis": "Проверяем привод каждого указанного узла. x — переменная позиция.",
        "model": "PVCR 0920WV Rufer",
        "source": "https://e52e3ee2-628b-49a9-9e26-e5a61fd72b20.selcdn.net/upload/iblock/ffe/%D0%B8%D0%BD%D1%81%D1%82%D1%80%D1%83%D0%BA%D1%86%D0%B8%D1%8F%20%D0%A0%D0%BE%D0%B1%D0%BE%D1%82-%D0%BF%D1%8B%D0%BB%D0%B5%D1%81%D0%BE%D1%81%20Polaris%20PVCR%200920WV%20Rufer.pdf",
        "id": "57"
      },
      {
        "code": "L0xA",
        "title": "Перегрузка: правое колесо, правая боковая щётка",
        "cause": "Повышенная механическая нагрузка на указанные узлы.",
        "action": "Выключите прибор и очистите доступные механизмы.",
        "diagnosis": "Проверяем привод каждого указанного узла. x — переменная позиция.",
        "model": "PVCR 0920WV Rufer",
        "source": "https://e52e3ee2-628b-49a9-9e26-e5a61fd72b20.selcdn.net/upload/iblock/ffe/%D0%B8%D0%BD%D1%81%D1%82%D1%80%D1%83%D0%BA%D1%86%D0%B8%D1%8F%20%D0%A0%D0%BE%D0%B1%D0%BE%D1%82-%D0%BF%D1%8B%D0%BB%D0%B5%D1%81%D0%BE%D1%81%20Polaris%20PVCR%200920WV%20Rufer.pdf",
        "id": "58"
      },
      {
        "code": "L0xB",
        "title": "Перегрузка: левое колесо, правое колесо, правая боковая щётка",
        "cause": "Повышенная механическая нагрузка на указанные узлы.",
        "action": "Выключите прибор и очистите доступные механизмы.",
        "diagnosis": "Проверяем привод каждого указанного узла. x — переменная позиция.",
        "model": "PVCR 0920WV Rufer",
        "source": "https://e52e3ee2-628b-49a9-9e26-e5a61fd72b20.selcdn.net/upload/iblock/ffe/%D0%B8%D0%BD%D1%81%D1%82%D1%80%D1%83%D0%BA%D1%86%D0%B8%D1%8F%20%D0%A0%D0%BE%D0%B1%D0%BE%D1%82-%D0%BF%D1%8B%D0%BB%D0%B5%D1%81%D0%BE%D1%81%20Polaris%20PVCR%200920WV%20Rufer.pdf",
        "id": "59"
      },
      {
        "code": "L0xC",
        "title": "Перегрузка: левая боковая щётка, правая боковая щётка",
        "cause": "Повышенная механическая нагрузка на указанные узлы.",
        "action": "Выключите прибор и очистите доступные механизмы.",
        "diagnosis": "Проверяем привод каждого указанного узла. x — переменная позиция.",
        "model": "PVCR 0920WV Rufer",
        "source": "https://e52e3ee2-628b-49a9-9e26-e5a61fd72b20.selcdn.net/upload/iblock/ffe/%D0%B8%D0%BD%D1%81%D1%82%D1%80%D1%83%D0%BA%D1%86%D0%B8%D1%8F%20%D0%A0%D0%BE%D0%B1%D0%BE%D1%82-%D0%BF%D1%8B%D0%BB%D0%B5%D1%81%D0%BE%D1%81%20Polaris%20PVCR%200920WV%20Rufer.pdf",
        "id": "60"
      },
      {
        "code": "L0xD",
        "title": "Перегрузка: левое колесо, левая боковая щётка, правая боковая щётка",
        "cause": "Повышенная механическая нагрузка на указанные узлы.",
        "action": "Выключите прибор и очистите доступные механизмы.",
        "diagnosis": "Проверяем привод каждого указанного узла. x — переменная позиция.",
        "model": "PVCR 0920WV Rufer",
        "source": "https://e52e3ee2-628b-49a9-9e26-e5a61fd72b20.selcdn.net/upload/iblock/ffe/%D0%B8%D0%BD%D1%81%D1%82%D1%80%D1%83%D0%BA%D1%86%D0%B8%D1%8F%20%D0%A0%D0%BE%D0%B1%D0%BE%D1%82-%D0%BF%D1%8B%D0%BB%D0%B5%D1%81%D0%BE%D1%81%20Polaris%20PVCR%200920WV%20Rufer.pdf",
        "id": "61"
      },
      {
        "code": "L0xE",
        "title": "Перегрузка: правое колесо, левая боковая щётка, правая боковая щётка",
        "cause": "Повышенная механическая нагрузка на указанные узлы.",
        "action": "Выключите прибор и очистите доступные механизмы.",
        "diagnosis": "Проверяем привод каждого указанного узла. x — переменная позиция.",
        "model": "PVCR 0920WV Rufer",
        "source": "https://e52e3ee2-628b-49a9-9e26-e5a61fd72b20.selcdn.net/upload/iblock/ffe/%D0%B8%D0%BD%D1%81%D1%82%D1%80%D1%83%D0%BA%D1%86%D0%B8%D1%8F%20%D0%A0%D0%BE%D0%B1%D0%BE%D1%82-%D0%BF%D1%8B%D0%BB%D0%B5%D1%81%D0%BE%D1%81%20Polaris%20PVCR%200920WV%20Rufer.pdf",
        "id": "62"
      },
      {
        "code": "L0xF",
        "title": "Перегрузка: левое колесо, правое колесо, левая боковая щётка, правая боковая щётка",
        "cause": "Повышенная механическая нагрузка на указанные узлы.",
        "action": "Выключите прибор и очистите доступные механизмы.",
        "diagnosis": "Проверяем привод каждого указанного узла. x — переменная позиция.",
        "model": "PVCR 0920WV Rufer",
        "source": "https://e52e3ee2-628b-49a9-9e26-e5a61fd72b20.selcdn.net/upload/iblock/ffe/%D0%B8%D0%BD%D1%81%D1%82%D1%80%D1%83%D0%BA%D1%86%D0%B8%D1%8F%20%D0%A0%D0%BE%D0%B1%D0%BE%D1%82-%D0%BF%D1%8B%D0%BB%D0%B5%D1%81%D0%BE%D1%81%20Polaris%20PVCR%200920WV%20Rufer.pdf",
        "id": "63"
      }
    ]
  },
  {
    "brand": "Eufy",
    "entries": [
      {
        "code": "Error 9",
        "title": "Ошибка магнитного ограничения",
        "cause": "Неподходящая магнитная лента или нарушение распознавания границы.",
        "action": "Проверьте совместимость магнитной ленты и положение робота.",
        "diagnosis": "Проверяем распознавание ограничения.",
        "model": "L70 Hybrid",
        "source": "https://service.eufy.com/article-description/What-should-I-do-if-my-RoboVac-L70-Hybrid-stops-with-Error-9",
        "id": "1"
      }
    ]
  }
];
export const robotFaults=[["Не включается","Аккумулятор, питание платы, кнопки, зарядная цепь","Проверяем питание и условия запуска."],["Не заряжается","Контакты, база, аккумулятор, BMS","Различаем отказ станции и робота."],["Быстро разряжается","Износ батареи или повышенная нагрузка","Проверяем ёмкость и потребление."],["Не видит базу","ИК-ориентиры, карта, загрязнение датчиков","Проверяем сигналы и условия размещения."],["Вращается на месте","Колесо, энкодер, датчики перепада","Сравниваем работу приводов."],["Не строит карту","LDS, камера, одометрия, программный сбой","Определяем источник нарушения навигации."],["Не вращается LiDAR","Привод, заклинивание, питание","Проверяем модуль без подмены диагноза."],["Не всасывает мусор","Фильтр, воздуховод, турбина","Проверяем проходимость и тягу."],["Не вращается основная щётка","Намотанные волосы, редуктор, двигатель","Диагностика механики и управления."],["Не вращается боковая щётка","Загрязнение, мотор, редуктор","Проверяем привод."],["Не подаёт воду","Бак, клапан, насос, засор","Проверяем водяной тракт."],["Не видит контейнер","Посадка, магнит, датчик Холла или другая система распознавания","Уточняем конструкцию по модели."],["Не видит бак воды","Датчик присутствия, поплавок, контакты","Проверяем сигнал распознавания."],["Не поднимает салфетки","Привод подъёма, позиционирование","Проверяем механизм."],["Не вращает салфетки","Редуктор, мотор, механическое сопротивление","Проверяем привод влажной уборки."],["Не подключается к Wi-Fi","Настройки сети, регион, приложение, модуль","Исключаем программные и сетевые причины."],["Перезагружается","Питание, батарея, программный сбой","Проверяем стабильность питания."],["Не загружается после обновления","Сбой программного обеспечения или аппаратная неисправность","Проверяем доступные штатные способы восстановления."],["Попала вода внутрь","Коррозия, замыкание, повреждение соединений","Не включать и не заряжать; необходим осмотр."],["Станция не забирает мусор","Мешок, канал, турбина, уплотнение","Проверяем герметичность и воздушный тракт."],["Станция не набирает воду","Бак, клапан, насос, датчик","Проверяем систему подачи."],["Станция не откачивает грязную воду","Уплотнение бака, засор, насос, контроль уровня","Диагностируем слив."],["Станция не сушит салфетки","Вентилятор, нагреватель, программа","Проверяем систему сушки."],["Вода остаётся в поддоне","Засор, насос, датчик уровня","Прекращаем промывку до проверки."]];
export const robotPrices=[{"name":"Диагностика","price":30},{"name":"Чистка механизмов","price":35},{"name":"Замена боковой щётки (работа)","price":30},{"name":"Ремонт привода колеса","price":45},{"name":"Ремонт основной щётки","price":45},{"name":"Замена аккумулятора (работа)","price":35},{"name":"Диагностика LiDAR","price":45},{"name":"Ремонт подачи воды","price":45},{"name":"Ремонт турбины","price":55},{"name":"Диагностика станции","price":45},{"name":"Ремонт откачки мусора","price":60},{"name":"Ремонт системы промывки","price":60},{"name":"Ремонт платы управления","price":85}];

export const robotFaultGroups=[
  {
    "title": "Питание и зарядка",
    "entries": [
      [
        "Не включается",
        "Аккумулятор, питание платы, кнопки, зарядная цепь",
        "Проверяем питание и условия запуска."
      ],
      [
        "Не заряжается",
        "Контакты, база, аккумулятор, BMS",
        "Различаем отказ станции и робота."
      ],
      [
        "Быстро разряжается",
        "Износ батареи или повышенная нагрузка",
        "Проверяем ёмкость и потребление."
      ],
      [
        "Перезагружается",
        "Питание, батарея, программный сбой",
        "Проверяем стабильность питания."
      ],
      [
        "Выключается под нагрузкой",
        "Просадка напряжения аккумулятора, перегрузка привода или питание платы",
        "Сопоставляем напряжение и потребление при запуске узлов."
      ],
      [
        "Заряжается до определённого процента",
        "Температура, состояние батареи, зарядная цепь или индикация",
        "Проверяем процесс зарядки и параметры батареи."
      ],
      [
        "Не выходит из режима зарядки",
        "Контакты, сигнал станции, управление питанием",
        "Проверяем обмен и условия запуска."
      ],
      [
        "Нагревается при зарядке",
        "Батарея, контакты или зарядная цепь",
        "Прекратите зарядку при необычном нагреве; проверяем питание и температурный контроль."
      ],
      [
        "Не включается после замены аккумулятора",
        "Несовместимость батареи, разъём, защита или питание",
        "Сверяем характеристики и ревизию батареи."
      ]
    ],
    "id": "1"
  },
  {
    "title": "Навигация и датчики",
    "entries": [
      [
        "Не видит базу",
        "ИК-ориентиры, карта, загрязнение датчиков",
        "Проверяем сигналы и условия размещения."
      ],
      [
        "Вращается на месте",
        "Колесо, энкодер, датчики перепада",
        "Сравниваем работу приводов."
      ],
      [
        "Не строит карту",
        "LDS, камера, одометрия, программный сбой",
        "Определяем источник нарушения навигации."
      ],
      [
        "Не вращается LiDAR",
        "Привод, заклинивание, питание",
        "Проверяем модуль без подмены диагноза."
      ],
      [
        "Теряет карту",
        "Сбой позиционирования, перемещение базы, настройки или память",
        "Проверяем воспроизводимость и условия построения карты."
      ],
      [
        "Не видит препятствия",
        "Камера, ToF, ИК-датчик или бампер",
        "Проверяем конкретную систему обнаружения."
      ],
      [
        "Боится тёмного пола",
        "Особенности оптических датчиков перепада высоты",
        "Проверяем датчики и условия поверхности; защиту от падения не отключаем."
      ],
      [
        "Падает со ступеней",
        "Загрязнение или отказ датчиков перепада",
        "Прекратите использование возле лестниц; проверяем защиту."
      ],
      [
        "Постоянно сообщает о бампере",
        "Заедание механизма или сигнал датчика",
        "Проверяем свободный ход и обратную связь."
      ],
      [
        "Карта повёрнута или раздваивается",
        "Нарушение локализации, одометрии или LDS",
        "Сравниваем показания навигационных узлов."
      ],
      [
        "Не распознаёт ковёр",
        "Датчик ковра, загрязнение или настройки модели",
        "Проверяем распознавание поверхности и режимы."
      ],
      [
        "Не едет вдоль стены",
        "Боковой датчик, одометрия или механика",
        "Проверяем сигнал датчика стены и привод."
      ]
    ],
    "id": "2"
  },
  {
    "title": "Колёса, щётки и всасывание",
    "entries": [
      [
        "Не всасывает мусор",
        "Фильтр, воздуховод, турбина",
        "Проверяем проходимость и тягу."
      ],
      [
        "Не вращается основная щётка",
        "Намотанные волосы, редуктор, двигатель",
        "Диагностика механики и управления."
      ],
      [
        "Не вращается боковая щётка",
        "Загрязнение, мотор, редуктор",
        "Проверяем привод."
      ],
      [
        "Едет рывками",
        "Редуктор, энкодер, мотор или управление",
        "Сравниваем работу колёс под нагрузкой."
      ],
      [
        "Одно колесо не возвращается",
        "Подвеска, пружина или заклинивание",
        "Проверяем механический ход."
      ],
      [
        "Громко гудит при уборке",
        "Турбина, подшипники, посторонний предмет",
        "Локализуем источник шума."
      ],
      [
        "Слабое всасывание на максимуме",
        "Фильтр, негерметичность или износ турбины",
        "Проверяем воздушный тракт и работу мотора."
      ],
      [
        "Не поднимает основную щётку",
        "Механизм подъёма, датчик положения или управление",
        "Проверяем конструкцию и привод."
      ],
      [
        "Щётка вращается только без нагрузки",
        "Износ редуктора, мотор или ограничение тока",
        "Проверяем механическую нагрузку и привод."
      ]
    ],
    "id": "3"
  },
  {
    "title": "Влажная уборка и распознавание модулей",
    "entries": [
      [
        "Не подаёт воду",
        "Бак, клапан, насос, засор",
        "Проверяем водяной тракт."
      ],
      [
        "Не видит контейнер",
        "Посадка, магнит, датчик Холла или другая система распознавания",
        "Уточняем конструкцию по модели."
      ],
      [
        "Не видит бак воды",
        "Датчик присутствия, поплавок, контакты",
        "Проверяем сигнал распознавания."
      ],
      [
        "Не поднимает салфетки",
        "Привод подъёма, позиционирование",
        "Проверяем механизм."
      ],
      [
        "Не вращает салфетки",
        "Редуктор, мотор, механическое сопротивление",
        "Проверяем привод влажной уборки."
      ],
      [
        "Слишком много воды на полу",
        "Клапан, насос, негерметичность или настройки",
        "Проверяем дозирование и герметичность."
      ],
      [
        "Одна салфетка остаётся сухой",
        "Канал подачи, загрязнение или распределение воды",
        "Проверяем равномерность подачи."
      ],
      [
        "Не распознаёт держатели салфеток",
        "Магниты, датчики присутствия или посадка",
        "Сверяем конструкцию и сигналы."
      ],
      [
        "Не выдвигает боковую салфетку",
        "Механизм выдвижения, мотор или позиционирование",
        "Проверяем механический ход и обратную связь."
      ],
      [
        "Не работает вибрационная мойка",
        "Привод вибрации, соединения или управление",
        "Проверяем узел по модели."
      ],
      [
        "Течёт из бака в выключенном состоянии",
        "Уплотнение или клапан",
        "Определяем источник утечки."
      ],
      [
        "Не видит модули после замены платы",
        "Несовместимость ревизии, соединения или датчики",
        "Сверяем артикул платы и сигналы распознавания."
      ]
    ],
    "id": "4"
  },
  {
    "title": "Станции самоочистки",
    "entries": [
      [
        "Станция не забирает мусор",
        "Мешок, канал, турбина, уплотнение",
        "Проверяем герметичность и воздушный тракт."
      ],
      [
        "Станция не набирает воду",
        "Бак, клапан, насос, датчик",
        "Проверяем систему подачи."
      ],
      [
        "Станция не откачивает грязную воду",
        "Уплотнение бака, засор, насос, контроль уровня",
        "Диагностируем слив."
      ],
      [
        "Станция не сушит салфетки",
        "Вентилятор, нагреватель, программа",
        "Проверяем систему сушки."
      ],
      [
        "Вода остаётся в поддоне",
        "Засор, насос, датчик уровня",
        "Прекращаем промывку до проверки."
      ],
      [
        "Станция не включается",
        "Сетевое питание, блок питания или управление",
        "Проверяем питание станции."
      ],
      [
        "Не видит бак чистой воды",
        "Посадка, поплавок или датчик присутствия",
        "Проверяем конструкцию распознавания."
      ],
      [
        "Не видит бак грязной воды",
        "Посадка, датчик или нарушение герметичности",
        "Проверяем уплотнения и сигнал присутствия."
      ],
      [
        "Сообщает о полном баке при пустом баке",
        "Датчик уровня, поплавок или загрязнение",
        "Проверяем фактический уровень и сигнал."
      ],
      [
        "Не распознаёт мешок для мусора",
        "Посадка, датчик или крышка",
        "Проверяем механизм распознавания."
      ],
      [
        "Не промывает салфетки",
        "Подача воды, насос, поддон или управление",
        "Проверяем последовательность обслуживания."
      ],
      [
        "Станция протекает",
        "Баки, патрубки, уплотнения или переполнение",
        "Отключите станцию от сети, если безопасно; проверяем герметичность."
      ],
      [
        "Станция шумит при откачке",
        "Турбина, засор или негерметичность",
        "Проверяем воздушный тракт."
      ],
      [
        "Робот не заезжает на станцию",
        "Расположение базы, контакты, датчики или привод",
        "Проверяем позиционирование и механический доступ."
      ],
      [
        "Не нагревает воду при промывке",
        "Нагреватель, датчик температуры или управление",
        "Проверяем только модели с функцией нагрева."
      ],
      [
        "Не дозирует моющее средство",
        "Ёмкость, дозатор, насос или настройки",
        "Проверяем предусмотренную моделью систему дозирования."
      ]
    ],
    "id": "5"
  },
  {
    "title": "Электроника, приложение и последствия повреждений",
    "entries": [
      [
        "Не подключается к Wi-Fi",
        "Настройки сети, регион, приложение, модуль",
        "Исключаем программные и сетевые причины."
      ],
      [
        "Не загружается после обновления",
        "Сбой программного обеспечения или аппаратная неисправность",
        "Проверяем доступные штатные способы восстановления."
      ],
      [
        "Попала вода внутрь",
        "Коррозия, замыкание, повреждение соединений",
        "Не включать и не заряжать; необходим осмотр."
      ],
      [
        "Не реагирует на кнопки",
        "Панель управления, питание или блокировка",
        "Проверяем условия запуска и интерфейс."
      ],
      [
        "Нет звука или голосовых сообщений",
        "Настройки, динамик или цепь аудио",
        "Проверяем настройки и выходной каскад."
      ],
      [
        "Приложение постоянно показывает офлайн",
        "Сеть, регион, питание или беспроводной модуль",
        "Разделяем сетевые и аппаратные причины."
      ],
      [
        "Не завершает обновление",
        "Связь, питание или программный сбой",
        "Проверяем штатные возможности восстановления."
      ],
      [
        "После ремонта появляются новые ошибки",
        "Разъёмы, несовместимость деталей или настройка",
        "Сверяем ревизии и последовательность инициализации."
      ],
      [
        "Не работает камера",
        "Загрязнение, модуль, шлейф или питание",
        "Проверяем доступные условия и электронную связь."
      ],
      [
        "После падения не запускается",
        "Механические повреждения и соединения",
        "Проверяем корпус, батарею и платы."
      ],
      [
        "Запах гари или дым",
        "Перегрев или повреждение электрических цепей",
        "Прекратите использование и зарядку; необходим осмотр."
      ]
    ],
    "id": "6"
  }
];
