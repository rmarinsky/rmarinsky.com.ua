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
  winLead: string;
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
    title: "Говориш, а текст",
    titleAccent: "уже на місці",
    lead: "Дидуня пише за тебе в будь-якій програмі, перекладає зустрічі, нагадує про дзвінки й виправляє розкладку.",
    winLead: "Дидуня пише за тебе в будь-якій програмі, записує й перекладає зустрічі та виправляє розкладку.",
    wallLabel: "Подивитися всі функції",
    pause: "Пауза",
    play: "Відтворити",
    paused: "Пауза · клацни, щоб продовжити",
    featuresTitle: "Що вміє Дидуня",
    featuresSub: "Не лише диктування. Дидуня закриває те, на що день іде непомітно: зустрічі, буфер обміну, розкладку й одруківки.",
    nav: { features: "Функції", plans: "Ціни", updates: "Оновлення" },
    columns: [
      {
        title: "Голос у текст",
        items: [
          { scene: "dictate", title: "Диктування", keys: ["⌥", "⌥"], winKeys: ["Alt", "Alt"], body: "Двічі правий Option або затисни. Текст вставляється, де курсор." },
          { scene: "english", title: "Промпт одразу англійською", keys: ["⇧", "⇧"], winKeys: ["Shift", "Shift"], body: "Говориш українською, а в ChatGPT чи Claude приходить англійською." },
          { scene: "rewrite", title: "Перефразування", keys: ["→"], macOnly: true, body: "Після вставки Дидуня питає «Перефразувати?». Стрілка вправо, цифра стилю, і текст переписано на місці." },
          { scene: "inplace", title: "Переклад виділеного", keys: ["⌥", "⌘"], winKeys: ["Ctrl", "Alt"], body: "Виділив текст, двічі натиснув, і Дидуня переклала його на місці." },
        ],
      },
      {
        title: "Зустрічі і календар",
        items: [
          { scene: "meeting", title: "Нагадування на весь екран", macOnly: true, body: "Коли зустріч починається, нагадування стає на весь екран і тримається, доки не приєднаєшся." },
          { scene: "detect", title: "Запис без бота", keys: ["⌘", "⌥", "M"], winKeys: ["Ctrl", "Alt", "M"], body: "Дзвінок поза календарем? Дидуня помітить і запише. Ботів у дзвінку немає." },
          { scene: "notes", title: "Нотатки з таймкодами", macOnly: true, body: "Після зустрічі: підсумок, рішення і хто що має зробити." },
        ],
      },
      {
        title: "Щодня, поза голосом",
        items: [
          { scene: "layout", title: "Розкладка й одруківки", body: "«Ghbdsn» стає «Привіт» сам." },
          { scene: "telegram", title: "Голосові з Telegram", body: "Переслав боту, отримав текст." },
          { title: "Історія буфера", keys: ["⌘", "⌥", "H"], winKeys: ["Ctrl", "Alt", "H"], body: "Усе, що копіював і диктував, під рукою." },
          { title: "Файли і YouTube", keys: ["⇧", "⌘", "B"], winKeys: ["Ctrl", "Shift", "B"], body: "Кинь аудіо, відео чи посилання на YouTube і отримаєш текст." },
        ],
      },
    ],
  },
  en: {
    title: "You speak, and the text",
    titleAccent: "is already there",
    lead: "Diduny types for you in any app, translates meetings, reminds you about calls and fixes the keyboard layout.",
    winLead: "Diduny types for you in any app, records and translates meetings and fixes the keyboard layout.",
    wallLabel: "See all features",
    pause: "Pause",
    play: "Play",
    paused: "Paused · click to continue",
    featuresTitle: "What Diduny does",
    featuresSub: "Not only dictation. Diduny handles the things a day quietly goes to: meetings, the clipboard, the keyboard layout and typos.",
    nav: { features: "Features", plans: "Pricing", updates: "Updates" },
    columns: [
      {
        title: "Voice to text",
        items: [
          { scene: "dictate", title: "Dictation", keys: ["⌥", "⌥"], winKeys: ["Alt", "Alt"], body: "Right Option twice, or hold it. The text lands where your cursor is." },
          { scene: "english", title: "Prompts in English", keys: ["⇧", "⇧"], winKeys: ["Shift", "Shift"], body: "Speak Ukrainian, and ChatGPT or Claude gets English." },
          { scene: "rewrite", title: "Rewrite", keys: ["→"], macOnly: true, body: "After a paste, Diduny asks “Rewrite?”. Right arrow, a style number, and the text is rewritten in place." },
          { scene: "inplace", title: "Translate selection", keys: ["⌥", "⌘"], winKeys: ["Ctrl", "Alt"], body: "Select text, press twice, and Diduny translates it in place." },
        ],
      },
      {
        title: "Meetings and calendar",
        items: [
          { scene: "meeting", title: "Full-screen reminder", macOnly: true, body: "When a meeting starts, the reminder fills the screen and stays until you join." },
          { scene: "detect", title: "Recording without a bot", keys: ["⌘", "⌥", "M"], winKeys: ["Ctrl", "Alt", "M"], body: "A call that is not in your calendar? Diduny notices and records it. No bots join the call." },
          { scene: "notes", title: "Notes with timestamps", macOnly: true, body: "After the meeting: a summary, decisions and who does what." },
        ],
      },
      {
        title: "Every day, beyond voice",
        items: [
          { scene: "layout", title: "Layout and typos", body: "“Ghbdsn” turns into “Привіт” by itself." },
          { scene: "telegram", title: "Telegram voice notes", body: "Forward to the bot, get the text." },
          { title: "Clipboard history", keys: ["⌘", "⌥", "H"], winKeys: ["Ctrl", "Alt", "H"], body: "Everything you copied and dictated, at hand." },
          { title: "Files and YouTube", keys: ["⇧", "⌘", "B"], winKeys: ["Ctrl", "Shift", "B"], body: "Drop audio, video or a YouTube link and get the text." },
        ],
      },
    ],
  },
};
