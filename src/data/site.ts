export interface ProfileData {
  handle: string;
  realName: string;
  tagline: string;
  role: string;
  org: string;
  location: string;
  coordinates: string;
  motto: string;
  avatar: string;
  xUrl: string;
  githubUrl: string;
  onionDaoUrl: string;
  stats: { label: string; value: string }[];
}

export interface ProjectSpec {
  label: string;
  value: string;
}

export interface ProjectLink {
  label: string;
  href: string;
  primary?: boolean;
}

export interface FeaturedProject {
  id: string;
  sheetCode: string;
  category: string;
  year: string;
  title: string;
  subtitle: string;
  role: string;
  summary: string;
  highlights: string[];
  specs: ProjectSpec[];
  tags: string[];
  links: ProjectLink[];
  media: {
    type: 'video' | 'gallery';
    videoSrc?: string;
    posterSrc?: string;
    aspectRatio?: string;
    caption: string;
    sourceTweetUrl?: string;
    images?: { src: string; alt: string; label: string }[];
  };
}

export interface MediaReelItem {
  id: string;
  sheetCode: string;
  title: string;
  subtitle: string;
  date: string;
  type: 'video' | 'photo';
  src: string;
  poster?: string;
  aspect: 'landscape' | 'square' | 'portrait';
  tweetUrl: string;
  author: string;
  metrics: string;
}

export interface SignalTweet {
  id: string;
  date: string;
  category: 'hardware' | 'ai-devrel' | 'community' | 'incentives';
  text: string;
  url: string;
  metrics: {
    likes: number;
    views: string;
    retweets?: number;
  };
  mediaThumb?: string;
}

export interface SideProject {
  id: string;
  code: string;
  title: string;
  category: string;
  description: string;
  highlights: string[];
  tags: string[];
  repoUrl: string;
  illustration: 'risk-legacy' | 'runeschool' | 'futarchy' | 'foundry-skill';
}

export interface InterestDomain {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  keywords: string[];
  illustration: 'fpv-drone' | 'game-design' | 'incentives' | 'tabletop';
}

export interface ExperienceEntry {
  id: string;
  code: string;
  role: string;
  org: string;
  period: string;
  duration?: string;
  location: string;
  current?: boolean;
  summary: string;
  tags: string[];
}

export const PROFILE: ProfileData = {
  handle: 'spacemandev',
  realName: 'Dev Bharel',
  tagline: 'decentralized incentives, autonomous peers, hackathons, game design',
  role: 'Developer Relations Engineer — AI',
  org: 'Solana Foundation',
  location: 'Chicago, IL',
  coordinates: '41.8781° N, 87.6298° W',
  motto: 'esto mutatio',
  avatar: '/media/avatar.jpg',
  xUrl: 'https://x.com/spacemandev',
  githubUrl: 'https://github.com/spacemandev-git',
  onionDaoUrl: 'https://oniondao.dev',
  stats: [
    { label: 'ROLE', value: 'SOLANA AI DEVREL' },
    { label: 'COMMUNITY', value: 'ONION DAO · CHI' },
  ],
};

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: 'solana-devrel',
    sheetCode: 'SH-01 // SOLANA',
    category: 'SOLANA FOUNDATION · AI DEVREL',
    year: '2026',
    title: 'Solana Foundation — AI Developer Relations',
    subtitle: 'Agentic developer tooling, ecosystem hackathons & Breakpoint hardware activations',
    role: 'Developer Relations Engineer — AI',
    summary:
      'Leading AI DevRel at Solana Foundation — helping builders ship autonomous agents, x402 payments, and MCP workflows on Solana, plus flagship conference activations like the Breakpoint 2026 Tech Badge.',
    highlights: [
      'Shipping AI & agentic dev tooling (Solana MCP, RuneSchool agent arenas, x402 payment quests)',
      'Built Solana OS (ESP32-C5 / Lua 5.5 / ESP-NOW) for the Breakpoint 2026 badge & conference MMO',
    ],
    specs: [
      { label: 'FOCUS', value: 'AI Agents & DevRel' },
      { label: 'ACTIVATION', value: 'Breakpoint Tech Badge' },
      { label: 'RUNTIME', value: 'Solana OS · Lua 5.5' },
      { label: 'EVENTS', value: 'Breakpoint · SF · HTN' },
    ],
    tags: ['Solana Foundation', 'AI DevRel', 'Agentic Tooling', 'Breakpoint Badge', 'Solana OS'],
    links: [
      { label: 'solana.com/breakpoint/badge', href: 'https://solana.com/breakpoint/badge', primary: true },
      { label: 'solana-foundation/solana-os', href: 'https://github.com/solana-foundation/solana-os' },
    ],
    media: {
      type: 'video',
      videoSrc: '/media/bp-badge-explainer.mp4#t=1',
      posterSrc: '/media/bp-badge-explainer-poster.jpg',
      aspectRatio: '16 / 9',
      caption: 'Breakpoint 2026 Tech Badge activation with @solana_devs (77K+ views)',
      sourceTweetUrl: 'https://x.com/solana_devs/status/2115501124811636740',
    },
  },
  {
    id: 'oniondao',
    sheetCode: 'SH-02 // CHI-2026',
    category: 'CHICAGO FRONTIER TECH COMMUNITY',
    year: '2025–2026',
    title: 'Onion DAO',
    subtitle: 'Month-long Chicago frontier-tech festival, Null City residency & community hardware',
    role: 'Onion Architect · Lead Organizer',
    summary:
      'Founded and organized Onion DAO in downtown Chicago to upskill builders across Hardware, AI, Cybersecurity, and Blockchain — from 400+ visitors in 2025 to the month-long Onion DAO × Null City 2026 festival.',
    highlights: [
      '4 themed build weeks: Hardware, AI, Cybersecurity & Blockchain with Sparkfests, FPV drone racing & robot wars',
      'Co-built the open-source ESP32-S3 OnionDAO badge (ATECC608B, Sub-GHz RF & audio mods) for attendees',
    ],
    specs: [
      { label: 'FORMAT', value: '4-Week Chicago Pop-Up' },
      { label: 'REACH', value: '400+ Builders · 800+ Apps' },
      { label: 'TRACKS', value: 'HW · AI · Sec · Solana' },
      { label: 'BADGE', value: 'ESP32-S3 · Sub-GHz RF' },
    ],
    tags: ['Chicago IRL', 'Null City', 'Community', 'KiCad 9', 'ESP32-S3'],
    links: [
      { label: 'oniondao.dev', href: 'https://oniondao.dev', primary: true },
      { label: 'oniondao-badge', href: 'https://github.com/OnionDAO-git/oniondao-badge' },
      { label: '@oniondao_', href: 'https://x.com/oniondao_' },
    ],
    media: {
      type: 'video',
      videoSrc: '/media/onion-recap-2026.mp4',
      posterSrc: '/media/onion-recap-2026-poster.jpg',
      aspectRatio: '16 / 9',
      caption: 'Onion DAO overview — a month of hardware, AI, cybersecurity & Solana building in Chicago',
      sourceTweetUrl: 'https://x.com/oniondao_/status/2084210459713114234',
    },
  },
  {
    id: 'defcon-badge',
    sheetCode: 'SH-03 // DC34',
    category: 'HARDWARE ACTIVATION · DEF CON 34',
    year: '2026',
    title: 'Solana DEF CON 34 Badge',
    subtitle: 'Hardware-wallet conference badge, Lua 5.4 runtime & browser companion',
    role: 'Creator & Maintainer (Cryptocurrency Village)',
    summary:
      'Open-source ESP32-S3 badge for DEF CON 34 pairing an NXP SE050C2 secure element (on-chip Ed25519 Solana ID) with a browser WASM emulator, Web Serial flasher, and Web BLE bridge.',
    highlights: [
      'On-chip Ed25519 Solana identity via NXP SE050C2 + physical UART/Native-USB switch',
      'Push Lua 5.4 apps directly from GitHub to any badge via solanadefcon.com',
    ],
    specs: [
      { label: 'MCU', value: 'ESP32-S3 N16R8' },
      { label: 'SECURE CHIP', value: 'NXP SE050C2' },
      { label: 'DISPLAY', value: '2.8" ILI9341 TFT' },
      { label: 'COMPANION', value: 'WASM · WebBLE · Serial' },
    ],
    tags: ['DEF CON 34', 'NXP SE050C2', 'Lua 5.4', 'Web Serial', 'Web BLE'],
    links: [
      { label: 'solanadefcon.com', href: 'https://solanadefcon.com', primary: true },
      { label: 'solana-defcon-badge-26', href: 'https://github.com/spacemandev-git/solana-defcon-badge-26' },
    ],
    media: {
      type: 'gallery',
      caption: 'DEF CON 34 PCB renders and live floor shots',
      sourceTweetUrl: 'https://x.com/spacemandev/status/2086227474854375918',
      images: [
        {
          src: '/media/defcon-board-front.webp',
          alt: 'Solana DEF CON 34 Badge PCB front layout',
          label: 'PCB FRONT · REV LCD',
        },
        {
          src: '/media/defcon-board-back.webp',
          alt: 'Solana DEF CON 34 Badge PCB back layout',
          label: 'PCB BACK · SE050C2 + USB',
        },
        {
          src: '/media/defcon-lights-1.jpg',
          alt: 'Solana DEF CON badge glowing on the conference floor',
          label: 'DEF CON 34 · LIVE FLOOR',
        },
      ],
    },
  },
];

export const MEDIA_REEL: MediaReelItem[] = [
  {
    id: 'bp-hype',
    sheetCode: 'VID-01',
    title: 'Did you get your badge yet?',
    subtitle: 'Breakpoint 2026 badge teaser — 80K+ views on @solana_devs',
    date: 'NOV 2026',
    type: 'video',
    src: '/media/bp-badge-hype.mp4',
    poster: '/media/bp-badge-hype-poster.jpg',
    aspect: 'square',
    tweetUrl: 'https://x.com/solana_devs/status/2121588005085323560',
    author: '@solana_devs',
    metrics: '761 likes · 80.8K views',
  },
  {
    id: 'bp-opening',
    sheetCode: 'VID-02',
    title: 'Tech Badges Open at Breakpoint',
    subtitle: 'Live footage from the Solana DevRel booth right after opening ceremonies',
    date: 'NOV 2026',
    type: 'video',
    src: '/media/bp-badge-opening.mp4',
    poster: '/media/bp-badge-opening-poster.jpg',
    aspect: 'portrait',
    tweetUrl: 'https://x.com/spacemandev/status/2122267870037995809',
    author: '@spacemandev',
    metrics: '73 likes · 2.5K views',
  },
  {
    id: 'onion-badge-demo',
    sheetCode: 'VID-03',
    title: 'Onion DAO Hardware Badge Demo',
    subtitle: 'ESP32-S3 badge walkthrough — secure element, Sub-GHz RF & audio mods',
    date: 'JUN 2026',
    type: 'video',
    src: '/media/onion-badge-demo.mp4',
    poster: '/media/onion-badge-demo-poster.jpg',
    aspect: 'landscape',
    tweetUrl: 'https://x.com/oniondao_/status/2066551411152707639',
    author: '@oniondao_',
    metrics: '48 likes · 8.8K views',
  },
  {
    id: 'onion-balloon',
    sheetCode: 'VID-04',
    title: 'Badge-Controlled RC Balloon',
    subtitle: 'Community member hacking the OnionDAO badge to pilot bumper balloons',
    date: 'JUN 2026',
    type: 'video',
    src: '/media/onion-balloon-badge.mp4',
    poster: '/media/onion-balloon-badge-poster.jpg',
    aspect: 'portrait',
    tweetUrl: 'https://x.com/oniondao_/status/2063045714100269239',
    author: '@oniondao_',
    metrics: '13 likes · 871 views',
  },
  {
    id: 'intel-kits',
    sheetCode: 'IMG-05',
    title: 'Solana Hardware Kits @ Intelligence Summit',
    subtitle: 'Handing out programmable ESP32 hardware kits to builders in London',
    date: 'NOV 2026',
    type: 'photo',
    src: '/media/bp-hardware-kits.jpg',
    aspect: 'landscape',
    tweetUrl: 'https://x.com/spacemandev/status/2121201354710671814',
    author: '@spacemandev',
    metrics: '165 likes · 4.8K views',
  },
  {
    id: 'onion-pcb',
    sheetCode: 'IMG-06',
    title: 'OnionDAO ESP32-S3 Hardware Assembly',
    subtitle: 'Secure element, sub-GHz module, speaker/mic — built with @flagmonkez',
    date: 'MAY 2026',
    type: 'photo',
    src: '/media/onion-badge-photo-1.jpg',
    aspect: 'landscape',
    tweetUrl: 'https://x.com/oniondao_/status/2058250556834009395',
    author: '@oniondao_',
    metrics: '32 likes · 8.1K views',
  },
];

export const SIGNAL_TWEETS: SignalTweet[] = [
  {
    id: '2036539704846266833',
    date: '2026-03-24',
    category: 'ai-devrel',
    text: 'I’m excited to announce I started at @SolanaFndn as new Developer Relations Engineer, specifically focusing on AI. How the role is transforming in the age of AI and why Solana is the best place to build agentic applications that make use of blockchains.',
    url: 'https://x.com/spacemandev/status/2036539704846266833',
    metrics: { likes: 334, views: '24.6K', retweets: 29 },
  },
  {
    id: '2085636930197188721',
    date: '2026-08-07',
    category: 'hardware',
    text: 'if you’re not writing #defcon badge software at 1 am before the conference starts, are you even living the life? come grab @solana badges from the Cryptocurrency Village tomorrow if you’re at Defcon. I cooked up some magic for you ;)',
    url: 'https://x.com/spacemandev/status/2085636930197188721',
    metrics: { likes: 44, views: '82.5K', retweets: 4 },
  },
  {
    id: '2115503842339295472',
    date: '2026-10-28',
    category: 'hardware',
    text: 'I have sooooo much in store for you this breakpoint ;) Sync with other badges to collect your breakpoint yearbook · Build and share apps · Go on quests and collect Hitchhikers Guide to Solana packs · Win prizes!',
    url: 'https://x.com/spacemandev/status/2115503842339295472',
    metrics: { likes: 89, views: '5.3K' },
  },
  {
    id: '2082293129881784496',
    date: '2026-07-29',
    category: 'ai-devrel',
    text: 'Not enough people know about the Solana MCP server and that’s probably one of the most underrated pieces of dev tooling in the ecosystem right now. i’ve been using it on my own projects and it’s a huge boost because it indexes tons of best in class code repos and docs.',
    url: 'https://x.com/spacemandev/status/2082293129881784496',
    metrics: { likes: 91, views: '5.2K', retweets: 19 },
  },
  {
    id: '2094609799543738762',
    date: '2026-09-01',
    category: 'incentives',
    text: 'Want to send your AI Agents to School in RuneScape? Spend the day designing and building agent harnesses, then run them in AI vs. AI, AI vs. human, and mixed scenarios. Test economic scenarios, deception, world models, all against other people’s agents in real time!',
    url: 'https://x.com/spacemandev/status/2094609799543738762',
    metrics: { likes: 37, views: '16.8K', retweets: 5 },
    mediaThumb: '/media/runeschool-poster.jpg',
  },
  {
    id: '2128812019293798739',
    date: '2026-12-04',
    category: 'incentives',
    text: 'In terms of AI projects on Solana, my two favorite ones right now are @LyberAI and @openappsxyz as I think permissionless routing and sovereign AI agents are some of the most aligned solana x ai narratives out there.',
    url: 'https://x.com/spacemandev/status/2128812019293798739',
    metrics: { likes: 47, views: '3.4K', retweets: 8 },
  },
];

export const SIDE_PROJECTS: SideProject[] = [
  {
    id: 'fvtt-risklegacy-v5',
    code: 'LAB-01 // FOUNDRY VTT v14',
    title: 'Risk Legacy for Foundry VTT',
    category: 'Board Games · TTRPGs · AI Agents',
    description:
      'Rules-enforced online Risk Legacy campaign for Foundry VTT v14 with persistent map scars, evolving factions, sealed packets, and dual AI bots.',
    highlights: [
      'Original & Advanced boards with persistent cities, scars & Fallout Zones',
      'Tactical Jev Bots + LLM bots with 10 personalities & cross-war grudges',
    ],
    tags: ['Foundry VTT v14', 'JavaScript', 'LLM Bots', 'Playwright'],
    repoUrl: 'https://github.com/spacemandev-git/fvtt-risklegacy-v5',
    illustration: 'risk-legacy',
  },
  {
    id: 'runeschool-harness',
    code: 'LAB-02 // AGENT ARENA',
    title: 'RuneSchool Agent Harness',
    category: 'Autonomous Peers · Simulation',
    description:
      'Bun runtime & terminal cockpit for running LLM agents in persistent multiplayer worlds to test economics, deception, and cooperation.',
    highlights: [
      'MCP + WebSocket adapters with SQLite memory & reflex loops',
    ],
    tags: ['TypeScript', 'Bun', 'MCP', 'Multi-Agent'],
    repoUrl: 'https://github.com/spacemandev-git/runeschool-harness',
    illustration: 'runeschool',
  },
  {
    id: 'futarchy-games',
    code: 'LAB-03 // MECHANISM DESIGN',
    title: 'Stinky Onions & Futarchy Pool',
    category: 'Decentralized Incentives',
    description:
      'Futarchy simulation game with an LLM Game Master for OnionDAO, plus a Rust Solana program for pooling proposal capital.',
    highlights: [
      'Decision markets as coordination engines for real communities',
    ],
    tags: ['Rust', 'Solana', 'Futarchy', 'Mechanism Design'],
    repoUrl: 'https://github.com/spacemandev-git/stinky-onions',
    illustration: 'futarchy',
  },
  {
    id: 'fvtt-ecosystem',
    code: 'LAB-04 // TTRPG TOOLING',
    title: 'Foundry VTT Dev Skill & Decks',
    category: 'Tabletop RPGs · Dev Tools',
    description:
      'Agent skill for Foundry VTT v13/v14 (linter + headless Playwright harness), Standard Deck Format (SDF), and SWADE toolkits.',
    highlights: [
      'fvtt-v14-skill, fvtt-card-support (10★) & fvtt-tutorials (16★)',
    ],
    tags: ['Foundry VTT', 'SWADE', 'SDF', 'Agent Skills'],
    repoUrl: 'https://github.com/spacemandev-git/fvtt-v14-skill',
    illustration: 'foundry-skill',
  },
];

export const INTEREST_DOMAINS: InterestDomain[] = [
  {
    id: 'decentralized-incentives',
    code: 'CORE-01',
    title: 'Decentralized Incentives',
    subtitle: 'Mechanism design, futarchy & autonomous peers',
    description:
      'Incentive loops where humans, hardware, and sovereign AI agents coordinate without central gatekeepers — futarchy, x402 payments, and on-chain games.',
    keywords: ['Futarchy', 'x402 Payments', 'Sovereign Agents', 'On-Chain Games'],
    illustration: 'incentives',
  },
  {
    id: 'game-design',
    code: 'CORE-02',
    title: 'Game Design',
    subtitle: 'Rule systems & emergent dynamics',
    description:
      'Treating conferences, communities, and protocols like playable systems — asymmetric mechanics, live quests, and ECS worlds.',
    keywords: ['Emergent Play', 'Live-Ops Quests', 'ECS', 'Simulation'],
    illustration: 'game-design',
  },
  {
    id: 'tabletop-rpgs',
    code: 'CORE-03',
    title: 'Board Games & Tabletop RPGs',
    subtitle: 'Legacy campaigns & virtual tabletops',
    description:
      'Legacy board games, Savage Worlds, and Foundry VTT engineering — bringing tactile tabletop rituals online with personality-driven AI bots.',
    keywords: ['Risk Legacy', 'Foundry VTT', 'SWADE', 'Card Systems'],
    illustration: 'tabletop',
  },
  {
    id: 'fpv-drones',
    code: 'CORE-04',
    title: 'FPV Drones & Embedded Hardware',
    subtitle: 'RF links, flight telemetry & soldering',
    description:
      'Building and flying FPV quads, running drone racing at OnionDAO, and hacking custom PCBs and sub-GHz radios.',
    keywords: ['FPV Quads', 'RF Telemetry', 'KiCad PCBs', 'ESP32 / RISC-V'],
    illustration: 'fpv-drone',
  },
];

export const EXPERIENCE: ExperienceEntry[] = [
  {
    id: 'solana-foundation',
    code: 'LOG-05',
    role: 'Developer Relations Engineer — AI',
    org: 'Solana Foundation',
    period: 'Mar 2026 – Present',
    location: 'Chicago, IL · Remote',
    current: true,
    summary:
      'Leading AI developer relations, agentic application tooling, and programmable conference hardware initiatives (Solana OS, Breakpoint & DEF CON tech badges).',
    tags: ['Solana', 'AI Agents', 'Hardware Badges', 'DevRel'],
  },
  {
    id: 'onion-dao',
    code: 'LOG-04',
    role: 'Onion Architect & Lead Organizer',
    org: 'Onion DAO',
    period: '2025 – Present',
    location: 'Chicago, IL',
    current: true,
    summary:
      'Organizing Chicago’s month-long frontier-tech festival and Null City residency across hardware, AI, cybersecurity, and blockchain.',
    tags: ['Community', 'Frontier Tech', 'Hardware', 'Chicago IRL'],
  },
  {
    id: 'anagram',
    code: 'LOG-03',
    role: 'Technical Developer Relations',
    org: 'Anagram Ltd',
    period: 'Sep 2023 – May 2024',
    duration: '9 mos',
    location: 'Remote',
    summary:
      'Advancing crypto projects through technical dev rel advisory and engineering.',
    tags: ['Technical DevRel', 'Advisory', 'Crypto Engineering'],
  },
  {
    id: 'jump-crypto',
    code: 'LOG-02',
    role: 'Developer Advocate',
    org: 'Jump Crypto',
    period: 'Jan 2022 – Aug 2023',
    duration: '1 yr 8 mos',
    location: 'Chicago, IL',
    summary:
      'Onboarding new developers and projects to make use of advanced Web3 technologies like Wormhole to build a crosschain future.',
    tags: ['Wormhole', 'Crosschain', 'Web3 DevRel', 'SDKs'],
  },
  {
    id: 'globalid',
    code: 'LOG-01',
    role: 'Software Architect',
    org: 'GlobaliD',
    period: 'May 2020 – Dec 2021',
    duration: '1 yr 8 mos',
    location: 'Chicago, IL',
    summary:
      'Building a decentralized identity platform that allows data sharing without exposing PII.',
    tags: ['Decentralized Identity', 'Privacy', 'Architecture', 'DIDs'],
  },
];
