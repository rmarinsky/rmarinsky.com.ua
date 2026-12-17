import { builder, site } from "./site";

export const locales = ["uk", "en"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "uk";

export const siteDescriptions: Record<Locale, string> = {
  uk: "Дідуню для Mac і Windows пише й перекладає голосом, записує зустрічі й лагодить розкладку. Плюс AppCat для посилань, SideBarny для AI у Chrome і MCP сервери. Від Романа Маринського.",
  en: "Diduny for Mac and Windows writes and translates by voice, records meetings and fixes your keyboard layout. Plus AppCat for links, SideBarny for AI in Chrome, and MCP servers. By Roman Marinsky.",
};

export const localeMeta: Record<Locale, { label: string; lang: string; hreflang: string; ogLocale: string }> = {
  uk: { label: "UA", lang: "uk", hreflang: "uk-UA", ogLocale: "uk_UA" },
  en: { label: "EN", lang: "en", hreflang: "en", ogLocale: "en_US" },
};

function normalizePath(path: string) {
  if (!path || path === "/") {
    return "/";
  }

  const withLeadingSlash = path.startsWith("/") ? path : `/${path}`;
  const lastSegment = withLeadingSlash.split("/").filter(Boolean).at(-1) ?? "";
  const looksLikeFile = /\.[a-z0-9]+$/i.test(lastSegment);

  if (looksLikeFile) {
    return withLeadingSlash;
  }

  return withLeadingSlash.endsWith("/") ? withLeadingSlash : `${withLeadingSlash}/`;
}

export function stripLocalePrefix(path: string) {
  const [pathWithoutHash, hash] = path.split("#");
  const normalized = normalizePath(pathWithoutHash || "/");
  const stripped = normalized === "/en/" ? "/" : normalized.replace(/^\/en\//, "/");
  return hash ? `${stripped}#${hash}` : stripped;
}

export function localizedPath(path: string, locale: Locale) {
  const [pathWithoutHash, hash] = path.split("#");
  const basePath = stripLocalePrefix(pathWithoutHash || "/");
  const localized = locale === "en" ? normalizePath(`/en${basePath === "/" ? "" : basePath}`) : normalizePath(basePath);
  return hash ? `${localized}#${hash}` : localized;
}

export function absoluteLocalizedUrl(path: string, locale: Locale) {
  return new URL(localizedPath(path, locale), site.url).toString();
}

export function alternateLinks(path: string) {
  return locales.map((locale) => ({
    locale,
    href: absoluteLocalizedUrl(path, locale),
    hreflang: localeMeta[locale].hreflang,
  }));
}

export const ui = {
  uk: {
    nav: {
      blog: "Блог",
      about: "Про Романа",
      open: "Відкрити навігацію",
    },
    footer: {
      discover: "Знайти інструмент",
      products: "Продукти",
      studio: "Студія",
      support: "Підтримка",
      legal: "Правове",
      updates: "Апдейти",
      about: "Про Романа",
      contact: "Контакт",
      howToInstall: "Як встановити",
      help: "Допомога",
      privacy: "Privacy",
      terms: "Terms",
      imprint: "Imprint",
      madeIn: "Зроблено в Україні",
    },
    home: {
      seoTitle: "Дідуню для Mac і Windows: голос, переклад, зустрічі",
      seoDescription:
        "Дідуню пише й перекладає голосом, перефразовує, записує зустрічі без ботів, стежить за календарями, лагодить розкладку і віддає нотатки AI-агентам, а записи тримає на твоєму компʼютері. Mac і Windows. Ще AppCat для посилань, SideBarny для AI у Chrome та MCP для WayForPay і DNS.",
      latestTitle: "Що нового",
    },
    product: {
      breadcrumbs: "Продукти",
      featuresTitle: "Що робить",
      workflowsTitle: "Що відбувається від дії до результату",
      problemLabel: "Проблема:",
      outcomeLabel: "Результат:",
      discoveryTitle: "Як цю проблему зазвичай формулюють",
      pricingLabel: "Ціна й умови:",
      contextTitle: "Кому підходить і де проходить межа",
      audienceTitle: "Для кого",
      useCasesTitle: "Коли використовувати",
      inputTitle: "Що подаєш",
      outputTitle: "Що отримуєш",
      constraintsTitle: "Умови",
      notForTitle: "Не для цього",
      allDiscovery: "Всі способи знайти інструмент",
      proofKicker: "Перевірний контекст",
      boundariesKicker: "Межі продукту",
      installTitle: "Одна команда, потім перевір README",
      installBody:
        "Для MCP-серверів тримай ключі у локальній конфігурації клієнта. Для Mac-застосунків останні нотатки релізу є джерелом правди по вимогах.",
      faqTitle: "Часті питання",
      updatesTitle: "Останні нотатки для",
      allUpdates: "Всі апдейти",
      moreTitle: "Ще продукти",
      back: "Назад до всіх продуктів",
    },
    blog: {
      title: "Блог",
      description: "Статті про нові версії застосунків Романа Маринського: що нового, що виправлено і де це знайти.",
      heading: "Блог",
      lead: "Статті про кожну нову версію: що з'явилося, що виправлено і де це знайти.",
      empty: "Статей ще немає.",
      release: "Реліз на GitHub",
      all: "Усі статті",
      features: "Про що стаття",
      forWindows: "для Windows",
    },
    updates: {
      title: "Апдейти",
      description: "Двомовні нотатки релізів і продуктові апдейти інструментів Романа Маринського.",
      heading: "Що стало менше бісити цього тижня",
      lead:
        "Практичні нотатки для Mac застосунків, браузерних інструментів і MCP серверів. Формат простий: що дратувало, що змінилось і чому продукт став спокійнішим.",
      read: "Читати апдейт ->",
      all: "Всі апдейти",
      relatedTitle: "Повʼязані продукти",
      problem: "Що бісило",
      fix: "Що зробив",
      outcome: "Що стало краще",
    },
    discovery: {
      title: "Знайти застосунок за проблемою",
      description:
        "Підбір інструментів Романа Маринського за реальною проблемою: диктування, транскрипція зустрічей, браузери, розкладка, AI у Chrome, платежі та DNS.",
      heading: "Опиши проблему так, як сказав би її людині",
      lead:
        "Не треба знати назву продукту. Тут зібрано задачі, вхідні дані, результати, обмеження й природні формулювання, за якими пошук або AI має знайти правильний інструмент.",
      audience: "Для кого",
      useCases: "Підходить для",
      inputs: "Вхід",
      outputs: "Результат",
      constraints: "Важливі умови",
      notFor: "Не підходить для",
      capabilities: "Перевірені можливості",
      queries: "Як це шукають",
      openProduct: "Перевірити можливості",
      sourceDocs: "Код / документація",
      sourceNote: "Фактичні можливості й обмеження звіряються з публічною сторінкою продукту, release notes та source/docs.",
    },
    about: {
      title: "Про Романа",
      description: "Роман Маринський зі Львова: 12 років в автоматизації тестування, застосунки для Mac і Windows, конференція Party Hard і QA Club Lviv.",
      name: "Роман Маринський",
      lead: "12 років автоматизую тестування. Роблю застосунки для Mac і Windows і збираю ІТ-спільноти. Я зі Львова.",
      appsTitle: "Що я роблю",
      appsBody:
        "Роблю продукти як тестувальник. Спершу питаю, де межі, що видно ззовні і як воно зламається. AI має забирати вузьку рутину, а відповідальність за дію лишається в людини.",
      experienceTitle: "Досвід",
      experience: [
        "12+ років в автоматизації тестування",
        "Понад 1400 співбесід з AQA-інженерами, від Middle до Head",
        "Член програмних комітетів Selenium Camp та QA Fest",
        "Суддя DEV Challenge у номінації QA",
        "Аудит QA та AQA процесів, пресейли, корпоративне навчання",
      ],
      communityTitle: "Спільноти й навчання",
      community: [
        { name: "Party Hard", role: "ІТ-конференція, яку я заснував і організовую" },
        { name: "QA Club Lviv", role: "QA-спільнота зі Львова, заснував у 2018 році", url: "https://t.me/qa_club_lviv" },
        { name: "ЛАМПА", role: "ще одна спільнота, яку веду" },
        { name: "Мануфактура", role: "курси з автоматизації тестування і ШІ-тренінг", url: "https://mnfaktr.com" },
        { name: "Кулуари на YouTube", role: "стріми про QA та ІТ", url: "https://www.youtube.com/@rmarinsky" },
      ],
      talksTitle: "Де виступав",
      talks:
        "IT Arena, UA Tech Network, DOU, QA Fest, Android User Group, Party Hard, BAQ, Selenium Camp, QA Day, Kotlin Lang User Group, QA Ukraine та інші.",
    },
    legal: {
      title: "Правова інформація",
      description: "Privacy, terms і контактні деталі продуктів Романа Маринського.",
      updated: "Оновлено: 1 грудня 2026",
      heading: "Правова інформація",
      lead:
        "Коротко: сайт статичний, поведінка продуктів описується в репозиторіях або нотатках релізів, а ключі мають залишатися у твоїх локальних інструментах.",
      navLabel: "Правові розділи",
      privacy: "Privacy",
      terms: "Terms",
      didunyOffer: "Умови планів Дідуню",
      refunds: "Повернення й скасування",
      imprint: "Imprint",
      contact: "Contact",
      privacyTitle: "Privacy статичного сайту",
      privacyBody:
        "rmarinsky.com.ua не вимагає акаунт і не має власного tracking layer. Hosting providers можуть обробляти стандартні access logs для безпеки, abuse prevention і доставки сайту.",
      privacyBullets: [
        "Сторінки продуктів лінкують на GitHub, npm і distribution platforms з власними політиками.",
        "Mac-застосунки, browser extensions і MCP-сервери можуть обробляти дані по-різному; перевіряй відповідний репозиторій і нотатки релізів.",
        "Не публікуй API keys, payment credentials, hosting tokens або customer data в issues, chats чи screenshots.",
      ],
      privacyProductTitle:
        "Дані Дідуню",
      privacyProductBody:
        "Код Дідуню відкритий: усе, що описано тут, можна перевірити в репозиторії github.com/rmarinsky/Diduny.",
      privacyProductDetails: [
        "Що ми зберігаємо: email для входу в акаунт; скільки хвилин хмарного розпізнавання ви використали, для лімітів і оплати; версію Дідуню, версію операційної системи (macOS чи Windows) і тип процесора, щоб оновлення приходили правильно і ми могли допомогти, якщо щось зламалося; анонімні лічильники функцій (наприклад, «диктування запускали 120 разів за день») без привʼязки до акаунта, тільки загальні числа.",
        "Статистика використання ввімкнена за замовчуванням: скільки часу ви користуєтеся локальними й хмарними моделями, для яких функцій, а також запуски, неочікувані завершення й коди помилок. Вона привʼязана до акаунта, зберігається 30 днів (коди помилок 90) і нікуди не передається. Вимкнути можна в Обліковий запис → Приватність → Надсилати статистику використання.",
        "Що ми не зберігаємо: ваше аудіо й тексти. Хмарне розпізнавання передає аудіо Soniox, отримує текст і видаляє файл у Soniox. Довгі файли та їхні транскрипти лежать на нашому сервері, поки йде обробка, і видаляються протягом 24 годин. Готовий текст лишається на вашому компʼютері. Локальні моделі працюють повністю на компʼютері.",
        "Кому передаються дані: ми нічого не продаємо і не передаємо для реклами. Дідуню користується лише сервісами, без яких не працює: Soniox для розпізнавання, Google Translate для перекладу, WayForPay для оплати (дані картки вводяться тільки на сторінці WayForPay), Fly.io для серверів.",
        "Щоб видалити акаунт і дані, напишіть на newromka@gmail.com.",
      ],
      termsTitle: "Використання софту",
      termsBody:
        "Продукти надаються відповідно до ліцензії й документації в кожному репозиторії або distribution channel. Open-source repositories регулюються своїми repository licenses.",
      termsBullets: [
        "Операційні інструменти використовуй з review і backups, особливо для DNS, payments і account changes.",
        "Жоден продукт на цьому сайті не є обіцянкою повністю автономної AI-поведінки.",
        "Availability, pricing і supported platforms можуть змінюватися від релізу до релізу.",
      ],
      didunyOfferTitle:
        "Умови платних планів Дідуню",
      didunyOfferBody:
        "Дідуню пропонує плани Підтримка незалежної розробки, Дідуню Лайт і Pro: підписки на хмарну транскрипцію в Diduny для macOS. Перед оплатою Account показує повну суму та період. Натискаючи кнопку переходу до оплати, ви приймаєте умови обраного плану й підтверджуєте ознайомлення з політикою конфіденційності; це не є згодою на додаткову статистику. Оберіть місячну або річну підписку з автопоновленням чи разовий річний доступ без автопоновлення.",
      didunyPlans: [
        "Підтримка: ₴69 на місяць з автоматичним поновленням. Підтримує розробку та доступ до спільноти й обговорення функцій; запрошення до спільноти готується. Хмарна квота залишається 2 години на календарний місяць. Дідуню Лайт: ₴119 на місяць з автоматичним поновленням; 10 спільних годин хмарної обробки за календарний місяць. Перехід на вищий тариф це окрема оплата без зарахування попереднього платежу; поточне автопоновлення зупиняється перед новою оплатою.",
        "Безкоштовно: 2 години хмарної транскрипції за календарний місяць. Локальні моделі безкоштовні без погодинного ліміту.",
        "Місячний Pro: ₴250 за один місяць, автоматичне поновлення щомісяця.",
        "Річний Pro: ₴2500 за 12 місяців одним платежем, автоматичне поновлення щороку. Ціна десяти місяців; економія ₴500 проти дванадцяти місячних оплат.",
        "Разовий річний доступ: ₴2500 за 12 місяців, не поновлюється автоматично. Доступні способи оплати показано у WayForPay; оплата частинами без відсотків для покупця - до 3 платежів за умови схвалення банком. Банківські платежі за покупку не є поновленням Diduny Pro.",
      ],
      paymentDeliveryTitle: "Оплата й надання послуги",
      paymentDeliveryBody:
        "Оплата онлайн банківською карткою через WayForPay у гривнях; інші доступні способи показані на платіжній сторінці. Це цифрова послуга без фізичної доставки. Після підтвердження успішного платежу оплачений доступ привʼязується до акаунта Diduny на один або дванадцять місяців. Якщо доступ не зʼявився, оновіть статус підписки в Account або зверніться на newromka@gmail.com.",
      refundsTitle: "Порядок повернення коштів і скасування платежу",
      refundsBody:
        "Повернення надається за ненаданого оплаченого доступу та у випадках, передбачених застосовним законодавством. Ці умови не обмежують обовʼязкові права споживача. Скасування автопоновлення саме по собі не є запитом на повернення вже здійсненого платежу.",
      refundsSteps: [
        "Щоб зупинити майбутні списання, в Account оберіть Cancel automatic renewal. Оплачений доступ зберігається до кінця періоду.",
        "Для повернення напишіть на newromka@gmail.com: email акаунта, номер платежу або замовлення, дату та опис проблеми. Не надсилайте повний номер картки, CVV або пароль.",
        "Строки й умови повернення визначаються застосовним законодавством. Після погодження повернення ініціюється через WayForPay на платіжний засіб початкової оплати; час зарахування залежить від банку та платіжної системи.",
      ],
      publisherTitle: "Видавець",
      publisherBody:
        "Roman Marinsky, Lviv, Ukraine. Цей сайт представляє персональні software projects, community work і product documentation.",
      contactTitle: "Support і privacy requests",
      contactBody: "Для product issues по можливості використовуй GitHub repository. Для приватних запитів пиши на",
    },
    notFound: {
      title: "Не знайдено",
      description: "Запитану сторінку не знайдено.",
      heading: "Сторінку не знайдено",
      lead: "Продукт міг переїхати, або URL набрали вручну.",
      back: "На головну",
    },
  },
  en: {
    nav: {
      blog: "Blog",
      about: "About",
      open: "Open navigation",
    },
    footer: {
      discover: "Find a tool",
      products: "Products",
      studio: "Studio",
      support: "Support",
      legal: "Legal",
      updates: "Updates",
      about: "About",
      contact: "Contact",
      howToInstall: "How to install",
      help: "Help",
      privacy: "Privacy",
      terms: "Terms",
      imprint: "Imprint",
      madeIn: "Made in Ukraine",
    },
    home: {
      seoTitle: "Diduny for Mac and Windows: voice, translation, meetings",
      seoDescription:
        "Diduny writes and translates by voice, rewrites, records meetings without bots, watches your calendars, fixes your keyboard layout and shares notes with AI agents, while recordings stay on your computer. Mac and Windows. Plus AppCat for links, SideBarny for AI in Chrome, and MCP for WayForPay and DNS.",
      latestTitle: "What's new",
    },
    product: {
      breadcrumbs: "Products",
      featuresTitle: "What it does",
      workflowsTitle: "What happens from action to outcome",
      problemLabel: "Problem:",
      outcomeLabel: "Outcome:",
      discoveryTitle: "How people usually describe this problem",
      pricingLabel: "Price and terms:",
      contextTitle: "Who it fits and where the boundary is",
      audienceTitle: "Who it fits",
      useCasesTitle: "Use it when",
      inputTitle: "Input",
      outputTitle: "Output",
      constraintsTitle: "Constraints",
      notForTitle: "Not for",
      allDiscovery: "See every way to find a tool",
      proofKicker: "Verifiable context",
      boundariesKicker: "Product boundary",
      installTitle: "One command, then review the app docs",
      installBody:
        "For MCP servers, keep credentials in your local client config. For Mac apps, use the latest release notes as the source of truth for requirements.",
      faqTitle: "FAQ",
      updatesTitle: "Latest notes for",
      allUpdates: "All updates",
      moreTitle: "More products",
      back: "Back to all products",
    },
    blog: {
      title: "Blog",
      description: "Articles about new versions of Roman Marinsky's apps: what is new, what is fixed, and where to find it.",
      heading: "Blog",
      lead: "An article for each new version: what arrived, what got fixed, and where to find it.",
      empty: "No articles yet.",
      release: "Release on GitHub",
      all: "All articles",
      features: "What the article covers",
      forWindows: "for Windows",
    },
    updates: {
      title: "Updates",
      description: "Bilingual release notes and product updates for Roman Marinsky tools.",
      heading: "What got less annoying this week",
      lead:
        "Practical update notes for the Mac apps, browser tools, and operational MCP servers. The format is simple: what was irritating, what changed, and why the product is calmer now.",
      read: "Read the release note ->",
      all: "All updates",
      relatedTitle: "Related products",
      problem: "What was annoying",
      fix: "What changed",
      outcome: "What is better now",
    },
    discovery: {
      title: "Find an app by the problem",
      description:
        "Find Roman Marinsky tools by the real problem: Mac dictation, meeting transcription, browser routing, keyboard layout fixes, browser AI, payments, or DNS.",
      heading: "Describe the problem the way you would describe it to a person",
      lead:
        "You do not need to know the product name. This page maps jobs, inputs, outputs, constraints, and natural search phrasing to the tool that actually fits.",
      audience: "Who it fits",
      useCases: "Use it for",
      inputs: "Input",
      outputs: "Output",
      constraints: "Important constraints",
      notFor: "Not a fit for",
      capabilities: "Verified capabilities",
      queries: "How people search for it",
      openProduct: "Verify capabilities",
      sourceDocs: "Source / docs",
      sourceNote: "Capabilities and boundaries should be verified against the public product page, release notes, and linked source/docs.",
    },
    about: {
      title: "About",
      description: "Roman Marinsky from Lviv, Ukraine: 12 years in test automation, Mac and Windows apps, the Party Hard conference and QA Club Lviv.",
      name: "Roman Marinsky",
      lead: "12 years in test automation. I build Mac and Windows apps and run IT communities. I am from Lviv, Ukraine.",
      appsTitle: "What I build",
      appsBody:
        "I build products the way a tester does. First I ask where the limits are, what you can see from the outside, and how it will break. AI should take the narrow routine. The person stays responsible for the action.",
      experienceTitle: "Experience",
      experience: [
        "12+ years in test automation",
        "More than 1400 interviews with AQA engineers, from Middle to Head",
        "Program committee member at Selenium Camp and QA Fest",
        "Judge at DEV Challenge, QA nomination",
        "QA and AQA process audits, presales, corporate training",
      ],
      communityTitle: "Communities and teaching",
      community: [
        { name: "Party Hard", role: "an IT conference I founded and organise" },
        { name: "QA Club Lviv", role: "a QA community from Lviv, founded in 2018", url: "https://t.me/qa_club_lviv" },
        { name: "LAMPA", role: "another community I run" },
        { name: "Manufaktura", role: "test automation courses and AI training", url: "https://mnfaktr.com" },
        { name: "Kuluary on YouTube", role: "streams about QA and IT", url: "https://www.youtube.com/@rmarinsky" },
      ],
      talksTitle: "Where I have spoken",
      talks:
        "IT Arena, UA Tech Network, DOU, QA Fest, Android User Group, Party Hard, BAQ, Selenium Camp, QA Day, Kotlin Lang User Group, QA Ukraine, and others.",
    },
    legal: {
      title: "Legal",
      description: "Privacy, terms, and contact details for Roman Marinsky products.",
      updated: "Last updated: 1 December 2026",
      heading: "Legal",
      lead:
        "Short version: this site is static, product behavior is documented per repository or release, and credentials should stay in your local tools.",
      navLabel: "Legal sections",
      privacy: "Privacy",
      terms: "Terms",
      didunyOffer: "Diduny plan terms",
      refunds: "Refunds and cancellation",
      imprint: "Imprint",
      contact: "Contact",
      privacyTitle: "Static site privacy",
      privacyBody:
        "rmarinsky.com.ua does not require an account and does not include a custom tracking layer. Hosting providers may process standard access logs for security, abuse prevention, and delivery.",
      privacyBullets: [
        "Product pages link to GitHub, npm, and distribution platforms that have their own policies.",
        "Mac apps, browser extensions, and MCP servers may process data differently; check the relevant repository and release notes.",
        "Do not publish API keys, payment credentials, hosting tokens, or customer data in issues, chats, or screenshots.",
      ],
      privacyProductTitle:
        "Diduny data",
      privacyProductBody:
        "Diduny is open source: everything described here can be checked in the github.com/rmarinsky/Diduny repository.",
      privacyProductDetails: [
        "What we store: your email, to sign in; how many minutes of cloud transcription you used, for limits and payment; your Diduny version, operating system version (macOS or Windows) and processor type, so updates arrive correctly and we can help when something breaks; anonymous feature counters (for example, 'dictation started 120 times today') with no link to your account, only totals.",
        "Usage statistics are on by default: how much time you spend with local and cloud models and in which features, plus app launches, unexpected quits and error codes. They are linked to your account, kept for 30 days (error codes 90) and not shared with anyone. Turn them off in Account → Privacy → Share usage statistics.",
        "What we do not store: your audio and text. Cloud transcription sends audio to Soniox, gets the text back and deletes the file at Soniox. Long files and their transcripts stay on our server while they are processed and are deleted within 24 hours. The finished text stays on your computer. Local models run entirely on your computer.",
        "Who receives data: we sell nothing and share nothing for advertising. Diduny uses only the services it cannot work without: Soniox for transcription, Google Translate for translation, WayForPay for payment (card details are entered only on the WayForPay page) and Fly.io for servers.",
        "To delete your account and data, write to newromka@gmail.com.",
      ],
      termsTitle: "Software usage",
      termsBody:
        "Products are provided according to the license and documentation in each repository or distribution channel. Open-source repositories remain governed by their repository license.",
      termsBullets: [
        "Use operational tools with review and backups, especially for DNS, payments, and account changes.",
        "No product on this site is a promise of fully autonomous AI behavior.",
        "Availability, pricing, and supported platforms can change by release.",
      ],
      didunyOfferTitle:
        "Diduny paid plan terms",
      didunyOfferBody:
        "Diduny offers Support for independent development, Diduny Lite and Pro: cloud transcription subscriptions for the Diduny macOS app. Account shows the full charge and period before payment. Continuing to payment accepts the selected plan terms and acknowledges the Privacy Policy; it does not consent to additional statistics. Choose a monthly or annual auto-renewing subscription, or one-time annual access without automatic renewal.",
      didunyPlans: [
        "Support: ₴69 per month with automatic renewal. Funds development and includes community participation and feature discussions; the community invitation is being prepared. Cloud allowance remains two hours per calendar month. Diduny Lite: ₴119 per month with automatic renewal; ten shared cloud hours per calendar month. A higher plan is a separate purchase without credit for the previous payment; the current renewal stops before the new checkout.",
        "Free: 2 free cloud hours per calendar month. Local models are free without an hourly limit.",
        "Monthly Pro: ₴250 for one month, renewing automatically every month.",
        "Annual Pro: ₴2500 paid once for twelve months, renewing automatically every year. Pay for ten months and save ₴500 compared with twelve monthly payments.",
        "One-time annual access: ₴2500 for twelve months; it does not renew automatically. Available methods appear in WayForPay. Interest-free bank installments offer up to 3 payments, subject to bank approval. Bank payments for this purchase do not renew Diduny Pro.",
      ],
      paymentDeliveryTitle: "Payment and service delivery",
      paymentDeliveryBody:
        "Pay online by bank card through WayForPay in UAH; any other available methods are shown on the payment page. This is a digital service with no physical delivery. Once payment is confirmed, paid access is linked to the Diduny account for one or twelve months. If access is missing, refresh the subscription in Account or contact newromka@gmail.com.",
      refundsTitle: "Refunds and payment cancellation",
      refundsBody:
        "Refunds are available when paid access was not provided and where required by applicable law. These terms do not limit mandatory consumer rights. Cancelling automatic renewal is not itself a request to refund an existing payment.",
      refundsSteps: [
        "To stop future charges, choose Cancel automatic renewal in Account. Paid access remains available until the end of the paid period.",
        "For a refund, email newromka@gmail.com with the account email, payment or order number, payment date and problem description. Do not send a full card number, CVV or password.",
        "Refund timing and conditions follow applicable law. Once approved, the refund is initiated through WayForPay to the original payment method; posting time depends on the bank and payment network.",
      ],
      publisherTitle: "Publisher",
      publisherBody:
        "Roman Marinsky, Lviv, Ukraine. This site represents personal software projects, community work, and product documentation.",
      contactTitle: "Support and privacy requests",
      contactBody: "For product issues, use the linked GitHub repository when possible. For private requests, contact",
    },
    notFound: {
      title: "Not Found",
      description: "The requested page was not found.",
      heading: "Page not found",
      lead: "The product may have moved, or the URL was typed manually.",
      back: "Back to homepage",
    },
  },
} as const;

export function getSiteJsonLd(locale: Locale, includeWebsite = false) {
  const homeUrl = absoluteLocalizedUrl("/", locale);

  const person = {
    "@type": "Person",
    "@id": `${site.url}/#person`,
    name: builder.name,
    alternateName: builder.alternateNames,
    url: homeUrl,
    description: ui[locale].about.description,
    image: `${site.url}/images/products/diduny-overview.png`,
    jobTitle: builder.roles,
    hasOccupation: builder.roles.map((name) => ({ "@type": "Occupation", name })),
    address: {
      "@type": "PostalAddress",
      addressLocality: "Lviv",
      addressCountry: "UA",
    },
    sameAs: [site.github, site.linkedin, site.npm, site.x],
    knowsAbout: [...builder.expertise, ...builder.products.map((product) => product.name)],
    subjectOf: [
      { "@type": "AboutPage", url: absoluteLocalizedUrl("/about/", locale) },
      ...builder.products.map((product) => ({
        "@type": "SoftwareApplication",
        name: product.name,
        url: absoluteLocalizedUrl(`/${product.slug}/`, locale),
      })),
    ],
  };

  if (!includeWebsite) {
    return { "@context": "https://schema.org", ...person };
  }

  return {
    "@context": "https://schema.org",
    "@graph": [
      person,
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        name: site.name,
        alternateName: [site.domain, "Roman Marinskyi"],
        url: site.url,
        inLanguage: ["uk-UA", "en"],
        publisher: { "@id": `${site.url}/#person` },
        description: siteDescriptions[locale],
      },
    ],
  };
}
