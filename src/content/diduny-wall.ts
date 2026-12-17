import type { Locale } from "./i18n";

/** Scenes recorded from src/scripts/diduny-demo.js (and the rewrite scene) as videos in public/media/diduny/<locale>/. */
export type WallScene = "dictate" | "english" | "rewrite" | "inplace" | "meeting" | "detect" | "notes" | "layout" | "telegram";

export interface WallItem {
  scene?: WallScene;
  title: string;
  keys?: string[];
  winKeys?: string[];
  macOnly?: boolean;
  body: string;
}

export interface WallCopy {
  title: string;
  titleAccent: string;
  lead: string;
  wallLabel: string;
  pause: string;
  play: string;
  paused: string;
  featuresTitle: string;
  featuresSub: string;
  nav: { features: string; plans: string; updates: string };
  columns: Array<{ title: string; items: WallItem[] }>;
}

export const didunyWallCopy: Record<Locale, WallCopy> = {
  uk: {
    title: "Вислухає, підкаже, нагадає.",
    titleAccent: "І нічого не винесе за хату.",
    lead: "Як дідусь, але за компом: напише й перекладе, проведе зустрічі й календарі, полагодить розкладку, все памʼятає й віддає AI-агентам. Але нікому ніц не розкаже 🤫",
    wallLabel: "Подивитися всі функції",
    pause: "Пауза",
    play: "Відтворити",
    paused: "Пауза · клацни, щоб продовжити",
    featuresTitle: "Що вміє Дідуню",
    featuresSub: "Замість десяти окремих утиліт у менюбарі. Голос, переклад, зустрічі, календарі, буфер, розкладка й агенти працюють разом в одній програмі.",
    nav: { features: "Функції", plans: "Ціни", updates: "Оновлення" },
    columns: [
      {
        title: "Голос і текст",
        items: [
          { scene: "dictate", title: "Напише, що ти сказав", keys: ["⌥", "⌥"], winKeys: ["Alt", "Alt"], body: "Двічі правий Option або затисни. Текст вставляється, де курсор: у пошті, Slack, терміналі чи Claude Code." },
          { scene: "english", title: "Промпт одразу англійською", keys: ["⇧", "⇧"], winKeys: ["Shift", "Shift"], body: "Говориш українською, а в ChatGPT чи Claude приходить англійською." },
          { scene: "rewrite", title: "Перефразування", keys: ["→"], macOnly: true, body: "Після вставки Дідуню питає «Перефразувати?». Стрілка вправо, цифра стилю, і текст переписано на місці." },
          { scene: "inplace", title: "Переклад виділеного", keys: ["⌥", "⌘"], winKeys: ["Ctrl", "Alt"], body: "Виділив текст, двічі натиснув, і Дідуню переклав його на місці." },
        ],
      },
      {
        title: "Зустрічі і календар",
        items: [
          { scene: "meeting", title: "Нагадування на весь екран", macOnly: true, body: "Коли зустріч починається, нагадування стає на весь екран і тримається, доки не приєднаєшся." },
          { scene: "detect", title: "Запис без бота", keys: ["⌘", "⌥", "M"], winKeys: ["Ctrl", "Alt", "M"], body: "Дзвінок поза календарем? Дідуню помітить і запише. Ботів у дзвінку немає. З локальною моделлю аудіо й текст не виходять з компʼютера." },
          { title: "Переклад зустрічі", keys: ["⌘", "⌥", "⇧", "M"], winKeys: [], body: "Скільки б мов не звучало на дзвінку, транскрипт іде наживо з перекладом в обидва боки. Працює в хмарі." },
          { scene: "notes", title: "Нотатки з таймкодами", macOnly: true, body: "Після зустрічі: підсумок, рішення і хто що має зробити." },
          { title: "Блокування календарів", macOnly: true, body: "Маєш кілька календарів? Дідуню ставить «Busy» на той самий час в інших акаунтах, щоб не було подвійних бронювань." },
        ],
      },
      {
        title: "Щодня, поза голосом",
        items: [
          { scene: "layout", title: "Розкладка, одруківки й словник", body: "«Ghbdsn» стає «Привіт» сам, а слова з твого друку поповнюють словник." },
          { scene: "telegram", title: "Голосові з Telegram", body: "Переслав боту, отримав текст." },
          { title: "Історія буфера", keys: ["⌘", "⌥", "H"], winKeys: ["Ctrl", "Alt", "H"], body: "Усе, що копіював і диктував, під рукою. Менеджери паролів пропускає." },
          { title: "Файли і YouTube", keys: ["⇧", "⌘", "B"], winKeys: ["Ctrl", "Shift", "B"], body: "Кинь аудіо, відео чи посилання на YouTube і отримаєш текст. Можна пачкою." },
          { title: "Скіл для AI-агентів", body: "Claude Code, Codex, Cursor, Gemini і Grok читають твої зустрічі й нотатки локально через CLI, без MCP. Скіл ставиться сам." },
        ],
      },
    ],
  },
  en: {
    title: "Listens, helps, reminds.",
    titleAccent: "And nothing leaves the house.",
    lead: "Like grandpa, just at your desk: writes and translates, handles meetings and calendars, fixes your layout, remembers it all and shares with AI agents. But tells no one a thing 🤫",
    wallLabel: "See all features",
    pause: "Pause",
    play: "Play",
    paused: "Paused · click to continue",
    featuresTitle: "What Diduny does",
    featuresSub: "Instead of ten separate utilities in your menu bar. Voice, translation, meetings, calendars, clipboard, keyboard layout and agents work together in one app.",
    nav: { features: "Features", plans: "Pricing", updates: "Updates" },
    columns: [
      {
        title: "Voice and text",
        items: [
          { scene: "dictate", title: "Writes what you say", keys: ["⌥", "⌥"], winKeys: ["Alt", "Alt"], body: "Right Option twice, or hold it. The text lands where your cursor is: in mail, Slack, the terminal or Claude Code." },
          { scene: "english", title: "Prompts in English", keys: ["⇧", "⇧"], winKeys: ["Shift", "Shift"], body: "Speak Ukrainian, and ChatGPT or Claude gets English." },
          { scene: "rewrite", title: "Rewrite", keys: ["→"], macOnly: true, body: "After a paste, Diduny asks “Rewrite?”. Right arrow, a style number, and the text is rewritten in place." },
          { scene: "inplace", title: "Translate selection", keys: ["⌥", "⌘"], winKeys: ["Ctrl", "Alt"], body: "Select text, press twice, and Diduny translates it in place." },
        ],
      },
      {
        title: "Meetings and calendar",
        items: [
          { scene: "meeting", title: "Full-screen reminder", macOnly: true, body: "When a meeting starts, the reminder fills the screen and stays until you join." },
          { scene: "detect", title: "Recording without a bot", keys: ["⌘", "⌥", "M"], winKeys: ["Ctrl", "Alt", "M"], body: "A call that is not in your calendar? Diduny notices and records it. No bots join the call. With a local model, the audio and the text stay on your computer." },
          { title: "Meeting translation", keys: ["⌘", "⌥", "⇧", "M"], winKeys: [], body: "However many languages the call has, the live transcript comes translated both ways. Runs in the cloud." },
          { scene: "notes", title: "Notes with timestamps", macOnly: true, body: "After the meeting: a summary, decisions and who does what." },
          { title: "Busy blocks across calendars", macOnly: true, body: "Multiple calendars? Diduny adds “Busy” slots across your other accounts so nobody double-books you." },
        ],
      },
      {
        title: "Every day, beyond voice",
        items: [
          { scene: "layout", title: "Layout, typos and vocabulary", body: "“Ghbdsn” turns into “Привіт” by itself, and words you type train your vocabulary." },
          { scene: "telegram", title: "Telegram voice notes", body: "Forward to the bot, get the text." },
          { title: "Clipboard history", keys: ["⌘", "⌥", "H"], winKeys: ["Ctrl", "Alt", "H"], body: "Everything you copied and dictated, at hand. Password managers are skipped." },
          { title: "Files and YouTube", keys: ["⇧", "⌘", "B"], winKeys: ["Ctrl", "Shift", "B"], body: "Drop audio, video or a YouTube link and get the text. Several at once works too." },
          { title: "Skill for AI agents", body: "Claude Code, Codex, Cursor, Gemini and Grok read your meetings and notes locally via CLI, with no MCP. The skill installs itself." },
        ],
      },
    ],
  },
};
