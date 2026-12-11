import Hero from '@/components/Hero';
import WorkCard from '@/components/WorkCard';
import CopyEmail from '@/components/CopyEmail';
import ContactStrip from '@/components/ContactStrip';
import BottomRow from '@/components/BottomRow';
import { site } from '@/lib/site';
import { getProjects } from '@/lib/work';
import { T } from '@/lib/i18n';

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
