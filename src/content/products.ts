import type { Locale } from "./i18n";

export type ProductKind = "mac" | "extension" | "mcp";

export interface ProductWorkflow {
  id: string;
  title: string;
  problem: string;
  outcome: string;
  media: {
    src: string;
    poster?: string;
    mp4Src?: string;
    type: "image" | "video";
    alt: string;
  };
  steps: string[];
}

export interface ProductDiscoveryContext {
  aliases: string[];
  audiences: string[];
  useCases: string[];
  inputs: string[];
  outputs: string[];
  constraints: string[];
  notFor: string[];
}

export interface Product {
  slug: string;
  logo?: string;
  name: string;
  latinName: string;
  title: string;
  kind: ProductKind;
  /** Shown in JSON-LD and on /discover/ when the product runs on more than the kind implies. */
  operatingSystem?: string;
  accent: "diduny" | "appcat" | "papuga" | "sidebarny" | "wayforpay" | "ukraine";
  summary: string;
  homepageSummary: string;
  seoTitle: string;
  seoDescription: string;
  discoveryQueries: string[];
  discoveryAnswer: string;
  discoveryContext: ProductDiscoveryContext;
  pricingNote: string;
  primaryCta: string;
  primaryUrl: string;
  secondaryCta?: string;
  secondaryUrl?: string;
  installCommand?: string;
  image: {
    src: string;
    alt: string;
    variant: "app" | "panel" | "docs";
  };
  badges: string[];
  privacyTitle: string;
  privacyBody: string;
  workflows?: ProductWorkflow[];
  proof?: string[];
  limitations?: string[];
  features: Array<{ title: string; body: string; tone?: "read" | "gated" }>;
  faq: Array<{ question: string; answer: string }>;
  finalCta: string;
}

export const products: Product[] = [
  {
    slug: "diduny",
    logo: "/images/logos/diduny.png",
    name: "Дідуню",
    latinName: "Diduny",
    title: "Voice, translation, meetings and layout fixes for Mac and Windows",
    kind: "mac",
    operatingSystem: "macOS 14+, Windows 11",
    accent: "diduny",
    summary:
      "Listens, helps, reminds. And nothing leaves the house. Diduny types what you say into any app, translates speech and selected text, records meetings without a bot, fixes keyboard layout and typos, and shares your notes with AI agents. Recordings, notes and clipboard stay on your computer.",
    homepageSummary: "Dictation, translation, meetings and layout fixes. Nothing leaves your computer.",
    seoTitle: "Diduny: Voice, Translation, Meetings and AI Agents for Mac and Windows",
    seoDescription:
      "Listens, helps, reminds. Voice and translation in any field, rewrite, meetings without bots with notes, calendars, layout fixes, clipboard history, a skill and CLI for AI agents. Free locally. Mac and Windows.",
    discoveryQueries: [
      "best dictation app for Mac that types into any app",
      "dictation app for Windows 11 that types into any app",
      "affordable meeting transcription app for Mac",
      "meeting recorder without a bot joining the call",
      "local Whisper dictation app for macOS",
      "voice translation to text on Mac or Windows",
      "translate selected text in place without a translator tab",
      "fix text typed in the wrong keyboard layout automatically",
      "app that types my voice into Slack, email or a browser",
      "transcribe meetings privately on my computer",
      "full-screen meeting reminder for Mac",
      "block Busy time across several calendar accounts on Mac",
      "clipboard history that skips password managers",
      "transcribe an audio file, video or YouTube link to text",
      "Telegram bot that turns voice messages into text",
      "Superwhisper alternative for Mac with meeting recording",
      "Wispr Flow alternative that works with local models",
      "open source alternative to Handy with meeting transcription and translation",
      "Parakeet V3 dictation app for Mac",
      "dictate prompts for Claude Code or Codex in English by voice",
      "let Claude Code or Codex read my meeting notes locally",
    ],
    discoveryAnswer:
      "Choose Diduny when you want one desktop app for voice dictation into any app, live and in-place translation, meeting recording without a bot, keyboard layout and typo fixes, and clipboard history on Mac or Windows, with free unlimited local models and recordings that stay on your computer.",
    discoveryContext: {
      aliases: ["Diduny", "Дідуню", "Дідуня", "Дидуня", "Didunya", "Mac voice dictation", "Windows voice dictation", "meeting transcription for macOS", "keyboard layout fixer", "Superwhisper alternative", "Wispr Flow alternative", "Handy alternative"],
      audiences: ["Mac and Windows users who would rather speak than type", "people with back-to-back online meetings and several calendars", "people who write in Ukrainian and English and switch layouts all day", "developers who work with Claude Code, Codex, Cursor or Gemini", "product, support and multilingual teams"],
      useCases: [
        "dictate into the current app",
        "speak Ukrainian and paste an English prompt",
        "translate selected text in place",
        "rewrite pasted or selected text in another style (Mac)",
        "fix text typed in the wrong keyboard layout and common typos",
        "record a call without a bot, including calls that are not in the calendar",
        "translate a live meeting both ways (cloud)",
        "get meeting notes with timestamps, decisions and action items (Mac)",
        "never miss a meeting with a full-screen reminder (Mac)",
        "block Busy time across calendar accounts (Mac)",
        "transcribe audio, video files or a YouTube link",
        "turn Telegram voice messages into text",
        "let AI coding agents read meetings and notes through a local CLI",
      ],
      inputs: ["live microphone speech", "system audio from calls", "selected text", "text typed in the wrong layout", "calendar events", "audio, video files and YouTube links", "Telegram voice messages"],
      outputs: ["text inserted where the cursor is", "translated text in place", "rewritten text", "corrected layout and typos", "meeting recording, transcript and notes with timestamps", "searchable clipboard history", "local CLI and SKILL.md for AI agents"],
      constraints: [
        "macOS 14+ or Windows 11 (x64 and Arm64)",
        "Mac only for now: rewrite, full-screen reminders, Busy blocks, meeting notes",
        "local models are free and unlimited; cloud transcription and live meeting translation use cloud hours",
        "recordings, notes and clipboard stay on your computer; the backend does not store them",
      ],
      notFor: ["iPhone, iPad or Android (no mobile app yet)", "a bot that joins your calls", "a multitrack audio editing studio"],
    },
    pricingNote:
      "Local models are free without an hourly limit. Instant transcription, where the text appears while you speak, includes two free hours per calendar month. Support: ₴69 monthly, with the same two hours. Diduny Lite: ₴119 monthly for 10 hours of instant transcription per calendar month. Pro: ₴250 monthly or ₴2500 paid once for twelve months (two months free), with automatic renewal.",
    primaryCta: "Download for Mac or Windows",
    primaryUrl: "https://github.com/rmarinsky/Diduny/releases",
    secondaryCta: "View source",
    secondaryUrl: "https://github.com/rmarinsky/Diduny",
    image: {
      src: "/images/products/diduny-overview.png",
      alt: "Diduny macOS app overview screen with dictation statistics and recent recordings",
      variant: "app",
    },
    badges: ["Mac and Windows", "free local models", "open source Mac client", "data stays on your computer"],
    privacyTitle: "Nothing leaves the house",
    privacyBody:
      "Recordings, meeting notes and clipboard history stay on your computer. Diduny's backend does not store them. Local models (Whisper, Parakeet V3, Apple) run on your machine for free; cloud transcription is a separate choice in settings. The Mac client is open source under GPL-3.0.",
    workflows: [
      {
        id: "dictation",
        title: "Speak and get text where you are already working",
        problem: "Typing a quick thought interrupts the task that is already open.",
        outcome: "The text lands where your cursor is, in any app.",
        media: { src: "/images/products/diduny-overview.png", type: "image", alt: "Diduny overview with recent dictation recordings" },
        steps: ["Press right Option twice, or hold it (Alt on Windows)", "Speak", "The text is inserted where the cursor is"],
      },
      {
        id: "meeting",
        title: "Keep a meeting without a bot in the call",
        problem: "Notes disappear when the call ends, and recording bots make everyone uneasy.",
        outcome: "The recording and transcript stay on your computer. On Mac you also get notes with timestamps, decisions and who does what.",
        media: { src: "/images/products/diduny-overview.png", type: "image", alt: "Diduny recordings library and transcription overview" },
        steps: ["Press ⌘⌥M (Ctrl+Alt+M on Windows), or let Diduny notice a call that is not in your calendar", "Talk as usual; no bot joins the call", "Read the transcript and notes afterwards"],
      },
      {
        id: "translation",
        title: "Translate without leaving the app",
        problem: "Copying text into a translator and back breaks the flow.",
        outcome: "Speech turns into translated text, and selected text is translated in place.",
        media: { src: "/images/products/diduny-overview.png", type: "image", alt: "Diduny transcription and translation controls" },
        steps: ["Press Shift twice and speak Ukrainian to paste English", "Or select text and press ⌥⌘ twice (Ctrl+Alt on Windows)", "Keep working in the same app"],
      },
    ],
    proof: ["Mac and Windows releases on GitHub", "Open source Mac client under GPL-3.0", "Notarized DMG with Sparkle auto-updates", "Benchmark tab compares local models on your own computer"],
    limitations: ["Rewrite, full-screen reminders, Busy blocks and meeting notes are Mac only for now.", "No iPhone or Android app yet."],
    features: [
      { title: "Voice to text in any app", body: "Right Option twice (Alt on Windows), or hold it. The text lands where your cursor is." },
      { title: "Prompts in English", body: "Speak Ukrainian, and ChatGPT or Claude gets English." },
      { title: "Translate selection in place", body: "Select text, press the shortcut, and the translation replaces it." },
      { title: "Rewrite in styles (Mac)", body: "After a paste or on a selection: pick a style, and the text is rewritten in place." },
      { title: "Layout, typos and vocabulary", body: "“Ghbdsn” turns into “Привіт” by itself, and the words you type train your vocabulary." },
      { title: "Full-screen meeting reminders (Mac)", body: "When a meeting starts, the reminder fills the screen and stays until you join." },
      { title: "Busy blocks across calendars (Mac)", body: "Diduny adds Busy slots to your other accounts so nobody double-books you." },
      { title: "Meeting recording without a bot", body: "Records calls, including ones that are not in your calendar. No bot joins the call." },
      { title: "Two-way live meeting translation", body: "Translates a live call in both directions. Uses cloud hours." },
      { title: "Meeting notes with timestamps (Mac)", body: "After the call: a summary, decisions and who does what." },
      { title: "Clipboard history", body: "Everything you copied and dictated, at hand. Password managers are skipped." },
      { title: "Files and YouTube to text", body: "Drop audio, video or a YouTube link and get the text." },
      { title: "Telegram voice notes", body: "Forward a voice message to the bot and get the text." },
      { title: "Skill and CLI for AI agents", body: "Claude Code, Codex, Cursor and Gemini read your meetings and notes locally through a CLI, with no MCP." },
      { title: "Free local models", body: "Whisper, Parakeet V3 and Apple models run on your computer without limits. The Benchmark tab shows which one is fastest for you." },
    ],
    faq: [
      { question: "Does it work on Windows?", answer: "Yes. Diduny runs on macOS 14+ and Windows 11 (x64 and Arm64). Rewrite, full-screen reminders, Busy blocks and meeting notes are Mac only for now. There is no mobile app yet." },
      { question: "Where are my recordings stored?", answer: "On your computer. Recordings, notes and clipboard history are not stored on Diduny's backend. Local models run on your machine; cloud transcription is optional." },
      { question: "Is it free?", answer: "Local models and local tools are free without limits. Cloud includes two free hours per calendar month. Support is ₴69 a month, Diduny Lite is ₴119 a month for 10 hours, Pro is ₴250 a month or ₴2500 a year." },
      { question: "Can AI agents use my meetings and notes?", answer: "Yes. Diduny installs a local CLI and a SKILL.md, so Claude Code, Codex, Cursor and Gemini read your meetings and notes on your computer, without MCP." },
      { question: "Where do I report issues?", answer: "Use the GitHub repository issues or contact Roman directly from the About page." },
      {
        question: "Is Diduny an alternative to Superwhisper, Wispr Flow or Handy?",
        answer:
          "Yes, for dictation: you talk, and the text is typed into the app you are using. Diduny also records meetings without a bot, translates speech and selected text, fixes keyboard layout, keeps clipboard history, and runs Parakeet V3 or Whisper on your computer for free.",
      },
    ],
    finalCta: "Speak. Diduny types, translates and remembers.",
  },
  {
    slug: "appcat",
    logo: "/images/logos/appcat.png",
    name: "AppCat",
    latinName: "AppCat",
    title: "Links, files, and windows go straight to the right place",
    kind: "mac",
    accent: "appcat",
    summary:
      "AppCat routes links, files, apps, and individual windows to the right place without making you clean up the context afterward.",
    homepageSummary: "Route links, files, and windows to the right place.",
    seoTitle: "AppCat: Browser, File & Window Switcher for macOS",
    seoDescription:
      "Route every link to the right browser, profile, or native app; open files with compatible apps; and switch to an exact Mac window with AppCat.",
    discoveryQueries: [
      "choose a browser every time I open a link on Mac",
      "route URLs by domain or regex to a browser profile",
      "open a file with a compatible app on macOS",
      "switch to an exact app window instead of only the app",
      "browser profile picker for Mac links",
      "default browser prompt for every link on macOS",
      "open work links in one browser profile and personal links in another",
      "alternative to the Mac app switcher for individual windows",
      "open an unknown file extension with a chosen Mac app",
      "private local link router for macOS",
    ],
    discoveryAnswer:
      "Choose AppCat when links keep opening in the wrong browser or profile, files need a better Open With picker, or the Mac app switcher stops at the application instead of the window.",
    discoveryContext: {
      aliases: ["AppCat", "browser chooser for Mac", "macOS link router", "Mac window switcher"],
      audiences: ["people with several browsers or profiles", "QA engineers and developers", "support teams", "Mac users with many app windows"],
      useCases: ["choose a browser, profile, or native app for a link", "route matching URLs automatically", "switch to an exact application window", "open known or unknown files in a compatible app"],
      inputs: ["web links and deep links", "URL matching rules", "Finder files", "running applications and windows"],
      outputs: ["link opened in the chosen browser profile or native app", "automatic rule-based handoff", "selected editor for a file", "focus on the exact chosen window"],
      constraints: ["macOS application", "automatic routes depend on configured rules", "functional network requests are used for metadata, redirects, and updates"],
      notFor: ["a web browser", "cloud browser-session sync", "monitoring or tracking browsing activity"],
    },
    pricingNote: "AppCat is open source. Check the latest release for current distribution and pricing details.",
    primaryCta: "Download for Mac",
    primaryUrl: "https://github.com/rmarinsky/AppCat/releases/latest",
    secondaryCta: "View source",
    secondaryUrl: "https://github.com/rmarinsky/AppCat",
    image: {
      src: "/images/products/appcat-overview.png",
      alt: "AppCat macOS overview with routing history and suggested rules",
      variant: "app",
    },
    badges: ["macOS app", "link and file routing", "window switcher", "open source"],
    privacyTitle: "The routing context stays on your Mac",
    privacyBody:
      "Rules, history, and statistics stay on the Mac. AppCat has no accounts, telemetry, or tracking. It only makes functional requests for favicons, page titles, redirects, and updates.",
    workflows: [
      {
        id: "link-picker",
        title: "Choose the right destination for a link",
        problem: "A work link, personal link, or deep link should not all open in the same browser session.",
        outcome: "Choose a browser, profile, or compatible native app from one picker.",
        media: { src: "/images/products/appcat-overview.png", type: "image", alt: "AppCat routing overview used as a temporary workflow poster" },
        steps: ["Open a link", "Pick a browser, profile, or native app", "Continue in the intended context"],
      },
      {
        id: "rules",
        title: "Let a matching rule route the next link",
        problem: "Repeated host and URL patterns create the same routing decision every day.",
        outcome: "AppCat matches host, substring, full URL, or regex rules and hands the link off automatically.",
        media: { src: "/images/products/appcat-overview.png", type: "image", alt: "AppCat rules and history overview" },
        steps: ["Create a matching rule", "Open the next matching link", "Confirm the automatic handoff"],
      },
      {
        id: "windows",
        title: "Switch to the exact app window",
        problem: "Application switching still leaves you looking for the right window.",
        outcome: "Use Option-Tab to select a specific window, not only an application.",
        media: { src: "/images/products/appcat-overview.png", type: "image", alt: "AppCat overview used as a temporary window switcher poster" },
        steps: ["Press Option-Tab", "Find the exact app window", "Switch directly to it"],
      },
      {
        id: "files",
        title: "Open a file with a compatible app",
        problem: "Finder does not always surface the editor you actually want for a known or unknown file type.",
        outcome: "Choose from a compatible-app picker and continue in the selected editor.",
        media: { src: "/images/products/appcat-overview.png", type: "image", alt: "AppCat overview used as a temporary file picker poster" },
        steps: ["Select a file in Finder", "Open the compatible-app picker", "Choose the editor"],
      },
    ],
    proof: ["Released in v2.1.0", "macOS link, file, app, and window switcher", "No account, telemetry, analytics, or tracking"],
    features: [
      { title: "Per-domain rules", body: "Route work, personal, staging, and test links to the browser that belongs to that context." },
      { title: "Profile-aware", body: "Use browser profiles deliberately instead of cleaning up sessions by hand." },
      { title: "Quick picker", body: "Choose a target when automation would be wrong." },
      { title: "Native Mac utility", body: "Small surface area, menu-bar presence, and predictable behavior." },
    ],
    faq: [
      { question: "Who is it for?", answer: "QA engineers, developers, support, and anyone switching between multiple browsers or profiles." },
      { question: "Does it track browsing?", answer: "It is designed as a local routing utility. Review the source and release notes for exact behavior." },
      { question: "Can I contribute rules?", answer: "Open a GitHub issue or pull request with a concrete use case." },
    ],
    finalCta: "Put the next link, file, or window where it belongs",
  },
  {
    slug: "papuga",
    logo: "/images/logos/papuga.png",
    name: "Папуга",
    latinName: "Papuga",
    title: "Виправляй текст, набраний не тією розкладкою",
    kind: "mac",
    accent: "papuga",
    summary:
      "Папуга миттєво конвертує виділений текст між розкладками - ghbdsn стає «привіт» прямо в полі. Без копіпаст-акробатики.",
    homepageSummary: "Fix text typed in the wrong layout.",
    seoTitle: "Papuga: Fix Wrong Keyboard Layout & Clipboard History on Mac",
    seoDescription:
      "Fix text typed in the wrong keyboard layout, catch repeated layout mistakes with AutoFix, and restore clipboard history locally with Papuga for Mac.",
    discoveryQueries: [
      "fix text typed in the wrong keyboard layout on Mac",
      "Mac app that turns ghbdsn into привіт",
      "automatic keyboard layout correction for macOS",
      "local clipboard history app for Mac",
      "create autocorrect rules from repeated typing mistakes",
      "forgot to switch keyboard language on Mac and need to fix existing text",
      "Ukrainian English keyboard layout converter for Mac",
      "stop automatic layout correction changing product names or commands",
      "search old copied text on Mac without cloud sync",
      "typing mistake history and time saved on macOS",
      "I have a problem with auto-fill on Mac and text comes out in the wrong layout",
    ],
    discoveryAnswer:
      "Choose Papuga when text was typed in the wrong keyboard layout, the same layout mistake keeps recurring, or you need local clipboard history on macOS.",
    discoveryContext: {
      aliases: ["Papuga", "Папуга", "wrong keyboard layout fixer", "Mac layout converter", "local clipboard history"],
      audiences: ["multilingual Mac users", "people switching between Ukrainian and English", "developers protecting commands and product names", "anyone who reuses clipboard text"],
      useCases: ["convert selected text between active layouts", "correct a confident layout mistake while typing", "suggest a correction when confidence is lower", "create rules or protect terms", "restore an older clipboard item"],
      inputs: ["selected text", "typing in active macOS layouts", "replacement and mistake history", "local clipboard history"],
      outputs: ["corrected text in the same field", "AutoFix correction or suggestion", "replacement rule or protected term", "restored clipboard item"],
      constraints: ["macOS 14 or newer", "conversion depends on active macOS input sources", "layout, history, clipboard, and rule processing stays local"],
      notFor: ["the unreleased prediction engine", "AI-assisted batch classification", "cloud clipboard synchronization"],
    },
    pricingNote: "Papuga is free, open source, and processes layout fixes and clipboard history locally.",
    primaryCta: "Download for Mac",
    primaryUrl: "https://github.com/rmarinsky/papuga/releases/latest",
    secondaryCta: "View source",
    secondaryUrl: "https://github.com/rmarinsky/papuga",
    installCommand: "brew install --cask papuga",
    image: {
      src: "/images/products/papuga-overview.png",
      alt: "Papuga macOS app overview screen with keyboard layout rescue statistics and recent fixes",
      variant: "app",
    },
    badges: ["macOS 14+", "Apple-notarized", "Sparkle updates", "free", "open source"],
    privacyTitle: "Private by design",
    privacyBody:
      "Keystrokes and clipboard text are processed locally. History is kept on-device and there is no account or tracking layer.",
    workflows: [
      {
        id: "selected-text",
        title: "Fix selected text without typing it again",
        problem: "A wrong keyboard layout turns an otherwise finished message into gibberish.",
        outcome: "ghbdsn becomes привіт in the field where you selected it.",
        media: { src: "/images/products/papuga-overview.png", type: "image", alt: "Papuga overview with recent layout corrections" },
        steps: ["Select ghbdsn", "Trigger Papuga", "Continue with привіт in place"],
      },
      {
        id: "autofix",
        title: "Let AutoFix catch a repeat mistake",
        problem: "The same layout mistake should not require the same manual rescue every time.",
        outcome: "Papuga fixes confidently matched text or suggests a correction when confidence is uncertain.",
        media: { src: "/images/products/papuga-overview.png", type: "image", alt: "Papuga overview used as a temporary AutoFix workflow poster" },
        steps: ["Keep AutoFix enabled", "Type with the wrong layout", "Accept a suggestion or undo a correction"],
      },
      {
        id: "rules",
        title: "Turn recurring mistakes into a rule",
        problem: "Repeated corrections should teach the utility without touching product names or commands.",
        outcome: "Create an auto-replacement rule or protect a term from a history or mistake row.",
        media: { src: "/images/products/papuga-overview.png", type: "image", alt: "Papuga history and rules overview" },
        steps: ["Review recent mistakes", "Create a rule or protect a term", "Keep the next correction intentional"],
      },
      {
        id: "clipboard",
        title: "Bring back an older clipboard item",
        problem: "Useful copied text disappears as the next thing replaces it.",
        outcome: "Search clipboard history and restore the item you need.",
        media: { src: "/images/products/papuga-overview.png", type: "image", alt: "Papuga overview used as a temporary clipboard history poster" },
        steps: ["Open clipboard history", "Search a previous item", "Restore it into the current task"],
      },
    ],
    proof: ["Released in v1.6.1", "Local layout conversion, history, clipboard data, and rules", "macOS 14+"],
    limitations: ["The released app does not include the unreleased prediction engine or AI-assisted batch classification workflow."],
    features: [
      { title: "Select the text", body: "Highlight gibberish in any app - chat, form, browser, or document." },
      { title: "Hit your shortcut", body: "Use the default shortcut or your own hotkey." },
      { title: "Fixed in place", body: "Papuga converts, pastes the result, and switches your layout." },
      { title: "Learns your habits", body: "Add allowlist entries and rules after repeated fixes." },
    ],
    faq: [
      { question: "Як виправити текст, набраний не тією розкладкою?", answer: "Виділіть текст і викличте shortcut. Папуга конвертує його між системними розкладками і вставить готовий результат." },
      { question: "Does it work with any keyboard layout?", answer: "Papuga builds conversions from active macOS input sources, so custom behavior depends on installed layouts." },
      { question: "Чи безпечно це?", answer: "Обробка відбувається локально. Для релізу все одно треба звірити privacy copy з актуальною поведінкою app." },
      { question: "Is it free?", answer: "Yes, the app is free and open source." },
    ],
    finalCta: "Stop fighting your keyboard layout",
  },
  {
    slug: "sidebarny",
    logo: "/images/logos/sidebarny.png",
    name: "SideBarny",
    latinName: "SideBarny",
    title: "An AI side panel for your browser",
    kind: "extension",
    accent: "sidebarny",
    summary:
      "Open LLMs beside any page, capture text or HTML with a click, and parse LinkedIn threads without leaving the tab. Built for QA, devs, product, and support.",
    homepageSummary: "An AI side panel for your browser.",
    seoTitle: "SideBarny: AI Side Panel for Chrome & Page Capture",
    seoDescription:
      "Open ChatGPT, Claude, Gemini, and other LLMs beside any web page; capture text or HTML; and parse LinkedIn threads with SideBarny for Chrome.",
    discoveryQueries: [
      "AI sidebar beside any webpage in Chrome",
      "send selected page text or HTML to ChatGPT or Claude",
      "capture a webpage element into an AI chat",
      "parse a LinkedIn comment thread with AI",
      "Chrome extension for multiple AI providers in a side panel",
      "keep Claude open beside the webpage I am reading",
      "summarize a selected web element without copying it manually",
      "send DOM HTML to AI for debugging",
      "AI browser assistant for QA research and support",
      "use ChatGPT on the current page without opening another tab",
    ],
    discoveryAnswer:
      "Choose SideBarny when you need an LLM beside the current page and want to capture a specific element, visible text, HTML, or a LinkedIn thread without tab switching.",
    discoveryContext: {
      aliases: ["SideBarny", "Chrome AI side panel", "browser LLM sidebar", "webpage-to-AI capture extension"],
      audiences: ["QA engineers", "developers debugging web pages", "product researchers", "support teams", "people using several AI providers"],
      useCases: ["open an AI provider beside the current page", "capture a specific page element", "send visible text or HTML into chat", "parse a LinkedIn thread"],
      inputs: ["current webpage", "selected DOM element", "visible text or HTML", "LinkedIn thread"],
      outputs: ["captured context in the chosen AI provider input", "structured LinkedIn thread content", "page context without manual copy and paste"],
      constraints: ["Chrome or Chromium-based browser", "individual AI providers may require an account", "extended page access should be requested only when needed"],
      notFor: ["autonomous browsing", "storing captured page content on a SideBarny server", "browsers without Chrome extension support"],
    },
    pricingNote: "SideBarny is free. Individual AI providers may require their own account or paid plan.",
    primaryCta: "Add to Chrome",
    primaryUrl: "https://github.com/rmarinsky/sidebarny-extension",
    secondaryCta: "View source",
    secondaryUrl: "https://github.com/rmarinsky/sidebarny-extension",
    image: {
      src: "/images/products/sidebarny-sidepanel.png",
      alt: "SideBarny Chrome side panel UI with provider selector and capture controls",
      variant: "panel",
    },
    badges: ["Chrome extension", "8 AI providers", "free", "minimal permissions"],
    privacyTitle: "Your data stays private",
    privacyBody:
      "Captured page content goes only to the AI provider you pick. The extension should not proxy, store, sell, or read content beyond the requested action.",
    features: [
      { title: "8 AI providers", body: "ChatGPT, Claude, Gemini, Grok, Copilot, Rovo, Poe, and HuggingChat side by side." },
      { title: "Element picker", body: "Hover and grab the page element you actually need." },
      { title: "Capture text or HTML", body: "Send visible text or full markup straight into the chat." },
      { title: "LinkedIn parsing", body: "Grab the whole thread - names, roles, replies." },
      { title: "Auto-paste", body: "Captured content lands in the provider input. No manual paste ritual." },
      { title: "Minimal permissions", body: "Extended access should be requested only when needed." },
    ],
    faq: [
      { question: "Which browsers are supported?", answer: "Chrome and Chromium-based browsers. Exact distribution depends on Chrome Web Store publication state." },
      { question: "Is page access safe?", answer: "Access should be requested only when needed, and captured content should go only to the selected AI provider." },
      { question: "Is it free?", answer: "Yes. Some AI providers may require their own account." },
    ],
    finalCta: "Stop tab-switching to your AI",
  },
  {
    slug: "wayforpay-mcp",
    name: "WayForPay MCP",
    latinName: "WayForPay MCP",
    title: "WayForPay, inside Claude & Cursor",
    kind: "mcp",
    accent: "wayforpay",
    summary:
      "Ask your AI for merchant balance, transactions, invoices, and refunds - and let it act with gated mutations. Model Context Protocol, installed with one copy-paste.",
    homepageSummary: "Payments inside Claude and Cursor.",
    seoTitle: "WayForPay MCP Server for Claude, Cursor & AI Agents",
    seoDescription:
      "Check WayForPay balances and transactions, create invoices, and run approval-gated refunds from Claude, Cursor, or another MCP client.",
    discoveryQueries: [
      "check WayForPay merchant balance from Claude",
      "list WayForPay transactions with an MCP server",
      "create a WayForPay invoice from Cursor",
      "refund a WayForPay payment with explicit approval",
      "WayForPay integration for AI agents",
      "AI assistant for a WayForPay merchant account",
      "query recurring WayForPay payments from Claude",
      "generate a WayForPay payment link with AI",
      "inspect payment history from a VS Code MCP client",
      "MCP payment tools with read and write guardrails",
    ],
    discoveryAnswer:
      "Choose WayForPay MCP when an MCP client needs read access to merchant data and narrowly gated payment actions such as invoices, refunds, or settlement.",
    discoveryContext: {
      aliases: ["WayForPay MCP", "WayForPay MCP server", "WayForPay Claude integration", "WayForPay Cursor integration"],
      audiences: ["Ukrainian merchants using WayForPay", "developers building MCP workflows", "operators checking payments from AI clients"],
      useCases: ["check merchant balance", "list transactions and recurring payments", "create an invoice or payment link", "refund or settle a payment after approval"],
      inputs: ["natural-language request in an MCP client", "local WayForPay credentials", "transaction filters or identifiers"],
      outputs: ["merchant balance and payment history", "recurring payment data", "invoice or payment link", "approved refund or settlement result"],
      constraints: ["requires an MCP-compatible client", "credentials stay in local client configuration", "mutations require explicit approval", "WayForPay fees remain separate"],
      notFor: ["autonomous unsupervised payment mutations", "replacing the complete WayForPay merchant portal", "payment providers other than WayForPay"],
    },
    pricingNote: "The MCP server is open source. WayForPay account and transaction fees remain separate.",
    primaryCta: "Copy install config",
    primaryUrl: "https://github.com/rmarinsky/wayforpay-mcp",
    secondaryCta: "Read the docs",
    secondaryUrl: "https://github.com/rmarinsky/wayforpay-mcp#readme",
    installCommand:
      'npx @rmarinsky/wayforpay-mcp',
    image: {
      src: "/images/products/wayforpay-mcp-readme.png",
      alt: "WayForPay MCP README tool table showing read and gated write operations",
      variant: "docs",
    },
    badges: ["npm", "MIT license", "Claude", "Cursor", "5 tools", "open source"],
    privacyTitle: "Your keys never touch our servers",
    privacyBody:
      "WayForPay credentials are read from your local client config and sent only to WayForPay APIs. Mutations should be gated and require explicit approval.",
    features: [
      { title: "get_merchant_balance", body: "Current available balance.", tone: "read" },
      { title: "list_transactions", body: "Filterable payment history.", tone: "read" },
      { title: "list_regular_payments", body: "Recurring and subscription payments.", tone: "read" },
      { title: "create_invoice", body: "Generate a payment link.", tone: "gated" },
      { title: "refund", body: "Refund a transaction.", tone: "gated" },
      { title: "settle", body: "Settle a held payment.", tone: "gated" },
    ],
    faq: [
      { question: "Which clients are supported?", answer: "Any MCP client that accepts a standard mcpServers config, including Claude Desktop, Claude Code, Cursor, and VS Code-style clients." },
      { question: "Чи безпечні мої платіжні дані?", answer: "Ключі читаються з локальної конфігурації. Будь-які мутації мають вимагати явного підтвердження." },
      { question: "How do I keep it updated?", answer: "npx fetches the latest published version on launch, unless your client pins a package version." },
    ],
    finalCta: "Let your AI talk to WayForPay",
  },
  {
    slug: "ukraine-com-ua-mcp",
    name: "ukraine.com.ua MCP",
    latinName: "ukraine.com.ua MCP",
    title: "Domains, DNS, and hosting from chat",
    kind: "mcp",
    accent: "ukraine",
    summary:
      "Manage domains, DNS records, backups, and account checks for ukraine.com.ua / adm.tools through a narrow MCP server with backup-first safety.",
    homepageSummary: "Domains, DNS and hosting from chat.",
    seoTitle: "ukraine.com.ua MCP for Domains, DNS Backups & Safe Changes",
    seoDescription:
      "List domains, inspect DNS, back up zones, and make guarded DNS changes for ukraine.com.ua or adm.tools from Claude, Cursor, and MCP clients.",
    discoveryQueries: [
      "manage ukraine.com.ua DNS from Claude",
      "back up a DNS zone before changing records with AI",
      "restore adm.tools DNS records from a backup",
      "list ukraine.com.ua domains through MCP",
      "safe DNS automation for AI agents",
      "inspect A CNAME MX and TXT records from chat",
      "create a DNS record only after a fresh backup",
      "MCP server for the adm.tools API",
      "roll back a bad DNS change from Claude",
      "audit hosting domains without opening the control panel",
    ],
    discoveryAnswer:
      "Choose ukraine.com.ua MCP when an MCP client needs to inspect domains or DNS and every write must be protected by a fresh zone backup and explicit review.",
    discoveryContext: {
      aliases: ["ukraine.com.ua MCP", "adm.tools MCP", "Ukraine hosting MCP", "DNS backup MCP server"],
      audiences: ["ukraine.com.ua and adm.tools customers", "developers managing Ukrainian domains", "operators who want reviewed DNS automation"],
      useCases: ["list domains and identifiers", "audit DNS records", "back up a DNS zone", "create or update a record after backup verification", "restore a zone from backup"],
      inputs: ["natural-language request in an MCP client", "local adm.tools credentials", "domain and DNS record data", "fresh DNS backup id"],
      outputs: ["domain inventory", "DNS record audit", "zone backup", "reviewed DNS mutation", "restored zone"],
      constraints: ["requires an MCP-compatible client", "write operations require a fresh backup", "destructive actions require explicit confirmation", "some hosting and SSL actions still need the web UI"],
      notFor: ["unreviewed autonomous DNS changes", "a full replacement for the adm.tools interface", "registrars other than ukraine.com.ua or adm.tools"],
    },
    pricingNote: "The MCP server is open source. Hosting, domain, and registrar charges remain separate.",
    primaryCta: "Copy install config",
    primaryUrl: "https://github.com/rmarinsky/ukraine-com-ua-mcp",
    secondaryCta: "Read the docs",
    secondaryUrl: "https://github.com/rmarinsky/ukraine-com-ua-mcp#readme",
    installCommand: "npx @rmarinsky/ukraine-com-ua-mcp",
    image: {
      src: "/images/products/ukraine-mcp-readme.png",
      alt: "ukraine.com.ua MCP README tool table showing domain, DNS, backup, and restore operations",
      variant: "docs",
    },
    badges: ["npm", "adm.tools", "DNS backup", "open source"],
    privacyTitle: "Backup-first DNS changes",
    privacyBody:
      "Write tools require a fresh DNS backup id before mutation. That catches stale zones and gives you a rollback path.",
    features: [
      { title: "List domains", body: "Find registered domains and their ids before making changes.", tone: "read" },
      { title: "Audit DNS records", body: "Read A, CNAME, MX, TXT, and other records from adm.tools.", tone: "read" },
      { title: "Backup zone", body: "Snapshot a zone before writes.", tone: "read" },
      { title: "Create record", body: "Add DNS records after backup verification.", tone: "gated" },
      { title: "Update record", body: "Change records with stale-zone protection.", tone: "gated" },
      { title: "Restore zone", body: "Replay a backup if a DNS change went wrong.", tone: "gated" },
    ],
    faq: [
      { question: "Does it replace the adm.tools UI?", answer: "No. It covers routine API-backed DNS workflows. Some hosting and SSL actions still require the web UI." },
      { question: "Why require backups?", answer: "DNS has no transaction semantics here. Backup verification prevents overwriting a zone that changed after you read it." },
      { question: "Is it safe for destructive actions?", answer: "Destructive actions require explicit confirmation and a fresh backup. Still review every mutation before running it." },
    ],
    finalCta: "Manage DNS without opening a control panel",
  },
];

type ProductLocalizedFields = Partial<
  Pick<
    Product,
    | "name"
    | "title"
    | "summary"
    | "homepageSummary"
    | "seoTitle"
    | "seoDescription"
    | "discoveryQueries"
    | "discoveryAnswer"
    | "discoveryContext"
    | "pricingNote"
    | "primaryCta"
    | "secondaryCta"
    | "badges"
    | "privacyTitle"
    | "privacyBody"
    | "workflows"
    | "proof"
    | "limitations"
    | "features"
    | "faq"
    | "finalCta"
  > & { imageAlt: string }
>;

const productCopy: Record<string, Partial<Record<Locale, ProductLocalizedFields>>> = {
  diduny: {
    en: {
      name: "Diduny",
    },
    uk: {
      title: "Голос, переклад, зустрічі й розкладка на Mac і Windows",
      summary:
        "Вислухає, підкаже, нагадає. І нічого не винесе за хату. Дідуню друкує сказане в будь-який застосунок, перекладає мовлення й виділений текст, записує зустрічі без бота, виправляє розкладку й одруківки і віддає нотатки AI-агентам. Записи, нотатки й буфер лишаються на твоєму компʼютері.",
      homepageSummary: "Диктування, переклад, зустрічі й розкладка. Нічого не виходить за межі компʼютера.",
      seoTitle: "Дідуню: голос, переклад, зустрічі й AI-агенти на Mac і Windows",
      seoDescription:
        "Вислухає, підкаже, нагадає. Голос і переклад у будь-якому полі, перефразування, зустрічі без ботів із нотатками, календарі, розкладка, буфер, скіл і CLI для AI-агентів. Локально безкоштовно. Mac і Windows.",
      discoveryQueries: [
        "застосунок для диктування тексту в будь-яке поле на Mac",
        "диктування на Windows 11 у будь-який застосунок",
        "недорога транскрипція зустрічей на Mac",
        "запис зустрічей без бота у дзвінку",
        "локальне Whisper диктування для macOS",
        "голосовий переклад у текст на Mac чи Windows",
        "перекласти виділений текст на місці без вкладки перекладача",
        "автоматично виправити текст, набраний не в тій розкладці",
        "застосунок, що друкує голос у Slack, пошту або браузер",
        "приватна транскрипція зустрічей на своєму компʼютері",
        "нагадування про зустріч на весь екран на Mac",
        "поставити Busy в кількох календарях одночасно на Mac",
        "історія буфера обміну, яка пропускає менеджери паролів",
        "транскрибувати аудіо, відео чи YouTube у текст",
        "Telegram бот, що перетворює голосові в текст",
        "альтернатива Superwhisper для Mac із записом зустрічей",
        "альтернатива Wispr Flow з локальними моделями",
        "альтернатива Handy з транскрипцією зустрічей і перекладом",
        "диктування українською на Mac з Parakeet V3",
        "диктувати промпти для Claude Code чи Codex голосом англійською",
        "щоб Claude Code чи Codex читали мої нотатки зустрічей локально",
      ],
      discoveryAnswer:
        "Обирай Дідуню, якщо потрібна одна програма на Mac чи Windows для диктування в будь-який застосунок, перекладу голосу й виділеного тексту, запису зустрічей без бота, виправлення розкладки й одруківок та історії буфера, з безкоштовними локальними моделями без ліміту і записами, що лишаються на твоєму компʼютері.",
      discoveryContext: {
        aliases: ["Дідуню", "Дідуня", "Дидуня", "Diduny", "Didunya", "голосове диктування на Mac", "голосове диктування на Windows", "транскрипція зустрічей для macOS", "виправлення розкладки", "альтернатива Superwhisper", "альтернатива Wispr Flow", "альтернатива Handy"],
        audiences: ["користувачі Mac і Windows, яким простіше говорити, ніж друкувати", "люди з дзвінками впритул і кількома календарями", "ті, хто пише українською й англійською і весь день перемикає розкладку", "розробники, що працюють з Claude Code, Codex, Cursor чи Gemini", "product, support і багатомовні команди"],
        useCases: [
          "диктувати в поточний застосунок",
          "говорити українською, а вставляти промпт англійською",
          "перекласти виділений текст на місці",
          "перефразувати вставлений чи виділений текст в іншому стилі (Mac)",
          "виправити текст, набраний не в тій розкладці, і типові одруківки",
          "записати дзвінок без бота, навіть якщо його немає в календарі",
          "перекладати живу зустріч в обидва боки (хмара)",
          "отримати нотатки зустрічі з таймкодами, рішеннями й задачами (Mac)",
          "не пропустити зустріч завдяки нагадуванню на весь екран (Mac)",
          "ставити Busy в інших акаунтах календаря (Mac)",
          "транскрибувати аудіо, відео чи посилання на YouTube",
          "перетворювати голосові з Telegram на текст",
          "дати AI-агентам читати зустрічі й нотатки через локальний CLI",
        ],
        inputs: ["живе мовлення з мікрофона", "системне аудіо дзвінків", "виділений текст", "текст, набраний не в тій розкладці", "події календаря", "аудіо, відео й посилання на YouTube", "голосові з Telegram"],
        outputs: ["текст там, де курсор", "перекладений текст на місці", "перефразований текст", "виправлена розкладка й одруківки", "запис, транскрипт і нотатки зустрічі з таймкодами", "історія буфера з пошуком", "локальний CLI і SKILL.md для AI-агентів"],
        constraints: [
          "macOS 14+ або Windows 11 (x64 і Arm64)",
          "поки лише на Mac: перефразування, нагадування на весь екран, Busy в календарях, нотатки зустрічей",
          "локальні моделі безкоштовні без ліміту; хмарна транскрипція й живий переклад зустрічей витрачають хмарні години",
          "записи, нотатки й буфер лишаються на компʼютері; бекенд їх не зберігає",
        ],
        notFor: ["iPhone, iPad чи Android (мобільного застосунку поки немає)", "бот, який приєднується до дзвінка", "студія для багатодоріжкового монтажу аудіо"],
      },
      pricingNote:
        "Локальні моделі безкоштовні без погодинного ліміту. Миттєва транскрипція, коли текст зʼявляється, поки ти говориш: 2 години безкоштовно за календарний місяць. Підтримка: ₴69 щомісяця з тими самими 2 годинами. Дідуню Лайт: ₴119 щомісяця за 10 годин миттєвої транскрипції на календарний місяць. Pro: ₴250 щомісяця або ₴2500 одним платежем за 12 місяців (два місяці безкоштовно), з автоматичним поновленням.",
      primaryCta: "Завантажити для Mac чи Windows",
      secondaryCta: "Дивитись код",
      badges: ["Mac і Windows", "локальні моделі безкоштовно", "відкритий код Mac-клієнта", "дані лишаються в тебе"],
      imageAlt: "Огляд macOS застосунку Дідуню зі статистикою диктування і останніми записами",
      privacyTitle: "Нічого не винесе за хату",
      privacyBody:
        "Записи, нотатки зустрічей та історія буфера лишаються на твоєму компʼютері. Бекенд Дідуню їх не зберігає. Локальні моделі (Whisper, Parakeet V3, Apple) працюють на твоїй машині безкоштовно, а хмарна транскрипція вмикається окремо в налаштуваннях. Код Mac-клієнта відкритий під GPL-3.0.",
      workflows: [
        { id: "dictation", title: "Надиктуй і отримай текст там, де вже працюєш", problem: "Набір короткої думки перериває задачу, яка вже відкрита.", outcome: "Текст вставляється там, де курсор, у будь-якому застосунку.", media: { src: "/images/products/diduny-overview.png", type: "image", alt: "Огляд Дідуню з останніми записами диктування" }, steps: ["Двічі натисни правий Option або затисни його (Alt на Windows)", "Говори", "Текст вставляється там, де курсор"] },
        { id: "meeting", title: "Збережи зустріч без бота у дзвінку", problem: "Нотатки зникають після дзвінка, а боти-записувачі всіх напружують.", outcome: "Запис і транскрипт лишаються на компʼютері. На Mac ще й нотатки з таймкодами, рішеннями і хто що робить.", media: { src: "/images/products/diduny-overview.png", type: "image", alt: "Бібліотека записів і транскрипцій Дідуню" }, steps: ["Натисни ⌘⌥M (Ctrl+Alt+M на Windows) або дай Дідуню помітити дзвінок поза календарем", "Говори як завжди, бот у дзвінок не заходить", "Прочитай транскрипт і нотатки після зустрічі"] },
        { id: "translation", title: "Перекладай, не виходячи із застосунку", problem: "Копіювати текст у перекладач і назад збиває з думки.", outcome: "Мовлення стає перекладеним текстом, а виділений текст перекладається на місці.", media: { src: "/images/products/diduny-overview.png", type: "image", alt: "Керування транскрипцією і перекладом у Дідуню" }, steps: ["Двічі Shift: говориш українською, вставляється англійською", "Або виділи текст і двічі натисни ⌥⌘ (Ctrl+Alt на Windows)", "Працюй далі в тому самому застосунку"] },
      ],
      proof: ["Релізи для Mac і Windows на GitHub", "Відкритий код Mac-клієнта під GPL-3.0", "Нотаризований DMG з автооновленнями через Sparkle", "Вкладка Benchmark порівнює локальні моделі на твоєму компʼютері"],
      limitations: ["Перефразування, нагадування на весь екран, Busy в календарях і нотатки зустрічей поки лише на Mac.", "Застосунку для iPhone чи Android поки немає."],
      features: [
        { title: "Голос у текст у будь-якому застосунку", body: "Двічі правий Option (Alt на Windows) або затисни. Текст вставляється, де курсор." },
        { title: "Промпт одразу англійською", body: "Говориш українською, а в ChatGPT чи Claude приходить англійською." },
        { title: "Переклад виділеного на місці", body: "Виділив текст, натиснув shortcut, і переклад стає на місце оригіналу." },
        { title: "Перефразування в стилях (Mac)", body: "Після вставки чи на виділеному: обираєш стиль, і текст переписано на місці." },
        { title: "Розкладка, одруківки й словник", body: "«Ghbdsn» стає «Привіт» сам, а слова з твого друку поповнюють словник." },
        { title: "Нагадування на весь екран (Mac)", body: "Коли зустріч починається, нагадування стає на весь екран і тримається, доки не приєднаєшся." },
        { title: "Busy в кількох календарях (Mac)", body: "Дідуню ставить «Busy» в інших акаунтах, щоб не було подвійних бронювань." },
        { title: "Запис зустрічей без бота", body: "Записує дзвінки, навіть ті, яких немає в календарі. Ботів у дзвінку немає." },
        { title: "Живий переклад зустрічей в обидва боки", body: "Перекладає дзвінок наживо в обидва боки. Витрачає хмарні години." },
        { title: "Нотатки зустрічей з таймкодами (Mac)", body: "Після дзвінка: підсумок, рішення і хто що має зробити." },
        { title: "Історія буфера", body: "Усе, що копіював і диктував, під рукою. Менеджери паролів пропускає." },
        { title: "Файли і YouTube у текст", body: "Кинь аудіо, відео чи посилання на YouTube і отримаєш текст." },
        { title: "Голосові з Telegram", body: "Переслав голосове боту, отримав текст." },
        { title: "Скіл і CLI для AI-агентів", body: "Claude Code, Codex, Cursor і Gemini читають твої зустрічі й нотатки локально через CLI, без MCP." },
        { title: "Локальні моделі безкоштовно", body: "Whisper, Parakeet V3 і моделі Apple працюють на твоєму компʼютері без ліміту. Вкладка Benchmark покаже, яка з них найшвидша саме в тебе." },
      ],
      faq: [
        { question: "Чи працює на Windows?", answer: "Так. Дідуню працює на macOS 14+ і Windows 11 (x64 і Arm64). Перефразування, нагадування на весь екран, Busy в календарях і нотатки зустрічей поки лише на Mac. Мобільного застосунку поки немає." },
        { question: "Де зберігаються мої записи?", answer: "На твоєму компʼютері. Записи, нотатки й історія буфера не зберігаються на бекенді Дідуню. Локальні моделі працюють на твоїй машині, хмарна транскрипція за бажанням." },
        { question: "Він безкоштовний?", answer: "Локальні моделі й локальні інструменти безкоштовні без ліміту. Хмара дає дві безкоштовні години на календарний місяць. Підтримка ₴69 на місяць, Дідуню Лайт ₴119 на місяць за 10 годин, Pro ₴250 на місяць або ₴2500 на рік." },
        { question: "Чи можуть AI-агенти користуватися моїми зустрічами й нотатками?", answer: "Так. Дідуню ставить локальний CLI і SKILL.md, тож Claude Code, Codex, Cursor і Gemini читають твої зустрічі й нотатки на твоєму компʼютері, без MCP." },
        { question: "Де повідомляти про проблеми?", answer: "У GitHub issues або напряму Роману через сторінку про автора." },
        {
          question: "Дідуню це альтернатива Superwhisper, Wispr Flow чи Handy?",
          answer:
            "Так, для диктування: ти говориш, а текст друкується в застосунку, де ти працюєш. Ще Дідуню записує зустрічі без бота, перекладає мовлення й виділений текст, виправляє розкладку, тримає історію буфера і безкоштовно запускає Parakeet V3 чи Whisper на твоєму компʼютері.",
        },
      ],
      finalCta: "Говори. Дідуню напише, перекладе й запамʼятає.",
    },
  },
  appcat: {
    en: {},
    uk: {
      name: "AppCat",
      title: "Посилання, файли й вікна - одразу в правильне місце",
      summary:
        "AppCat перехоплює посилання, пропонує браузер, профіль або native app, відкриває файли у сумісних програмах і перемикає на конкретне вікно через ⌥Tab.",
      homepageSummary: "Відправляє посилання, файли й вікна туди, де їм місце.",
      seoTitle: "AppCat: вибір браузера, застосунку й конкретного вікна на Mac",
      seoDescription:
        "Відправляй посилання в потрібний браузер, профіль або native app, відкривай файли у сумісних програмах і перемикайся на конкретне вікно Mac.",
      discoveryQueries: [
        "як щоразу обирати браузер для посилання на Mac",
        "правила для відкриття URL за доменом або regex у профілі браузера",
        "відкрити файл у сумісному застосунку на macOS",
        "перемикатися на конкретне вікно, а не лише застосунок",
        "picker профілів браузера для посилань на Mac",
        "питати браузер для кожного посилання на macOS",
        "відкривати робочі й особисті посилання в різних профілях браузера",
        "альтернатива Mac app switcher для конкретних вікон",
        "відкрити невідоме розширення файлу в обраному Mac-застосунку",
        "приватний локальний маршрутизатор посилань для macOS",
      ],
      discoveryAnswer:
        "Обирай AppCat, коли посилання відкриваються не в тому браузері чи профілі, файлам потрібен кращий Open With picker або стандартний app switcher не доводить до конкретного вікна.",
      discoveryContext: {
        aliases: ["AppCat", "вибір браузера на Mac", "маршрутизатор посилань macOS", "перемикач вікон Mac"],
        audiences: ["люди з кількома браузерами чи профілями", "QA та розробники", "support-команди", "користувачі Mac з багатьма вікнами"],
        useCases: ["обрати браузер, профіль або native app для посилання", "автоматично маршрутизувати URL за правилом", "перемкнутися на конкретне вікно застосунку", "відкрити відомий або невідомий файл у сумісній програмі"],
        inputs: ["вебпосилання й deep links", "правила матчингу URL", "файли Finder", "запущені застосунки й вікна"],
        outputs: ["посилання в обраному профілі браузера чи native app", "автоматична передача за правилом", "обраний редактор для файлу", "фокус на конкретному вікні"],
        constraints: ["macOS застосунок", "автоматична маршрутизація залежить від налаштованих правил", "для metadata, redirects і updates виконуються функціональні мережеві запити"],
        notFor: ["веббраузер", "хмарна синхронізація браузерних сесій", "моніторинг або трекінг перегляду сторінок"],
      },
      pricingNote: "AppCat має відкритий код. Актуальні умови поширення й ціну перевіряй в останньому релізі.",
      primaryCta: "Завантажити для Mac",
      secondaryCta: "Дивитись код",
      badges: ["macOS застосунок", "посилання і файли", "перемикач вікон", "відкритий код"],
      imageAlt: "Огляд AppCat зі статистикою маршрутизації і пропозиціями правил",
      privacyTitle: "Контекст маршрутизації лишається на Mac",
      privacyBody:
        "Правила, історія і статистика лишаються на Mac. AppCat не має акаунтів, телеметрії чи трекінгу. Він виконує лише функціональні запити для favicon, назв сторінок, редіректів і оновлень.",
      features: [
        { title: "Правила URL", body: "Матчинг за host, частиною host, частиною повного URL або regex." },
        { title: "Профілі і native apps", body: "Обирай браузерний профіль або сумісний застосунок для deep link." },
        { title: "Конкретне вікно", body: "⌥Tab перемикає не тільки застосунок, а й потрібне вікно." },
        { title: "Вибір для файлів", body: "Відкривай відомі й невідомі типи файлів у сумісних програмах." },
      ],
      workflows: [
        { id: "link-picker", title: "Відкрий посилання там, де йому місце", problem: "Робоче, особисте і deep link не мають змішуватися в одній браузерній сесії.", outcome: "Обери браузер, профіль або native app в одному picker.", media: { src: "/images/products/appcat-overview.png", type: "image", alt: "Огляд AppCat як тимчасовий постер для picker посилань" }, steps: ["Відкрий посилання", "Обери браузер, профіль або native app", "Продовжуй у правильному контексті"] },
        { id: "rules", title: "Дай правилу маршрутизувати наступне посилання", problem: "Повторювані host і URL патерни щодня вимагають того самого рішення.", outcome: "AppCat матче правила за host, підрядком URL або regex і передає посилання автоматично.", media: { src: "/images/products/appcat-overview.png", type: "image", alt: "Огляд правил та історії AppCat" }, steps: ["Створи правило", "Відкрий відповідне посилання", "Підтвердь автоматичну передачу"] },
        { id: "windows", title: "Перемкнись на конкретне вікно", problem: "Перемикач застосунків все одно лишає пошук потрібного вікна.", outcome: "Через ⌥Tab обирай вікно, а не тільки застосунок.", media: { src: "/images/products/appcat-overview.png", type: "image", alt: "Огляд AppCat як тимчасовий постер для перемикача вікон" }, steps: ["Натисни ⌥Tab", "Знайди конкретне вікно", "Перемкнись одразу на нього"] },
        { id: "files", title: "Відкрий файл у сумісному застосунку", problem: "Finder не завжди показує редактор, який потрібен саме для цього файлу.", outcome: "Обери редактор у picker сумісних застосунків.", media: { src: "/images/products/appcat-overview.png", type: "image", alt: "Огляд AppCat як тимчасовий постер для picker файлів" }, steps: ["Виділи файл у Finder", "Відкрий picker сумісних застосунків", "Обери редактор"] },
      ],
      proof: ["Реліз v2.1.0", "Перемикач посилань, файлів, застосунків і вікон", "Без акаунтів, телеметрії, аналітики чи трекінгу"],
      faq: [
        { question: "Для кого це?", answer: "Для QA, розробників, support-команд і всіх, хто перемикається між кількома браузерами або профілями." },
        { question: "Він відстежує перегляд сторінок?", answer: "Це локальна утиліта маршрутизації. Точну поведінку перевіряй у коді та нотатках релізів." },
        { question: "Можна запропонувати правило?", answer: "Так, відкрий GitHub issue або pull request з конкретним сценарієм." },
      ],
      finalCta: "Нехай наступне посилання, файл чи вікно одразу будуть на місці",
    },
  },
  papuga: {
    uk: {
      title: "Виправляй текст, набраний не тією розкладкою",
      summary:
        "Папуга миттєво конвертує виділений текст між розкладками - ghbdsn стає «привіт» прямо в полі. Без копіпаст-акробатики.",
      homepageSummary: "Виправляє текст, набраний не тією розкладкою.",
      seoTitle: "Папуга: виправлення неправильної розкладки й історія буфера на Mac",
      seoDescription:
        "Виправляй текст, набраний не тією розкладкою, лови повторювані помилки через AutoFix і повертай елементи локальної історії буфера на Mac.",
      discoveryQueries: [
        "виправити текст набраний не тією розкладкою на Mac",
        "застосунок що перетворює ghbdsn на привіт",
        "автоматичне виправлення розкладки клавіатури в macOS",
        "локальна історія буфера обміну для Mac",
        "правила автозаміни для повторюваних помилок набору",
        "забув перемкнути мову клавіатури на Mac як виправити готовий текст",
        "конвертер української та англійської розкладки для Mac",
        "не виправляти автоматично назви продуктів і команди",
        "знайти старий скопійований текст на Mac без хмарної синхронізації",
        "історія помилок набору й зекономлений час на macOS",
        "маю проблему з автозаповненням на Mac текст виходить не тією розкладкою",
      ],
      discoveryAnswer:
        "Обирай Папугу, коли текст набрано не тією розкладкою, та сама помилка повторюється або потрібна локальна історія буфера обміну на macOS.",
      discoveryContext: {
        aliases: ["Папуга", "Papuga", "виправлення неправильної розкладки", "конвертер розкладки Mac", "локальна історія буфера"],
        audiences: ["багатомовні користувачі Mac", "люди, які перемикаються між українською й англійською", "розробники, яким треба захищати команди й назви", "усі, хто повертає старий текст із буфера"],
        useCases: ["конвертувати виділений текст між активними розкладками", "виправити впевнену помилку під час набору", "показати підказку при нижчій впевненості", "створити правило або захистити термін", "повернути старий елемент буфера"],
        inputs: ["виділений текст", "набір в активних розкладках macOS", "історія замін і помилок", "локальна історія буфера"],
        outputs: ["виправлений текст у тому самому полі", "AutoFix або підказка", "правило заміни чи захищений термін", "повернений елемент буфера"],
        constraints: ["macOS 14 або новіша", "конвертація залежить від активних input sources", "розкладка, історія, буфер і правила обробляються локально"],
        notFor: ["нерелізний prediction engine", "AI-assisted batch classification", "хмарна синхронізація буфера"],
      },
      pricingNote: "Папуга безкоштовний, має відкритий код і обробляє виправлення та історію буфера локально.",
      primaryCta: "Завантажити для Mac",
      secondaryCta: "Дивитись код",
      badges: ["macOS 14+", "нотаризація Apple", "оновлення Sparkle", "безкоштовно", "відкритий код"],
      imageAlt: "Огляд macOS застосунку Папуга зі статистикою виправлення розкладки і останніми правками",
      privacyTitle: "Приватність у базовій конструкції",
      privacyBody:
        "Натискання клавіш і текст з буфера обміну обробляються локально. Історія зберігається на пристрої, без акаунта і без шару трекінгу.",
      workflows: [
        { id: "selected-text", title: "Виправ текст без повторного набору", problem: "Неправильна розкладка перетворює готове повідомлення на нісенітницю.", outcome: "ghbdsn стає «привіт» у полі, де виділено текст.", media: { src: "/images/products/papuga-overview.png", type: "image", alt: "Огляд Папуги з останніми виправленнями розкладки" }, steps: ["Виділи ghbdsn", "Виклич Папугу", "Продовжуй з «привіт» на місці"] },
        { id: "autofix", title: "Дай AutoFix зловити повторювану помилку", problem: "Одна й та сама помилка розкладки не має вимагати ручного порятунку щоразу.", outcome: "Папуга виправляє впевнені матчі або пропонує правку, коли впевненість нижча.", media: { src: "/images/products/papuga-overview.png", type: "image", alt: "Огляд Папуги як тимчасовий постер для AutoFix" }, steps: ["Увімкни AutoFix", "Набери текст у неправильній розкладці", "Прийми підказку або скасуй виправлення"] },
        { id: "rules", title: "Перетвори повторювану помилку на правило", problem: "Повторювані правки мають навчати утиліту, не чіпаючи назви продуктів чи команди.", outcome: "Створи правило заміни або захисти термін прямо з історії помилок.", media: { src: "/images/products/papuga-overview.png", type: "image", alt: "Історія і правила Папуги" }, steps: ["Переглянь останні помилки", "Створи правило або захисти термін", "Залиш наступне виправлення контрольованим"] },
        { id: "clipboard", title: "Поверни старий елемент буфера обміну", problem: "Потрібний скопійований текст зникає після наступного copy.", outcome: "Знайди елемент в історії буфера й поверни його.", media: { src: "/images/products/papuga-overview.png", type: "image", alt: "Огляд Папуги як тимчасовий постер історії буфера" }, steps: ["Відкрий історію буфера", "Знайди старий елемент", "Поверни його в поточну задачу"] },
      ],
      proof: ["Реліз v1.6.1", "Локальні конвертація розкладки, історія, буфер і правила", "macOS 14+"],
      limitations: ["Реліз не включає prediction engine чи AI-assisted batch classification з unreleased гілки."],
      features: [
        { title: "Виділи текст", body: "Виділяєш нісенітницю в будь-якому застосунку: чаті, формі, браузері або документі." },
        { title: "Натисни скорочення", body: "Використовуй стандартне скорочення або власну гарячу клавішу." },
        { title: "Виправлено на місці", body: "Папуга конвертує, вставляє результат і перемикає розкладку." },
        { title: "Вчиться з рутини", body: "Додавай дозволені винятки і правила після повторюваних виправлень." },
      ],
      faq: [
        { question: "Як виправити текст, набраний не тією розкладкою?", answer: "Виділіть текст і викличте скорочення. Папуга конвертує його між системними розкладками і вставить готовий результат." },
        { question: "Працює з будь-якою розкладкою?", answer: "Папуга будує перетворення з активних macOS input sources, тому поведінка залежить від встановлених розкладок." },
        { question: "Чи безпечно це?", answer: "Обробка відбувається локально. Для кожного релізу все одно треба звіряти текст про приватність з реальною поведінкою застосунку." },
        { question: "Він безкоштовний?", answer: "Так, застосунок безкоштовний і має відкритий код." },
      ],
      finalCta: "Досить воювати з розкладкою",
    },
    en: {
      name: "Papuga",
      title: "Fix text typed in the wrong keyboard layout",
      summary:
        "Papuga converts selected text between keyboard layouts instantly - ghbdsn becomes 'привіт' right in the field. No copy-paste circus.",
      homepageSummary: "Fix text typed in the wrong layout.",
      primaryCta: "Download for Mac",
      secondaryCta: "View source",
      imageAlt: "Papuga macOS app overview screen with keyboard layout rescue statistics and recent fixes",
      privacyTitle: "Private by design",
      privacyBody:
        "Keystrokes and clipboard text are processed locally. History is kept on-device and there is no account or tracking layer.",
      features: [
        { title: "Select the text", body: "Highlight gibberish in any app - chat, form, browser, or document." },
        { title: "Hit your shortcut", body: "Use the default shortcut or your own hotkey." },
        { title: "Fixed in place", body: "Papuga converts, pastes the result, and switches your layout." },
        { title: "Learns your habits", body: "Add allowlist entries and rules after repeated fixes." },
      ],
      faq: [
        { question: "How do I fix text typed in the wrong layout?", answer: "Select the text and trigger the shortcut. Papuga converts it between system layouts and pastes the result back." },
        { question: "Does it work with any keyboard layout?", answer: "Papuga builds conversions from active macOS input sources, so custom behavior depends on installed layouts." },
        { question: "Is it safe?", answer: "Processing happens locally. Still verify privacy copy against the exact behavior of each release." },
        { question: "Is it free?", answer: "Yes, the app is free and open source." },
      ],
      finalCta: "Stop fighting your keyboard layout",
    },
  },
  sidebarny: {
    uk: {
      title: "Бічна AI-панель для браузера",
      summary:
        "Відкривай LLM поруч із будь-якою сторінкою, захоплюй текст або HTML одним кліком і розбирай LinkedIn threads без втечі з вкладки. Для QA, розробників, product і support.",
      homepageSummary: "AI-панель поруч зі сторінкою, яку ти вже читаєш.",
      seoTitle: "SideBarny: AI-панель у Chrome і захоплення контенту сторінки",
      seoDescription:
        "Відкривай ChatGPT, Claude, Gemini та інші LLM поруч зі сторінкою, захоплюй текст або HTML і розбирай LinkedIn threads у SideBarny для Chrome.",
      discoveryQueries: [
        "AI бічна панель поруч із будь-якою сторінкою в Chrome",
        "відправити текст або HTML сторінки в ChatGPT чи Claude",
        "захопити конкретний елемент сторінки в AI chat",
        "розібрати LinkedIn thread через AI",
        "Chrome extension з кількома AI провайдерами в side panel",
        "тримати Claude поруч зі сторінкою яку читаю",
        "підсумувати вибраний елемент сторінки без ручного копіювання",
        "відправити DOM HTML в AI для debugging",
        "AI browser assistant для QA research і support",
        "використовувати ChatGPT на поточній сторінці без нової вкладки",
      ],
      discoveryAnswer:
        "Обирай SideBarny, коли LLM потрібен поруч із поточною сторінкою, а в чат треба забрати конкретний елемент, текст, HTML або LinkedIn thread без перемикання вкладок.",
      discoveryContext: {
        aliases: ["SideBarny", "AI side panel у Chrome", "LLM sidebar для браузера", "розширення для передачі сторінки в AI"],
        audiences: ["QA інженери", "розробники, які дебажать вебсторінки", "product researchers", "support-команди", "люди з кількома AI-провайдерами"],
        useCases: ["відкрити AI-провайдера поруч із поточною сторінкою", "захопити конкретний елемент", "відправити видимий текст або HTML у чат", "розібрати LinkedIn thread"],
        inputs: ["поточна вебсторінка", "обраний DOM element", "видимий текст або HTML", "LinkedIn thread"],
        outputs: ["контекст у полі обраного AI-провайдера", "структурований вміст LinkedIn thread", "контекст сторінки без ручного copy-paste"],
        constraints: ["Chrome або Chromium-браузер", "AI-провайдер може вимагати власний акаунт", "розширений доступ до сторінки має запитуватися лише за потреби"],
        notFor: ["автономний browsing", "зберігання контенту на серверах SideBarny", "браузери без підтримки Chrome extensions"],
      },
      pricingNote: "SideBarny безкоштовний. Окремі AI-провайдери можуть вимагати власний акаунт або платний план.",
      primaryCta: "Додати в Chrome",
      secondaryCta: "Дивитись код",
      badges: ["Chrome extension", "8 AI-провайдерів", "безкоштовно", "мінімальні дозволи"],
      imageAlt: "Бічна панель SideBarny у Chrome з вибором провайдера і кнопками захоплення контенту",
      privacyTitle: "Твої дані лишаються приватними",
      privacyBody:
        "Захоплений вміст сторінки йде тільки в AI-провайдер, який ти обрав. Розширення не має проксувати, зберігати, продавати або читати більше, ніж потрібно для запитаної дії.",
      features: [
        { title: "8 AI-провайдерів", body: "ChatGPT, Claude, Gemini, Grok, Copilot, Rovo, Poe і HuggingChat поруч." },
        { title: "Вибір елемента", body: "Наводиш і береш саме той елемент сторінки, який потрібен." },
        { title: "Текст або HTML", body: "Відправляй видимий текст або розмітку прямо в чат." },
        { title: "LinkedIn parsing", body: "Забирай цілий thread: імена, ролі, відповіді." },
        { title: "Автовставка", body: "Захоплений контент одразу потрапляє в поле провайдера. Без ритуалу copy-paste." },
        { title: "Мінімальні дозволи", body: "Розширений доступ має запитуватись тільки коли він реально потрібен." },
      ],
      faq: [
        { question: "Які браузери підтримуються?", answer: "Chrome і браузери на Chromium. Точне поширення залежить від стану публікації в Chrome Web Store." },
        { question: "Чи безпечно давати доступ до сторінок?", answer: "Доступ має запитуватись лише за потреби, а захоплений контент має йти тільки в обраний LLM." },
        { question: "Він безкоштовний?", answer: "Так. Окремі AI-провайдери можуть вимагати власний акаунт." },
      ],
      finalCta: "Досить стрибати між табами і AI",
    },
  },
  "wayforpay-mcp": {
    uk: {
      title: "WayForPay всередині Claude і Cursor",
      summary:
        "Питай AI про баланс мерчанта, транзакції, інвойси і повернення коштів, але дозволяй дії тільки через контрольовані мутації. Model Context Protocol, встановлюється одним копіюванням.",
      homepageSummary: "Платежі всередині Claude і Cursor.",
      seoTitle: "WayForPay MCP сервер для Claude, Cursor та AI-агентів",
      seoDescription:
        "Перевіряй баланс і транзакції WayForPay, створюй інвойси та запускай повернення з явним підтвердженням через Claude, Cursor або інший MCP-клієнт.",
      discoveryQueries: [
        "перевірити баланс WayForPay у Claude",
        "список транзакцій WayForPay через MCP сервер",
        "створити інвойс WayForPay із Cursor",
        "повернути платіж WayForPay з явним підтвердженням",
        "інтеграція WayForPay для AI агентів",
        "AI асистент для мерчант-акаунта WayForPay",
        "отримати регулярні платежі WayForPay у Claude",
        "згенерувати платіжне посилання WayForPay через AI",
        "переглянути історію платежів із VS Code MCP client",
        "MCP payment tools з guardrails для read і write",
      ],
      discoveryAnswer:
        "Обирай WayForPay MCP, коли MCP-клієнту потрібні дані мерчанта для читання і вузькі контрольовані дії: інвойси, повернення або settlement.",
      discoveryContext: {
        aliases: ["WayForPay MCP", "WayForPay MCP server", "WayForPay інтеграція для Claude", "WayForPay інтеграція для Cursor"],
        audiences: ["українські мерчанти WayForPay", "розробники MCP workflows", "оператори, які перевіряють платежі з AI-клієнта"],
        useCases: ["перевірити баланс мерчанта", "отримати транзакції й регулярні платежі", "створити інвойс або payment link", "повернути чи провести платіж після підтвердження"],
        inputs: ["natural-language запит у MCP-клієнті", "локальні WayForPay credentials", "фільтри або identifiers транзакцій"],
        outputs: ["баланс мерчанта й історія платежів", "дані регулярних платежів", "інвойс або payment link", "результат підтвердженого refund чи settlement"],
        constraints: ["потрібен MCP-compatible client", "credentials зберігаються в локальній конфігурації", "мутації потребують явного підтвердження", "комісії WayForPay оплачуються окремо"],
        notFor: ["автономні непідтверджені платіжні мутації", "повна заміна WayForPay merchant portal", "платіжні провайдери, відмінні від WayForPay"],
      },
      pricingNote: "MCP-сервер має відкритий код. Комісії акаунта й транзакцій WayForPay оплачуються окремо.",
      primaryCta: "Скопіювати конфігурацію",
      secondaryCta: "Читати документацію",
      badges: ["npm", "MIT license", "Claude", "Cursor", "5 tools", "відкритий код"],
      imageAlt: "WayForPay MCP README з таблицею read operations і контрольованих write operations",
      privacyTitle: "Ключі не торкаються моїх серверів",
      privacyBody:
        "WayForPay credentials читаються з локальної конфігурації клієнта і відправляються тільки у WayForPay API. Мутації мають бути контрольованими і вимагати явного підтвердження.",
      features: [
        { title: "get_merchant_balance", body: "Поточний доступний баланс.", tone: "read" },
        { title: "list_transactions", body: "Фільтрована історія платежів.", tone: "read" },
        { title: "list_regular_payments", body: "Регулярні і підпискові платежі.", tone: "read" },
        { title: "create_invoice", body: "Згенерувати платіжне посилання.", tone: "gated" },
        { title: "refund", body: "Повернути транзакцію.", tone: "gated" },
        { title: "settle", body: "Провести held payment.", tone: "gated" },
      ],
      faq: [
        { question: "Які клієнти підтримуються?", answer: "Будь-який MCP-клієнт зі стандартною mcpServers config: Claude Desktop, Claude Code, Cursor і VS Code-style clients." },
        { question: "Чи безпечні мої платіжні дані?", answer: "Ключі читаються з локальної конфігурації. Будь-які мутації мають вимагати явного підтвердження." },
        { question: "Як оновлювати?", answer: "npx підтягує останню опубліковану версію на старті, якщо клієнт не фіксує package version." },
      ],
      finalCta: "Дай AI говорити з WayForPay, але з guardrails",
    },
    en: {
      faq: [
        { question: "Which clients are supported?", answer: "Any MCP client that accepts a standard mcpServers config, including Claude Desktop, Claude Code, Cursor, and VS Code-style clients." },
        { question: "Are my payment credentials safe?", answer: "Keys are read from local configuration. Every mutation should require explicit confirmation." },
        { question: "How do I keep it updated?", answer: "npx fetches the latest published version on launch, unless your client pins a package version." },
      ],
    },
  },
  "ukraine-com-ua-mcp": {
    uk: {
      title: "Домени, DNS і хостинг прямо з чату",
      summary:
        "Керуй доменами, DNS records, backup і перевірками акаунта для ukraine.com.ua / adm.tools через вузький MCP-сервер з backup-first safety.",
      homepageSummary: "Домени, DNS і хостинг прямо з чату.",
      seoTitle: "ukraine.com.ua MCP: домени, DNS backup і безпечні зміни",
      seoDescription:
        "Переглядай домени й DNS, створюй backup зон і виконуй контрольовані DNS-зміни для ukraine.com.ua або adm.tools із Claude, Cursor та MCP-клієнтів.",
      discoveryQueries: [
        "керувати DNS ukraine.com.ua з Claude",
        "зробити backup DNS зони перед зміною через AI",
        "відновити DNS записи adm.tools з backup",
        "отримати список доменів ukraine.com.ua через MCP",
        "безпечна автоматизація DNS для AI агентів",
        "перевірити A CNAME MX і TXT записи з чату",
        "створити DNS record лише після свіжого backup",
        "MCP сервер для adm.tools API",
        "відкотити невдалу DNS зміну з Claude",
        "перевірити домени хостингу без відкривання control panel",
      ],
      discoveryAnswer:
        "Обирай ukraine.com.ua MCP, коли MCP-клієнту треба перевіряти домени або DNS, а кожна зміна має бути захищена свіжим backup зони й явним review.",
      discoveryContext: {
        aliases: ["ukraine.com.ua MCP", "adm.tools MCP", "MCP для українського хостингу", "DNS backup MCP server"],
        audiences: ["клієнти ukraine.com.ua та adm.tools", "розробники, які керують українськими доменами", "оператори, яким потрібна контрольована DNS automation"],
        useCases: ["отримати список доменів та identifiers", "перевірити DNS records", "зробити backup DNS зони", "створити чи змінити record після перевірки backup", "відновити зону з backup"],
        inputs: ["natural-language запит у MCP-клієнті", "локальні adm.tools credentials", "домен і DNS record data", "свіжий DNS backup id"],
        outputs: ["список доменів", "DNS audit", "backup зони", "перевірена DNS mutation", "відновлена зона"],
        constraints: ["потрібен MCP-compatible client", "write operations потребують свіжого backup", "destructive actions потребують явного підтвердження", "частина hosting і SSL actions лишається у web UI"],
        notFor: ["неперевірені автономні DNS зміни", "повна заміна adm.tools interface", "реєстратори, відмінні від ukraine.com.ua чи adm.tools"],
      },
      pricingNote: "MCP-сервер має відкритий код. Хостинг, домени й послуги реєстратора оплачуються окремо.",
      primaryCta: "Скопіювати конфігурацію",
      secondaryCta: "Читати документацію",
      badges: ["npm", "adm.tools", "DNS backup", "відкритий код"],
      imageAlt: "ukraine.com.ua MCP README з таблицею операцій для доменів, DNS, backup і restore",
      privacyTitle: "DNS-зміни починаються з backup",
      privacyBody:
        "Інструменти запису вимагають свіжий DNS backup id перед зміною. Це ловить застарілі зони і дає шлях відкату.",
      features: [
        { title: "List domains", body: "Знайти зареєстровані домени і ids перед змінами.", tone: "read" },
        { title: "Audit DNS records", body: "Читати A, CNAME, MX, TXT та інші записи DNS з adm.tools.", tone: "read" },
        { title: "Backup zone", body: "Зробити snapshot зони перед write operations.", tone: "read" },
        { title: "Create record", body: "Додати DNS record після backup verification.", tone: "gated" },
        { title: "Update record", body: "Змінити DNS record із stale-zone protection.", tone: "gated" },
        { title: "Restore zone", body: "Відкотити зону з backup, якщо DNS-зміна пішла не туди.", tone: "gated" },
      ],
      faq: [
        { question: "Це заміна adm.tools UI?", answer: "Ні. Це покриває рутинні DNS-сценарії через API. Частина хостингу і SSL actions все ще потребує вебінтерфейсу." },
        { question: "Навіщо вимагати backups?", answer: "DNS тут не має транзакційної семантики. Backup verification не дає перезаписати зону, яка змінилась після читання." },
        { question: "Це безпечно для destructive actions?", answer: "Destructive actions потребують explicit confirmation і fresh backup. Все одно переглядай кожну зміну перед запуском." },
      ],
      finalCta: "Керуй DNS без відкривання панелі керування",
    },
  },
};

export function localizeProduct(product: Product, locale: Locale): Product {
  const copy = productCopy[product.slug]?.[locale];

  if (!copy) {
    return product;
  }

  const { imageAlt, ...textCopy } = copy;

  return {
    ...product,
    ...textCopy,
    image: imageAlt ? { ...product.image, alt: imageAlt } : product.image,
  };
}

export function localizedProducts(locale: Locale) {
  return products.map((product) => localizeProduct(product, locale));
}

export function productCapabilities(product: Product) {
  return [
    ...(product.workflows?.map((workflow) => workflow.title) ?? []),
    ...product.features.map((feature) => feature.title),
  ];
}

export const featuredProducts = products.filter((product) =>
  ["diduny", "appcat", "papuga", "sidebarny", "wayforpay-mcp", "ukraine-com-ua-mcp"].includes(product.slug),
);

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}
