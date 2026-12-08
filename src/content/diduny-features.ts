import type { Locale } from "./i18n";

/**
 * The Diduny features an article can be about. Each article names its features in the front matter
 * (`features: dictation, layout-fix`); the article page lists them at the top and puts them in its JSON-LD.
 * Keep the keys in sync with FEATURES in rmarinsky/Diduny scripts/release_highlights.py.
 */
export const didunyFeatures = {
  dictation: { uk: "Диктування в будь-яке поле", en: "Dictation into any field" },
  "voice-translation": { uk: "Переклад голосу наживо", en: "Live voice translation" },
  "text-translation": { uk: "Переклад виділеного тексту", en: "Selected text translation" },
  "layout-fix": { uk: "Виправлення розкладки й одруківок", en: "Keyboard layout and typo fixes" },
  "meeting-recording": { uk: "Запис зустрічей без ботів", en: "Meeting recording without bots" },
  "meeting-translation": { uk: "Переклад зустрічей наживо", en: "Live meeting translation" },
  "meeting-notes": { uk: "Нотатки зустрічей", en: "Meeting notes" },
  calendar: { uk: "Нагадування з календаря", en: "Calendar reminders" },
  transcription: { uk: "Транскрибування файлів і YouTube", en: "File and YouTube transcription" },
  clipboard: { uk: "Історія буфера обміну", en: "Clipboard history" },
  vocabulary: { uk: "Власний словник", en: "Custom vocabulary" },
  "local-models": { uk: "Локальні моделі на компʼютері", en: "On-device models" },
  telegram: { uk: "Голосові з Telegram у текст", en: "Telegram voice messages to text" },
  agents: { uk: "Скіл і CLI для агентів", en: "Agent skill and CLI" },
} as const satisfies Record<string, Record<Locale, string>>;

export type DidunyFeature = keyof typeof didunyFeatures;

export const didunyPlatforms = {
  mac: { uk: "Mac", en: "Mac", schema: "macOS" },
  windows: { uk: "Windows", en: "Windows", schema: "Windows" },
} as const;

export type DidunyPlatform = keyof typeof didunyPlatforms;

/** "dictation, layout-fix" → the known keys, in the order given. Unknown keys are left out with a warning. */
export function parseList<T extends string>(value: string, known: Record<T, unknown>, label: string): T[] {
  const keys = value.split(",").map((item) => item.trim()).filter(Boolean);
  const unknown = keys.filter((key) => !(key in known));
  if (unknown.length) console.warn(`Blog: unknown ${label}: ${unknown.join(", ")}`);
  return keys.filter((key): key is T => key in known);
}
