'use client';

import { useLang } from '@/lib/i18n';
import type { Bi } from '@/lib/work';

// Mostra um texto bilíngue do conteúdo dos cases no idioma ativo
export function L({ v }: { v?: Bi }) {
  const { lang } = useLang();
  if (v == null) return null;
  return <>{typeof v === 'string' ? v : v[lang] ?? v.en}</>;
}
