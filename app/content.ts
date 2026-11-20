// All page copy for every language (en, ru, de). The markup in PageView.tsx is
// shared, so a structural change made here must be repeated in each language.

/** A run of text, or a [label, href] pair rendered as a link. */
export type Seg = string | readonly [label: string, href: string];
export type Para = readonly Seg[];

export type CaseStudy = {
  label: string;
  title: string;
  body: readonly Para[];
};

/**
 * A self-hosted gameplay clip shown under the project's screenshot. Files live in
 * /public; keep them web-sized (≈720p H.264, `-movflags +faststart`).
 */
export type GameplayVideo = {
  src: string;
  poster: string;
  /** Optional line under the player, e.g. why the store link may not open. */
  caption?: string;
  /** Pixel size [width, height] when the clip is not 16:9 (e.g. a vertical phone clip). */
  size?: readonly [number, number];
};

/**
 * A row of extra screenshots under the main image; all files in a row share one
 * pixel size. A project can have several rows when its shots differ in shape.
 */
export type Screenshots = {
  size: readonly [number, number];
  src: readonly string[];
};

export type Project = {
  n: string;
  title: string;
  subtitle: string;
  role: string;
  platforms: string;
  desc: string;
  contribution: string;
  tech: readonly string[];
  tone: string;
  /** Main store page, shown as the primary button. */
  link: string;
  store: string;
  /** Other stores the game is on, shown as extra buttons after the main one. */
  moreStores?: readonly { store: string; link: string }[];
  /** The game's own website. "View project" appears only when there is one. */
  site?: string;
  image: string;
  imageAlt: string;
  note: string;
  caseStudy?: CaseStudy;
  video?: GameplayVideo;
  screenshots?: readonly Screenshots[];
};

export type Job = {
  company: string;
  date: string;
  role: string;
  // One entry per paragraph. A job covering several projects gets one titled
  // entry per project, so each reads as its own block.
  text: readonly JobEntry[];
};

/** A plain paragraph, or a titled project block with one or more paragraphs. */
export type JobEntry =
  | string
  | { readonly project: string; readonly text: string | readonly string[] };

export type Lang = 'en' | 'ru' | 'de';

/** Every language version of the site, in switcher order. */
export const LANGUAGES: readonly { lang: Lang; href: string; label: string; name: string }[] = [
  { lang: 'en', href: '/', label: 'EN', name: 'English' },
  { lang: 'ru', href: '/ru/', label: 'RU', name: 'Русский' },
  { lang: 'de', href: '/de/', label: 'DE', name: 'Deutsch' },
];

/** hreflang map for page metadata: { en: '/', ru: '/ru/', de: '/de/' }. */
export const LANGUAGE_ALTERNATES = Object.fromEntries(LANGUAGES.map((l) => [l.lang, l.href]));

export type Content = {
  lang: Lang;
  meta: { title: string; description: string; ogDescription: string };
  nav: { about: string; work: string; experience: string; cta: string; ctaAria: string };
  hero: { eyebrow: string; first: string; last: string; copy: string; link: string };
  about: { label: string; heading: readonly string[]; copy: string; note: string };
  work: {
    label: string;
    heading: string;
    sub: string;
    contribution: string;
    view: string;
    video: string;
    screenshots: string;
  };
  experience: {
    label: string;
    heading: readonly string[];
    languages: readonly Para[];
    educationLabel: string;
    education: readonly { school: string; degree: string }[];
  };
  contact: {
    label: string;
    lead: string;
    headingTop: string;
    headingEm: string;
    links: readonly { label: string; href: string }[];
    role: string;
    backToTop: string;
  };
  skills: readonly string[];
  projects: readonly Project[];
  jobs: readonly Job[];
};

const SEVEN_SINS = 'https://store.steampowered.com/app/5125700/Seven_Sins_Poker/';
const CARDSHARP = 'https://store.steampowered.com/app/5240920/Cardsharp_Cats_Magic_Card_Game/';

// EF SET English certificate: 73/100, C2 Proficient (reading + listening).
const EF_SET_CERT = 'https://cert.efset.org/dHAr4D';
const EF_SET_CERT_RU = 'https://cert.efset.org/ru/dHAr4D';
const EF_SET_CERT_DE = 'https://cert.efset.org/de/dHAr4D';

const MYSTIQUE_APP_STORE = 'https://apps.apple.com/app/id6670487126';
const MYSTIQUE_GOOGLE_PLAY = 'https://play.google.com/store/apps/details?id=com.CoinsCatch.MystiqueFusion';
// Screens 1–3 are already in the showcase image; show only the other three.
const MYSTIQUE_SCREENS: Screenshots = {
  size: [1320, 2868],
  src: [4, 5, 6].map((i) => `/mystique-fusion-screen-${i}.jpg`),
};
const MYSTIQUE_VIDEO: GameplayVideo = {
  src: '/mystique-fusion-gameplay.mp4',
  poster: '/mystique-fusion-gameplay-poster.jpg',
  size: [590, 1280],
};

// The heroes screenshot repeats the showcase image, so only these three are shown.
const ALIEN_SCREENS: Screenshots = {
  size: [708, 1560],
  src: [1, 2, 3].map((i) => `/alien-apocalypse-screen-${i}.jpg`),
};
const ALIEN_VIDEO: GameplayVideo = {
  src: '/alien-apocalypse-gameplay.mp4',
  poster: '/alien-apocalypse-gameplay-poster.jpg',
  size: [360, 516],
};

// Cinematic shots are 16:9; the two aiming-view shots are wider, so they get a row of their own.
const IMPERIAL_SCREENS: readonly Screenshots[] = [
  { size: [1280, 720], src: [1, 2, 3].map((i) => `/imperial-arx-screen-${i}.jpg`) },
  { size: [1280, 646], src: [4, 5].map((i) => `/imperial-arx-screen-${i}.jpg`) },
];
const IMPERIAL_VIDEO: GameplayVideo = {
  src: '/imperial-arx-gameplay.mp4',
  poster: '/imperial-arx-gameplay-poster.jpg',
  size: [1280, 620],
};

const CONTACT_LINKS = [
  { label: 'Telegram ↗', href: 'https://t.me/AlexPyriel' },
  { label: 'Email ↗', href: 'mailto:alex.boyarintsev@icloud.com' },
  { label: 'WhatsApp ↗', href: 'https://wa.me/995511132796' },
  { label: 'GitHub ↗', href: 'https://github.com/AlexPyriel' },
  { label: 'Gists ↗', href: 'https://gist.github.com/AlexPyriel' },
] as const;

export const en: Content = {
  lang: 'en',
  meta: {
    title: 'Aleksandr Boiarintsev — Senior Unity Developer',
    description:
      'Portfolio of Aleksandr Boiarintsev — Senior Unity Developer with 5+ years of commercial Unity game development and 14+ years in IT.',
    ogDescription:
      'Mobile and PC gameplay engineering, optimization, AI systems, and production delivery.',
  },
  nav: {
    about: 'About',
    work: 'Games',
    experience: 'Experience',
    cta: 'Let’s talk',
    ctaAria: 'Message Aleksandr on Telegram',
  },
  hero: {
    eyebrow: 'Senior Unity Developer · Mobile & PC Games',
    first: 'Aleksandr',
    last: 'Boiarintsev',
    copy: '14+ years in IT, 5+ of them building commercial Unity games for mobile and PC — from gameplay architecture to shipped, optimized builds.',
    link: '↓   Games & projects',
  },
  about: {
    label: '01 / About',
    heading: ['FROM PROTOTYPE', 'TO', 'PRODUCTION.'],
    copy: 'Senior Unity Developer building mobile and PC games — gameplay and AI systems, meta and progression, client-server features, and performance optimization.',
    note: 'Profiles CPU, GPU, memory and rendering, and takes features from technical planning through implementation, optimization and release.',
  },
  work: {
    label: '02 / Games & projects',
    heading: 'Games & projects',
    sub: 'Shipped mobile titles and a PC game in Steam Playtest.',
    contribution: 'Contribution',
    view: 'Game website',
    video: 'Gameplay video',
    screenshots: 'Screenshots',
  },
  experience: {
    label: '03 / Experience',
    heading: ['Built for the', 'full production cycle.'],
    languages: [
      ['English — C2 / Proficient · ', ['EF SET ↗', EF_SET_CERT]],
      ['German — B2 / Upper-Intermediate'],
      ['Russian — Native'],
    ],
    educationLabel: 'Education',
    education: [
      {
        school: 'V.I. Vernadsky Taurida National University, Simferopol',
        degree: 'Bachelor’s Degree in Foreign Language and Literature, 2007–2011',
      },
      {
        school: 'Sevastopol National Technical University, Sevastopol',
        degree: 'Studies in Automation and Computer Engineering, 2003–2007 · degree not completed',
      },
    ],
  },
  contact: {
    label: '04 / Contact',
    lead: 'Have a game to build?',
    headingTop: 'Let’s make it',
    headingEm: 'play great.',
    links: CONTACT_LINKS,
    role: 'Senior Unity Developer',
    backToTop: 'Back to top ↑',
  },
  skills: [
    'Unity', 'C#', 'Android', 'iOS', 'PC', 'WebGL', 'IL2CPP', 'Gameplay Systems', 'uGUI',
    'Adaptive UI', 'OOP', 'SOLID', 'GoF', 'MVC / MVVM', 'Dependency Injection', 'Zenject',
    'VContainer', 'UniRx', 'UniTask', 'R3', 'MessagePipe', 'Progression', 'LiveOps', 'Meta-game Systems',
    'AI Behavior', 'Prototyping', 'Legacy Refactoring', 'Addressables', 'ScriptableObjects', 'Unity Test Framework', 'NUnit',
    'DOTween', 'Spine', 'URP', 'Unity Profiler', 'Memory Profiler', 'Frame Debugger',
    'CPU / GPU Optimization', 'Burst', 'Firebase', 'AppsFlyer', 'AppMetrica', 'AdMob', 'Ads / IAP', 'TeamCity', 'Mirror', 'Git', 'GitHub',
    'GitLab', 'Bitbucket', 'Claude Code', 'Codex',
    'MCP (Serena, Unity, Figma, Blender)',
  ],
  projects: [
    {
      n: '01',
      title: 'The Demon Wants to Marry the Princess or Lose Her at Poker',
      subtitle: 'Narrative Poker & Castle Meta',
      role: 'Sole Unity Developer',
      platforms: 'PC · Steam',
      desc: 'PC game that combines poker with narrative gameplay, on top of a castle-management meta layer with idle progression.',
      contribution:
        'Sole Unity developer across the entire project: Unity/C# architecture, poker and character/card systems, castle meta with idle progression and resource generation, responsive PC UI flows, debugging, refactoring, optimization, the Steam Playtest build, and codebase handover.',
      tech: ['Unity', 'C#', 'PC', 'Steam', 'Architecture', 'Idle Meta'],
      tone: 'crimson',
      link: 'https://store.steampowered.com/app/5240940/',
      store: 'Steam',
      image: '/demon-poker-showcase.jpg',
      imageAlt: 'The Demon Wants to Marry the Princess or Lose Her at Poker — gameplay',
      note: 'From scratch to Steam Playtest in six months part-time · 1,000+ wishlists in the first week',
      video: {
        src: '/demon-poker-gameplay.mp4',
        poster: '/demon-poker-gameplay-poster.jpg',
      },
      caseStudy: {
        label: 'Case study',
        title: 'Three concepts, one chosen for production',
        body: [
          ['One of my most recent projects was a narrative PC game with poker mechanics: The Demon Wants to Marry the Princess or Lose Her at Poker.'],
          ['The investor funded three independent teams, each developing its own poker-based concept.'],
          [
            'One team built a poker roguelike, ',
            ['Seven Sins Poker', SEVEN_SINS],
            '; another developed ',
            ['Cardsharp Cats: Magic Card Game', CARDSHARP],
            '; our team focused on a narrative poker game that combined card gameplay with storytelling, characters and additional game systems.',
          ],
          ['I was the only Unity developer on the team, so the entire technical implementation was mine: architecture, core gameplay mechanics, system integration, UI and preparing a playable build.'],
          ['During development I focused not only on the technical side, but on how all the systems worked together to create a complete and engaging player experience.'],
          ['Since we were building a prototype to validate the concept, setting the right priorities mattered — the mechanics with the greatest impact on gameplay came first.'],
          ['After public playtesting of all three concepts, our project received the most positive feedback from players. The investor decided to continue developing our game and shut down the other two projects.'],
          ['That mattered to me because we had not just built a technically functional prototype. We had made a product that demonstrated its appeal to players and was selected for further development.'],
          ['After successful playtesting and validation of the concept, I completed my part of the development and handed the project over for the next stage of production.'],
          ['I also passed on the technical information needed about the architecture and the implemented systems, so that another developer could continue work on the project.'],
          ['So I was involved across the whole process — from initial development and public playtesting to concept validation and handover for further production.'],
          ['The main achievement for me was that, out of three competing concepts, ours was the one selected for further development.'],
          ['This experience reinforced my belief that successful game development is not just about technically solid solutions. It is also about understanding the product as a whole, setting the right priorities, and focusing on what actually creates value for players.'],
        ],
      },
    },
    {
      n: '02',
      title: 'Gladiator School',
      subtitle: 'PvP Battles & Tactics',
      role: 'Senior Unity Developer',
      platforms: 'Android',
      desc: 'Mobile RPG / Strategy focused on long-term engagement, progression, and tactical battles.',
      contribution:
        'Gameplay and meta-game mechanics, retention systems, player progression loops, UI flows, gameplay iteration, bug fixing, polishing, and release preparation.',
      tech: ['Unity', 'C#', 'Android', 'uGUI', 'Meta-game'],
      tone: 'violet',
      link: 'https://play.google.com/store/apps/details?id=com.gladiators.school',
      store: 'Google Play',
      moreStores: [{ store: 'RuStore', link: 'https://www.rustore.ru/catalog/app/com.gladiators.school' }],
      image: '/gladiator-school-showcase.png',
      imageAlt: 'Gladiator School — gameplay',
      note: 'Major update coming soon. App Store release to follow.',
      video: {
        src: '/gladiator-school-gameplay.mp4',
        poster: '/gladiator-school-gameplay-poster.jpg',
        caption: 'RuStore may be unavailable in your region — here is the trailer.',
      },
    },
    {
      n: '03',
      title: 'Imperial Arx',
      subtitle: 'Naval Combat & Strategy',
      role: 'Senior / Lead Unity Developer',
      platforms: 'Android · iOS',
      desc: 'Mobile strategy / RTS built around naval combat: ship AI, targeting and shooting, city health, and enemy behavior at production scale.',
      contribution:
        'Led seven Unity developers and built the ship AI — movement, routes, collision avoidance, formations, damage-based behavior and line-of-fire checks — alongside core combat, shop, UI, localization and Mirror client-server features. Improved performance from ~20 to 55 FPS and cut build size from ~300 MB to 100 MB.',
      tech: ['Unity', 'C#', 'Ship AI', 'URP', 'Addressables', 'Mirror'],
      tone: 'blue',
      link: 'https://play.google.com/store/apps/details?id=com.warvargames.imperialarx',
      store: 'Google Play',
      image: '/imperial-arx-showcase.png',
      imageAlt: 'Imperial Arx — gameplay',
      note: 'Currently available in the Philippines only.',
      video: IMPERIAL_VIDEO,
      screenshots: IMPERIAL_SCREENS,
      caseStudy: {
        label: 'Case study',
        title: 'Balancing technical complexity and gameplay',
        body: [
          ['One of the most valuable experiences in my career was working on Imperial Arx, a naval combat game developed for Warvar Games.'],
          ['The client funded two teams working on the same concept in parallel: our team at APPFOX and an independent indie studio.'],
          ['The other team focused heavily on achieving realistic physics, including complex ballistic calculations, projectile trajectories and ship movement simulations.'],
          ['My approach was different. I believed our primary goal was not to build a highly accurate physics simulator, but to deliver a fully functional game with engaging combat mechanics.'],
          ['I started by identifying the core systems required to create a complete gameplay experience: ship controls, movement and navigation, combat mechanics, AI, user interfaces and performance optimization.'],
          ['My priority was to establish a complete and playable core gameplay loop, introducing additional technical complexity only where it genuinely improved the player experience.'],
          ['This approach helped us avoid spending excessive development time on unnecessary technical details and allowed us to make consistent progress across the entire game rather than focusing too heavily on individual mechanics.'],
          ['This experience reinforced one of my core development principles: solve the gameplay problem first, then choose the simplest technical solution that effectively supports it.'],
        ],
      },
    },
    {
      n: '04',
      title: 'Mystique Fusion',
      subtitle: 'Fantasy Idle Clicker · Free-to-play',
      role: 'Senior Unity Developer',
      platforms: 'iOS · Android',
      desc: 'Fantasy idle clicker where players earn resources, collect and upgrade heroes, and build teams to take on dungeons and raids.',
      contribution:
        'Led the Unity Addressables integration for scalable asset management and content delivery. Designed and built onboarding and tutorial flows, player progression and leveling, hero gacha and the in-game mailbox. Implemented pixel-accurate adaptive mobile UI that keeps visual fidelity and usability across screen resolutions and aspect ratios.',
      tech: ['Unity', 'C#', 'iOS', 'Android', 'Addressables', 'Gacha', 'Adaptive UI'],
      tone: 'violet',
      link: MYSTIQUE_APP_STORE,
      store: 'App Store',
      moreStores: [{ store: 'Google Play', link: MYSTIQUE_GOOGLE_PLAY }],
      image: '/mystique-fusion-showcase.png',
      imageAlt: 'Mystique Fusion — gameplay',
      note: '',
      video: MYSTIQUE_VIDEO,
      screenshots: [MYSTIQUE_SCREENS],
    },
    {
      n: '05',
      title: 'Alien Apocalypse',
      subtitle: 'Survival',
      role: 'Senior Unity Developer',
      platforms: 'iOS',
      desc: 'Mobile survival title in live operation, with player-facing gameplay systems and ongoing production support.',
      contribution:
        'Gameplay features, UI, performance optimization, legacy refactoring, bug fixing, release stability, and production support.',
      tech: ['Unity', 'C#', 'iOS', 'LiveOps', 'Optimization'],
      tone: 'amber',
      link: 'https://apps.apple.com/us/app/alien-apocalypse-survival/id6739420672',
      store: 'App Store',
      image: '/alien-apocalypse-showcase.png',
      imageAlt: 'Alien Apocalypse — gameplay',
      note: '',
      video: ALIEN_VIDEO,
      screenshots: [ALIEN_SCREENS],
    },
  ],
  jobs: [
    {
      company: 'APPFOX',
      date: '07/2025 — Present',
      role: 'Lead Unity Developer',
      text: [
        {
          project: 'Commercial First-Person 3D Tactical Simulator · NDA project',
          text: [
            'Sole Unity developer responsible for the end-to-end technical development of a complex commercial real-time 3D simulator.',
            'Designed approximately 30 modular C# systems, integrated five reusable UPM packages and implemented around 1,450 automated EditMode tests.',
            'Developed physics-based simulations, spatial algorithms, interactive systems, configurable scenarios and custom Unity Editor tools. Established AI-assisted engineering workflows to accelerate development while maintaining software quality and reliability.',
            'Completed the planned development phase in 3.5 months against an initial seven-month estimate.',
            'The main engineering challenge was ensuring reliable interaction between complex systems while maintaining scalability, real-time performance and a maintainable software architecture.',
            'Project-specific details are withheld due to a non-disclosure agreement.',
          ],
        },
        {
          project: 'Imperial Arx / Coastal Defense',
          text: 'Technical lead on a mobile strategy / RTS: led seven Unity developers, reviewed and corrected code, clarified specifications, estimated work and coordinated with 3D artists, game design, QA and production. Implemented core gameplay, shop, targeting and shooting, city health, enemy behavior, UI, localization and Mirror client-server features, and built ship AI for movement, routes, collision avoidance, formations, damage-based behavior and line-of-fire checks. Improved performance from ~20 to 55 FPS and cut build size from ~300 to 100 MB through Addressables restructuring, compression and content cleanup, then handed code and technical documentation to Warvar Games and provided three months of consultation to onboard its team.',
        },
        {
          project: 'Gladiator School',
          text: 'One of two Senior Unity Developers shipping new mechanics and UI alongside meta, retention and progression features, gameplay iteration, polish, release preparation and cross-project Unity code reviews.',
        },
      ],
    },
    {
      company: 'SKYSCOREGAMES',
      date: '05/2026 — 10/2026',
      role: 'Senior Unity Developer · Part-time / Project-based',
      text: [
        'Sole Unity developer of The Demon Wants to Marry the Princess or Lose Her at Poker, taking the PC game from scratch to Steam Playtest in six months of part-time development. Designed the Unity/C# architecture and implemented core gameplay — poker mechanics, narrative and character/card systems — alongside a castle-management meta-game with idle progression and resource generation. Owned technical planning, debugging, refactoring, optimization, preparation of the Playtest build, and handover of the codebase to another developer.',
      ],
    },
    {
      company: 'Mystique Fusion – Idle Clicker',
      date: '01/2025 — 07/2025',
      role: 'Senior Unity Developer · Unity/C# · Mobile free-to-play',
      text: [
        'A fantasy idle clicker where players earn resources, collect and upgrade heroes, and build teams to take on dungeons and raids.',
        {
          project: 'Asset management and content delivery',
          text: 'Led the integration of Unity Addressables to support scalable asset management and efficient content delivery.',
        },
        {
          project: 'Gameplay and progression',
          text: 'Designed and built the onboarding and tutorial flows, player progression and leveling systems, hero gacha mechanics, and the in-game mailbox.',
        },
        {
          project: 'Adaptive mobile UI',
          text: 'Implemented pixel-accurate layouts that preserve visual fidelity and usability across different screen resolutions and aspect ratios.',
        },
      ],
    },
    {
      company: 'SOFTINTERMOB LLC',
      date: '09/2024 — 12/2024',
      role: 'Senior Unity Developer',
      text: [
        'Gameplay and production functionality, legacy refactoring, LiveOps, Battle Pass, daily rewards, promo codes, in-game offers, monetization, bug fixing, and release stability.',
      ],
    },
    {
      company: 'FREELANCE',
      date: '01/2021 — 09/2024',
      role: 'Unity Developer · Project-based',
      text: [
        'Gameplay features, UI, client-side functionality, prototyping, bug fixing, and delivery support.',
      ],
    },
    {
      company: 'INTEGRO LLC / BIZAPPS',
      date: '05/2012 — 09/2024',
      role: 'Business Analyst / Frontend Web Developer',
      text: [
        '12+ years in software development, B2B integrations, analytics, frontend development, and collaboration with international distributed teams.',
      ],
    },
  ],
};

export const ru: Content = {
  lang: 'ru',
  meta: {
    title: 'Александр Бояринцев — Senior Unity Developer',
    description:
      'Портфолио Александра Бояринцева — Senior Unity Developer: 5+ лет коммерческой разработки игр на Unity и 14+ лет в IT.',
    ogDescription:
      'Геймплей для мобильных платформ и PC, оптимизация, AI-системы и доведение проектов до релиза.',
  },
  nav: {
    about: 'Обо мне',
    work: 'Игры',
    experience: 'Опыт',
    cta: 'Обсудить проект',
    ctaAria: 'Написать Александру в Telegram',
  },
  hero: {
    eyebrow: 'Senior Unity Developer · Мобильные и PC-игры',
    first: 'Александр',
    last: 'Бояринцев',
    copy: '14+ лет в IT, 5+ из них — коммерческая разработка игр на Unity для мобильных платформ и PC: от архитектуры геймплея до оптимизированных релизных сборок.',
    link: '↓   Игры и проекты',
  },
  about: {
    label: '01 / Обо мне',
    heading: ['ОТ ПРОТОТИПА', 'ДО', 'ПРОДАКШЕНА.'],
    copy: 'Senior Unity Developer, делаю игры для мобильных платформ и PC — геймплейные и AI-системы, мета и прогрессия, клиент-серверные механики, оптимизация производительности.',
    note: 'Профилирую CPU, GPU, память и рендеринг; веду фичи от технического планирования через реализацию и оптимизацию до релиза.',
  },
  work: {
    label: '02 / Игры и проекты',
    heading: 'Игры и проекты',
    sub: 'Вышедшие мобильные проекты и PC-игра в Steam Playtest.',
    contribution: 'Мой вклад',
    view: 'Сайт игры',
    video: 'Геймплей-видео',
    screenshots: 'Скриншоты',
  },
  experience: {
    label: '03 / Опыт',
    heading: ['Готов к полному', 'циклу производства.'],
    languages: [
      ['Английский — C2 / Proficient · ', ['EF SET ↗', EF_SET_CERT_RU]],
      ['Немецкий — B2 / Upper-Intermediate'],
      ['Русский — родной'],
    ],
    educationLabel: 'Образование',
    education: [
      {
        school: 'Таврический национальный университет им. В. И. Вернадского, Симферополь',
        degree: 'Бакалавр, иностранный язык и литература, 2007–2011',
      },
      {
        school: 'Севастопольский национальный технический университет, Севастополь',
        degree: 'Обучение по направлению «Автоматика и вычислительная техника», 2003–2007 · без диплома',
      },
    ],
  },
  contact: {
    label: '04 / Контакты',
    lead: 'Нужно сделать игру?',
    headingTop: 'Сделаем так,',
    headingEm: 'чтобы в неё играли.',
    links: CONTACT_LINKS,
    role: 'Senior Unity Developer',
    backToTop: 'Наверх ↑',
  },
  skills: [
    'Unity', 'C#', 'Android', 'iOS', 'PC', 'WebGL', 'IL2CPP', 'Геймплейные системы', 'uGUI',
    'Адаптивный UI', 'ООП', 'SOLID', 'GoF', 'MVC / MVVM', 'Dependency Injection', 'Zenject',
    'VContainer', 'UniRx', 'UniTask', 'R3', 'MessagePipe', 'Прогрессия', 'LiveOps', 'Мета-системы',
    'Поведение AI', 'Прототипирование', 'Рефакторинг легаси', 'Addressables',
    'ScriptableObjects', 'Unity Test Framework', 'NUnit', 'DOTween', 'Spine', 'URP', 'Unity Profiler', 'Memory Profiler',
    'Frame Debugger', 'Оптимизация CPU / GPU', 'Burst', 'Firebase', 'AppsFlyer', 'AppMetrica', 'AdMob', 'Реклама / IAP', 'TeamCity',
    'Mirror', 'Git', 'GitHub', 'GitLab', 'Bitbucket', 'Claude Code', 'Codex',
    'MCP (Serena, Unity, Figma, Blender)',
  ],
  projects: [
    {
      n: '01',
      title: 'The Demon Wants to Marry the Princess or Lose Her at Poker',
      subtitle: 'Нарративный покер и мета-слой замка',
      role: 'Единственный Unity-разработчик',
      platforms: 'PC · Steam',
      desc: 'PC-игра, в которой покер соединён с нарративным геймплеем поверх мета-слоя управления замком с idle-прогрессией.',
      contribution:
        'Единственный Unity-разработчик на всём проекте: архитектура на Unity/C#, покерные и карточно-персонажные системы, мета замка с idle-прогрессией и генерацией ресурсов, отзывчивый UI под PC, отладка, рефакторинг, оптимизация, сборка для Steam Playtest и передача кодовой базы.',
      tech: ['Unity', 'C#', 'PC', 'Steam', 'Архитектура', 'Idle-мета'],
      tone: 'crimson',
      link: 'https://store.steampowered.com/app/5240940/',
      store: 'Steam',
      image: '/demon-poker-showcase.jpg',
      imageAlt: 'The Demon Wants to Marry the Princess or Lose Her at Poker — геймплей',
      note: 'С нуля до Steam Playtest за шесть месяцев part-time · 1000+ вишлистов за первую неделю',
      video: {
        src: '/demon-poker-gameplay.mp4',
        poster: '/demon-poker-gameplay-poster.jpg',
      },
      caseStudy: {
        label: 'Разбор',
        title: 'Три концепта, в продакшен ушёл один',
        body: [
          ['Один из моих последних проектов — нарративная PC-игра с покерными механиками The Demon Wants to Marry the Princess or Lose Her at Poker.'],
          ['Инвестор профинансировал три независимые команды, каждая разрабатывала свой концепт на основе покера.'],
          [
            'Одна команда делала покерный рогалик ',
            ['Seven Sins Poker', SEVEN_SINS],
            ', другая — ',
            ['Cardsharp Cats: Magic Card Game', CARDSHARP],
            ', а наша работала над нарративным покером, где карточный геймплей соединялся с историей, персонажами и дополнительными игровыми системами.',
          ],
          ['Я был единственным Unity-разработчиком в команде, поэтому вся техническая реализация проекта была на мне: архитектура, основные геймплейные механики, интеграция систем, UI и подготовка играбельной сборки.'],
          ['В ходе разработки я занимался не только технической стороной, но и тем, как все системы работают вместе, создавая цельный и вовлекающий игровой опыт.'],
          ['Мы делали прототип для проверки концепта, поэтому было важно правильно расставить приоритеты и в первую очередь взяться за механики, сильнее всего влияющие на геймплей и впечатления игрока.'],
          ['После публичного плейтеста всех трёх концептов наш проект получил больше всего положительных отзывов от игроков. Инвестор решил продолжить разработку нашей игры и закрыть два других проекта.'],
          ['Для меня это было важным результатом, потому что мы сделали не просто технически работающий прототип. Мы сделали продукт, который доказал свою привлекательность для игроков и был выбран для дальнейшей разработки.'],
          ['После успешного тестирования и подтверждения концепции я завершил свою часть разработки и передал проект для следующего этапа производства.'],
          ['Я также передал необходимую техническую информацию об архитектуре и реализованных системах, чтобы другой разработчик мог продолжить работу над проектом.'],
          ['Таким образом, я прошёл с проектом весь путь — от первоначальной разработки и публичного плейтеста до валидации концепта и передачи в дальнейшее производство.'],
          ['Главным достижением для меня стало то, что из трёх конкурирующих концептов именно наша игра была выбрана для дальнейшей разработки.'],
          ['Этот опыт укрепил мою убеждённость: успешная разработка игр — это не только технически крепкие решения. Это ещё и понимание продукта целиком, правильная расстановка приоритетов и фокус на том, что реально создаёт ценность для игроков.'],
        ],
      },
    },
    {
      n: '02',
      title: 'Gladiator School',
      subtitle: 'PvP-бои и тактика',
      role: 'Senior Unity Developer',
      platforms: 'Android',
      desc: 'Мобильная RPG / стратегия, построенная вокруг долгосрочного вовлечения, прогрессии и тактических боёв.',
      contribution:
        'Геймплейные и мета-механики, системы удержания, циклы прогрессии игрока, UI-флоу, итерации геймплея, исправление багов, полировка и подготовка релиза.',
      tech: ['Unity', 'C#', 'Android', 'uGUI', 'Мета-геймплей'],
      tone: 'violet',
      link: 'https://play.google.com/store/apps/details?id=com.gladiators.school&hl=ru',
      store: 'Google Play',
      moreStores: [{ store: 'RuStore', link: 'https://www.rustore.ru/catalog/app/com.gladiators.school' }],
      image: '/gladiator-school-showcase.png',
      imageAlt: 'Gladiator School — геймплей',
      note: 'Скоро крупное обновление. Затем релиз в App Store.',
      video: {
        src: '/gladiator-school-gameplay.mp4',
        poster: '/gladiator-school-gameplay-poster.jpg',
        caption: 'RuStore может быть недоступен в вашем регионе — вот трейлер игры.',
      },
    },
    {
      n: '03',
      title: 'Imperial Arx',
      subtitle: 'Морские бои и стратегия',
      role: 'Senior / Lead Unity Developer',
      platforms: 'Android · iOS',
      desc: 'Мобильная стратегия / RTS вокруг морских боёв: AI кораблей, таргетинг и стрельба, здоровье города и поведение противника в продакшен-масштабе.',
      contribution:
        'Руководил семью Unity-разработчиками и построил AI кораблей — движение, маршруты, уклонение от столкновений, построения, поведение в зависимости от урона и проверки линии огня — вместе с основным боем, магазином, UI, локализацией и клиент-серверными механиками на Mirror. Поднял производительность с ~20 до 55 FPS и сократил размер сборки с ~300 МБ до 100 МБ.',
      tech: ['Unity', 'C#', 'AI кораблей', 'URP', 'Addressables', 'Mirror'],
      tone: 'blue',
      link: 'https://play.google.com/store/apps/details?id=com.warvargames.imperialarx',
      store: 'Google Play',
      image: '/imperial-arx-showcase.png',
      imageAlt: 'Imperial Arx — геймплей',
      note: 'Сейчас доступна только на Филиппинах.',
      video: IMPERIAL_VIDEO,
      screenshots: IMPERIAL_SCREENS,
      caseStudy: {
        label: 'Разбор',
        title: 'Баланс технической сложности и геймплея',
        body: [
          ['Один из самых ценных опытов в моей карьере — работа над Imperial Arx, игрой про морские бои, которую мы делали для Warvar Games.'],
          ['Заказчик профинансировал две команды, работавшие над одним концептом параллельно: нашу команду в APPFOX и независимую инди-студию.'],
          ['Другая команда сделала серьёзную ставку на реалистичную физику — сложные баллистические расчёты, траектории снарядов и симуляцию движения кораблей.'],
          ['Мой подход был другим. Я считал, что наша основная цель — не построить точный физический симулятор, а выпустить полноценно работающую игру с интересными боевыми механиками.'],
          ['Я начал с того, что определил ключевые системы, без которых не получится цельного игрового опыта: управление кораблём, движение и навигация, боевые механики, AI, интерфейсы и оптимизация производительности.'],
          ['Приоритетом было собрать полный и играбельный основной геймплейный цикл, добавляя техническую сложность только там, где она действительно улучшает опыт игрока.'],
          ['Такой подход помог не потратить лишнее время разработки на ненужные технические детали и позволил равномерно продвигаться по всей игре, а не закапываться в отдельные механики.'],
          ['Этот опыт закрепил один из моих основных принципов в разработке: сначала решить геймплейную задачу, а затем выбрать самое простое техническое решение, которое её эффективно поддерживает.'],
        ],
      },
    },
    {
      n: '04',
      title: 'Mystique Fusion',
      subtitle: 'Фэнтези idle-кликер · Free-to-play',
      role: 'Senior Unity Developer',
      platforms: 'iOS · Android',
      desc: 'Фэнтезийный idle-кликер: игрок добывает ресурсы, собирает и прокачивает героев и собирает команды для походов в подземелья и рейды.',
      contribution:
        'Руководил внедрением Unity Addressables для масштабируемого управления ассетами и доставки контента. Спроектировал и реализовал онбординг и туториалы, прогрессию и уровни игрока, гачу героев и внутриигровую почту. Сделал адаптивный мобильный UI с точностью до пикселя, сохраняющий визуальное качество и удобство на разных разрешениях и соотношениях сторон.',
      tech: ['Unity', 'C#', 'iOS', 'Android', 'Addressables', 'Гача', 'Адаптивный UI'],
      tone: 'violet',
      link: MYSTIQUE_APP_STORE,
      store: 'App Store',
      moreStores: [{ store: 'Google Play', link: `${MYSTIQUE_GOOGLE_PLAY}&hl=ru` }],
      image: '/mystique-fusion-showcase.png',
      imageAlt: 'Mystique Fusion — геймплей',
      note: '',
      video: MYSTIQUE_VIDEO,
      screenshots: [MYSTIQUE_SCREENS],
    },
    {
      n: '05',
      title: 'Alien Apocalypse',
      subtitle: 'Выживание',
      role: 'Senior Unity Developer',
      platforms: 'iOS',
      desc: 'Мобильная игра про выживание на живой эксплуатации: пользовательские геймплейные системы и постоянная продакшен-поддержка.',
      contribution:
        'Геймплейные фичи, UI, оптимизация производительности, рефакторинг легаси, исправление багов, стабильность релизов и продакшен-поддержка.',
      tech: ['Unity', 'C#', 'iOS', 'LiveOps', 'Оптимизация'],
      tone: 'amber',
      link: 'https://apps.apple.com/us/app/alien-apocalypse-survival/id6739420672',
      store: 'App Store',
      image: '/alien-apocalypse-showcase.png',
      imageAlt: 'Alien Apocalypse — геймплей',
      note: '',
      video: ALIEN_VIDEO,
      screenshots: [ALIEN_SCREENS],
    },
  ],
  jobs: [
    {
      company: 'APPFOX',
      date: '07/2025 — настоящее время',
      role: 'Lead Unity Developer',
      text: [
        {
          project: 'Коммерческий 3D-тактический симулятор от первого лица · проект под NDA',
          text: [
            'Единственный Unity-разработчик, отвечавший за всю техническую разработку сложного коммерческого 3D-симулятора реального времени — от начала до конца.',
            'Спроектировал около 30 модульных систем на C#, интегрировал пять переиспользуемых UPM-пакетов и написал около 1450 автоматических EditMode-тестов.',
            'Разработал физические симуляции, пространственные алгоритмы, интерактивные системы, настраиваемые сценарии и собственные инструменты для Unity Editor. Выстроил инженерные процессы с применением ИИ, чтобы ускорить разработку без потери качества и надёжности кода.',
            'Завершил запланированный этап разработки за 3,5 месяца при исходной оценке в семь месяцев.',
            'Главная инженерная задача — обеспечить надёжное взаимодействие сложных систем, сохранив масштабируемость, производительность в реальном времени и поддерживаемую архитектуру.',
            'Подробности проекта не раскрываются по соглашению о неразглашении.',
          ],
        },
        {
          project: 'Imperial Arx / Coastal Defense',
          text: 'Технический лид на мобильной стратегии / RTS: руководил семью Unity-разработчиками, проводил ревью и правку кода, уточнял спецификации, оценивал задачи и координировался с 3D-артистами, геймдизайном, QA и продакшеном. Реализовал основной геймплей, магазин, таргетинг и стрельбу, здоровье города, поведение противника, UI, локализацию и клиент-серверные механики на Mirror, а также построил AI кораблей: движение, маршруты, уклонение от столкновений, построения, поведение в зависимости от урона и проверки линии огня. Поднял производительность с ~20 до 55 FPS и сократил размер сборки с ~300 до 100 МБ за счёт реструктуризации Addressables, сжатия и чистки контента, после чего передал код и техническую документацию Warvar Games и три месяца консультировал их новую команду.',
        },
        {
          project: 'Gladiator School',
          text: 'Один из двух Senior Unity Developer: новые механики и UI, мета, удержание и прогрессия, итерации геймплея, полировка, подготовка релиза и кросс-проектные ревью Unity-кода.',
        },
      ],
    },
    {
      company: 'SKYSCOREGAMES',
      date: '05/2026 — 10/2026',
      role: 'Senior Unity Developer · Part-time / проектная занятость',
      text: [
        'Единственный Unity-разработчик игры The Demon Wants to Marry the Princess or Lose Her at Poker: довёл PC-проект с нуля до Steam Playtest за шесть месяцев part-time. Спроектировал архитектуру на Unity/C# и реализовал основной геймплей — покерные механики, нарративные и карточно-персонажные системы — вместе с мета-игрой управления замком, idle-прогрессией и генерацией ресурсов. Вёл техническое планирование, отладку, рефакторинг, оптимизацию, подготовку сборки для плейтеста и передачу кодовой базы другому разработчику.',
      ],
    },
    {
      company: 'Mystique Fusion – Idle Clicker',
      date: '01/2025 — 07/2025',
      role: 'Senior Unity Developer · Unity/C# · Мобильный free-to-play',
      text: [
        'Фэнтезийный idle-кликер: игрок добывает ресурсы, собирает и прокачивает героев и собирает команды для походов в подземелья и рейды.',
        {
          project: 'Управление ассетами и доставка контента',
          text: 'Руководил внедрением Unity Addressables для масштабируемого управления ассетами и эффективной доставки контента.',
        },
        {
          project: 'Геймплей и прогрессия',
          text: 'Спроектировал и реализовал онбординг и туториалы, системы прогрессии и уровней игрока, гача-механику героев и внутриигровую почту.',
        },
        {
          project: 'Адаптивный мобильный UI',
          text: 'Сделал раскладки с точностью до пикселя, сохраняющие визуальное качество и удобство на разных разрешениях и соотношениях сторон экрана.',
        },
      ],
    },
    {
      company: 'SOFTINTERMOB LLC',
      date: '09/2024 — 12/2024',
      role: 'Senior Unity Developer',
      text: [
        'Геймплейная и продакшен-функциональность, рефакторинг легаси, LiveOps, Battle Pass, ежедневные награды, промокоды, внутриигровые офферы, монетизация, исправление багов и стабильность релизов.',
      ],
    },
    {
      company: 'FREELANCE',
      date: '01/2021 — 09/2024',
      role: 'Unity Developer · Проектная занятость',
      text: [
        'Геймплейные фичи, UI, клиентская функциональность, прототипирование, исправление багов и поддержка поставки.',
      ],
    },
    {
      company: 'INTEGRO LLC / BIZAPPS',
      date: '05/2012 — 09/2024',
      role: 'Бизнес-аналитик / Frontend-разработчик',
      text: [
        '12+ лет в разработке ПО, B2B-интеграциях, аналитике и фронтенд-разработке, в сотрудничестве с международными распределёнными командами.',
      ],
    },
  ],
};

export const de: Content = {
  lang: 'de',
  meta: {
    title: 'Aleksandr Boiarintsev — Senior Unity Developer',
    description:
      'Portfolio von Aleksandr Boiarintsev — Senior Unity Developer mit über 5 Jahren kommerzieller Spieleentwicklung in Unity und über 14 Jahren in der IT.',
    ogDescription:
      'Gameplay-Entwicklung für Mobile und PC, Optimierung, KI-Systeme und Umsetzung bis zum Release.',
  },
  nav: {
    about: 'Über mich',
    work: 'Spiele',
    experience: 'Erfahrung',
    cta: 'Projekt besprechen',
    ctaAria: 'Aleksandr auf Telegram schreiben',
  },
  hero: {
    eyebrow: 'Senior Unity Developer · Mobile- & PC-Spiele',
    first: 'Aleksandr',
    last: 'Boiarintsev',
    copy: 'Über 14 Jahre in der IT, davon über 5 in der kommerziellen Unity-Spieleentwicklung für Mobile und PC — von der Gameplay-Architektur bis zu optimierten, veröffentlichten Builds.',
    link: '↓   Spiele & Projekte',
  },
  about: {
    label: '01 / Über mich',
    heading: ['VOM PROTOTYP', 'BIS ZUR', 'PRODUKTION.'],
    copy: 'Senior Unity Developer für Mobile- und PC-Spiele — Gameplay- und KI-Systeme, Meta und Progression, Client-Server-Features und Performance-Optimierung.',
    note: 'Profiliert CPU, GPU, Speicher und Rendering und begleitet Features von der technischen Planung über Umsetzung und Optimierung bis zum Release.',
  },
  work: {
    label: '02 / Spiele & Projekte',
    heading: 'Spiele & Projekte',
    sub: 'Veröffentlichte Mobile-Titel und ein PC-Spiel im Steam Playtest.',
    contribution: 'Mein Beitrag',
    view: 'Website des Spiels',
    video: 'Gameplay-Video',
    screenshots: 'Screenshots',
  },
  experience: {
    label: '03 / Erfahrung',
    heading: ['Bereit für den', 'gesamten Produktionszyklus.'],
    languages: [
      ['Englisch — C2 / Proficient · ', ['EF SET ↗', EF_SET_CERT_DE]],
      ['Deutsch — B2 / Upper-Intermediate'],
      ['Russisch — Muttersprache'],
    ],
    educationLabel: 'Ausbildung',
    education: [
      {
        school: 'Taurische Nationale W.-I.-Wernadski-Universität, Simferopol',
        degree: 'Bachelor in Fremdsprache und Literatur, 2007–2011',
      },
      {
        school: 'Nationale Technische Universität Sewastopol, Sewastopol',
        degree: 'Studium Automatisierung und Computertechnik, 2003–2007 · ohne Abschluss',
      },
    ],
  },
  contact: {
    label: '04 / Kontakt',
    lead: 'Sie planen ein Spiel?',
    headingTop: 'Machen wir es',
    headingEm: 'richtig gut.',
    links: CONTACT_LINKS,
    role: 'Senior Unity Developer',
    backToTop: 'Nach oben ↑',
  },
  skills: [
    'Unity', 'C#', 'Android', 'iOS', 'PC', 'WebGL', 'IL2CPP', 'Gameplay-Systeme', 'uGUI',
    'Adaptive UI', 'OOP', 'SOLID', 'GoF', 'MVC / MVVM', 'Dependency Injection', 'Zenject',
    'VContainer', 'UniRx', 'UniTask', 'R3', 'MessagePipe', 'Progression', 'LiveOps', 'Meta-Systeme',
    'KI-Verhalten', 'Prototyping', 'Legacy-Refactoring', 'Addressables', 'ScriptableObjects', 'Unity Test Framework', 'NUnit',
    'DOTween', 'Spine', 'URP', 'Unity Profiler', 'Memory Profiler', 'Frame Debugger',
    'CPU- / GPU-Optimierung', 'Burst', 'Firebase', 'AppsFlyer', 'AppMetrica', 'AdMob', 'Ads / IAP', 'TeamCity', 'Mirror', 'Git', 'GitHub',
    'GitLab', 'Bitbucket', 'Claude Code', 'Codex',
    'MCP (Serena, Unity, Figma, Blender)',
  ],
  projects: [
    {
      n: '01',
      title: 'The Demon Wants to Marry the Princess or Lose Her at Poker',
      subtitle: 'Narratives Poker & Schloss-Meta',
      role: 'Einziger Unity-Entwickler',
      platforms: 'PC · Steam',
      desc: 'PC-Spiel, das Poker mit narrativem Gameplay verbindet — auf einer Meta-Ebene mit Schlossverwaltung und Idle-Progression.',
      contribution:
        'Einziger Unity-Entwickler im gesamten Projekt: Unity/C#-Architektur, Poker- sowie Charakter- und Kartensysteme, Schloss-Meta mit Idle-Progression und Ressourcengenerierung, responsive PC-UI-Flows, Debugging, Refactoring, Optimierung, der Build für den Steam Playtest und die Übergabe der Codebasis.',
      tech: ['Unity', 'C#', 'PC', 'Steam', 'Architektur', 'Idle-Meta'],
      tone: 'crimson',
      link: 'https://store.steampowered.com/app/5240940/',
      store: 'Steam',
      image: '/demon-poker-showcase.jpg',
      imageAlt: 'The Demon Wants to Marry the Princess or Lose Her at Poker — Gameplay',
      note: 'Von null bis zum Steam Playtest in sechs Monaten Teilzeit · über 1.000 Wishlists in der ersten Woche',
      video: {
        src: '/demon-poker-gameplay.mp4',
        poster: '/demon-poker-gameplay-poster.jpg',
      },
      caseStudy: {
        label: 'Fallstudie',
        title: 'Drei Konzepte, eines ging in Produktion',
        body: [
          ['Eines meiner jüngsten Projekte war ein narratives PC-Spiel mit Poker-Mechaniken: The Demon Wants to Marry the Princess or Lose Her at Poker.'],
          ['Der Investor finanzierte drei unabhängige Teams, die jeweils ein eigenes Konzept rund um Poker entwickelten.'],
          [
            'Ein Team baute einen Poker-Roguelike, ',
            ['Seven Sins Poker', SEVEN_SINS],
            ', ein anderes entwickelte ',
            ['Cardsharp Cats: Magic Card Game', CARDSHARP],
            ', und unser Team arbeitete an einem narrativen Pokerspiel, das Kartengameplay mit Story, Charakteren und weiteren Spielsystemen verband.',
          ],
          ['Ich war der einzige Unity-Entwickler im Team, die gesamte technische Umsetzung lag also bei mir: Architektur, Kern-Gameplay-Mechaniken, Systemintegration, UI und die Vorbereitung eines spielbaren Builds.'],
          ['Dabei ging es mir nicht nur um die Technik, sondern auch darum, wie alle Systeme zusammenwirken und ein stimmiges, fesselndes Spielerlebnis ergeben.'],
          ['Da wir einen Prototyp zur Validierung des Konzepts bauten, kam es auf die richtigen Prioritäten an — zuerst die Mechaniken mit dem größten Einfluss auf das Gameplay.'],
          ['Nach öffentlichen Playtests aller drei Konzepte erhielt unser Projekt das meiste positive Feedback der Spieler. Der Investor entschied, unser Spiel weiterzuentwickeln und die beiden anderen Projekte einzustellen.'],
          ['Das war mir wichtig, denn wir hatten nicht nur einen technisch funktionierenden Prototyp gebaut, sondern ein Produkt, das bei Spielern ankam und für die Weiterentwicklung ausgewählt wurde.'],
          ['Nach erfolgreichen Playtests und der Validierung des Konzepts schloss ich meinen Teil der Entwicklung ab und übergab das Projekt an die nächste Produktionsphase.'],
          ['Außerdem übergab ich die nötigen technischen Informationen zur Architektur und zu den umgesetzten Systemen, damit ein anderer Entwickler die Arbeit fortsetzen konnte.'],
          ['So war ich am gesamten Prozess beteiligt — von der ersten Entwicklung und den öffentlichen Playtests bis zur Validierung des Konzepts und der Übergabe an die weitere Produktion.'],
          ['Der größte Erfolg war für mich, dass von drei konkurrierenden Konzepten genau unseres für die Weiterentwicklung ausgewählt wurde.'],
          ['Diese Erfahrung hat mich darin bestärkt, dass erfolgreiche Spieleentwicklung nicht nur technisch solide Lösungen braucht. Genauso wichtig ist es, das Produkt als Ganzes zu verstehen, die richtigen Prioritäten zu setzen und sich auf das zu konzentrieren, was für Spieler echten Wert schafft.'],
        ],
      },
    },
    {
      n: '02',
      title: 'Gladiator School',
      subtitle: 'PvP-Kämpfe & Taktik',
      role: 'Senior Unity Developer',
      platforms: 'Android',
      desc: 'Mobiles RPG / Strategiespiel mit Fokus auf langfristige Bindung, Progression und taktische Kämpfe.',
      contribution:
        'Gameplay- und Meta-Mechaniken, Retention-Systeme, Progressionsschleifen, UI-Flows, Gameplay-Iterationen, Bugfixing, Feinschliff und Release-Vorbereitung.',
      tech: ['Unity', 'C#', 'Android', 'uGUI', 'Meta-Game'],
      tone: 'violet',
      link: 'https://play.google.com/store/apps/details?id=com.gladiators.school&hl=de',
      store: 'Google Play',
      moreStores: [{ store: 'RuStore', link: 'https://www.rustore.ru/catalog/app/com.gladiators.school' }],
      image: '/gladiator-school-showcase.png',
      imageAlt: 'Gladiator School — Gameplay',
      note: 'Großes Update in Kürze. Anschließend Release im App Store.',
      video: {
        src: '/gladiator-school-gameplay.mp4',
        poster: '/gladiator-school-gameplay-poster.jpg',
        caption: 'RuStore ist in Ihrer Region eventuell nicht verfügbar — hier ist der Trailer.',
      },
    },
    {
      n: '03',
      title: 'Imperial Arx',
      subtitle: 'Seeschlachten & Strategie',
      role: 'Senior / Lead Unity Developer',
      platforms: 'Android · iOS',
      desc: 'Mobiles Strategie- / RTS-Spiel rund um Seeschlachten: Schiffs-KI, Zielerfassung und Beschuss, Stadtlebenspunkte und Gegnerverhalten im Produktionsmaßstab.',
      contribution:
        'Leitete sieben Unity-Entwickler und baute die Schiffs-KI — Bewegung, Routen, Kollisionsvermeidung, Formationen, schadensabhängiges Verhalten und Schusslinienprüfung — sowie Kernkampf, Shop, UI, Lokalisierung und Client-Server-Features mit Mirror. Steigerte die Performance von ~20 auf 55 FPS und verkleinerte den Build von ~300 MB auf 100 MB.',
      tech: ['Unity', 'C#', 'Schiffs-KI', 'URP', 'Addressables', 'Mirror'],
      tone: 'blue',
      link: 'https://play.google.com/store/apps/details?id=com.warvargames.imperialarx&hl=de',
      store: 'Google Play',
      image: '/imperial-arx-showcase.png',
      imageAlt: 'Imperial Arx — Gameplay',
      note: 'Derzeit nur auf den Philippinen verfügbar.',
      video: IMPERIAL_VIDEO,
      screenshots: IMPERIAL_SCREENS,
      caseStudy: {
        label: 'Fallstudie',
        title: 'Technische Komplexität und Gameplay in Balance',
        body: [
          ['Eine der wertvollsten Erfahrungen meiner Laufbahn war die Arbeit an Imperial Arx, einem Seeschlacht-Spiel, das wir für Warvar Games entwickelt haben.'],
          ['Der Auftraggeber finanzierte zwei Teams, die parallel am selben Konzept arbeiteten: unser Team bei APPFOX und ein unabhängiges Indie-Studio.'],
          ['Das andere Team setzte stark auf realistische Physik, mit komplexen ballistischen Berechnungen, Geschossbahnen und simulierter Schiffsbewegung.'],
          ['Mein Ansatz war ein anderer. Unser Hauptziel war aus meiner Sicht nicht ein hochpräziser Physiksimulator, sondern ein voll funktionsfähiges Spiel mit packenden Kampfmechaniken.'],
          ['Zuerst bestimmte ich die Kernsysteme, ohne die kein vollständiges Spielerlebnis entsteht: Schiffssteuerung, Bewegung und Navigation, Kampfmechaniken, KI, Benutzeroberflächen und Performance-Optimierung.'],
          ['Priorität hatte ein vollständiger, spielbarer Kern-Gameplay-Loop. Zusätzliche technische Komplexität kam nur dort hinzu, wo sie das Spielerlebnis wirklich verbesserte.'],
          ['So vermieden wir, zu viel Entwicklungszeit in unnötige technische Details zu stecken, und kamen im ganzen Spiel gleichmäßig voran, statt uns in einzelnen Mechaniken zu verlieren.'],
          ['Diese Erfahrung hat einen meiner wichtigsten Grundsätze gefestigt: zuerst das Gameplay-Problem lösen und dann die einfachste technische Lösung wählen, die es wirksam unterstützt.'],
        ],
      },
    },
    {
      n: '04',
      title: 'Mystique Fusion',
      subtitle: 'Fantasy-Idle-Clicker · Free-to-play',
      role: 'Senior Unity Developer',
      platforms: 'iOS · Android',
      desc: 'Fantasy-Idle-Clicker: Spieler erwirtschaften Ressourcen, sammeln und verbessern Helden und stellen Teams für Dungeons und Raids zusammen.',
      contribution:
        'Leitete die Integration von Unity Addressables für skalierbares Asset-Management und Content-Auslieferung. Konzipierte und baute Onboarding- und Tutorial-Flows, Spielerprogression und Level-System, Helden-Gacha und das In-Game-Postfach. Setzte ein pixelgenaues adaptives Mobile-UI um, das Optik und Bedienbarkeit über verschiedene Auflösungen und Seitenverhältnisse hinweg erhält.',
      tech: ['Unity', 'C#', 'iOS', 'Android', 'Addressables', 'Gacha', 'Adaptive UI'],
      tone: 'violet',
      link: MYSTIQUE_APP_STORE,
      store: 'App Store',
      moreStores: [{ store: 'Google Play', link: `${MYSTIQUE_GOOGLE_PLAY}&hl=de` }],
      image: '/mystique-fusion-showcase.png',
      imageAlt: 'Mystique Fusion — Gameplay',
      note: '',
      video: MYSTIQUE_VIDEO,
      screenshots: [MYSTIQUE_SCREENS],
    },
    {
      n: '05',
      title: 'Alien Apocalypse',
      subtitle: 'Survival',
      role: 'Senior Unity Developer',
      platforms: 'iOS',
      desc: 'Mobiles Survival-Spiel im Live-Betrieb, mit spielerseitigen Gameplay-Systemen und laufendem Produktionssupport.',
      contribution:
        'Gameplay-Features, UI, Performance-Optimierung, Legacy-Refactoring, Bugfixing, Release-Stabilität und Produktionssupport.',
      tech: ['Unity', 'C#', 'iOS', 'LiveOps', 'Optimierung'],
      tone: 'amber',
      link: 'https://apps.apple.com/de/app/alien-apocalypse-survival/id6739420672',
      store: 'App Store',
      image: '/alien-apocalypse-showcase.png',
      imageAlt: 'Alien Apocalypse — Gameplay',
      note: '',
      video: ALIEN_VIDEO,
      screenshots: [ALIEN_SCREENS],
    },
  ],
  jobs: [
    {
      company: 'APPFOX',
      date: '07/2025 — heute',
      role: 'Lead Unity Developer',
      text: [
        {
          project: 'Kommerzieller taktischer 3D-Simulator aus der Ego-Perspektive · NDA-Projekt',
          text: [
            'Einziger Unity-Entwickler, verantwortlich für die gesamte technische Entwicklung eines komplexen kommerziellen 3D-Echtzeitsimulators.',
            'Entwarf rund 30 modulare C#-Systeme, integrierte fünf wiederverwendbare UPM-Pakete und implementierte rund 1.450 automatisierte EditMode-Tests.',
            'Entwickelte physikbasierte Simulationen, räumliche Algorithmen, interaktive Systeme, konfigurierbare Szenarien und eigene Unity-Editor-Tools. Etablierte KI-gestützte Entwicklungsabläufe, um die Entwicklung zu beschleunigen und dabei Softwarequalität und Zuverlässigkeit zu sichern.',
            'Schloss die geplante Entwicklungsphase in 3,5 Monaten ab — bei einer ursprünglichen Schätzung von sieben Monaten.',
            'Die größte technische Herausforderung bestand darin, ein zuverlässiges Zusammenspiel komplexer Systeme zu gewährleisten und dabei Skalierbarkeit, Echtzeit-Performance und eine wartbare Softwarearchitektur zu erhalten.',
            'Projektspezifische Details werden aufgrund einer Geheimhaltungsvereinbarung nicht genannt.',
          ],
        },
        {
          project: 'Imperial Arx / Coastal Defense',
          text: 'Technischer Leiter eines mobilen Strategie- / RTS-Spiels: führte sieben Unity-Entwickler, prüfte und korrigierte Code, präzisierte Spezifikationen, schätzte Aufwände und stimmte mich mit 3D-Artists, Game Design, QA und Produktion ab. Setzte Kern-Gameplay, Shop, Zielerfassung und Beschuss, Stadtlebenspunkte, Gegnerverhalten, UI, Lokalisierung und Client-Server-Features mit Mirror um und baute die Schiffs-KI für Bewegung, Routen, Kollisionsvermeidung, Formationen, schadensabhängiges Verhalten und Schusslinienprüfung. Steigerte die Performance von ~20 auf 55 FPS und verkleinerte den Build von ~300 auf 100 MB durch Umstrukturierung der Addressables, Kompression und Bereinigung von Inhalten. Anschließend übergab ich Code und technische Dokumentation an Warvar Games und unterstützte deren Team drei Monate lang beratend beim Einstieg.',
        },
        {
          project: 'Gladiator School',
          text: 'Einer von zwei Senior Unity Developern: neue Mechaniken und UI sowie Meta-, Retention- und Progressionsfeatures, Gameplay-Iterationen, Feinschliff, Release-Vorbereitung und projektübergreifende Unity-Code-Reviews.',
        },
      ],
    },
    {
      company: 'SKYSCOREGAMES',
      date: '05/2026 — 10/2026',
      role: 'Senior Unity Developer · Teilzeit / projektbasiert',
      text: [
        'Einziger Unity-Entwickler von The Demon Wants to Marry the Princess or Lose Her at Poker: brachte das PC-Spiel in sechs Monaten Teilzeit von null bis zum Steam Playtest. Entwarf die Unity/C#-Architektur und setzte das Kern-Gameplay um — Poker-Mechaniken, narrative sowie Charakter- und Kartensysteme — zusammen mit einem Meta-Game zur Schlossverwaltung mit Idle-Progression und Ressourcengenerierung. Verantwortete technische Planung, Debugging, Refactoring, Optimierung, die Vorbereitung des Playtest-Builds und die Übergabe der Codebasis an einen anderen Entwickler.',
      ],
    },
    {
      company: 'Mystique Fusion – Idle Clicker',
      date: '01/2025 — 07/2025',
      role: 'Senior Unity Developer · Unity/C# · Mobile Free-to-play',
      text: [
        'Ein Fantasy-Idle-Clicker: Spieler erwirtschaften Ressourcen, sammeln und verbessern Helden und stellen Teams für Dungeons und Raids zusammen.',
        {
          project: 'Asset-Management und Content-Auslieferung',
          text: 'Leitete die Integration von Unity Addressables für skalierbares Asset-Management und effiziente Content-Auslieferung.',
        },
        {
          project: 'Gameplay und Progression',
          text: 'Konzipierte und baute Onboarding- und Tutorial-Flows, Progressions- und Level-Systeme, die Helden-Gacha-Mechanik und das In-Game-Postfach.',
        },
        {
          project: 'Adaptives Mobile-UI',
          text: 'Setzte pixelgenaue Layouts um, die Optik und Bedienbarkeit über verschiedene Bildschirmauflösungen und Seitenverhältnisse hinweg erhalten.',
        },
      ],
    },
    {
      company: 'SOFTINTERMOB LLC',
      date: '09/2024 — 12/2024',
      role: 'Senior Unity Developer',
      text: [
        'Gameplay- und Produktionsfunktionen, Legacy-Refactoring, LiveOps, Battle Pass, tägliche Belohnungen, Promo-Codes, In-Game-Angebote, Monetarisierung, Bugfixing und Release-Stabilität.',
      ],
    },
    {
      company: 'FREELANCE',
      date: '01/2021 — 09/2024',
      role: 'Unity Developer · projektbasiert',
      text: [
        'Gameplay-Features, UI, clientseitige Funktionen, Prototyping, Bugfixing und Unterstützung bei der Auslieferung.',
      ],
    },
    {
      company: 'INTEGRO LLC / BIZAPPS',
      date: '05/2012 — 09/2024',
      role: 'Business Analyst / Frontend-Webentwickler',
      text: [
        'Über 12 Jahre in Softwareentwicklung, B2B-Integrationen, Analytics und Frontend-Entwicklung, in Zusammenarbeit mit internationalen, verteilten Teams.',
      ],
    },
  ],
};
