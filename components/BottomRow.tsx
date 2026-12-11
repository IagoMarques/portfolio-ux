import { site } from '@/lib/site';
import { T } from '@/lib/i18n';

export default function BottomRow() {
  const year = String(new Date().getFullYear()).slice(-2);
  return (
    <div className="bottom-row">
      <nav aria-label="Social" className="socials">
        {site.socials.map((s) => (
          <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
            {s.label}
          </a>
        ))}
      </nav>
      <span className="bottom-center"><T k="available" /></span>
      <span className="bottom-right">
        © {site.name} &apos;{year}
      </span>
    </div>
  );
}
