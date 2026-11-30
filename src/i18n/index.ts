import { site } from '../config';

export const locales = ['en', 'it', 'pt'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'en';

export interface Project {
  readonly name: string;
  readonly href: string;
  readonly detail: string;
}

export interface Copy {
  readonly meta: {
    readonly title: string;
    readonly description: string;
    readonly language: Locale;
    readonly siteUrl: string;
    readonly openGraphImage: string;
  };
  readonly ui: { readonly themeToggleLabel: string; readonly languageLabel: string };
  readonly profile: {
    readonly image: string;
    readonly imageAlt: string;
    readonly name: string;
    readonly tagline: string;
    readonly location: string;
    readonly availability: string;
  };
  readonly work: {
    readonly label: string;
    readonly githubLabel: string;
    readonly allHref: string;
    readonly projects: readonly Project[];
  };
  readonly about: { readonly label: string; readonly text: string };
  readonly contact: {
    readonly label: string;
    readonly email: string;
    readonly copyLabel: string;
    readonly copiedLabel: string;
  };
  readonly social: {
    readonly label: string;
    readonly links: readonly { readonly label: string; readonly href: string; readonly icon: 'x' | 'linkedin' }[];
  };
  readonly ilovesarah: {
    readonly title: string;
    readonly description: string;
    readonly heartLabel: string;
    readonly credit: string;
    readonly back: string;
  };
}

const projects = site.work.projects;

export const copyByLocale: Record<Locale, Copy> = {
  en: {
    meta: { ...site.meta, language: 'en' },
    ui: { ...site.ui, languageLabel: 'Language' },
    profile: site.profile,
    work: site.work,
    about: site.about,
    contact: site.contact,
    social: site.social,
    ilovesarah: {
      title: 'Sarah',
      description: 'An ocean sunset and a little heart, just for you.',
      heartLabel: 'I love you',
      credit: 'Ocean Sunset ASCII art by ASCII Magic',
      back: 'Back to site',
    },
  },
  it: {
    meta: {
      title: site.meta.title,
      description: 'Costruisco web app e automazioni che le persone usano davvero.',
      language: 'it',
      siteUrl: site.meta.siteUrl,
      openGraphImage: site.meta.openGraphImage,
    },
    ui: { themeToggleLabel: 'Cambia tema colori', languageLabel: 'Lingua' },
    profile: {
      image: site.profile.image,
      imageAlt: 'Ritratto di Luiz Miranda',
      name: site.profile.name,
      tagline: 'costruisco web app e automazioni che le persone usano davvero',
      location: 'Fano, Italia',
      availability: 'Disponibile per lavoro part-time',
    },
    work: {
      label: 'Progetti',
      githubLabel: 'Guarda i miei progetti',
      allHref: site.work.allHref,
      projects: [
        { name: projects[0].name, href: projects[0].href, detail: 'Una pagina per tutti i link che condividi, con statistiche su cosa viene aperto.' },
        { name: projects[1].name, href: projects[1].href, detail: 'Il tuo gruppo WhatsApp con economia, giochi e regole proprie.' },
        { name: projects[2].name, href: projects[2].href, detail: 'La tua dock, come vuoi. App, finestre e widget su macOS, Windows e Linux. Open source.' },
      ],
    },
    about: {
      label: 'Su di me',
      text: "Sono Luiz, un aspirante sviluppatore che costruisce cose sul web. Il mio stack attuale include Typescript & Go, di solito lavoro con applicazioni web o automazioni (WhatsApp & Telegram), ma ho anche alcuni progetti fuori da questo con l'aiuto dell'IA.",
    },
    contact: { label: 'Lavoriamo insieme', email: site.contact.email, copyLabel: 'Copia email', copiedLabel: 'Copiato' },
    social: { label: 'Connettiamoci', links: site.social.links },
    ilovesarah: {
      title: 'Sarah',
      description: 'Un tramonto sull’oceano e un piccolo cuore, solo per te.',
      heartLabel: 'Ti amo',
      credit: 'Ocean Sunset ASCII art by ASCII Magic',
      back: 'Torna al sito',
    },
  },
  pt: {
    meta: {
      title: site.meta.title,
      description: 'Construo web apps e automações que as pessoas usam de verdade.',
      language: 'pt',
      siteUrl: site.meta.siteUrl,
      openGraphImage: site.meta.openGraphImage,
    },
    ui: { themeToggleLabel: 'Alternar tema de cores', languageLabel: 'Idioma' },
    profile: {
      image: site.profile.image,
      imageAlt: 'Retrato de Luiz Miranda',
      name: site.profile.name,
      tagline: 'construo web apps e automações que as pessoas usam de verdade',
      location: 'Fano, Itália',
      availability: 'Disponível para trabalho part-time',
    },
    work: {
      label: 'Projetos',
      githubLabel: 'Veja os meus projetos',
      allHref: site.work.allHref,
      projects: [
        { name: projects[0].name, href: projects[0].href, detail: 'Uma página para todos os links que partilhas, com estatísticas do que as pessoas abrem.' },
        { name: projects[1].name, href: projects[1].href, detail: 'O teu grupo de WhatsApp com economia, jogos e regras próprias.' },
        { name: projects[2].name, href: projects[2].href, detail: 'O teu dock, à tua maneira. Apps, janelas e widgets no macOS, Windows e Linux. Open source.' },
      ],
    },
    about: {
      label: 'Sobre mim',
      text: 'Sou o Luiz, um developer em formação que constrói coisas para a web. A minha stack atual inclui Typescript & Go, normalmente trabalho com aplicações web ou automações (WhatsApp & Telegram), mas também tenho alguns projetos fora disso com ajuda de IA.',
    },
    contact: { label: 'Trabalha comigo', email: site.contact.email, copyLabel: 'Copiar email', copiedLabel: 'Copiado' },
    social: { label: 'Vamos conectar', links: site.social.links },
    ilovesarah: {
      title: 'Sarah',
      description: 'Um pôr do sol sobre o oceano e um pequeno coração, só para ti.',
      heartLabel: 'Amo-te',
      credit: 'Ocean Sunset ASCII art by ASCII Magic',
      back: 'Voltar ao site',
    },
  },
};

export function isLocale(value: string | undefined): value is Locale {
  return typeof value === 'string' && (locales as readonly string[]).includes(value);
}

export function getCopy(lang: string | undefined): Copy {
  return isLocale(lang) ? copyByLocale[lang] : copyByLocale[defaultLocale];
}

export function getLocale(lang: string | undefined): Locale {
  return isLocale(lang) ? lang : defaultLocale;
}

export function localePath(lang: Locale, path = '/'): string {
  const normalized = path === '/' ? '' : path.startsWith('/') ? path : `/${path}`;
  return `/${lang}${normalized}/`.replace(/\/{2,}/g, '/');
}
