# Архитектура

## Стек и границы

Next.js 16.4.6 App Router, React 19.2, TypeScript, Tailwind CSS 4 и Lucide. Пакеты и команды описаны в [package.json](../package.json). CI использует Node.js 22. Зависимости закреплены в package-lock.json. `next.config.ts` задаёт завершающий слеш, компрессию и отключает заголовок X-Powered-By. Алиас `@/` указывает на `src/`.

- `src/app/` — файловая маршрутизация, layout, метаданные и стили. Динамические сегменты ряда каталогов и услуг строятся через `generateStaticParams`. Там, где отключён `dynamicParams`, неизвестные ключи ведут на 404.
- `src/components/` — оболочки услуг, справочники, галереи, изображения и интерактивные калькуляторы. Поиск, фильтрация и расчёт выполняются клиентскими компонентами. Основной контент маршрутов формируется на сервере.
- `src/lib/` — TypeScript-данные, преобразования для поиска, генерация путей, редакционные материалы, модели и метаданные. Контакты, список городов и категории собраны в `catalog.ts`, домен и флаг индексации — в `seo.ts`.
- `public/` — локальные изображения и логотипы. `scripts/` — проверки, импорт кандидатов каталога и вспомогательные операции с активами. `.github/workflows/` — CI.
- В App Router отсутствуют API-обработчики. В демонстрационном сценарии контакты используют `tel:`; README указывает, что форма, CRM и Telegram не подключены. Репозиторий не подтверждает наличие внешних интеграций на рабочем сайте.

## Карта маршрутов

| Семейство | Реализация и зависимости |
| --- | --- |
| `/` | Главная с категориями, городами и ссылками на справочники, библиотеку и журнал. Активные категории перечислены отдельно в `src/app/page.tsx`. |
| `/grodno/remont-kofemashin/` | Посадочная и дочерний сегмент `[brand]`. `coffee-routes.ts` и `coffee-brand-errors.ts` связывают услуги со справочником. |
| `/grodno/remont-stiralnyh-mashin/`, `/grodno/remont-sushilnyh-mashin/` | Отдельные посадочные. Данные в `washer.ts` и `dryer-errors.ts`, интерактивные модули для сушильных машин в `src/components/`. |
| `/grodno/remont-posudomoechnyh-mashin/` | Посадочная и сегменты `brand/[brand]`, `neispravnosti/[symptom]`. Данные `dishwasher.ts`, пути `dishwasher-routes.ts`, представление `DishwasherSeoPage`. |
| `/grodno/remont-robotov-pylesosov/` | Посадочная, `brand/[brand]`, `model/[model]`, `diagnostika/[id]`. Данные в `robot-data.ts` и `robot-routes.ts`, представление `RobotSeoShell`. |
| `/grodno/remont-pylesosov/` | Посадочная, `brand/[brand]`, `diagnostika/[id]`. Данные и поиск в `vacuum-data.ts` и `vacuum-search.ts`, оболочка `VacuumShell`. |
| `/grodno/remont-duhovyh-shkafov/` | Посадочная, `brand/[brand]`, `diagnostika/[id]`, данные `oven.ts` и `oven-models.ts`. |
| `/grodno/remont-varochnyh-paneley/` | Посадочная, `[kind]`, `brand/[brand]`, `diagnostika/[fault]`. Данные `hob.ts`, `hob-content.ts` и `induction-manuals.ts`, компонент `HobPage`. |
| `/grodno/remont-elektroplit/`, `/grodno/remont-gazovyh-plit/` | Посадочные, `brand/[brand]` и `diagnostika/[fault]`. Данные `range.ts`, `range-manuals.ts`, `gas-range.ts`, компоненты `RangePage` и `GasRangePage`. |
| Ветви с префиксом `/spravochnik/` | Отдельного оглавления по самому префиксу нет. Ветви `kofemashiny/[brand]/[error]`, `posudomoechnye-mashiny/[brand]/[code]`, `roboty-pylesosy/[brand]/[id]` с собственными страницами-оглавлениями. У кофемашин и посудомоечных машин есть страницы брендов. |
| `/instrukcii/` | Библиотека, `[category]`, `[category]/[model]`. `manual-library.ts` агрегирует данные, `ManualDirectory` поддерживает поиск и фильтрацию. |
| `/poleznoe/` | Журнал и `[slug]`, данные в `articles.ts`, компоненты `ArticleCards` и `ArticleDirectory`. |
| `/sitemap.xml`, `/robots.txt` | Метамаршруты `sitemap.ts` и `robots.ts`. |

## Связи, которые нужно проверять

- Изменение ключа модели или slug может изменить статический маршрут, ссылки и canonical. У роботов диагностические URL справочника формируются на основе позиции записи в группе. Перестановка данных способна изменить смысл прежнего адреса.
- Изменение общего поиска `ApplianceErrorSearch` или его нормализации может затронуть несколько услуг. Проверьте общий поиск, выбор производителя и модели, совпадения кодов и пустое состояние.
- Изменение источника или структуры данных проверяется от справочника до статической генерации, фильтров, счётчиков и внутренних ссылок. Сетевые скрипты импорта запускаются явно после изучения их входов и результатов.
- Текущий код привязан к пути `/grodno/`. Проектирование общей схемы городов — отдельная задача с сохранением существующих ссылок. См. [ROADMAP.md](ROADMAP.md).

## Холодильники

Для первой географии добавлен [раздел холодильников](REFRIGERATOR_SECTION.md). Маршруты брендов, типов, симптомов и кодов строятся из отдельных справочников. Клиентский поиск получает данные от страниц и показывает записи порциями. Руководства с подтверждённым соответствием включены в общий агрегат библиотеки, статьи — в общий справочник полезных материалов.
