// Reviewed 2026-12-30; scope applies to the cited manufacturer example only.
type BrandNote = {scope:string;distinction:string;observation:string;source:string};
export const coffeeBrandNotes: Readonly<Record<string, BrandNote>> = {
  "delonghi": {
    "scope": "Eletta Plus",
    "distinction": "Уведомления о баке, контейнере жмыха и заварочном узле не равны одной общей поломке.",
    "observation": "Передайте точный текст сообщения, скажите, появилось ли оно после очистки или установки бака; не выталкивайте заварочный блок силой.",
    "source": "https://support.delonghi.com/en/eletta-plus/I-see-a-displayed-message-on-my-machine-a4ec"
  },
  "philips": {
    "scope": "Автоматические Espresso с цифровыми кодами, к которым относится справка",
    "distinction": "Производитель отдельно рассматривает сбои кофемолки, положения заварочного узла и водяного контура.",
    "observation": "Уточните точный код и модель; при водянистом кофе сообщите, изменился ли помол, вкус или количество напитка.",
    "source": "https://acc.usa.philips.com/c-t/XC000004106/i-see-an-error-code-on-my-philips-espresso-machine"
  },
  "saeco": {
    "scope": "Модели, к которым относится справка о четырёх индикаторах",
    "distinction": "Мигание может возникать при включении, приготовлении или после удаления накипи.",
    "observation": "Запишите, на каком этапе возникает мигание, были ли недавно установлены фильтр или обслужен заварочный блок.",
    "source": "https://acc.usa.philips.com/c-t/XC000014282/my-saeco-espresso-machine-stopped-working-and-lights-are-flashing"
  },
  "bosch": {
    "scope": "Serie 2 VeroCafe TIE203 / TIE205 / TIG203",
    "distinction": "Руководство разделяет проблемы с заварочным блоком, водяным контуром и программами удаления накипи.",
    "observation": "Укажите полный E-Nr и текст сообщения; не используйте расшифровку старой VeroCafe для другой серии.",
    "source": "https://media3.bosch-home.com/Documents/8001320717_A.pdf#page=29"
  },
  "siemens": {
    "scope": "EQ.500",
    "distinction": "Запрос очистки заварочного узла и необходимость Calc’nClean имеют разное значение; частый запрос программы может зависеть от жёсткости воды.",
    "observation": "Укажите E-Nr, повторяется ли сообщение после завершённой программы, уточните используемый фильтр.",
    "source": "https://www.siemens-home.bsh-group.com/ae/customer-service/support/troubleshooting/coffee-machines/eq-500/display-messages-eq500"
  },
  "jura": {
    "scope": "Автоматические модели JURA",
    "distinction": "Уход за не предназначенным для пользовательского извлечения заварочным узлом предусмотрен встроенной программой; остаточная влага может уходить в поддон.",
    "observation": "Сообщите, когда возникает сообщение — после промывки, при приготовлении или в режиме ожидания; не пытайтесь вынуть внутренний заварочный узел.",
    "source": "https://cee.jura.com/en/support/jura-hygiene"
  },
  "nivona": {
    "scope": "CafeRomatica NICR 930",
    "distinction": "Руководство отдельно описывает очистку съёмного заварочного блока, молочного тракта и контактов поддона.",
    "observation": "Сообщите, сохраняется ли ошибка после разрешённого ухода; соблюдайте ограничения на средства для заварочного блока.",
    "source": "https://nivona.com/media/23/a4/62/1743517791/BDA%20NICR%20930%20Rev.02%2026.04.2025_eBook_GB.pdf#page=22"
  },
  "krups": {
    "scope": "Essential EA816031",
    "distinction": "Для этой системы предусмотрены автоматические циклы очистки, а вода после штатного промывания может попадать в поддон.",
    "observation": "Уточните, увеличивается ли количество воды в поддоне именно во время приготовления; отметьте, какая программа запрашивается.",
    "source": "https://www.krups.co.uk/instructions-for-use/csp/8000035408"
  },
  "melitta": {
    "scope": "Barista",
    "distinction": "Производитель различает загрязнение заварочной группы, потребность в удалении накипи и настройку помола при изменении вкуса.",
    "observation": "Сообщите, появился ли горький вкус резко или постепенно и происходили ли изменения в зерне, помоле или уходе.",
    "source": "https://melitta.freshdesk.com/en/support/solutions/articles/7000099121-barista-the-coffee-tastes-too-bitter-"
  },
  "polaris": {
    "scope": "PACM 2055AC",
    "distinction": "В этой автоматической модели можно независимо настраивать напитки, а молочная система встроена.",
    "observation": "При нарушении приготовления укажите, проблема проявляется во всех рецептах или только при подаче молока, какие параметры изменялись.",
    "source": "https://polaris.ru/catalog/coffee-machines/polaris-pacm-2055ac/"
  },
  "miele": {
    "scope": "CM / CVA (семейства в справке)",
    "distinction": "Сообщение о проверке заварочного узла может возникнуть при загрязнении или невозможности занять исходное положение.",
    "observation": "Укажите точную модель и наблюдаемое сообщение; не перемещайте блок принудительно.",
    "source": "https://www.mieleusa.com/support/customer-assistance/coffee-1318/all/check_brew_unit-92059614091"
  },
  "gaggia": {
    "scope": "Classic / автоматические Gaggia",
    "distinction": "Рожковые машины используют фильтродержатель и ручное дозирование; автоматические оборудованы заварочной группой и встроенной кофемолкой.",
    "observation": "Уточните, какая схема приготовления используется. Для Babila указывайте точный код, не переносите код на рожковую машину.",
    "source": "https://www.gaggia.com/manual-vs-automatic-machines/"
  },
  "nespresso": {
    "scope": "Vertuo Plus",
    "distinction": "Цвет и последовательность мигания могут различать ожидание нагрева, работу или необходимость ухода.",
    "observation": "Для диагностики полезно описание индикации, а также сведения о положении капсулы и крышки; не вмешивайтесь в прокалывающий узел.",
    "source": "https://www.nespresso.com/us/en/machine-assistance/vertuo-plus"
  },
  "smeg": {
    "scope": "BCC01 / BCC02",
    "distinction": "Встроенные циклы ухода управляются машиной; у BCC02 есть паровая насадка.",
    "observation": "Укажите модификацию BCC, о каком режиме идёт речь — кофе или пар, а также появившееся уведомление.",
    "source": "https://www.smeg.com/faq/espresso-coffee-machines.html"
  },
  "ariete": {
    "scope": "1381",
    "distinction": "Рожковая модель рассчитана на молотый кофе или чалды, имеет паровую насадку.",
    "observation": "Опишите, слабый поток наблюдается при приготовлении кофе или при выдаче горячей воды, какой тип фильтра используется.",
    "source": "https://app.ariete.net/en/product/ariete-coffee-machine-1381-metal"
  },
  "bork": {
    "scope": "C807",
    "distinction": "Кофейная станция с фильтродержателем сочетает автоматизацию помола и трамбовки с отдельным паровым контуром.",
    "observation": "Отметьте, на каком этапе нарушается процесс: дозирование, пролив или вспенивание; не применяйте рекомендации по съёмному заварочному блоку автоматов.",
    "source": "https://www.bork.ru/eShop/For-Coffee/c807/"
  },
  "redmond": {
    "scope": "CM710",
    "distinction": "У модели предусмотрены автоматическая подача и вспенивание молока, а также регулировка помола.",
    "observation": "Передайте, работает ли обычный кофе и возникает ли проблема только в молочном рецепте; не вскрывайте внутренний тракт.",
    "source": "https://redmond.company/products/kofemashiny/kofemashina-redmond-cm710/"
  },
  "electrolux": {
    "scope": "Встраиваемые кофемашины из справки производителя",
    "distinction": "Общее аварийное сообщение не указывает на один конкретный узел. Производитель предлагает проверку доступных зон по руководству.",
    "observation": "Нужны точный индекс, текст аварии и условия встраивания; не извлекайте прибор из ниши самостоятельно.",
    "source": "https://support.electrolux.fr/support-articles/article/le-message-alarme-generale-saffiche-sur-lecran-de-ma-machine-a-cafe-integree"
  },
  "tchibo": {
    "scope": "Esperto Caffè",
    "distinction": "Заварочный блок у описанной модели доступен для регулярной очистки согласно инструкции; детали не рассчитаны на посудомоечную машину.",
    "observation": "При сбое уточните, правильно ли установлены съёмные детали после ухода; не прикладывайте усилие к механизму.",
    "source": "https://www.tchibo.de/c/service-kaffee-esperto-caffe-anthrazit"
  },
  "kenwood": {
    "scope": "Каталог руководств кофеварок",
    "distinction": "В каталоге инструкции для капельных кофеварок и эспрессо-машин разделены, поэтому рекомендации по конструкции нельзя взаимозаменять.",
    "observation": "Укажите номер продукта: нужна инструкция конкретной модели, а не только название бренда.",
    "source": "https://www.kenwoodworld.com/en-gb/manuals/c/coffee-makers"
  },
  "kaffit": {
    "scope": "K95PLUS, руководство",
    "distinction": "В руководстве перечислены разные категории сообщений: заварочное устройство, термоблок и электронная связь.",
    "observation": "Сообщите точную модель/индекс и код, не открывайте сервисное меню для подстройки и не вмешивайтесь в плату.",
    "source": "https://www.kaffit.ru/service/manual/K95PLUS.pdf#page=46"
  }
};
