'use client';

import { useLang } from '@/lib/i18n';

export default function LangToggle() {
  const { lang, setLang, t } = useLang();
  return (
    <button
      type="button"
      className="pill lang-toggle"
      onClick={() => setLang(lang === 'en' ? 'pt' : 'en')}
      aria-label={t('switchLang')}
      title={t('switchLang')}
    >
      <span className={lang === 'en' ? 'is-active' : undefined}>EN</span>
      <span aria-hidden="true">/</span>
      <span className={lang === 'pt' ? 'is-active' : undefined}>PT</span>
    </button>
  );
}
