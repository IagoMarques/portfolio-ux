import Link from 'next/link';
import { site } from '@/lib/site';
import CopyEmail from './CopyEmail';
import LangToggle from './LangToggle';
import { T } from '@/lib/i18n';

export default function TopBar() {
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <Link href="/" className="topbar-name">
          {site.name}
        </Link>
        <nav aria-label="Main" className="topbar-nav">
          <Link href="/#work" className="pill">
            <T k="work" />
          </Link>
          <Link href="/#contact" className="pill">
            <T k="about" />
          </Link>
        </nav>
        <div className="topbar-right">
          <CopyEmail email={site.email} variant="pill" />
          <LangToggle />
        </div>
      </div>
    </header>
  );
}
