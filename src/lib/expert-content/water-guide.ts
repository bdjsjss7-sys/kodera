export const waterExpertScenarios=[
  {
    "id": "water-capacity",
    "title": "Горячая вода быстро заканчивается после нескольких водоразборов",
    "contrast": "Накопительный водонагреватель имеет ограниченный запас и время восстановления нагрева. Ухудшение относительно привычного расхода при тех же условиях требует уточнения.",
    "observation": "Назовите ёмкость и модель, характер обычного расхода и как изменилось время восстановления. Не повышайте температуру для проверки.",
    "diagnosis": "Сопоставляют расход, режим, нагревательный узел и контроль температуры.",
    "sources": [
      {
        "title": "Ariston Quantus Max: инструкция",
        "url": "https://www.ariston.com/content/dam/ariston/us/products/electric-water-heaters/electric-storage-water-heaters/quantus-max-heavy-duty/quantus-max-heavy-duty-user-manual.pdf#page=15",
        "sourceType": "manufacturer",
        "checkedOn": "2026-12-30",
        "appliesTo": "Накопительные модели Quantus: запас воды, восстановление нагрева"
      }
    ],
    "article": "vodonagrevatel-zapas-i-protok"
  },
  {
    "id": "water-flow",
    "title": "Проточный прибор греет по-разному при изменении расхода",
    "contrast": "Возможность нагрева зависит от температуры входящей воды, мощности и расхода; у некоторых моделей есть порог включения.",
    "observation": "Сообщите сезон, тип водоразбора и когда заметили изменение. Не ограничивайте поток и не проверяйте перегрев специально.",
    "diagnosis": "Сверяют условия подключения и рабочий диапазон модели, затем управление и нагреватель.",
    "sources": [
      {
        "title": "Stiebel Eltron DHF: эксплуатация проточного нагревателя",
        "url": "https://www.stiebel-eltron.com/static/ste/docportal/manual/DM0000017733-iau.pdf#page=12",
        "sourceType": "manufacturer",
        "checkedOn": "2026-12-30",
        "appliesTo": "Модели DHF с гидравлическим управлением; производительность зависит от протока"
      },
      {
        "title": "Stiebel Eltron DHB-E: руководство",
        "url": "https://www.stiebel-eltron.com/static/ste/docportal/manual/DM0000097685-fjw.pdf#page=6",
        "sourceType": "manufacturer",
        "checkedOn": "2026-12-30",
        "appliesTo": "Модель DHB-E 13 LCD AU, влияние водоразборной арматуры"
      }
    ],
    "article": "vodonagrevatel-zapas-i-protok"
  },
  {
    "id": "water-one-tap",
    "title": "Горячая вода пропала только в одной точке",
    "contrast": "Если другие точки работают привычно, причина может относиться к конкретной водоразборной арматуре, а не к общему нагревателю.",
    "observation": "Отметьте, где наблюдался признак и был ли он также в других точках. Не проводите специальные испытания горячей водой.",
    "diagnosis": "Специалист различает местные ограничения потока, смеситель и состояние нагревателя.",
    "sources": [
      {
        "title": "Stiebel Eltron DHB-E: руководство",
        "url": "https://www.stiebel-eltron.com/static/ste/docportal/manual/DM0000097685-fjw.pdf#page=6",
        "sourceType": "manufacturer",
        "checkedOn": "2026-12-30",
        "appliesTo": "Модель DHB-E 13 LCD AU, влияние водоразборной арматуры"
      }
    ],
    "article": "vodonagrevatel-zapas-i-protok"
  },
  {
    "id": "water-after-outage",
    "title": "Нагрев исчез после перебоя водоснабжения",
    "contrast": "Некоторые приборы требуют особого порядка восстановления подачи воды; запуск при недостаточном заполнении может повредить нагреватель.",
    "observation": "Не включайте нагрев до восстановления водоснабжения и подтверждения готовности по руководству. Сообщите, когда отключали воду.",
    "diagnosis": "Проверяются условия запуска, предусмотренная защита и последствия нарушения подачи воды.",
    "sources": [
      {
        "title": "Stiebel Eltron DHB-E Si: руководство",
        "url": "https://www.stiebel-eltron.com/static/ste/docportal/manual/DM0000019386-faa.pdf#page=13",
        "sourceType": "manufacturer",
        "checkedOn": "2026-12-30",
        "appliesTo": "Модели из руководства: восстановление подачи воды после перебоев"
      }
    ],
    "article": "vodonagrevatel-posle-otklyucheniya-vody"
  },
  {
    "id": "water-quality",
    "title": "У горячей воды изменился цвет или запах",
    "contrast": "Изменение качества воды не доказывает коррозию бака: возможны причины в водоснабжении и элементах системы. По внешнему виду нельзя подтвердить безопасность воды.",
    "observation": "Сообщите, наблюдали ли признак и в холодной воде, когда он появился, были ли работы на водопроводе. Не считайте воду безопасной без проверки.",
    "diagnosis": "Различают проблемы водоснабжения и самого прибора; при необходимости требуется отдельная проверка качества воды.",
    "sources": [
      {
        "title": "A. O. Smith: технический бюллетень о запахе воды",
        "url": "https://www.hotwater.com/info-center/technical-bulletins/bulletin-21.html",
        "sourceType": "manufacturer",
        "checkedOn": "2026-12-30",
        "appliesTo": "Накопительные системы; причины запаха нельзя определить лишь по наблюдению"
      },
      {
        "title": "Ariston Quantus Max: инструкция",
        "url": "https://www.ariston.com/content/dam/ariston/us/products/electric-water-heaters/electric-storage-water-heaters/quantus-max-heavy-duty/quantus-max-heavy-duty-user-manual.pdf#page=15",
        "sourceType": "manufacturer",
        "checkedOn": "2026-12-30",
        "appliesTo": "Накопительные модели Quantus: запас воды, восстановление нагрева"
      }
    ],
    "article": "vodonagrevatel-posle-otklyucheniya-vody"
  },
  {
    "id": "water-indirect",
    "title": "Бойлер косвенного нагрева остывает при работающем отоплении",
    "contrast": "Такой бак зависит от внешнего источника тепла, запроса нагрева и циркуляции. Это не то же самое, что отказ ТЭНа электрического бойлера.",
    "observation": "Укажите модель бака, источник тепла и изменения в работе установки. При перегреве не отключайте циркуляционный насос по общей инструкции для электробойлера; обратитесь в профильную службу.",
    "diagnosis": "Диагностика касается контура, управления и теплообмена; газовую часть проверяет уполномоченная организация.",
    "sources": [
      {
        "title": "Bosch SST: бойлеры косвенного нагрева",
        "url": "https://www.bosch-homecomfort.com/ca/media/country_pool/documents/downloads-for-bosch-products/storage-tanks-for-water-heating-manuals/sst_stainless_steel_tank_installation_manual_en_01.2017_us.pdf#page=18",
        "sourceType": "manufacturer",
        "checkedOn": "2026-12-30",
        "appliesTo": "Серии SST, циркуляция теплоносителя и внешнее управление"
      },
      {
        "title": "Bosch SST: предупреждения о перегреве",
        "url": "https://www.bosch-homecomfort.com/ca/media/country_pool/documents/downloads-for-bosch-products/storage-tanks-for-water-heating-manuals/sst_stainless_steel_tank_installation_manual_en_01.2017_us.pdf#page=5",
        "sourceType": "manufacturer",
        "checkedOn": "2026-12-30",
        "appliesTo": "Серии SST: отключение циркуляции при перегреве может быть опасным"
      }
    ],
    "article": "vodonagrevatel-zapas-i-protok"
  }
];
