/** All visible copy, links, theme colors, and entrance timing live here. */
export const site = {
  meta: {
    title: 'Luiz Miranda',
    description: 'I build web apps and automations people actually use.',
    language: 'en',
    siteUrl: 'https://www.luiz.ink',
    openGraphImage: '/og-image.png',
  },
  theme: {
    default: 'dark',
    light: {
      background: '#faf9f7',
      foreground: '#1b1b1b',
      muted: '#66666a',
      soft: '#858589',
      border: '#e5e3e0',
    },
    dark: {
      background: '#0b0b0b',
      foreground: '#e9e9e9',
      muted: '#929292',
      soft: '#777777',
      border: '#303030',
    },
  },
  motion: {
    entranceDurationMs: 520,
    entranceDistancePx: 12,
    projectStaggerMs: 55,
  },
  ui: {
    themeToggleLabel: 'Toggle color theme',
  },
  profile: {
    image: '/avatar.webp',
    imageAlt: 'Portrait of Luiz Miranda',
    name: 'Luiz Miranda',
    tagline: 'i build web apps and automations people actually use',
    location: 'Fano, Italy',
    availability: 'Available for part-time work',
  },
  work: {
    label: 'Projects',
    githubLabel: 'Check out my projects',
    allHref: 'https://github.com/atluixx?tab=repositories',
    projects: [
      {
        name: 'WSIO',
        href: 'https://wsio.lol?ref=portfolio',
        detail: 'One page for every link you share, with click stats on what people open.',
      },
      {
        name: 'Nine',
        href: 'https://ninezinho.site',
        detail: 'Your WhatsApp group with its own economy, games and rules.',
      },
      {
        name: 'Pier Dock',
        href: 'https://pier-dock.vercel.app',
        detail: 'Your dock, your way. Apps, windows and widgets on macOS, Windows and Linux. Open source.',
      },
    ],
  },
  about: {
    label: 'About me',
    text: "I'm Luiz, an aspiring developer building stuff in the web. My current stack includes Typescript & Go, I usually work with web applications or automations (WhatsApp & Telegram), but I also have some projects outside that with some AI help.",
  },
  contact: {
    label: 'Work with me',
    email: 'contact@luiz.ink',
    copyLabel: 'Copy email',
    copiedLabel: 'Copied',
  },
  social: {
    label: "Let's connect",
    links: [
      { label: 'X (Twitter)', href: 'https://x.com/atluixx', icon: 'x' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/miranda-luiz', icon: 'linkedin' },
    ],
  },
} as const;
