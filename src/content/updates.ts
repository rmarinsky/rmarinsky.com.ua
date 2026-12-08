import type { Locale } from "./i18n";

export type UpdateProductSlug = "diduny" | "appcat" | "papuga" | "sidebarny" | "wayforpay-mcp" | "ukraine-com-ua-mcp";

export type UpdateAccent = UpdateProductSlug | "site";

export const updateProductSlugs = [
  "diduny",
  "appcat",
  "papuga",
  "sidebarny",
  "wayforpay-mcp",
  "ukraine-com-ua-mcp",
] as const satisfies readonly UpdateProductSlug[];

export interface LocalizedUpdateCopy {
  eyebrow: string;
  title: string;
  summary: string;
  problem: string;
  fix: string;
  outcome: string;
  bullets: string[];
  cta: string;
}

export interface ProductUpdate {
  slug: string;
  date: string;
  accent: UpdateAccent;
  products: UpdateProductSlug[];
  tags: string[];
  links: Array<{ label: Record<Locale, string>; href: string }>;
  copy: {
    uk: LocalizedUpdateCopy;
    en: LocalizedUpdateCopy;
  };
}

export const updates: ProductUpdate[] = [
  {
    slug: "diduny-for-windows",
    date: "2026-12-08",
    accent: "diduny",
    products: ["diduny"],
    tags: ["release", "windows", "x64", "arm64"],
    links: [
      {
        label: { uk: "Реліз Windows 0.6.1", en: "Windows 0.6.1 release" },
        href: "https://github.com/rmarinsky/Diduny/releases/tag/win-v0.6.1",
      },
      { label: { uk: "Завантажити", en: "Download" }, href: "https://rmarinsky.com.ua/diduny/#diduny-download" },
    ],
    copy: {
      uk: {
        eyebrow: "Дідуня для Windows",
        title: "Дідуня переїхав і на Windows",
        summary:
          "Diduny for Windows 0.6.1 уже на GitHub: диктування, голосовий переклад, запис зустрічей і виправлення розкладки. Для x64 і для Arm.",
        problem:
          "Дідуня був тільки для Mac. Сів за Windows-компʼютер, і знову друкуєш руками, перемикаєш розкладку й копіюєш переклад з браузера.",
        fix:
          "Зібрав окремий застосунок для Windows. Він живе в треї, слухає ті самі подвійні натискання, вставляє текст туди, де курсор, і сам оновлюється. На сайті тепер дві кнопки: браузер сам ставить першою потрібну систему, а в Chrome чи Edge ще й вибирає збірку для x64 або Arm.",
        outcome:
          "Голос у текст тепер працює і на робочому Windows-ноутбуці. Ще не все як на Mac: нагадування з календаря й хмарні нотатки зустрічей поки тільки на Mac. Збірка ще без цифрового підпису, тож при першому запуску Windows попередить: натисни «More info», потім «Run anyway».",
        bullets: [
          "Диктування: правий Alt двічі. Промпти англійською: правий Shift двічі.",
          "Переклад виділеного тексту на місці: лівий Ctrl + Alt двічі.",
          "Запис зустрічей зі звуком системи й мікрофона: Ctrl + Alt + M, транскрипт і переклад наживо.",
          "Виправлення розкладки, буфер обміну (Ctrl + Alt + H), файли й YouTube на локальному Whisper.",
          "Інсталятори для Windows 11 на x64 і на Arm, оновлення приходять самі.",
        ],
        cta: "Завантажити для Windows",
      },
      en: {
        eyebrow: "Diduny for Windows",
        title: "Diduny now runs on Windows too",
        summary:
          "Diduny for Windows 0.6.1 is on GitHub: dictation, voice translation, meeting recording and keyboard layout fixes. For x64 and Arm.",
        problem:
          "Diduny was Mac only. Sit down at a Windows PC and you are back to typing by hand, switching layouts and copying translations from a browser tab.",
        fix:
          "I built a separate Windows app. It lives in the tray, listens for the same double taps, pastes text where the cursor is, and updates itself. The site now has two buttons: the browser puts your system first, and Chrome or Edge also picks the x64 or Arm build.",
        outcome:
          "Voice to text now works on the work Windows laptop too. It is not at Mac level yet: calendar reminders and cloud meeting notes are Mac only for now. The build is not signed yet, so on the first run Windows warns you: click More info, then Run anyway.",
        bullets: [
          "Dictation: right Alt twice. Prompts in English: right Shift twice.",
          "Translate selected text in place: left Ctrl + Alt twice.",
          "Meeting recording with system audio and the microphone: Ctrl + Alt + M, live transcript and translation.",
          "Keyboard layout fixes, clipboard history (Ctrl + Alt + H), files and YouTube on local Whisper.",
          "Installers for Windows 11 on x64 and Arm, updates arrive on their own.",
        ],
        cta: "Download for Windows",
      },
    },
  },
  {
    slug: "rmarinsky-com-ua-github-pages-cutover",
    date: "2026-07-06",
    accent: "site",
    products: ["diduny", "appcat", "papuga"],
    tags: ["site", "dns", "github pages", "release channel"],
    links: [
      { label: { uk: "Живий сайт", en: "Live site" }, href: "https://rmarinsky.com.ua" },
      {
        label: { uk: "Успішний деплой", en: "Successful deploy" },
        href: "https://github.com/rmarinsky/rmarinsky.com.ua/actions/runs/28797495048",
      },
    ],
    copy: {
      uk: {
        eyebrow: "Інфраструктура сайту",
        title: "rmarinsky.com.ua нарешті перестав прикидатися старим хостингом",
        summary:
          "Сайт для Дідуні, AppCat, Папуги та інших інструментів тепер живе на GitHub Pages з валідним HTTPS і нормальним каналом релізів.",
        problem:
          "Бісило просте: лінк на сайт ніби є, але HTTPS свариться, GitHub Pages віддає чужий сертифікат, а випадкові піддомени тягнуться на старий хостинг. Для продуктового сайту це виглядає як недороблена табличка на дверях.",
        fix:
          "Почистив DNS, додав записи A та AAAA для GitHub Pages, прибрав wildcard, додав GitHub verification TXT, дочекався сертифіката і перезапустив Pages deploy.",
        outcome:
          "Тепер HTTP редіректить на HTTPS, сертифікат виданий саме для rmarinsky.com.ua та www, а сайт можна використовувати як нормальну вітрину і стрічку апдейтів для Mac-застосунків.",
        bullets: [
          "Apex-домен дивиться на GitHub Pages.",
          "www веде на rmarinsky.github.io.",
          "Wildcard на старий хостинг прибраний.",
          "Перевірка домену в GitHub Pages пройшла.",
          "HTTPS enforcement увімкнений після повторного деплою.",
        ],
        cta: "Відкрити сайт без SSL-драми",
      },
      en: {
        eyebrow: "Site infrastructure",
        title: "rmarinsky.com.ua stopped pretending to be an abandoned hosting stub",
        summary:
          "The product hub for Diduny, AppCat, Papuga, and the rest of the tool shelf now runs on GitHub Pages with valid HTTPS and a real release-update channel.",
        problem:
          "The annoying part was basic: the site existed, but HTTPS complained, GitHub Pages served the wrong certificate, and random subdomains still fell back to the old hosting account. Not exactly the first impression a product page should make.",
        fix:
          "I cleaned up DNS, added the GitHub Pages A and AAAA records, removed the wildcard, added the GitHub verification TXT record, waited for the certificate, and kicked Pages deployment again.",
        outcome:
          "HTTP now redirects to HTTPS, the certificate covers rmarinsky.com.ua and www, and the site is ready to carry actual release stories for the Mac apps.",
        bullets: [
          "Apex domain points to GitHub Pages.",
          "www points to rmarinsky.github.io.",
          "Old-hosting wildcard is gone.",
          "GitHub Pages domain verification is green.",
          "HTTPS enforcement is enabled after a fresh deploy.",
        ],
        cta: "Open the site without SSL drama",
      },
    },
  },
];

export const sortedUpdates = [...updates].sort((a, b) => b.date.localeCompare(a.date));

export const latestUpdate = sortedUpdates[0];

export function getUpdate(slug: string) {
  return updates.find((update) => update.slug === slug);
}

export function getProductUpdates(productSlug: UpdateProductSlug) {
  return sortedUpdates.filter((update) => update.products.includes(productSlug));
}

export function isUpdateProductSlug(slug: string): slug is UpdateProductSlug {
  return (updateProductSlugs as readonly string[]).includes(slug);
}

export function formatUpdateDate(date: string, locale: "uk-UA" | "en-US" = "uk-UA") {
  return new Intl.DateTimeFormat(locale, {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(`${date}T00:00:00Z`));
}
