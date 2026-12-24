import type { Lang } from "./content";

export type Block =
  | { t: "h"; text: string }
  | { t: "p"; text: string }
  | { t: "code"; title?: string; code: string }
  | { t: "warn"; text: string }
  | { t: "note"; text: string }
  | { t: "list"; items: string[] };

export interface ArticleText {
  title: string;
  kicker: string;
  intro: string;
  blocks: Block[];
}

export interface Article {
  slug: string;
  text: Record<Lang, ArticleText>;
}

export const ARTICLES: Article[] = [
  {
    slug: "preparation",
    text: {
      ru: {
        title: "Подготовка устройства",
        kicker: "Перед началом",
        intro:
          "Проверьте модель и дисплей, разблокируйте загрузчик и подготовьте файлы. Эти шаги одинаковы для Ubuntu-Davinci и Arch-Davinci и занимают около получаса, не считая ожидания разблокировки.",
        blocks: [
          { t: "h", text: "Проверьте модель" },
          {
            t: "p",
            text: "Руководства DavinciHUB предназначены для Xiaomi Mi 9T (кодовое имя davinci). Mi 9T Pro (raphael) — другое устройство: образы для davinci на нём не заработают, а чужие образы могут повредить телефон. Точное кодовое имя покажет режим Fastboot: в нём должна быть строка product: davinci.",
          },
          { t: "h", text: "Проверьте дисплей" },
          {
            t: "p",
            text: "Существующие образы 0.1.0 собраны для панели Samsung. Если в вашем телефоне стоит панель Visionox, изображения может не быть: для неё нужна сборка с другим деревом устройств (для Arch-Davinci это файл davinci-fix-visionox.dtb). Уточните вариант дисплея до скачивания образа.",
          },
          { t: "h", text: "Разблокируйте загрузчик" },
          {
            t: "p",
            text: "Загрузчик должен быть разблокирован официальным способом — через Mi Unlock. Учтите, что разблокировка обычно стирает данные, а сам процесс может занять до недели ожидания. DavinciHUB загрузчик не трогает: ни при установке, ни при возврате на Android.",
          },
          { t: "h", text: "Сделайте резервную копию" },
          {
            t: "warn",
            text: "Установка Linux полностью удаляет Android и все данные на телефоне, включая фотографии, сообщения и ключи двухфакторной аутентификации. Перенесите важные файлы на компьютер и проверьте доступы к аккаунтам до начала.",
          },
          { t: "h", text: "Подготовьте файлы" },
          { t: "list", items: [
            "Зарядите телефон минимум до 50% и не отключайте кабель во время записи.",
            "Скачайте архив системы со страницы её официального релиза на GitHub — не со сторонних зеркал.",
            "Установите DavinciHUB Installer (Windows или Linux) — либо Android Platform Tools для ручной установки через fastboot.",
            "Заранее найдите инструкцию по восстановлению Android и заводскую fastboot-прошивку для davinci.",
          ] },
          {
            t: "code",
            title: "Проверка устройства в Fastboot",
            code: "fastboot getvar product            # must be: davinci\nfastboot getvar unlocked           # must be: yes",
          },
          {
            t: "note",
            text: "Если компьютер не видит телефон в Fastboot: смените кабель и USB-порт. Для Linux DavinciHUB Installer поставляет правило udev, для Windows может понадобиться Google USB Driver с «Android Bootloader Interface».",
          },
        ],
      },
      en: {
        title: "Preparing the device",
        kicker: "Before you begin",
        intro:
          "Check the model and display, unlock the bootloader and prepare the files. These steps are the same for Ubuntu-Davinci and Arch-Davinci and take about half an hour, not counting the unlock waiting time.",
        blocks: [
          { t: "h", text: "Check the model" },
          {
            t: "p",
            text: "The DavinciHUB guides are written for the Xiaomi Mi 9T (codename davinci). The Mi 9T Pro (raphael) is a different device: davinci images will not work on it, and foreign images can damage the phone. Fastboot mode shows the exact codename: it must read product: davinci.",
          },
          { t: "h", text: "Check the display" },
          {
            t: "p",
            text: "The existing 0.1.0 images are built for the Samsung panel. If your phone has a Visionox panel, there may be no picture: it needs a build with another device tree (for Arch-Davinci, the davinci-fix-visionox.dtb file). Determine your display variant before downloading an image.",
          },
          { t: "h", text: "Unlock the bootloader" },
          {
            t: "p",
            text: "The bootloader must be unlocked the official way — with Mi Unlock. Note that unlocking usually erases data, and the process itself can take up to a week of waiting. DavinciHUB never touches the bootloader: neither during installation nor when returning to Android.",
          },
          { t: "h", text: "Make a backup" },
          {
            t: "warn",
            text: "Installing Linux completely erases Android and all data on the phone, including photos, messages and two-factor authentication keys. Move important files to a computer and check your account access before you start.",
          },
          { t: "h", text: "Prepare the files" },
          { t: "list", items: [
            "Charge the phone to at least 50% and keep the cable connected while writing.",
            "Download the system archive from its official release page on GitHub — not from third-party mirrors.",
            "Install DavinciHUB Installer (Windows or Linux), or Android Platform Tools for a manual fastboot installation.",
            "Find the Android recovery guide and a stock fastboot ROM for davinci in advance.",
          ] },
          {
            t: "code",
            title: "Checking the device in Fastboot",
            code: "fastboot getvar product            # must be: davinci\nfastboot getvar unlocked           # must be: yes",
          },
          {
            t: "note",
            text: "If the computer does not see the phone in Fastboot: try another cable and USB port. For Linux, DavinciHUB Installer ships a udev rule; on Windows you may need the Google USB Driver with “Android Bootloader Interface”.",
          },
        ],
      },
    },
  },
  {
    slug: "installation",
    text: {
      ru: {
        title: "Установка системы",
        kicker: "Установка",
        intro:
          "Общий порядок одинаков для обеих систем: проверка, подтверждение, запись образов через fastboot, перезагрузка. Различия — в архиве и в настройках после первого запуска.",
        blocks: [
          { t: "h", text: "Выберите совместимый релиз" },
          {
            t: "p",
            text: "Откройте страницу Ubuntu-Davinci или Arch-Davinci, проверьте поддерживаемую панель дисплея (Samsung для образов 0.1.0), версию и известные ограничения. Скачивайте архив только из GitHub Releases соответствующего репозитория.",
          },
          { t: "h", text: "Способ 1 — DavinciHUB Installer" },
          {
            t: "p",
            text: "Приложение для Windows и Linux само скачает архив, сверит контрольные суммы SHA256SUMS, проверит телефон и покажет план записи: какие разделы будут стёрты и записаны. После подтверждения останется дождаться конца записи, не отключая кабель.",
          },
          { t: "list", items: [
            "Выключите телефон, зажмите «Громкость вниз» + «Питание» до надписи FASTBOOT и подключите кабель.",
            "Дождитесь проверок архива и телефона — любая ошибка блокирует установку.",
            "Прочитайте план записи и подтвердите удаление данных.",
            "Перезагрузите телефон кнопкой в программе после завершения.",
          ] },
          { t: "h", text: "Способ 2 — вручную через fastboot" },
          {
            t: "p",
            text: "Нужны Android Platform Tools и архив системы. Порядок команд взят из скрипта flash.py исходного порта mi9t-mainline-linux. Остановитесь на первой же ошибке.",
          },
          {
            t: "code",
            title: "Ручная установка (пример Ubuntu-Davinci)",
            code: "unzip Ubuntu-Davinci-GNOME-ubuntu-gnome-0.1.0.zip -d ubuntu-davinci\ncd ubuntu-davinci\nsha256sum -c SHA256SUMS            # у каждого файла должно быть OK\n\nfastboot erase dtbo\nfastboot flash boot uboot.img\nfastboot flash cache esp.img       # раздела esp на телефоне нет, это не опечатка\nfastboot flash userdata rootfs.img\nfastboot reboot",
          },
          {
            t: "note",
            text: "У Arch-Davinci своего скрипта прошивки нет: образы ждут те же разделы — корень на /dev/sda32 (userdata), загрузочный раздел на /dev/sda30 (cache). Команды те же, имя архива — Arch-Davinci-0.1.0.zip.",
          },
          { t: "h", text: "Первый запуск" },
          {
            t: "p",
            text: "Первая загрузка дольше обычной: система расширяется на весь раздел userdata и собирает калибровку Wi-Fi. После неё перезагрузите телефон ещё раз — без этого Wi-Fi может работать медленно, а 5 ГГц почти не находиться.",
          },
          {
            t: "warn",
            text: "Ubuntu-Davinci 0.1.0: запретите экрану гаснуть (команды gsettings — на странице системы), пока проблема с выключением экрана не исправлена. В противном случае телефон может зависнуть и потребовать принудительной перезагрузки.",
          },
        ],
      },
      en: {
        title: "Installing a system",
        kicker: "Installation",
        intro:
          "The overall flow is the same for both systems: checks, confirmation, writing images with fastboot, reboot. The differences are the archive and the post-first-boot settings.",
        blocks: [
          { t: "h", text: "Choose a compatible release" },
          {
            t: "p",
            text: "Open the Ubuntu-Davinci or Arch-Davinci page, check the supported display panel (Samsung for the 0.1.0 images), the version and the known limitations. Download the archive only from the GitHub Releases of the respective repository.",
          },
          { t: "h", text: "Method 1 — DavinciHUB Installer" },
          {
            t: "p",
            text: "The Windows and Linux app downloads the archive itself, verifies the SHA256SUMS checksums, checks the phone and shows the writing plan: which partitions will be erased and written. After confirming, just wait for the writing to finish without unplugging the cable.",
          },
          { t: "list", items: [
            "Power the phone off, hold Volume Down + Power until FASTBOOT appears and connect the cable.",
            "Wait for the archive and phone checks — any error blocks the installation.",
            "Read the writing plan and confirm the data loss.",
            "Reboot the phone with the button in the app when finished.",
          ] },
          { t: "h", text: "Method 2 — manually with fastboot" },
          {
            t: "p",
            text: "You need Android Platform Tools and the system archive. The command order comes from the flash.py script of the mi9t-mainline-linux source port. Stop at the first error.",
          },
          {
            t: "code",
            title: "Manual installation (Ubuntu-Davinci example)",
            code: "unzip Ubuntu-Davinci-GNOME-ubuntu-gnome-0.1.0.zip -d ubuntu-davinci\ncd ubuntu-davinci\nsha256sum -c SHA256SUMS            # every file must report OK\n\nfastboot erase dtbo\nfastboot flash boot uboot.img\nfastboot flash cache esp.img       # there is no esp partition on the phone — not a typo\nfastboot flash userdata rootfs.img\nfastboot reboot",
          },
          {
            t: "note",
            text: "Arch-Davinci has no flashing script of its own: its images expect the same partitions — root on /dev/sda32 (userdata), boot partition on /dev/sda30 (cache). The commands are the same; the archive is Arch-Davinci-0.1.0.zip.",
          },
          { t: "h", text: "First boot" },
          {
            t: "p",
            text: "The first boot takes longer than usual: the system expands to fill the userdata partition and builds the Wi-Fi calibration. Reboot the phone once more afterwards — without it, Wi-Fi may be slow and 5 GHz networks almost invisible.",
          },
          {
            t: "warn",
            text: "Ubuntu-Davinci 0.1.0: prevent the screen from sleeping (the gsettings commands are on the system page) until the screen-off problem is fixed. Otherwise the phone may freeze and require a forced reboot.",
          },
        ],
      },
    },
  },
  {
    slug: "recovery",
    text: {
      ru: {
        title: "Восстановление Android",
        kicker: "Восстановление",
        intro:
          "Вернуться на Android можно всегда: загрузчик Xiaomi не изменяется ни установщиком, ни образами DavinciHUB, поэтому Fastboot доступен и после установки Linux.",
        blocks: [
          { t: "h", text: "Что понадобится" },
          { t: "list", items: [
            "Заводская fastboot-прошивка именно для Xiaomi Mi 9T (davinci) — с официального сайта Xiaomi или из проверенных источников для этой модели.",
            "Компьютер с Android Platform Tools (fastboot) или DavinciHUB Installer с подключённым телефоном в Fastboot.",
            "Резервная копия данных — восстановление Android тоже стирает раздел userdata.",
          ] },
          { t: "h", text: "Проверьте устройство" },
          {
            t: "warn",
            text: "Используйте прошивку именно для davinci. Образы от Mi 9T Pro (raphael) или любого другого устройства могут повредить телефон. Проверьте регион и вариант прошивки перед началом.",
          },
          { t: "h", text: "Порядок действий" },
          { t: "list", items: [
            "Выключите телефон, зажмите «Громкость вниз» + «Питание» до надписи FASTBOOT и подключите кабель.",
            "Убедитесь, что fastboot видит устройство и пишет product: davinci.",
            "Прошейте официальную fastboot-прошивку по инструкции производителя для этого варианта ПО.",
            "Дождитесь завершения и перезагрузите телефон. Первая загрузка Android может занять несколько минут.",
          ] },
          {
            t: "code",
            title: "Проверка перед восстановлением",
            code: "fastboot getvar product            # must be: davinci\nfastboot devices                 # the phone must be listed",
          },
          {
            t: "note",
            text: "Состояние загрузчика при восстановлении не меняется: если он был разблокирован для установки Linux, он останется разблокированным. Блокировать загрузчик на пользовательской системе не нужно и опасно.",
          },
        ],
      },
      en: {
        title: "Returning to Android",
        kicker: "Recovery",
        intro:
          "You can always go back to Android: the Xiaomi bootloader is never modified by the installer or the DavinciHUB images, so Fastboot remains available after Linux is installed.",
        blocks: [
          { t: "h", text: "What you will need" },
          { t: "list", items: [
            "A stock fastboot ROM specifically for the Xiaomi Mi 9T (davinci) — from Xiaomi's official site or a trusted source for this model.",
            "A computer with Android Platform Tools (fastboot), or DavinciHUB Installer with the phone connected in Fastboot.",
            "A backup of your data — returning to Android also erases the userdata partition.",
          ] },
          { t: "h", text: "Check the device" },
          {
            t: "warn",
            text: "Use a ROM made exactly for davinci. Images from the Mi 9T Pro (raphael) or any other device can damage your phone. Check the region and ROM variant before you start.",
          },
          { t: "h", text: "Steps" },
          { t: "list", items: [
            "Power the phone off, hold Volume Down + Power until FASTBOOT appears and connect the cable.",
            "Make sure fastboot sees the device and reports product: davinci.",
            "Flash the official fastboot ROM following the manufacturer's instructions for that software variant.",
            "Wait for completion and reboot the phone. The first Android boot may take a few minutes.",
          ] },
          {
            t: "code",
            title: "Check before recovery",
            code: "fastboot getvar product            # must be: davinci\nfastboot devices                 # the phone must be listed",
          },
          {
            t: "note",
            text: "The bootloader state does not change during recovery: if it was unlocked for the Linux installation, it stays unlocked. Locking the bootloader on a custom system is unnecessary and dangerous.",
          },
        ],
      },
    },
  },
  {
    slug: "troubleshooting",
    text: {
      ru: {
        title: "Известные проблемы",
        kicker: "Диагностика",
        intro:
          "Проверенные ограничения релизов 0.1.0 и первые шаги, если что-то пошло не так. Подробные таблицы состояния оборудования — на страницах Ubuntu-Davinci и Arch-Davinci.",
        blocks: [
          { t: "h", text: "Ubuntu-Davinci 0.1.0" },
          {
            t: "warn",
            text: "Выключение экрана может привести к зависанию. Не давайте экрану гаснуть: выполните команды gsettings со страницы системы. Если телефон завис, удерживайте кнопку питания до перезагрузки.",
          },
          { t: "list", items: [
            "Bluetooth: не выключайте его — это может обрушить систему.",
            "Яркость: при быстром изменении иногда появляются графические артефакты.",
            "USB OTG: устройство видно только при подключении до загрузки телефона.",
            "Wi-Fi медленный, 5 ГГц почти не работает: перезагрузите телефон ещё раз — калибровка применяется после второй загрузки.",
          ] },
          { t: "h", text: "Arch-Davinci 0.1.0" },
          { t: "list", items: [
            "Автоповорот экрана не работает: датчики ещё не проверены до конца.",
            "Сон и пробуждение проверены не полностью — возможны сбои при долгой работе.",
            "Wi-Fi: после первой загрузки перезагрузите телефон ещё раз, чтобы применилась заводская калибровка.",
            "Chromium в образе нет — установите его из репозиториев Arch Linux ARM.",
          ] },
          { t: "h", text: "Общие симптомы" },
          { t: "list", items: [
            "Компьютер не видит телефон в Fastboot: другой кабель и порт; правило udev для Linux и драйвер для Windows — в инструкции DavinciHUB Installer.",
            "Экран остался чёрным или белым: вероятно, в телефоне дисплей Visionox. Нужен образ с подходящим деревом устройств.",
            "Установка остановилась на ошибке: не переподключайте телефон посреди записи; проверьте кабель и повторите проверку в Installer.",
          ] },
          { t: "h", text: "Как сообщить о проблеме" },
          {
            t: "p",
            text: "В Issues репозитория системы укажите модель и вариант дисплея, название и версию системы, ожидаемое и фактическое поведение, шаги воспроизведения и относящиеся к проблеме журналы (например, вывод journalctl -b). Удалите из логов личные данные.",
          },
          {
            t: "note",
            text: "Диагностика DavinciHUB Installer ничего не записывает на телефон: она проверяет ADB, Fastboot, подключение и образ и собирает отчёт в один файл — его удобно приложить к обращению.",
          },
        ],
      },
      en: {
        title: "Known issues",
        kicker: "Troubleshooting",
        intro:
          "Verified limitations of the 0.1.0 releases and the first steps if something goes wrong. Detailed hardware status tables are on the Ubuntu-Davinci and Arch-Davinci pages.",
        blocks: [
          { t: "h", text: "Ubuntu-Davinci 0.1.0" },
          {
            t: "warn",
            text: "Turning the screen off may freeze the system. Do not let the screen sleep: run the gsettings commands from the system page. If the phone freezes, hold the power button until it reboots.",
          },
          { t: "list", items: [
            "Bluetooth: do not turn it off — it can crash the system.",
            "Brightness: rapid changes may cause graphical artifacts.",
            "USB OTG: the device is visible only if connected before the phone boots.",
            "Wi-Fi is slow and 5 GHz is almost invisible: reboot the phone once more — the calibration applies after the second boot.",
          ] },
          { t: "h", text: "Arch-Davinci 0.1.0" },
          { t: "list", items: [
            "Screen auto-rotation does not work: the sensors are not fully verified yet.",
            "Sleep and wake are not fully verified — issues may appear after long uptime.",
            "Wi-Fi: reboot the phone once more after the first boot so the factory calibration is applied.",
            "Chromium is not included in the image — install it from the Arch Linux ARM repositories.",
          ] },
          { t: "h", text: "Common symptoms" },
          { t: "list", items: [
            "The computer does not see the phone in Fastboot: another cable and port; the Linux udev rule and the Windows driver are in the DavinciHUB Installer guide.",
            "The screen stays black or white: the phone probably has a Visionox display. An image with the matching device tree is needed.",
            "Installation stopped with an error: do not reconnect the phone mid-write; check the cable and rerun the checks in Installer.",
          ] },
          { t: "h", text: "Reporting an issue" },
          {
            t: "p",
            text: "In the system repository Issues, state the model and display variant, the system name and version, the expected and actual behavior, reproduction steps and the relevant logs (for example, the output of journalctl -b). Remove personal data from the logs.",
          },
          {
            t: "note",
            text: "DavinciHUB Installer diagnostics never writes to the phone: it tests ADB, Fastboot, the connection and the image, and collects a report in a single file — handy to attach to a bug report.",
          },
        ],
      },
    },
  },
];

