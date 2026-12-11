import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Media from '@/components/Media';
import WorkCard from '@/components/WorkCard';
import CopyEmail from '@/components/CopyEmail';
import BottomRow from '@/components/BottomRow';
import { site } from '@/lib/site';
import { getProject, getSlugs } from '@/lib/work';
import { T } from '@/lib/i18n';

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getSlugs()).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);
  return project ? { title: project.meta.title } : {};
}

export default async function CasePage({ params }: Params) {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) notFound();
  const { meta, content, next } = project;
  const images = meta.images?.length ? meta.images : ['', '', '', ''];

  return (
    <>
      <section className="case-head" aria-label="Project overview">
        <h1 className="case-title">{meta.title}</h1>
        <div className="case-intro">
          <div className="case-body">{content}</div>
          <dl className="facts">
            <div>
              <dt><T k="year" /></dt>
              <dd>{meta.year}</dd>
            </div>
            <div>
              <dt><T k="client" /></dt>
              <dd>{meta.client}</dd>
            </div>
            <div>
              <dt><T k="services" /></dt>
              <dd>{meta.services}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="case-media" aria-label="The work">
        {images.map((src, i) => (
          <Media
            key={i}
            src={src}
            alt={`${meta.title} — image ${i + 1}`}
            label={`[Case · imagem ${i + 1} · 1354 × ${i === 0 ? 699 : 759}]`}
            ratio={i === 0 ? '1354 / 699' : '1354 / 759'}
            sizes="(max-width: 1440px) 100vw, 1354px"
            priority={i === 0}
          />
        ))}
      </section>

      <section className="case-more" aria-label="More details">
        <p className="case-more-title"><T k="moreDetails" /></p>
        <a className="btn-solid" href={meta.caseStudyUrl || '#'}>
          <T k="readCase" />
        </a>
      </section>

      {next && (
        <section className="case-next" aria-label="Next project">
          <h2 className="case-h2"><T k="nextProject" /></h2>
          <WorkCard project={next} size="wide" />
        </section>
      )}

      <footer className="case-foot">
        <p className="case-lets"><T k="letsCreate" /></p>
        <CopyEmail email={site.email} variant="pill-lg" />
        <BottomRow />
      </footer>
    </>
  );
}
