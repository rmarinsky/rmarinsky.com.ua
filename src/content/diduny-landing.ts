import type { Locale } from "./i18n";

const repo = "rmarinsky/Diduny";
export const didunyRepoUrl = `https://github.com/${repo}`;

export interface DidunyRelease {
  tag: string;
  date: string;
  url: string;
  headline: Record<Locale, string>;
}

export interface DidunyDownload {
  tag: string;
  url: string;
  megabytes: number;
}

/** One Windows release: a Setup.exe for each processor type. */
export interface DidunyWindowsDownload {
  /** "0.6.1", from the tag "win-v0.6.1". */
  version: string;
  x64: { url: string; megabytes: number };
  arm64: { url: string; megabytes: number };
}

const windowsTagPrefix = "win-v";
const windowsAssets = { x64: "Diduny-win-x64-Setup.exe", arm64: "Diduny-win-arm64-Setup.exe" } as const;

// Used when the GitHub API does not answer during the build.
const fallbackDownload: DidunyDownload = {
  tag: "v2.24.0",
  url: `${didunyRepoUrl}/releases/download/v2.24.0/Diduny-2.24.0.dmg`,
  megabytes: 56,
};

const fallbackWindows: DidunyWindowsDownload = {
  version: "0.6.1",
  x64: { url: `${didunyRepoUrl}/releases/download/win-v0.6.1/${windowsAssets.x64}`, megabytes: 102 },
  arm64: { url: `${didunyRepoUrl}/releases/download/win-v0.6.1/${windowsAssets.arm64}`, megabytes: 96 },
};

const fallbackReleases: DidunyRelease[] = [
  {
    tag: "v2.24.0",
    date: "2026-11-25",
    url: `${didunyRepoUrl}/releases/tag/v2.24.0`,
    headline: {
      uk: "Календар із браузера, обидві зустрічі в один час і менший Diduny",
      en: "A calendar from the browser, both meetings at once, and a smaller Diduny",
    },
  },
];

function headline(body: string, heading: string) {
  const start = body.indexOf(heading);
  if (start < 0) return "";
  const rest = body.slice(start + heading.length);
  const next = rest.search(/^## /m);
  const section = next < 0 ? rest : rest.slice(0, next);
  return section.match(/^### (.+)$/m)?.[1].trim() ?? "";
}

interface GitHubRelease {
  tag_name: string;
  published_at: string;
  html_url: string;
  body: string | null;
  draft: boolean;
  prerelease: boolean;
  assets: Array<{ name: string; size: number; browser_download_url: string }>;
}

/** The newest published Windows release with both Setup.exe files. The browser script on the page uses the same rule. */
function latestWindows(published: GitHubRelease[]): DidunyWindowsDownload | undefined {
  for (const release of published) {
    if (!release.tag_name.startsWith(windowsTagPrefix)) continue;
    const x64 = release.assets.find((asset) => asset.name === windowsAssets.x64);
    const arm64 = release.assets.find((asset) => asset.name === windowsAssets.arm64);
    if (!x64 || !arm64) continue;
    return {
      version: release.tag_name.slice(windowsTagPrefix.length),
      x64: { url: x64.browser_download_url, megabytes: Math.round(x64.size / 1e6) },
      arm64: { url: arm64.browser_download_url, megabytes: Math.round(arm64.size / 1e6) },
    };
  }
  return undefined;
}

/** Latest .dmg, latest Windows installers and the recent Mac releases, read from GitHub when the site is built. */
export async function getDidunyReleases(): Promise<{
  download: DidunyDownload;
  windows: DidunyWindowsDownload;
  releases: DidunyRelease[];
}> {
  try {
    // Mac releases come out often; 100 (the API maximum) keeps the latest Windows release in the list.
    const response = await fetch(`https://api.github.com/repos/${repo}/releases?per_page=100`, {
      headers: { Accept: "application/vnd.github+json" },
    });
    if (!response.ok) throw new Error(`GitHub releases: ${response.status}`);
    const data = (await response.json()) as GitHubRelease[];
    const published = data.filter((release) => !release.draft && !release.prerelease);
    const mac = published.filter((release) => !release.tag_name.startsWith(windowsTagPrefix));
    const latest = mac.find((release) => release.assets.some((asset) => asset.name.endsWith(".dmg")));
    const dmg = latest?.assets.find((asset) => asset.name.endsWith(".dmg"));
    if (!latest || !dmg) throw new Error("GitHub releases: no .dmg asset");

    const releases = mac
      .slice(0, 10)
      .map((release) => ({
        tag: release.tag_name,
        date: release.published_at.slice(0, 10),
        url: release.html_url,
        headline: {
          uk: headline(release.body ?? "", "## Українською"),
          en: headline(release.body ?? "", "## English"),
        },
      }))
      .filter((release) => release.headline.uk && release.headline.en);

    return {
      download: { tag: latest.tag_name, url: dmg.browser_download_url, megabytes: Math.round(dmg.size / 1e6) },
      windows: latestWindows(published) ?? fallbackWindows,
      releases: releases.length > 0 ? releases : fallbackReleases,
    };
  } catch (error) {
    console.warn(`Diduny landing: using the fallback release data (${String(error)})`);
    return { download: fallbackDownload, windows: fallbackWindows, releases: fallbackReleases };
  }
}

interface Feature {
  title: string;
  /** The Mac shortcut. */
  keys?: string;
  /** The Windows shortcut. Leave it out when the feature has no shortcut on Windows. */
  winKeys?: string;
  body: string;
  /** Not in the Windows app yet: Windows visitors see a "Mac only for now" mark. */
  macOnly?: boolean;
}

interface LandingCopy {
  iconAlt: string;
  download: string;
  downloadWindows: string;
  downloadShort: string;
  downloadsTitle: string;
  megabytes: string;
  requirement: string;
  requirementWindows: string;
  afterDownload: string;
  /** Under the Windows button for an x64 visitor: the link to the Arm installer. */
  armQuestion: string;
  armLink: string;
  /** For an Arm visitor: the link to the x64 installer. */
  x64Question: string;
  x64Link: string;
  /** The Windows build is not signed yet, so SmartScreen warns. */
  smartScreen: string;
  macOnly: string;
  price: string;
  plans: string;
  benchTitle: string;
  benchLead: string;
  columns: { engine: string; speakers: string; durations: Array<{ length: string; words: string }> };
  yes: string;
  no: string;
  rows: Array<{ name: string; where: string; speakers: boolean; own?: boolean; times: [string, string, string] }>;
  benchNote: string;
  typing: string;
  groups: Array<{ title: string; features: Feature[] }>;
  updates: string;
  updatesShort: string;
  updatesNote: string;
  source: string;
}

export const didunyLandingCopy: Record<Locale, LandingCopy> = {
  uk: {
    iconAlt: "Іконка Diduny",
    download: "Завантажити для Mac",
    downloadWindows: "Завантажити для Windows",
    downloadShort: "Завантажити",
    downloadsTitle: "Завантажити",
    megabytes: "МБ",
    requirement: "macOS 14 або новіша",
    requirementWindows: "Windows 11",
    afterDownload: "Відкрий файл і перетягни Diduny в Програми.",
    armQuestion: "Компʼютер на Arm (Snapdragon)?",
    armLink: "Версія для Arm",
    x64Question: "Процесор Intel чи AMD?",
    x64Link: "Версія для x64",
    smartScreen:
      "Збірка ще без цифрового підпису, тож Windows може показати попередження. Натисни «More info», потім «Run anyway».",
    macOnly: "Поки тільки на Mac",
    price: "Локальні моделі безкоштовні. У хмарі дві безкоштовні години щомісяця.",
    plans: "Тарифи",
    benchTitle: "Diduny друкує, поки ти говориш",
    benchLead: "Текст з'являється наживо. Після годинної зустрічі чекаєш близько півтори секунди.",
    columns: {
      engine: "Чекати на транскрипт",
      speakers: "Спікери",
      durations: [
        { length: "6 секунд", words: "14 слів" },
        { length: "10 хвилин", words: "950 слів" },
        { length: "1 година", words: "5 500 слів" },
      ],
    },
    yes: "так",
    no: "ні",
    rows: [
      { name: "Diduny", where: "наживо, хмара, з перекладом", speakers: true, own: true, times: ["0,14 с", "≈ 0,3 с", "≈ 1,5 с"] },
      { name: "Parakeet V3", where: "на Mac", speakers: false, times: ["0,24 с", "3,9 с", "13,3 с"] },
      { name: "Whisper Large v3 Turbo", where: "на Mac", speakers: false, times: ["1,83 с", "25,7 с", "2 хв 31 с"] },
      { name: "ElevenLabs Scribe", where: "хмара", speakers: true, times: ["≈ 1 с", "≈ 10 с", "≈ 2 хв"] },
    ],
    benchNote:
      "≈ це оцінка. Перевір сам: вкладка «Бенчмарк» у Diduny проганяє всі ці рушії, і ElevenLabs теж, на твоїх записах і показує точні цифри.",
    typing: "Руками друкують близько 40 слів за хвилину. Я диктую в середньому 110, а коли розганяюсь, до 170.",
    groups: [
      {
        title: "Голосом у будь-яке поле",
        features: [
          {
            title: "Диктування",
            keys: "правий ⌥ двічі",
            winKeys: "правий Alt двічі",
            body: "Двічі натисни, скажи, натисни ще раз. Текст опиняється там, де курсор: у листі, в Slack, у терміналі, в Claude Code чи Codex.",
          },
          {
            title: "Промпти англійською",
            keys: "правий ⇧ двічі",
            winKeys: "правий Shift двічі",
            body: "Кажеш українською, вставляється англійською. Для Claude Code, Codex чи ChatGPT.",
          },
          {
            title: "Миттєвий переклад тексту",
            keys: "⌥ ⌘ двічі",
            winKeys: "лівий Ctrl + Alt двічі",
            body: "Виділи те, що щойно ввів, і двічі натисни. Diduny замінить текст перекладом.",
          },
          {
            title: "Розкладка і одруківки",
            body: "Ghbdsn стає Привіт. Diduny миттєво й без твоєї участі виправляє текст, набраний не в тій розкладці, і лагодить одруківки.",
          },
        ],
      },
      {
        title: "Зустрічі",
        features: [
          {
            title: "Запис зустрічей без ботів",
            keys: "⌘ ⌥ M",
            winKeys: "Ctrl + Alt + M",
            body: "Ніхто зайвий не заходить у дзвінок, Diduny пише звук прямо з компʼютера. Транскрипт іде наживо. З локальною моделлю аудіо й текст лишаються тільки на твоєму компʼютері.",
          },
          {
            title: "Миттєвий переклад зустрічей",
            keys: "⌘ ⌥ ⇧ M",
            body: "Скільки б мов не звучало на дзвінку, ти читаєш усе своєю.",
          },
          { title: "Нотатки зустрічі", body: "Після зустрічі Diduny пише підсумок, рішення і хто що має зробити.", macOnly: true },
          {
            title: "Не пропустиш зустріч",
            macOnly: true,
            body: "Diduny читає твій календар. Коли зустріч починається, нагадування стає на весь екран і тримається, доки ти не приєднаєшся.",
          },
        ],
      },
      {
        title: "І ще",
        features: [
          {
            title: "Файли і YouTube",
            keys: "⇧ ⌘ B",
            winKeys: "Ctrl + Shift + B",
            body: "Кинь аудіо, відео чи посилання на YouTube і отримаєш текст. Можна одразу пачкою.",
          },
          {
            title: "Буфер обміну",
            keys: "⌘ ⌥ H",
            winKeys: "Ctrl + Alt + H",
            body: "Diduny зберігає те, що ти копіював і диктував. Нічого не загубиться, знайдеш і вставиш ще раз.",
          },
          {
            title: "Скіл для агентів",
            body: "Claude Code чи Codex читають твої зустрічі й нотатки через Diduny на цьому компʼютері. Скіл ставиться разом із застосунком.",
          },
        ],
      },
    ],
    updates: "Останні оновлення",
    updatesShort: "Оновлення",
    updatesNote: "Оновлення приходять у застосунок самі.",
    source: "Вихідний код на GitHub",
  },
  en: {
    iconAlt: "Diduny icon",
    download: "Download for Mac",
    downloadWindows: "Download for Windows",
    downloadShort: "Download",
    downloadsTitle: "Download",
    megabytes: "MB",
    requirement: "macOS 14 or later",
    requirementWindows: "Windows 11",
    afterDownload: "Open the file and drag Diduny into Applications.",
    armQuestion: "An Arm PC (Snapdragon)?",
    armLink: "Arm version",
    x64Question: "Intel or AMD processor?",
    x64Link: "x64 version",
    smartScreen: "The build is not signed yet, so Windows may show a warning. Click More info, then Run anyway.",
    macOnly: "Mac only for now",
    price: "Local models are free. The cloud includes two free hours a month.",
    plans: "Plans",
    benchTitle: "Diduny types while you talk",
    benchLead: "Text appears live. After an hour-long meeting you wait about a second and a half.",
    columns: {
      engine: "Wait for the transcript",
      speakers: "Speakers",
      durations: [
        { length: "6 seconds", words: "14 words" },
        { length: "10 minutes", words: "950 words" },
        { length: "1 hour", words: "5,500 words" },
      ],
    },
    yes: "yes",
    no: "no",
    rows: [
      { name: "Diduny", where: "live, cloud, with translation", speakers: true, own: true, times: ["0.14 s", "≈ 0.3 s", "≈ 1.5 s"] },
      { name: "Parakeet V3", where: "on your Mac", speakers: false, times: ["0.24 s", "3.9 s", "13.3 s"] },
      { name: "Whisper Large v3 Turbo", where: "on your Mac", speakers: false, times: ["1.83 s", "25.7 s", "2 min 31 s"] },
      { name: "ElevenLabs Scribe", where: "cloud", speakers: true, times: ["≈ 1 s", "≈ 10 s", "≈ 2 min"] },
    ],
    benchNote:
      "≈ marks an estimate. Check it yourself: the Benchmark tab in Diduny runs all of these engines, ElevenLabs included, on your own recordings and shows exact numbers.",
    typing: "People type about 40 words a minute. I dictate 110 on average, and up to 170 when I get going.",
    groups: [
      {
        title: "Your voice in any text field",
        features: [
          {
            title: "Dictation",
            keys: "right ⌥ twice",
            winKeys: "right Alt twice",
            body: "Press twice, talk, press again. The text lands where your cursor is: in an email, in Slack, in the terminal, in Claude Code or Codex.",
          },
          {
            title: "Prompts in English",
            keys: "right ⇧ twice",
            winKeys: "right Shift twice",
            body: "You speak Ukrainian, English text is inserted. For Claude Code, Codex or ChatGPT.",
          },
          {
            title: "Instant text translation",
            keys: "⌥ ⌘ twice",
            winKeys: "left Ctrl + Alt twice",
            body: "Select what you just typed and press twice. Diduny replaces the text with its translation.",
          },
          {
            title: "Keyboard layout and typos",
            body: "Ghbdsn becomes Привіт. Diduny fixes text typed in the wrong keyboard layout, and typos, instantly and without you doing anything.",
          },
        ],
      },
      {
        title: "Meetings",
        features: [
          {
            title: "Meeting recording without bots",
            keys: "⌘ ⌥ M",
            winKeys: "Ctrl + Alt + M",
            body: "Nobody extra joins the call, Diduny records the sound straight from your computer. The transcript appears live. With a local model the audio and the text stay on your computer only.",
          },
          {
            title: "Instant meeting translation",
            keys: "⌘ ⌥ ⇧ M",
            body: "However many languages are spoken on the call, you read all of it in yours.",
          },
          { title: "Meeting notes", body: "After the meeting Diduny writes the summary, the decisions and who does what.", macOnly: true },
          {
            title: "You will not miss a meeting",
            macOnly: true,
            body: "Diduny reads your calendar. When a meeting starts, the reminder takes the whole screen and stays until you join.",
          },
        ],
      },
      {
        title: "And more",
        features: [
          {
            title: "Files and YouTube",
            keys: "⇧ ⌘ B",
            winKeys: "Ctrl + Shift + B",
            body: "Drop audio, video or a YouTube link and get the text. Several at once works too.",
          },
          {
            title: "Clipboard",
            keys: "⌘ ⌥ H",
            winKeys: "Ctrl + Alt + H",
            body: "Diduny keeps what you copied and dictated. Nothing gets lost, you find it and paste it again.",
          },
          {
            title: "A skill for agents",
            body: "Claude Code or Codex read your meetings and notes through Diduny on this computer. The skill is installed together with the app.",
          },
        ],
      },
    ],
    updates: "Latest updates",
    updatesShort: "Updates",
    updatesNote: "Updates arrive in the app on their own.",
    source: "Source code on GitHub",
  },
};
