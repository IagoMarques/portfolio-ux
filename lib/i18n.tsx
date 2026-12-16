'use client';

import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { site } from './site';

export type Lang = 'en' | 'pt';
const STORAGE_KEY = 'lang';

// Textos da interface nos dois idiomas. Textos pessoais (hero, disponibilidade) vêm de lib/site.ts.
export const dict = {
  en: {
    work: 'Work',
    about: 'About',
    featuredWork: 'Featured work',
    getInTouch: 'Get in touch',
    howIWork: 'How I work',
    experience: 'Experience',
    reachMe: 'Reach me at',
    copied: 'COPIED',
    copyEmail: 'Copy email address',
    year: 'Year',
    client: 'Client',
    services: 'Services',
    moreDetails: 'Looking for more details?',
    readCase: 'Read case study',
    nextProject: 'Next project',
    letsCreate: "Let's create something special",
    role: 'Role',
    howItWorks: 'How it works',
    alsoInProject: 'Also in this project',
    result: 'Result',
    problem: 'Problem',
    solution: 'Solution',
    platforms: 'Platforms',
    scope: 'Scope',
    team: 'Team',
    timeline: 'Timeline',
    domain: 'Domain',
    outcomes: 'Outcomes',
    keyDecisions: 'Key decisions',
    chose: 'Chose',
    rejected: 'Rejected',
    why: 'Why',
    reflection: 'Reflection',
    downloadPdf: 'Download case study (PDF)',
    confidential:
      'Client details are withheld. Screens are reconstructions with fictional data; the real files are available in an interview.',
    switchLang: 'Mudar para português',
    available: site.available.en,
  },
  pt: {
    work: 'Trabalhos',
    about: 'Sobre',
    featuredWork: 'Trabalhos em destaque',
    getInTouch: 'Vamos conversar',
    howIWork: 'Como eu trabalho',
    experience: 'Experiência',
    reachMe: 'Fale comigo em',
    copied: 'COPIADO',
    copyEmail: 'Copiar endereço de e-mail',
    year: 'Ano',
    client: 'Cliente',
    services: 'Serviços',
    moreDetails: 'Quer mais detalhes?',
    readCase: 'Ler estudo de caso',
    nextProject: 'Próximo projeto',
    letsCreate: 'Vamos criar algo especial',
    role: 'Papel',
    howItWorks: 'Como funciona',
    alsoInProject: 'Também neste projeto',
    result: 'Resultado',
    problem: 'Problema',
    solution: 'Solução',
    platforms: 'Plataformas',
    scope: 'Escopo',
    team: 'Equipe',
    timeline: 'Período',
    domain: 'Domínio',
    outcomes: 'Resultados',
    keyDecisions: 'Decisões-chave',
    chose: 'Escolhi',
    rejected: 'Descartei',
    why: 'Por quê',
    reflection: 'Reflexão',
    downloadPdf: 'Baixar o case (PDF)',
    confidential:
      'Detalhes do cliente omitidos. As telas são reconstruções com dados fictícios; os arquivos reais podem ser mostrados numa entrevista.',
    switchLang: 'Switch to English',
    available: site.available.pt,
  },
} as const;

export type DictKey = keyof (typeof dict)['en'];

type Ctx = { lang: Lang; setLang: (l: Lang) => void; t: (k: DictKey) => string };
const LangContext = createContext<Ctx>({ lang: 'pt', setLang: () => {}, t: (k) => dict.pt[k] });

export function LangProvider({ children }: { children: React.ReactNode }) {
  // Começa em inglês (igual ao HTML do servidor) e aplica a preferência salva depois de montar
  const [lang, setLangState] = useState<Lang>('pt');

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'en' || saved === 'pt') {
        setLangState(saved);
      } else {
        // Sem escolha salva: segue o idioma do aparelho; português quando não for nem pt nem en
        const prefs = navigator.languages?.length ? navigator.languages : [navigator.language];
        const first = prefs.map((l) => l.toLowerCase()).find((l) => l.startsWith('pt') || l.startsWith('en'));
        setLangState(first?.startsWith('en') ? 'en' : 'pt');
      }
    } catch {
      /* storage indisponível */
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
  }, [lang]);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    try {
      localStorage.setItem(STORAGE_KEY, l);
    } catch {
      /* storage indisponível */
    }
  }, []);

  const t = useCallback((k: DictKey) => dict[lang][k], [lang]);

  return <LangContext.Provider value={{ lang, setLang, t }}>{children}</LangContext.Provider>;
}

export function useLang() {
  return useContext(LangContext);
}

// Para usar texto traduzido dentro de Server Components: <T k="featuredWork" />
export function T({ k }: { k: DictKey }) {
  return <>{useLang().t(k)}</>;
}
