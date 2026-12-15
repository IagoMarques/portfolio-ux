import Hero from '@/components/Hero';
import WorkCard from '@/components/WorkCard';
import CopyEmail from '@/components/CopyEmail';
import ContactStrip from '@/components/ContactStrip';
import BottomRow from '@/components/BottomRow';
import { site } from '@/lib/site';
import { getProjects } from '@/lib/work';
import { T } from '@/lib/i18n';
import { L } from '@/components/L';
import Link from 'next/link';
import { howIWork, howIWorkClose, experience, showHowIWork } from '@/lib/home';

export default async function Home() {
  const [p1, p2, p3, p4] = await getProjects();

  return (
    <>
      <Hero accent={site.accent} />

      <section id="work" className="work" aria-label="Featured work">
        <h2 className="display work-title"><T k="featuredWork" /></h2>
        {p1 && <WorkCard project={p1} size="large" className="push-right" />}
        {(p2 || p3) && (
          <div className="work-pair">
            {p2 && <WorkCard project={p2} size="small" />}
            {p3 && <WorkCard project={p3} size="small" />}
          </div>
        )}
        {p4 && <WorkCard project={p4} size="large" className="push-left" />}
      </section>

      {showHowIWork && (
      <section id="how" className="how" aria-label="How I work">
        <h2 className="display how-title"><T k="howIWork" /></h2>
        <ol className="how-list">
          {howIWork.map((s, i) => (
            <li key={i}>
              <span className="how-num">{String(i + 1).padStart(2, '0')}</span>
              <span className="how-step"><L v={s.title} /></span>
              <span className="how-text"><L v={s.text} /></span>
            </li>
          ))}
        </ol>
        <p className="how-close"><L v={howIWorkClose} /></p>
      </section>
      )}

      <section id="experience" className="exp" aria-label="Experience">
        <h2 className="display exp-title"><T k="experience" /></h2>
        <ul className="exp-list">
          {experience.map((e, i) => {
            const row = (
              <>
                <span className="exp-period"><L v={e.period} /></span>
                <span className="exp-where"><L v={e.where} /></span>
                <span className="exp-what"><L v={e.what} /></span>
                {e.href && <span className="exp-arrow" aria-hidden>→</span>}
              </>
            );
            return <li key={i}>{e.href ? <Link href={e.href} className="exp-row">{row}</Link> : <div className="exp-row">{row}</div>}</li>;
          })}
        </ul>
      </section>

      <section id="contact" className="contact" aria-label="Contact">
        <h2 className="display contact-title"><T k="getInTouch" /></h2>
        <p className="reach"><T k="reachMe" /></p>
        <CopyEmail email={site.email} variant="large" />
        <ContactStrip />
        <BottomRow />
      </section>
    </>
  );
}
