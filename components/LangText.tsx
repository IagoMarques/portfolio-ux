'use client';

import { useLang } from '@/lib/i18n';

// Usados dentro dos .mdx: o conteúdo só aparece quando o idioma ativo é o do bloco
export function En({ children }: { children: React.ReactNode }) {
  return useLang().lang === 'en' ? <>{children}</> : null;
}

export function Pt({ children }: { children: React.ReactNode }) {
  return useLang().lang === 'pt' ? <>{children}</> : null;
}
