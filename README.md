<div align="center">

<img src="public/logo.svg" width="96" alt="">

# DavinciHUB

**Открой другую сторону своего устройства.**

Альтернативные операционные системы для Xiaomi Mi 9T (`davinci`) в одном портале.<br>
Системы, документация, загрузки и установщик — с честными статусами оборудования и на двух языках.

[**Сайт**](https://flinchiks6.github.io/davincihub/) · [Системы](#системы) · [Wiki](#wiki) · [Локальный запуск](#локальный-запуск) · [Для разработчиков](#для-разработчиков) · [English](README.en.md)

<picture>
  <img src="public/images/phone-hero.webp" width="640" alt="DavinciHUB: белый перламутровый Xiaomi Mi 9T с выдвижной камерой">
</picture>

</div>

## Системы

| | Семейство | Рабочий стол | Состояние |
| --- | --- | --- | --- |
| **[Ubuntu-Davinci](https://github.com/flinchiks6/Ubuntu-Davinci)**<br>Ubuntu 24.04 LTS, ARM64 | Linux | GNOME | доступна |
| **[Arch-Davinci](https://github.com/flinchiks6/Arch-Davinci)**<br>Arch Linux ARM, ARM64 | Linux | KDE Plasma | доступна, экспериментальная сборка |

Android-прошивки и альтернативные ОС в планах: проверенных сборок из этих семейств пока нет, поэтому сайт не показывает их как доступные.

Обе системы 0.1.0 рассчитаны на телефоны с дисплеем Samsung. Для варианта с дисплеем Visionox нужен образ с другим деревом устройств.

> [!WARNING]
> Установка удаляет Android и все данные на телефоне. Загрузчик Xiaomi не изменяется, поэтому Fastboot остаётся доступен и на Android можно вернуться, прошив заводскую fastboot-прошивку.

## Как это выглядит

| Ubuntu-Davinci | Arch-Davinci |
| --- | --- |
| <img src="public/images/phone-ubuntu.webp" width="300" alt="Xiaomi Mi 9T с оранжевыми акцентами Ubuntu"> | <img src="public/images/phone-arch.webp" width="300" alt="Xiaomi Mi 9T с синими переливами Arch Linux"> |

Белый кристаллический Mi 9T на всех страницах сайта — один и тот же арт-объект: безрамочный дисплей без выреза и отверстия, выдвижная фронтальная камера. Оранжевый — Ubuntu с GNOME, синий — Arch Linux с KDE Plasma. Есть тёмная тема интерфейса, русский и английский языки.

## Возможности

**Проверяемые загрузки.** Ссылки ведут только на официальные релизы GitHub. DavinciHUB Installer сверяет архив с контрольными суммами `SHA256SUMS` и проверяет телефон перед записью.

**Совместимость прежде всего.** Модель `davinci`, дисплей Samsung, разблокированный загрузчик и свободное место в разделах проверяются до любой записи на телефон.

**Честные статусы.** Что работает, что частично, а что ещё никто не проверял, — таблицы состояния оборудования на страницах систем и в Wiki. Например, в Ubuntu-Davinci 0.1.0 нельзя выключать экран, а в Arch-Davinci 0.1.0 не работает автоповорот.

**Возврат возможен.** Загрузчик Xiaomi не изменяется: Fastboot остаётся доступен после установки Linux.

## Wiki

Документация по образцу официальных порталов Linux-дистрибутивов: содержание статей, блоки предупреждений и примечаний, команды с копированием в один клик.

- [Подготовка устройства](https://flinchiks6.github.io/davincihub/wiki/preparation/) — модель, дисплей, загрузчик, резервная копия.
- [Установка системы](https://flinchiks6.github.io/davincihub/wiki/installation/) — через Installer или вручную через fastboot.
- [Восстановление Android](https://flinchiks6.github.io/davincihub/wiki/recovery/) — возврат на штатную систему.
- [Известные проблемы](https://flinchiks6.github.io/davincihub/wiki/troubleshooting/) — ограничения релизов 0.1.0 и диагностика.

## Запуск

Нужны Node.js 22 и npm. Сайт — статический Astro-проект: после сборки получается папка `dist/`, которую отдаёт любой статический сервер.

```bash
npm install
npm run dev        # разработка: http://localhost:4321/davincihub/
npm run build      # production-сборка в dist/
npm run preview    # предпросмотр собранного сайта
```

Русская версия живёт в корне (`src/pages/`), английская — в `src/pages/en/`. Переключатель RU / EN в шапке ведёт на ту же страницу на другом языке.

## Для разработчиков

Стек: Astro 5, Tailwind CSS 4, GSAP и Lenis (только на главной), шрифт Geist, переходы Astro ClientRouter. React нет, серверного рендера нет — всё собирается в статику для GitHub Pages.

| Каталог | Содержимое |
| --- | --- |
| `src/i18n/content.ts` | тексты RU/EN, данные систем, ссылки на релизы |
| `src/i18n/wiki.ts` | статьи Wiki: заголовки, абзацы, код, предупреждения |
| `src/components/pages/` | страницы: главная, системы, загрузки, Wiki |
| `src/layouts/` | каркас, шапка и подвал, анимации GSAP |
| `public/images/` | арт Xiaomi Mi 9T: главная, Ubuntu, Arch |
| `public/logo.svg` | иконка DavinciHUB — телефон с буквой D, в одной семье с логотипом Installer |

<details>
<summary><b>Как устроены языки</b></summary>

Маршруты `/` — русский, `/en/` — английский (`prefixDefaultLocale: false` в `astro.config.mjs`). Тонкие обёртки в `src/pages/` и `src/pages/en/` передают `lang` в общие компоненты из `src/components/pages/`, а весь текст берётся из `src/i18n/`. Чтобы добавить страницу, создайте компонент страницы, две обёртки RU/EN и записи в `content.ts` — переключатель языка подхватит адрес автоматически.

</details>

<details>
<summary><b>Публикация на GitHub Pages</b></summary>

Push в `main` запускает workflow [Deploy DavinciHUB](.github/workflows/deploy.yml): ставит Node.js 22, выполняет `npm install` и `npm run build`, публикует `dist/` через `actions/deploy-pages`. Вручную тот же результат даёт локальная сборка — достаточно отдать содержимое `dist/` любому статическому хостингу с учётом базового пути `/davincihub`.

</details>

<details>
<summary><b>Связанные репозитории</b></summary>

- [DavinciHUB Installer](https://github.com/flinchiks6/davincihub-installer/releases/latest) — настольный установщик систем для Windows и Linux: скачивает образ, проверяет архив и телефон, пишет систему через fastboot.
- [Ubuntu-Davinci](https://github.com/flinchiks6/Ubuntu-Davinci/releases/tag/ubuntu-gnome-0.1.0) — Ubuntu 24.04 LTS с GNOME, релиз 0.1.0.
- [Arch-Davinci](https://github.com/flinchiks6/Arch-Davinci/releases/tag/arch-davinci-0.1.0) — Arch Linux ARM с KDE Plasma, релиз 0.1.0.

</details>

## Ограничения

- Сайт ничего не устанавливает сам: запись системы на телефон выполняет DavinciHUB Installer или fastboot вручную.
- Данные о совместимости и состоянии оборудования повторяют README репозиториев систем; если сборка обновится, таблицы на сайте нужно обновить вместе с ней.
- Сайт статический: поиск по Wiki — только навигация по статьям, без серверного поиска.

> [!NOTE]
> Это независимый проект. Он никак не связан с Xiaomi, с Canonical и авторами Ubuntu, с авторами Arch Linux, Arch Linux ARM и KDE и не одобрен ими. Названия и логотипы принадлежат их владельцам.

<div align="center"><sub>Made for Mi 9T</sub></div>
