'use client';

import { useEffect, useRef, useState } from 'react';
import { useLang } from '@/lib/i18n';

type Variant = 'pill' | 'pill-lg' | 'large';

function CopyIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="9" y="9" width="12" height="12" rx="2" />
      <path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1" />
    </svg>
  );
}

export default function CopyEmail({ email, variant = 'pill' }: { email: string; variant?: Variant }) {
  const { t } = useLang();
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      /* clipboard bloqueado: ainda mostramos o feedback */
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button type="button" onClick={copy} className={`copy copy-${variant}`} aria-label={`${t('copyEmail')} ${email}`}>
      <span aria-live="polite">{copied ? t('copied') : email}</span>
      {variant === 'pill' && <CopyIcon size={20} />}
      {variant === 'large' && <CopyIcon size={44} />}
    </button>
  );
}
