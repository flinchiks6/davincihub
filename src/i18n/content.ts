export type Lang = "ru" | "en";
const rawBase = import.meta.env.BASE_URL;
export const BASE = rawBase.endsWith("/") ? rawBase : rawBase + "/";

/** Localized URL builder. `path` has no leading slash, e.g. "systems/ubuntu/". */
export const url = (lang: Lang, path = "") =>
  BASE + (lang === "en" ? "en/" : "") + path;

export const REPOS = {
  site: "https://github.com/flinchiks6/davincihub",
  installer: "https://github.com/flinchiks6/davincihub-installer",
  installerLatest: "https://github.com/flinchiks6/davincihub-installer/releases/latest",
  ubuntu: "https://github.com/flinchiks6/Ubuntu-Davinci",
  ubuntuReleases: "https://github.com/flinchiks6/Ubuntu-Davinci/releases",
  ubuntuRelease: "https://github.com/flinchiks6/Ubuntu-Davinci/releases/tag/ubuntu-gnome-0.1.0",
  ubuntuIssues: "https://github.com/flinchiks6/Ubuntu-Davinci/issues/new",
  arch: "https://github.com/flinchiks6/Arch-Davinci",
  archReleases: "https://github.com/flinchiks6/Arch-Davinci/releases",
  archRelease: "https://github.com/flinchiks6/Arch-Davinci/releases/tag/arch-davinci-0.1.0",
  archIssues: "https://github.com/flinchiks6/Arch-Davinci/issues/new",
  flashScript:
    "https://github.com/SheroAbi/mi9t-mainline-linux/blob/3c7f1c33cef24511f25cdcde338e4f7800cf60ea/scripts/flash/flash.py",
};

export const UI = {
  ru: {
    navHome: "Главная", navSystems: "Системы", navDownloads: "Загрузки", navWiki: "Wiki",
    github: "GitHub", menu: "Меню", language: "Язык",
    footerTagline: "Портал альтернативных операционных систем для Xiaomi Mi 9T (davinci).",
    footerNav: "Навигация", footerSystems: "Системы", footerProject: "Проект",
    footerDisclaimer:
      "DavinciHUB — независимый проект сообщества. Он не связан с Xiaomi, Canonical и авторами Ubuntu, с авторами Arch Linux, Arch Linux ARM и KDE и не одобрен ими. Названия и логотипы принадлежат их владельцам.",
    footerMade: "Сделано для Mi 9T",
    readMore: "Подробнее", openSite: "Открыть", download: "Загрузить", source: "Исходный код",
    copy: "Копировать", copied: "Скопировано",
    contents: "Содержание", onThisPage: "На этой странице",
    backToWiki: "Все статьи Wiki", prevArticle: "Назад", nextArticle: "Далее",
    statusAvailable: "Доступна", statusExperimental: "Экспериментальная", statusPlanned: "В планах",
    hwWorks: "Работает", hwPartial: "Частично", hwBroken: "Не работает", hwUnknown: "Нет данных",
  },
  en: {
    navHome: "Home", navSystems: "Systems", navDownloads: "Downloads", navWiki: "Wiki",
    github: "GitHub", menu: "Menu", language: "Language",
    footerTagline: "A portal of alternative operating systems for the Xiaomi Mi 9T (davinci).",
    footerNav: "Navigation", footerSystems: "Systems", footerProject: "Project",
    footerDisclaimer:
      "DavinciHUB is an independent community project. It is not affiliated with or endorsed by Xiaomi, Canonical or the Ubuntu authors, or the authors of Arch Linux, Arch Linux ARM and KDE. Names and logos belong to their respective owners.",
    footerMade: "Made for Mi 9T",
    readMore: "Learn more", openSite: "Open", download: "Download", source: "Source code",
    copy: "Copy", copied: "Copied",
    contents: "Contents", onThisPage: "On this page",
    backToWiki: "All Wiki articles", prevArticle: "Back", nextArticle: "Next",
    statusAvailable: "Available", statusExperimental: "Experimental", statusPlanned: "Planned",
    hwWorks: "Works", hwPartial: "Partial", hwBroken: "Broken", hwUnknown: "No data",
  },
} as const;

export type HWStatus = "works" | "partial" | "broken" | "unknown";

export interface HardwareRow { name: string; status: HWStatus; note: string }

export interface SystemInfo {
  id: "ubuntu" | "arch";
  name: string;
  short: string;
  de: string;
  accent: string;
  image: string;
  repo: string;
  releases: string;
  release: string;
  issues: string;
  version: string;
  archiveName: string;
  archiveSize: string;
  kernel: string;
  statusKind: "available" | "experimental";
  manualCommands: string;
  text: Record<Lang, {
    tagline: string;
    lead: string;
    about: string[];
    warning: string;
    releaseDate: string;
    meta: [string, string][];
    compatTitle: string;
    compat: string[];
    hardware: HardwareRow[];
    issuesTitle: string;
    issues: string[];
    installTitle: string;
    installIntro: string;
    installSteps: string[];
    manualTitle: string;
    firstBootTitle: string;
    firstBoot: string[];
    firstBootCode?: { title: string; code: string };
    downloadsTitle: string;
  }>;
}

const flashCommands = (archive: string) =>
  `unzip ${archive} -d davinci-image
cd davinci-image
sha256sum -c SHA256SUMS            # every file must report OK

fastboot getvar product            # davinci
fastboot getvar unlocked           # yes

fastboot erase dtbo
fastboot flash boot uboot.img
fastboot flash cache esp.img       # there is no esp partition on the phone — not a typo
fastboot flash userdata rootfs.img
fastboot reboot`;

export const SYSTEMS: SystemInfo[] = [
  {
    id: "ubuntu",
    name: "Ubuntu-Davinci",
    short: "Ubuntu",
    de: "GNOME",
    accent: "#E95420",
    image: "images/phone-ubuntu.webp",
    repo: REPOS.ubuntu,
    releases: REPOS.ubuntuReleases,
    release: REPOS.ubuntuRelease,
    issues: REPOS.ubuntuIssues,
    version: "0.1.0",
    archiveName: "Ubuntu-Davinci-GNOME-ubuntu-gnome-0.1.0.zip",
    archiveSize: "1.34 GiB",
    kernel: "7.1.0-sm7150fix",
    statusKind: "available",
    manualCommands: flashCommands("Ubuntu-Davinci-GNOME-ubuntu-gnome-0.1.0.zip"),
    text: {
      ru: {
        tagline: "Настольная Ubuntu в кармане.",
        lead: "Ubuntu 24.04 LTS с рабочим столом GNOME для Xiaomi Mi 9T (davinci). Телефон загружает обычный Linux с ядром 7.1 — без Android под ним. Ранняя тестовая сборка 0.1.0.",
        about: [
          "Сборка основана на Ubuntu 24.04 LTS (ARM64) и использует GNOME 46 на Wayland с включённой экранной клавиатурой. Ядро 7.1.0-sm7150fix близко к mainline и собрано с поддержкой Qualcomm SM7150 — того самого Snapdragon 730, что стоит в Mi 9T.",
          "В образе установлен Firefox из репозитория Mozilla. Телефон работает как обычный Linux-компьютер: пакеты, терминал, настройки GNOME — всё настоящее, ничего не эмулируется.",
        ],
        warning:
          "Экспериментальный порт. Установка удаляет Android и все данные на телефоне. В версии 0.1.0 нельзя выключать экран: система может зависнуть и потребовать принудительной перезагрузки. Не используйте эту сборку как единственную систему на основном устройстве.",
        releaseDate: "16 декабря 2026",
        meta: [
          ["Версия", "0.1.0"],
          ["Дата релиза", "16 декабря 2026"],
          ["Основа", "Ubuntu 24.04 LTS, ARM64"],
          ["Рабочий стол", "GNOME 46 на Wayland"],
          ["Ядро", "7.1.0-sm7150fix, близкое к mainline"],
          ["Браузер", "Firefox из репозитория Mozilla"],
          ["Архив", "Ubuntu-Davinci-GNOME-ubuntu-gnome-0.1.0.zip"],
          ["Размер архива", "1,34 ГиБ"],
        ],
        compatTitle: "Совместимость",
        compat: [
          "Xiaomi Mi 9T (davinci) с дисплеем Samsung и разблокированным загрузчиком.",
          "Для варианта с дисплеем Visionox нужен образ с другим деревом устройств — с этим изображением может не быть картинки.",
          "Mi 9T Pro (raphael) не поддерживается: это другое устройство.",
        ],
        hardware: [
          { name: "Экран и графика", status: "works", note: "Adreno 618, 1080×2340, 60 Гц, аппаратное ускорение" },
          { name: "Wi-Fi", status: "works", note: "2,4 и 5 ГГц; полная скорость — после повторной перезагрузки" },
          { name: "Звук", status: "works", note: "Динамик" },
          { name: "Батарея и зарядка", status: "works", note: "Процент заряда считается по реальному току" },
          { name: "Автоповорот", status: "works", note: "Касания поворачиваются вместе с экраном" },
          { name: "Bluetooth", status: "partial", note: "Не выключайте его: это может обрушить систему" },
          { name: "Яркость", status: "partial", note: "При быстром изменении бывают графические артефакты" },
          { name: "USB OTG", status: "partial", note: "Устройство видно, только если подключить его до включения телефона" },
          { name: "Выключение экрана", status: "broken", note: "Система может зависнуть" },
          { name: "Камеры, мобильная сеть", status: "unknown", note: "Пока не проверены в этой сборке" },
        ],
        issuesTitle: "Известные проблемы в 0.1.0",
        issues: [
          "Выключение экрана может привести к зависанию системы. Не давайте экрану гаснуть (см. «Первый запуск»).",
          "Выключение Bluetooth может обрушить систему — оставляйте его включённым.",
          "Быстрое изменение яркости иногда вызывает графические артефакты.",
          "USB OTG работает, только если устройство подключено до загрузки телефона.",
        ],
        installTitle: "Установка",
        installIntro:
          "Проще всего поставить систему через DavinciHUB Installer для Windows и Linux: он сам скачает архив, сверит контрольные суммы, проверит телефон и запишет образы через fastboot.",
        installSteps: [
          "Сделайте резервную копию, зарядите телефон и разблокируйте загрузчик через Mi Unlock.",
          "Запустите DavinciHUB Installer и выберите «Ubuntu-Davinci GNOME».",
          "Выключите телефон, зажмите «Громкость вниз» + «Питание» до надписи FASTBOOT и подключите кабель.",
          "Дождитесь проверки архива и телефона и подтвердите удаление данных. Не отключайте кабель до конца записи.",
          "Перезагрузите телефон кнопкой в программе. Первая загрузка длится дольше обычной.",
        ],
        manualTitle: "Установка вручную через fastboot",
        firstBootTitle: "Первый запуск",
        firstBoot: [
          "Первая загрузка дольше обычной: система расширяется на весь раздел userdata, создаёт ключи SSH и собирает калибровку Wi-Fi. Затем GNOME откроется сам, под пользователем ubuntu.",
          "Перезагрузите телефон ещё раз — калибровка Wi-Fi применяется только после второй загрузки.",
          "Запретите экрану гаснуть, пока проблема не исправлена. Выполните в терминале:",
        ],
        firstBootCode: {
          title: "Не давать экрану гаснуть",
          code: "gsettings set org.gnome.desktop.session idle-delay 0\ngsettings set org.gnome.settings-daemon.plugins.power sleep-inactive-battery-type nothing\ngsettings set org.gnome.settings-daemon.plugins.power power-button-action nothing",
        },
        downloadsTitle: "Загрузка",
      },
      en: {
        tagline: "Desktop Ubuntu in your pocket.",
        lead: "Ubuntu 24.04 LTS with the GNOME desktop for the Xiaomi Mi 9T (davinci). The phone boots a regular Linux kernel 7.1 — with no Android underneath. An early test build, 0.1.0.",
        about: [
          "The build is based on Ubuntu 24.04 LTS (ARM64) and uses GNOME 46 on Wayland with the on-screen keyboard enabled. The 7.1.0-sm7150fix kernel is close to mainline and built with support for the Qualcomm SM7150 — the very Snapdragon 730 inside the Mi 9T.",
          "Firefox from the Mozilla repository is included in the image. The phone behaves like an ordinary Linux computer: packages, terminal, GNOME settings — everything is real, nothing is emulated.",
        ],
        warning:
          "An experimental port. Installation erases Android and all data on the phone. In version 0.1.0 the screen must not be turned off: the system may freeze and require a forced reboot. Do not use this build as the only system on your main device.",
        releaseDate: "December 16, 2026",
        meta: [
          ["Version", "0.1.0"],
          ["Release date", "December 16, 2026"],
          ["Base", "Ubuntu 24.04 LTS, ARM64"],
          ["Desktop", "GNOME 46 on Wayland"],
          ["Kernel", "7.1.0-sm7150fix, close to mainline"],
          ["Browser", "Firefox from the Mozilla repository"],
          ["Archive", "Ubuntu-Davinci-GNOME-ubuntu-gnome-0.1.0.zip"],
          ["Archive size", "1.34 GiB"],
        ],
        compatTitle: "Compatibility",
        compat: [
          "Xiaomi Mi 9T (davinci) with a Samsung display and an unlocked bootloader.",
          "The Visionox display variant needs an image with another device tree — this image may show nothing on it.",
          "The Mi 9T Pro (raphael) is not supported: it is a different device.",
        ],
        hardware: [
          { name: "Display and graphics", status: "works", note: "Adreno 618, 1080×2340, 60 Hz, hardware acceleration" },
          { name: "Wi-Fi", status: "works", note: "2.4 and 5 GHz; full speed after a second reboot" },
          { name: "Sound", status: "works", note: "Speaker" },
          { name: "Battery and charging", status: "works", note: "Charge percentage is calculated from the real current" },
          { name: "Auto-rotation", status: "works", note: "Touches rotate together with the screen" },
          { name: "Bluetooth", status: "partial", note: "Do not turn it off: it can crash the system" },
          { name: "Brightness", status: "partial", note: "Rapid changes may cause graphical artifacts" },
          { name: "USB OTG", status: "partial", note: "The device is visible only if connected before the phone boots" },
          { name: "Screen off", status: "broken", note: "The system may freeze" },
          { name: "Cameras, cellular network", status: "unknown", note: "Not yet verified in this build" },
        ],
        issuesTitle: "Known issues in 0.1.0",
        issues: [
          "Turning the screen off may freeze the system. Do not let the screen sleep (see “First boot”).",
          "Turning Bluetooth off may crash the system — keep it on.",
          "Rapid brightness changes sometimes cause graphical artifacts.",
          "USB OTG works only when the device is connected before the phone boots.",
        ],
        installTitle: "Installation",
        installIntro:
          "The easiest way is DavinciHUB Installer for Windows and Linux: it downloads the archive itself, verifies checksums, checks the phone and writes the images with fastboot.",
        installSteps: [
          "Make a backup, charge the phone and unlock the bootloader with Mi Unlock.",
          "Launch DavinciHUB Installer and choose “Ubuntu-Davinci GNOME”.",
          "Power the phone off, hold Volume Down + Power until FASTBOOT appears and connect the cable.",
          "Wait for the archive and phone checks and confirm the data loss. Keep the cable connected until writing ends.",
          "Reboot the phone with the button in the app. The first boot takes longer than usual.",
        ],
        manualTitle: "Manual installation with fastboot",
        firstBootTitle: "First boot",
        firstBoot: [
          "The first boot takes longer than usual: the system expands to fill the userdata partition, creates SSH keys and builds the Wi-Fi calibration. GNOME then opens by itself, signed in as ubuntu.",
          "Reboot the phone once more — the Wi-Fi calibration is applied only after the second boot.",
          "Prevent the screen from sleeping until the issue is fixed. Run in a terminal:",
        ],
        firstBootCode: {
          title: "Keep the screen awake",
          code: "gsettings set org.gnome.desktop.session idle-delay 0\ngsettings set org.gnome.settings-daemon.plugins.power sleep-inactive-battery-type nothing\ngsettings set org.gnome.settings-daemon.plugins.power power-button-action nothing",
        },
        downloadsTitle: "Download",
      },
    },
  },
  {
    id: "arch",
    name: "Arch-Davinci",
    short: "Arch Linux",
    de: "KDE Plasma",
    accent: "#1793D1",
    image: "images/phone-arch.webp",
    repo: REPOS.arch,
    releases: REPOS.archReleases,
    release: REPOS.archRelease,
    issues: REPOS.archIssues,
    version: "0.1.0",
    archiveName: "Arch-Davinci-0.1.0.zip",
    archiveSize: "1.77 GiB",
    kernel: "7.1.0-sm7150fix",
    statusKind: "experimental",
    manualCommands: flashCommands("Arch-Davinci-0.1.0.zip"),
    text: {
      ru: {
        tagline: "Arch Linux, который помещается в кармане.",
        lead: "Arch Linux ARM с рабочим столом KDE Plasma для Xiaomi Mi 9T (davinci). Не Android-прошивка и не удалённый рабочий стол: телефон сам загружает обычный Linux с ядром 7.1. Экспериментальная сборка 0.1.0 — не для повседневного использования.",
        about: [
          "Сборка основана на Arch Linux ARM (AArch64): пакеты ставятся через pacman, сетей управляют NetworkManager и ModemManager, сервера SSH в образе нет. Рабочий стол — KDE Plasma на Wayland с экранной клавиатурой Plasma Keyboard.",
          "Ядро то же, что и у Ubuntu-Davinci, — 7.1.0-sm7150fix, близкое к mainline. Загрузчик Xiaomi остаётся заводским и запускает U-Boot из раздела boot, тот — systemd-boot и ядро из раздела cache, а ядро загружает систему из раздела userdata. Всё как на обычном компьютере.",
        ],
        warning:
          "Это экспериментальная сборка — не используйте её как основную систему. Установка удаляет Android и все данные на телефоне. Известные ограничения: автоповорот не работает, сон и пробуждение проверены не полностью.",
        releaseDate: "23 декабря 2026",
        meta: [
          ["Версия", "0.1.0"],
          ["Дата релиза", "23 декабря 2026"],
          ["Основа", "Arch Linux ARM, AArch64"],
          ["Рабочий стол", "KDE Plasma на Wayland"],
          ["Ядро", "7.1.0-sm7150fix, близкое к mainline"],
          ["Пакеты", "pacman · NetworkManager · ModemManager"],
          ["Архив", "Arch-Davinci-0.1.0.zip"],
          ["Размер архива", "1,77 ГиБ"],
        ],
        compatTitle: "Совместимость",
        compat: [
          "Xiaomi Mi 9T (davinci) с дисплеем Samsung и разблокированным загрузчиком.",
          "Для варианта с дисплеем Visionox образ собирается отдельно, с другим деревом устройств (davinci-fix-visionox.dtb).",
          "Mi 9T Pro (raphael) не поддерживается: это другое устройство.",
        ],
        hardware: [
          { name: "Экран и Plasma", status: "works", note: "Только телефоны с дисплеем Samsung" },
          { name: "Графика", status: "works", note: "Аппаратное ускорение на Adreno 618" },
          { name: "Wi-Fi", status: "works", note: "Заводская калибровка применяется после повторной перезагрузки" },
          { name: "Bluetooth", status: "works", note: "" },
          { name: "Звук", status: "works", note: "" },
          { name: "Зарядка", status: "works", note: "" },
          { name: "Сон и пробуждение", status: "partial", note: "Проверены не полностью" },
          { name: "Автоповорот", status: "broken", note: "Работа датчиков ещё не проверена до конца" },
          { name: "Камеры", status: "unknown", note: "Ещё не проверялись" },
        ],
        issuesTitle: "Известные проблемы в 0.1.0",
        issues: [
          "Автоповорот экрана не работает — датчики ещё предстоит проверить и настроить.",
          "Сон и пробуждение проверены не полностью: возможны сбои при длительной работе.",
          "Chromium в образе нет — его можно поставить из репозиториев Arch Linux ARM.",
        ],
        installTitle: "Установка",
        installIntro:
          "Проще всего поставить систему через DavinciHUB Installer для Windows и Linux: он сам скачает архив, сверит контрольные суммы, проверит телефон и запишет образы через fastboot. У Arch-Davinci своего скрипта прошивки нет — образы записаны на те же разделы, что и у Ubuntu-Davinci.",
        installSteps: [
          "Сделайте резервную копию, зарядите телефон и разблокируйте загрузчик через Mi Unlock.",
          "Запустите DavinciHUB Installer и выберите «Arch-Davinci KDE Plasma».",
          "Выключите телефон, зажмите «Громкость вниз» + «Питание» до надписи FASTBOOT и подключите кабель.",
          "Дождитесь проверки архива и телефона и подтвердите удаление данных. Не отключайте кабель до конца записи.",
          "Перезагрузите телефон кнопкой в программе. Первая загрузка длится дольше обычной.",
        ],
        manualTitle: "Установка вручную через fastboot",
        firstBootTitle: "Первый запуск",
        firstBoot: [
          "Первая загрузка дольше обычной: система расширяется на весь раздел userdata и собирает калибровку Wi-Fi. Затем Plasma откроется сама, под пользователем mi9t.",
          "Перезагрузите телефон ещё раз, чтобы калибровка Wi-Fi применилась.",
          "Часовой пояс по умолчанию — Europe/Tallinn; его можно поменять в настройках Plasma. Браузера Chromium в образе нет: поставьте его из репозиториев, например через pacman.",
        ],
        downloadsTitle: "Загрузка",
      },
      en: {
        tagline: "Arch Linux that fits in your pocket.",
        lead: "Arch Linux ARM with the KDE Plasma desktop for the Xiaomi Mi 9T (davinci). Not an Android ROM and not a remote desktop: the phone boots a regular Linux kernel 7.1 by itself. Experimental build 0.1.0 — not for everyday use.",
        about: [
          "The build is based on Arch Linux ARM (AArch64): packages come from pacman, networking is handled by NetworkManager and ModemManager, and there is no SSH server in the image. The desktop is KDE Plasma on Wayland with the Plasma Keyboard on-screen keyboard.",
          "The kernel is the same as in Ubuntu-Davinci — 7.1.0-sm7150fix, close to mainline. The stock Xiaomi bootloader launches U-Boot from the boot partition, which launches systemd-boot and the kernel from cache, and the kernel loads the system from userdata. Just like on a regular computer.",
        ],
        warning:
          "This is an experimental build — do not use it as your main system. Installation erases Android and all data on the phone. Known limitations: auto-rotation does not work, and sleep/wake is not fully verified.",
        releaseDate: "December 23, 2026",
        meta: [
          ["Version", "0.1.0"],
          ["Release date", "December 23, 2026"],
          ["Base", "Arch Linux ARM, AArch64"],
          ["Desktop", "KDE Plasma on Wayland"],
          ["Kernel", "7.1.0-sm7150fix, close to mainline"],
          ["Packages", "pacman · NetworkManager · ModemManager"],
          ["Archive", "Arch-Davinci-0.1.0.zip"],
          ["Archive size", "1.77 GiB"],
        ],
        compatTitle: "Compatibility",
        compat: [
          "Xiaomi Mi 9T (davinci) with a Samsung display and an unlocked bootloader.",
          "The Visionox display variant is built separately, with another device tree (davinci-fix-visionox.dtb).",
          "The Mi 9T Pro (raphael) is not supported: it is a different device.",
        ],
        hardware: [
          { name: "Display and Plasma", status: "works", note: "Samsung display phones only" },
          { name: "Graphics", status: "works", note: "Hardware acceleration on the Adreno 618" },
          { name: "Wi-Fi", status: "works", note: "Factory calibration is applied after a second reboot" },
          { name: "Bluetooth", status: "works", note: "" },
          { name: "Sound", status: "works", note: "" },
          { name: "Charging", status: "works", note: "" },
          { name: "Sleep and wake", status: "partial", note: "Not fully verified" },
          { name: "Auto-rotation", status: "broken", note: "Sensor support is not fully verified yet" },
          { name: "Cameras", status: "unknown", note: "Not checked yet" },
        ],
        issuesTitle: "Known issues in 0.1.0",
        issues: [
          "Screen auto-rotation does not work — the sensors still need to be checked and configured.",
          "Sleep and wake are not fully verified: issues may appear during long uptime.",
          "Chromium is not included in the image — install it from the Arch Linux ARM repositories.",
        ],
        installTitle: "Installation",
        installIntro:
          "The easiest way is DavinciHUB Installer for Windows and Linux: it downloads the archive itself, verifies checksums, checks the phone and writes the images with fastboot. Arch-Davinci has no flashing script of its own — its images are written to the same partitions as Ubuntu-Davinci.",
        installSteps: [
          "Make a backup, charge the phone and unlock the bootloader with Mi Unlock.",
          "Launch DavinciHUB Installer and choose “Arch-Davinci KDE Plasma”.",
          "Power the phone off, hold Volume Down + Power until FASTBOOT appears and connect the cable.",
          "Wait for the archive and phone checks and confirm the data loss. Keep the cable connected until writing ends.",
          "Reboot the phone with the button in the app. The first boot takes longer than usual.",
        ],
        manualTitle: "Manual installation with fastboot",
        firstBootTitle: "First boot",
        firstBoot: [
          "The first boot takes longer than usual: the system expands to fill the userdata partition and builds the Wi-Fi calibration. Plasma then opens by itself, signed in as mi9t.",
          "Reboot the phone once more so the Wi-Fi calibration is applied.",
          "The default time zone is Europe/Tallinn; change it in Plasma settings. Chromium is not included in the image: install it from the repositories, e.g. with pacman.",
        ],
        downloadsTitle: "Download",
      },
    },
  },
];

export const systemById = (id: string) => SYSTEMS.find((s) => s.id === id)!;

export const HOME = {
  ru: {
    eyebrow: "Xiaomi Mi 9T · davinci",
    titleTop: "Открой другую сторону",
    titleBottom: "своего устройства.",
    lead: "Альтернативные операционные системы для Xiaomi Mi 9T. Исследуй новые возможности своего устройства.",
    ctaSystems: "Исследовать системы",
    ctaDocs: "Документация",
    stats: [
      ["2", "операционные системы"],
      ["ARM64", "настоящий Linux, без Android"],
      ["7.1", "ядро Linux, близкое к mainline"],
      ["Wayland", "GNOME и KDE Plasma"],
    ] as [string, string][],
    ticker: ["Ubuntu-Davinci", "24.04 LTS", "GNOME", "Arch-Davinci", "KDE Plasma", "davinci", "ARM64", "Linux 7.1", "Wayland", "fastboot", "open source"],
    introKicker: "Знакомство с DavinciHUB",
    introTitle: "Один телефон —\nнесколько систем.",
    introText:
      "DavinciHUB — портал альтернативных операционных систем для Xiaomi Mi 9T. Мы собираем Linux-образы для davinci, проверяем совместимость оборудования, пишем документацию и делаем инструмент, который ставит систему из одного окна — без ручной рутины с fastboot.",
    introFeatures: [
      ["Системы", "Ubuntu с GNOME и Arch с KDE Plasma — настоящие десктопные Linux на Snapdragon 730 вашего Mi 9T."],
      ["Документация", "Подготовка устройства, установка, первый запуск и восстановление Android — по шагам и с предупреждениями."],
      ["Installer", "DavinciHUB Installer сам скачает образ, сверит SHA-256, проверит телефон и запишет систему."],
    ] as [string, string][],
    systemsKicker: "Операционные системы",
    systemsTitle: "Найди свой следующий опыт.",
    systemsText: "Каждая сборка проверяется на реальном устройстве. Статус, совместимость и известные проблемы указаны честно — до установки, а не после.",
    plannedTitle: "Другие системы",
    plannedText: "Android-прошивки и прочие альтернативные ОС появятся в планах, когда под них будут готовые проверенные сборки. Мы не обещаем то, чего ещё нет.",
    plannedBadge: "В планах",
    capsKicker: "Возможности платформы",
    capsTitle: "Сделано для тех, кто ставит Linux сам.",
    caps: [
      ["Проверяемые загрузки", "Архивы сверяются с контрольными суммами SHA256SUMS из официальных релизов. Файл, которого нет среди релизов, Installer не запишет без предупреждения."],
      ["Совместимость прежде всего", "Проверяются модель davinci, дисплей Samsung, разблокированный загрузчик и свободное место в разделах — до любой записи."],
      ["Честные статусы", "Что работает, что частично, а что ещё никто не проверял — таблицы состояния оборудования на страницах систем и в Wiki."],
      ["Возврат возможен", "Загрузчик Xiaomi не изменяется: Fastboot остаётся доступен, и на Android можно вернуться, прошив заводскую fastboot-прошивку."],
    ] as [string, string][],
    docsKicker: "Документация",
    docsTitle: "Wiki, который отвечает до того, как спросят.",
    docsText: "Инструкции по подготовке, установке и восстановлению — с командами, предупреждениями и разбором известных проблем обеих систем.",
    docsCta: "Открыть Wiki",
    installerTitle: "DavinciHUB Installer",
    installerText:
      "Настольное приложение для Windows и Linux: скачивает образ с GitHub, проверяет архив и телефон, показывает план записи и пишет систему через официальный fastboot. ADB и Platform Tools уже внутри — ставить ничего не нужно.",
    installerCta: "Скачать Installer",
    finalTitle: "Твой Mi 9T способен на большее.",
    finalText: "Выбери систему, прочитай документацию — и попробуй Linux в своём кармане.",
    finalCta: "Выбрать систему",
  },
  en: {
    eyebrow: "Xiaomi Mi 9T · davinci",
    titleTop: "Discover a different side",
    titleBottom: "of your device.",
    lead: "Alternative operating systems for Xiaomi Mi 9T. Explore new possibilities for your device.",
    ctaSystems: "Explore systems",
    ctaDocs: "Documentation",
    stats: [
      ["2", "operating systems"],
      ["ARM64", "real Linux, no Android"],
      ["7.1", "Linux kernel, close to mainline"],
      ["Wayland", "GNOME and KDE Plasma"],
    ] as [string, string][],
    ticker: ["Ubuntu-Davinci", "24.04 LTS", "GNOME", "Arch-Davinci", "KDE Plasma", "davinci", "ARM64", "Linux 7.1", "Wayland", "fastboot", "open source"],
    introKicker: "Introducing DavinciHUB",
    introTitle: "One phone —\nseveral systems.",
    introText:
      "DavinciHUB is a portal of alternative operating systems for the Xiaomi Mi 9T. We build Linux images for davinci, verify hardware compatibility, write documentation and make a tool that installs a system from a single window — no manual fastboot routine.",
    introFeatures: [
      ["Systems", "Ubuntu with GNOME and Arch with KDE Plasma — real desktop Linux on the Snapdragon 730 in your Mi 9T."],
      ["Documentation", "Device preparation, installation, first boot and returning to Android — step by step, with warnings."],
      ["Installer", "DavinciHUB Installer downloads the image itself, verifies SHA-256, checks the phone and writes the system."],
    ] as [string, string][],
    systemsKicker: "Operating systems",
    systemsTitle: "Find your next experience.",
    systemsText: "Every build is tested on real hardware. Status, compatibility and known issues are stated honestly — before installation, not after.",
    plannedTitle: "Other systems",
    plannedText: "Android ROMs and other alternative OSes will appear in the plans once verified builds exist for them. We do not promise what does not exist yet.",
    plannedBadge: "Planned",
    capsKicker: "Platform capabilities",
    capsTitle: "Built for people who install Linux themselves.",
    caps: [
      ["Verifiable downloads", "Archives are checked against the SHA256SUMS of official releases. A file that is not among the releases will not be written without a warning."],
      ["Compatibility first", "The davinci model, Samsung display, unlocked bootloader and free space in the partitions are verified — before anything is written."],
      ["Honest statuses", "What works, what works partially and what nobody has verified yet — hardware status tables on the system pages and in the Wiki."],
      ["Way back is open", "The Xiaomi bootloader is never modified: Fastboot stays available, and you can return to Android by flashing a stock fastboot ROM."],
    ] as [string, string][],
    docsKicker: "Documentation",
    docsTitle: "A Wiki that answers before you ask.",
    docsText: "Guides for preparation, installation and recovery — with commands, warnings and a breakdown of known issues for both systems.",
    docsCta: "Open the Wiki",
    installerTitle: "DavinciHUB Installer",
    installerText:
      "A desktop app for Windows and Linux: it downloads the image from GitHub, verifies the archive and the phone, shows the writing plan and writes the system with the official fastboot. ADB and Platform Tools are bundled — nothing else to install.",
    installerCta: "Download Installer",
    finalTitle: "Your Mi 9T can do more.",
    finalText: "Pick a system, read the documentation — and try Linux in your pocket.",
    finalCta: "Choose a system",
  },
} as const;

export const SYSTEMS_PAGE = {
  ru: {
    eyebrow: "Davinci / Системы",
    titleTop: "Найди свой следующий",
    titleBottom: "опыт.",
    lead: "Альтернативные операционные системы для Xiaomi Mi 9T (davinci). Перед установкой изучи совместимость, статус оборудования и известные проблемы — они указаны на странице каждой системы.",
    plannedTitle: "В планах",
    plannedText:
      "Android-прошивки и другие альтернативные операционные системы. Платформа DavinciHUB Installer уже различает семейства систем и способы установки, но проверенных сборок из этих семейств пока нет — поэтому мы не показываем их как доступные.",
    plannedItems: ["Android-прошивки для davinci", "Другие альтернативные ОС"],
    noteTitle: "Статусы — честно",
    noteText:
      "«Доступна» означает, что релиз опубликован и проверен; «Экспериментальная» — что система работает, но не готова к повседневному использованию. Оба релиза на этой странице — 0.1.0, и у каждого есть известные ограничения.",
  },
  en: {
    eyebrow: "Davinci / Systems",
    titleTop: "Find your next",
    titleBottom: "experience.",
    lead: "Alternative operating systems for the Xiaomi Mi 9T (davinci). Before installing, study the compatibility, hardware status and known issues — they are listed on each system's page.",
    plannedTitle: "Planned",
    plannedText:
      "Android ROMs and other alternative operating systems. The DavinciHUB Installer platform already distinguishes system families and installation methods, but there are no verified builds from these families yet — so we do not present them as available.",
    plannedItems: ["Android ROMs for davinci", "Other alternative OSes"],
    noteTitle: "Honest statuses",
    noteText:
      "“Available” means a release is published and tested; “Experimental” means the system works but is not ready for everyday use. Both releases on this page are 0.1.0, and each has known limitations.",
  },
} as const;

export const DOWNLOADS_PAGE = {
  ru: {
    eyebrow: "Davinci / Загрузки",
    titleTop: "Центр",
    titleBottom: "загрузок.",
    lead: "Официальные страницы релизов проектов экосистемы DavinciHUB. Загружайте файлы только из релизов соответствующего репозитория и читайте примечания к версии перед установкой.",
    openReleases: "Открыть релизы",
    openRelease: "Релиз 0.1.0",
    latest: "Последняя версия",
    checkNoteTitle: "Проверяйте загрузки",
    checkNote:
      "DavinciHUB Installer сверяет архив с контрольными суммами официального релиза и проверяет телефон перед записью. При ручной установке выполните sha256sum -c SHA256SUMS внутри архива — каждая строка должна заканчиваться на OK.",
    items: [
      { system: "ubuntu", meta: "Ubuntu 24.04 LTS · GNOME · ARM64" },
      { system: "arch", meta: "Arch Linux ARM · KDE Plasma · ARM64" },
    ],
    installerMeta: "Настольный установщик систем для Xiaomi Mi 9T · Windows и Linux",
  },
  en: {
    eyebrow: "Davinci / Downloads",
    titleTop: "Download",
    titleBottom: "center.",
    lead: "The official release pages of the DavinciHUB ecosystem projects. Download files only from the releases of the respective repository and read the release notes before installing.",
    openReleases: "Open releases",
    openRelease: "Release 0.1.0",
    latest: "Latest release",
    checkNoteTitle: "Verify your downloads",
    checkNote:
      "DavinciHUB Installer checks the archive against the official release checksums and verifies the phone before writing. For a manual installation, run sha256sum -c SHA256SUMS inside the archive — every line must end with OK.",
    items: [
      { system: "ubuntu", meta: "Ubuntu 24.04 LTS · GNOME · ARM64" },
      { system: "arch", meta: "Arch Linux ARM · KDE Plasma · ARM64" },
    ],
    installerMeta: "Desktop system installer for Xiaomi Mi 9T · Windows and Linux",
  },
} as const;

export const WIKI_INDEX = {
  ru: {
    eyebrow: "Davinci / База знаний",
    titleTop: "Wiki",
    titleBottom: "и документация.",
    lead: "Документация по подготовке устройства, установке Linux, первому запуску, восстановлению Android и диагностике проблем — для обеих систем DavinciHUB.",
    readGuide: "Читать руководство",
    beforeBegin: "Начните с «Подготовки устройства», если ставите систему впервые.",
  },
  en: {
    eyebrow: "Davinci / Knowledge base",
    titleTop: "Wiki",
    titleBottom: "& documentation.",
    lead: "Documentation on device preparation, Linux installation, first boot, returning to Android and troubleshooting — for both DavinciHUB systems.",
    readGuide: "Read the guide",
    beforeBegin: "Start with “Preparing the device” if this is your first installation.",
  },
} as const;

export const SYSTEM_PAGE_UI = {
  ru: {
    about: "О системе", compatibility: "Совместимость", hardware: "Состояние оборудования",
    hardwareNote: "Статусы по проверкам авторов сборок на реальном Mi 9T. Если у вас что-то работает иначе — сообщите в Issues репозитория.",
    install: "Установка", firstBoot: "Первый запуск", manual: "Вручную через fastboot",
    manualNote: "Порядок взят из скрипта flash.py исходного порта mi9t-mainline-linux. Нужны Android Platform Tools. Остановитесь на первой же ошибке.",
    download: "Загрузка", docs: "Документация по установке", troubleshooting: "Известные проблемы",
    reportIssue: "Сообщить о проблеме", version: "Версия", status: "Статус",
    releaseDate: "Релиз", archive: "Архив", size: "Размер", kernel: "Ядро",
    warningInstall: "Установка стирает Android и все пользовательские данные. Сначала сделайте резервную копию и прочитайте инструкцию по восстановлению.",
    backToSystems: "Все системы",
  },
  en: {
    about: "About", compatibility: "Compatibility", hardware: "Hardware status",
    hardwareNote: "Statuses are based on the build authors' tests on a real Mi 9T. If something behaves differently on your phone, report it in the repository Issues.",
    install: "Installation", firstBoot: "First boot", manual: "Manual fastboot installation",
    manualNote: "The order comes from the flash.py script of the mi9t-mainline-linux source port. You need Android Platform Tools. Stop at the first error.",
    download: "Download", docs: "Installation documentation", troubleshooting: "Known issues",
    reportIssue: "Report an issue", version: "Version", status: "Status",
    releaseDate: "Release", archive: "Archive", size: "Size", kernel: "Kernel",
    warningInstall: "Installation erases Android and all user data. Make a backup first and read the recovery guide.",
    backToSystems: "All systems",
  },
} as const;
