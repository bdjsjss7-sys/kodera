# Локальные знаки производителей Codera

Единый реестр — [brand-library.ts](../src/lib/brand-library.ts). Размеры карточек задаёт компонента LocalBrandLogo. Знаки используются для идентификации техники. Права на товарные знаки принадлежат правообладателям.

## Добавленные локальные знаки

Исходники Home Assistant Brands зафиксированы на [коммите 2c4ef01](https://github.com/home-assistant/brands/tree/2c4ef0122aa01609b6eb77953ca580cda1dd087b). Во всех путях исходник называется `logo@2x.png`. Локальные WebP получены удалением пустых полей и пропорциональным уменьшением; фирменные цвета и состав знаков сохранены. [Уведомление о товарных знаках](https://github.com/home-assistant/brands/blob/2c4ef0122aa01609b6eb77953ca580cda1dd087b/README.md#L238-L246).

| Производитель | Путь к исходнику |
| --- | --- |
| Ariston | `core_integrations/ariston` |
| AUX | `custom_integrations/aux_cloud` |
| Daikin | `core_brands/daikin` |
| Dreame | `custom_integrations/dreame_vacuum` |
| Dyson | `custom_integrations/dyson_local` |
| Ecovacs | `core_integrations/ecovacs` |
| Eufy | `core_brands/eufy` |
| Fujitsu | `core_brands/fujitsu` |
| GE Appliances | `custom_integrations/ge_appliances` |
| Gree | `core_brands/gree` |
| iRobot | `core_integrations/roomba` |
| Mitsubishi Electric | `core_brands/mitsubishi` |
| NEFF | `core_integrations/neff` |
| Roborock | `core_integrations/roborock` |
| Stiebel Eltron | `core_integrations/stiebel_eltron` |
| Tineco | `custom_integrations/tineco` |
| Toshiba | `core_integrations/toshiba_lifestyle` |
| Xiaomi | `core_brands/xiaomi` |

Vestel — контур из [Simple Icons на коммите 2890d4b](https://github.com/simple-icons/simple-icons/blob/2890d4bd37a8a7262442a0d558325cd040217522/icons/vestel.svg), цвет `#DD052B` из метаданных той же версии. [Исходный знак](https://commons.wikimedia.org/wiki/File:Vestel_logo.svg) · [Условия использования Simple Icons](https://github.com/simple-icons/simple-icons/blob/2890d4bd37a8a7262442a0d558325cd040217522/DISCLAIMER.md).

## Знаки для парогенераторов, уборочной и климатической техники

| Производитель | Исходник | Локальная обработка |
| --- | --- | --- |
| Atlantic | [Файл проекта ha-water-heater-card](https://github.com/juju35/ha-water-heater-card/blob/28384401b85543540e048f1366d2fac86683a75b/images/atlantic.svg) | Исходный SVG |
| Kärcher | [Файл сайта дилера](https://github.com/Hudson8811/karcher/blob/c74e2c2fd0347a588956bd1a8319f93a5d8ade0e/src/img/logo-karcher.png) | WebP с сохранением цветов и пропорций |
| Mitsubishi Heavy Industries | [Файл интеграции Home Assistant](https://github.com/home-assistant/brands/blob/2c4ef0122aa01609b6eb77953ca580cda1dd087b/custom_integrations/mitsubishi_wf_rac/logo%402x.png) | WebP с сохранением полного названия |
| Rowenta | [Светлый знак интеграции Home Assistant](https://github.com/sfDuhNinja/ha-rowenta/blob/4fe9ebc05bd2fa9c7160ced3f637156cbac3372a/custom_components/rowenta/brand/dark_logo%402x.png) | WebP для тёмной поверхности |
| Tefal | [Файл совместной акции Tefal и Moulinex](https://github.com/maamar404/tefal-moulinex-form/blob/cb255f6d63a656a0071f275f91f862152849cb13/images/brand_logo.png) | Выделен фрагмент с полным знаком Tefal, включая ®, затем сохранён как WebP |

Mitsubishi Electric и Mitsubishi Heavy Industries имеют отдельные записи. Для Braun, Laurastar, Hoover, Hyundai, Kitfort, Thermex и Dražice подходящий файл с проверяемым происхождением пока отсутствует. Карточка показывает название производителя. Для Hyundai требуется подтверждение применимости знака именно к бытовой технике. Для растрового оригинала предпочтительны прозрачный фон, ширина от 240 px и естественные пропорции знака.
