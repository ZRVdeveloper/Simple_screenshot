Ось готовий текст для `README.md` на GitHub — спочатку українською, нижче англійською (можна вставити обидва блоки в один файл або розділити на `README.md` та `README.uk.md`).

---

## Українська версія

```markdown
# TodayWork Snap

Легке розширення для Google Chrome (Manifest V3), яке робить скріншот вебсторінки в один клік: додає штамп дати/часу, копіює зображення в буфер обміну та автоматично зберігає PNG у папку «Завантаження».

## Можливості

- **Один клік — без pop-up:** натиснули іконку розширення — усе виконалося автоматично.
- **Штамп дати та часу:** акуратний бейдж у правому нижньому куті зображення (`YYYY-MM-DD HH:MM:SS`).
- **Копіювання в буфер обміну:** зображення одразу готове до вставки (`Ctrl+V`).
- **Автозбереження файлу:** зберігає PNG з назвою формату `todaywork-(YYYY-MM-DD-HH-MM-SS).png`.
- **Опційний режим повної сторінки (`Ctrl` / `Cmd` + клік):** прокручує сторінку, тимчасово ховає `fixed`/`sticky` елементи та зшиває кадри в одне зображення.
- **Toast-сповіщення та бейдж помилок:** показує короткий статус поверх сторінки або червоний індикатор `!` на іконці, якщо сторінка захищена браузером.

## Встановлення (локально)

1. Завантажте або склонуйте цей репозиторій:
   ```bash
   git clone [https://github.com/](https://github.com/)<your-username>/todaywork-snap.git

```

2. Відкрийте `chrome://extensions` у браузері Chrome.
3. Увімкніть **Режим розробника** (Developer mode).
4. Натисніть **Завантажити розпаковане розширення** (Load unpacked) та оберіть папку проєкту.

## Використання

* **Звичайний клік по іконці:** миттєвий скріншот видимої частини сторінки + дата + буфер обміну + збереження файлу.
* **`Ctrl` (або `Cmd`) + клік по іконці:** скріншот усієї сторінки зі зшиванням.

## Структура проєкту

```text
todaywork-snap/
├── manifest.json
├── background.js
├── content.js
└── icons/

```

## Обмеження

* Chrome не дозволяє робити скріншоти службових сторінок (`chrome://`, Chrome Web Store тощо).
* На деяких сайтах політика безпеки може блокувати запис у буфер обміну — у такому разі файл усе одно збережеться на диск.

```

---

## English version

```markdown
# TodayWork Snap

A lightweight Google Chrome extension (Manifest V3) that captures a webpage screenshot in one click: stamps the current date and time, copies the image to the clipboard, and automatically saves the PNG file to your Downloads folder.

## Features

- **One-click capture (no popup):** Click the extension icon and everything runs automatically.
- **Date & time stamp:** Adds a clean timestamp badge in the bottom-right corner (`YYYY-MM-DD HH:MM:SS`).
- **Clipboard copy:** Copies the stamped PNG straight to the clipboard for instant pasting (`Ctrl+V`).
- **Automatic download:** Saves the file as `todaywork-(YYYY-MM-DD-HH-MM-SS).png`.
- **Optional full-page mode (`Ctrl` / `Cmd` + click):** Scrolls the page, temporarily hides `fixed`/`sticky` elements, and stitches slices into a single image.
- **Status feedback:** Displays an on-page toast notification and a red `!` badge on the toolbar icon if a page cannot be captured.

## Installation (Local)

1. Download or clone this repository:
   ```bash
   git clone [https://github.com/](https://github.com/)<your-username>/todaywork-snap.git

```

2. Open `chrome://extensions` in Chrome.
3. Enable **Developer mode**.
4. Click **Load unpacked** and select the project folder.

## Usage

* **Click the icon:** Captures the visible viewport, stamps the date, copies to clipboard, and downloads the PNG.
* **`Ctrl` (or `Cmd`) + click the icon:** Captures and stitches the full page.

## Project Structure

```text
todaywork-snap/
├── manifest.json
├── background.js
├── content.js
└── icons/

```

## Limitations

* Chrome blocks screenshots on restricted internal pages (`chrome://`, Chrome Web Store, etc.).
* On some websites, clipboard permissions may be restricted; the file will still be downloaded.

```

<FollowUp label="Додати ще й готовий .gitignore та короткий LICENSE (MIT) для репозиторію?" query="Згенеруй .gitignore та MIT LICENSE для GitHub-репозиторію розширення TodayWork Snap"/>

```
