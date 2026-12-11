import type { Metadata } from 'next';
import '@fontsource/anton/400.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/500.css';
import './globals.css';
import TopBar from '@/components/TopBar';
import { site } from '@/lib/site';
import { LangProvider } from '@/lib/i18n';

export const metadata: Metadata = {
  title: { default: `${site.name} — Product Designer`, template: `%s — ${site.name}` },
  description: site.description,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <LangProvider>
          <TopBar />
          <main className="page">{children}</main>
        </LangProvider>
      </body>
    </html>
  );
}
