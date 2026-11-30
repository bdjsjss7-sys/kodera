# Техническая документация по установленным версиям

1. Выполните `npm ls --depth=0` в корне проекта. Сверьте результат с [package-lock.json](../package-lock.json) и [package.json](../package.json). Если зависимости не установлены, используйте lockfile для определения закреплённой версии.
2. Начните с документации, деклараций типов и экспортов установленных пакетов. Для точных сигнатур локальные файлы показывают, какой API доступен в этой сборке.
3. При необходимости откройте документацию или исходник официального репозитория на соответствующем Git-теге. Для материала по минорной версии сверяйте нужное поведение с точным тегом или установленным пакетом. При отсутствии тега отделяйте общие сведения от проверенных для проекта утверждений.

| Библиотека | Подтверждённые источники на момент проверки |
| --- | --- |
| Next.js 16.4.6 | `node_modules/next/dist/docs/`, включая раздел App Router `01-app/01-getting-started/15-route-handlers.md`. Приоритет у руководства из установленного пакета. |
| React 19.2.0 | [Changelog v19.2.0](https://raw.githubusercontent.com/facebook/react/v19.2.0/CHANGELOG.md) и [обзор релиза 19.2](https://raw.githubusercontent.com/reactjs/react.dev/main/src/content/blog/2025/10/01/react-19-2.md). |
| TypeScript 5.9.3 | [Репозиторий на теге v5.9.3](https://raw.githubusercontent.com/microsoft/TypeScript/v5.9.3/README.md), [заметки о версии 5.9](https://raw.githubusercontent.com/microsoft/TypeScript-Website/v2/packages/documentation/copy/en/release-notes/TypeScript%205.9.md) и `node_modules/typescript/lib/typescript.d.ts`. |
| Tailwind CSS 4.3.5 | [Changelog v4.3.5](https://raw.githubusercontent.com/tailwindlabs/tailwindcss/v4.3.5/CHANGELOG.md) и файлы `node_modules/tailwindcss/`. |
| Playwright 1.65.1 | [Справочник Page на теге v1.65.1](https://raw.githubusercontent.com/microsoft/playwright/v1.65.1/docs/src/api/class-page.md) и `node_modules/playwright-core/types/types.d.ts`. |

Для других зависимостей используйте поле `repository` в локальном `package.json` и проверьте соответствие тега установленной версии. Имена и форматы тегов зависят от проекта. В облачной проверке официальные файлы на `raw.githubusercontent.com` были доступны. Context7 не подключаем, прокси блокирует запросы к его доменам. Платные API и установка на компьютер пользователя не требуются.
