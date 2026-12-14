import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Media from '@/components/Media';
import WorkCard from '@/components/WorkCard';
import CopyEmail from '@/components/CopyEmail';
import BottomRow from '@/components/BottomRow';
import { L } from '@/components/L';
import SystemMapView from '@/components/SystemMap';
import { site } from '@/lib/site';
import { en, getProject, getSlugs, type Bi } from '@/lib/work';
import { T, type DictKey } from '@/lib/i18n';

type Params = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getSlugs()).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProject(slug);
  return project ? { title: en(project.meta.title), description: en(project.meta.summary) } : {};
}

const pad = (n: number) => String(n).padStart(2, '0');

export default async function CasePage({ params }: Params) {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) notFound();
  const { meta, content, next } = project;

  const images = meta.images?.length ? meta.images : [{}, {}, {}, {}];
  // Com mapa do sistema, ele é a imagem principal e todas as imagens viram telas com legenda
  const [lead, ...restAfterLead] = images;
  const rest = meta.systemMap ? images : restAfterLead;
  const facts: [DictKey, Bi | undefined][] = [
    ['role', meta.role],
    ['team', meta.team],
    ['timeline', meta.timeline],
    ['domain', meta.domain],
    ['client', meta.client],
    ['year', meta.year],
  ];

  return (
    <>
      {/* 1. Cabeçalho */}
      {meta.eyebrow ? (
        <>
          <section className="ch" aria-label="Project overview">
            {meta.eyebrow && <p className="ch-eyebrow"><L v={meta.eyebrow} /></p>}
            <h1 className="ch-title"><L v={meta.title} /></h1>
            {meta.summary && <p className="ch-lede"><L v={meta.summary} /></p>}
            {meta.problem && (
              <div className="ch-ps">
                <div><h2 className="case-label"><T k="problem" /></h2><p><L v={meta.problem} /></p></div>
                <div><h2 className="case-label"><T k="solution" /></h2><p><L v={meta.solution} /></p></div>
              </div>
            )}
            <dl className="ch-facts">
              {([['role', meta.role], ['timeline', meta.timeline], ['platforms', meta.platforms], ['scope', meta.scope]] as [DictKey, Bi | undefined][])
                .filter(([, v]) => v)
                .map(([k, v]) => (
                  <div key={k}><dt><T k={k} /></dt><dd><L v={v} /></dd></div>
                ))}
            </dl>
            {meta.metrics?.length ? (
              <ul className="ch-metrics">
                {meta.metrics.map((m, i) => (
                  <li key={i}><span className="ch-metric-value">{m.value}</span><span className="ch-metric-label"><L v={m.label} /></span></li>
                ))}
              </ul>
            ) : null}
          </section>
          {meta.cover && (
            <figure className="case-figure ch-hero">
              <Media src={meta.cover} alt={`${en(meta.title)} — overview`} label="" ratio="914 / 665" radius={22} sizes="(max-width: 1440px) 100vw, 1354px" priority />
              {meta.note && <figcaption><L v={meta.note} /></figcaption>}
            </figure>
          )}
        </>
      ) : (
      <section className="case-head" aria-label="Project overview">
        <h1 className="case-title"><L v={meta.title} /></h1>
        <div className="case-intro">
          {meta.summary && <p className="case-summary"><L v={meta.summary} /></p>}
          {meta.tags?.length ? (
            <ul className="case-tags" aria-label="Escopo">
              {meta.tags.map((t, i) => <li key={i}><L v={t} /></li>)}
            </ul>
          ) : null}
          <dl className="facts">
            {facts
              .filter(([, v]) => v)
              .map(([k, v]) => (
                <div key={k}>
                  <dt><T k={k} /></dt>
                  <dd><L v={v} /></dd>
                </div>
              ))}
          </dl>
          {meta.confidential && <p className="case-note"><T k="confidential" /></p>}
        </div>
      </section>

      )}

      {meta.blocks?.length ? (
        <>
          {meta.process?.length ? (
            <section className="cp" aria-label="How it works">
              <h2 className="case-label"><T k="howItWorks" /></h2>
              <ol className="cp-steps">
                {meta.process.map((p, i) => (
                  <li key={i}>
                    <span className="cp-index">{pad(i + 1)}</span>
                    <span className="cp-title"><L v={p.title} /></span>
                    {p.detail && <span className="cp-detail"><L v={p.detail} /></span>}
                  </li>
                ))}
              </ol>
            </section>
          ) : null}
          {meta.blocks.map((b, i) => (
            <section key={i} className="cb" aria-label={en(b.title)}>
              <div className="cb-text">
                {b.step && <p className="cb-step">{pad(i + 1)} · <L v={b.step} /></p>}
                <h2 className="cb-title"><L v={b.title} /></h2>
                <p className="cb-how"><L v={b.how} /></p>
              </div>
              {b.image && (
                <figure className="case-figure cb-figure">
                  <Media
                    src={b.image.src}
                    alt={`${en(meta.title)} — ${en(b.image.caption) || en(b.title)}`}
                    label="[Tela · 1354 × 759]"
                    ratio="1354 / 759"
                    sizes="(max-width: 1440px) 100vw, 1354px"
                  />
                  {b.image.caption && <figcaption><L v={b.image.caption} /></figcaption>}
                </figure>
              )}
              <p className="cb-result"><span className="case-label"><T k="result" /></span><L v={b.result} /></p>
            </section>
          ))}
          {meta.impact ? (
            <section className="ci" aria-label={en(meta.impact.title)}>
              <div className="cb-text">
                <h2 className="cb-title"><L v={meta.impact.title} /></h2>
                <p className="cb-how"><L v={meta.impact.text} /></p>
              </div>
              {meta.impact.points?.length ? (
                <ul>
                  {meta.impact.points.map((x, i) => (
                    <li key={i}>
                      <span className="cx-title"><L v={x.title} /></span>
                      {x.detail && <span className="cx-detail"><L v={x.detail} /></span>}
                    </li>
                  ))}
                </ul>
              ) : null}
            </section>
          ) : null}
          {meta.extras?.length ? (
            <section className="cx" aria-label="Also in this project">
              <h2 className="case-label"><T k="alsoInProject" /></h2>
              <ul>
                {meta.extras.map((x, i) => (
                  <li key={i}>
                    <span className="cx-title"><L v={x.title} /></span>
                    {x.detail && <span className="cx-detail"><L v={x.detail} /></span>}
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </>
      ) : (
        <>
      {/* 2. Resultados: número + legenda, ou um resultado concreto em texto */}
      {meta.outcomes?.length ? (
        <section className="case-outcomes" aria-label="Outcomes">
          <h2 className="case-label"><T k="outcomes" /></h2>
          <ul>
            {meta.outcomes.map((o, i) => (
              <li key={i} className={o.value ? 'has-value' : ''}>
                {o.value ? (
                  <span className="outcome-value"><L v={o.value} /></span>
                ) : (
                  <span className="outcome-index">{pad(i + 1)}</span>
                )}
                {o.title && <span className="outcome-title"><L v={o.title} /></span>}
                <span className="outcome-label"><L v={o.label} /></span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {/* 3. Imagem principal (ou o mapa do sistema) */}
      {meta.systemMap ? (
        <SystemMapView map={meta.systemMap} />
      ) : (
      <figure className="case-figure case-lead">
        <Media
          src={lead.src}
          alt={`${en(meta.title)} — ${en(lead.caption) || 'overview'}`}
          label="[Imagem principal · 1354 × 699]"
          ratio="1354 / 699"
          sizes="(max-width: 1440px) 100vw, 1354px"
          priority
        />
        {lead.caption && <figcaption><L v={lead.caption} /></figcaption>}
      </figure>
      )}

      {/* 4. Contexto e Problema (texto do .mdx, com ## para cada seção) */}
      <section className="case-story" aria-label="Context">
        {content}
      </section>

      {/* 5. Decisões-chave */}
      {meta.decisions?.length ? (
        <section className="case-decisions" aria-label="Key decisions">
          <h2 className="case-label"><T k="keyDecisions" /></h2>
          <ol>
            {meta.decisions.map((d, i) => (
              <li key={i} className="decision">
                <span className="decision-index">{pad(i + 1)}</span>
                <div className="decision-body">
                  <h3 className="decision-title"><L v={d.title} /></h3>
                  <dl>
                    <div><dt><T k="chose" /></dt><dd><L v={d.chose} /></dd></div>
                    <div><dt><T k="rejected" /></dt><dd><L v={d.rejected} /></dd></div>
                    <div><dt><T k="why" /></dt><dd><L v={d.why} /></dd></div>
                  </dl>
                </div>
              </li>
            ))}
          </ol>
        </section>
      ) : null}

      {/* 6. Telas com legenda: cada uma mostra uma decisão */}
      {rest.length > 0 && (
        <section className="case-media" aria-label="The work">
          {rest.map((img, i) => (
            <figure key={i} className="case-figure">
              <Media
                src={img.src}
                alt={`${en(meta.title)} — ${en(img.caption) || `image ${i + 2}`}`}
                label={`[Tela ${meta.systemMap ? i + 1 : i + 2} · 1354 × 759]`}
                ratio="1354 / 759"
                sizes="(max-width: 1440px) 100vw, 1354px"
              />
              {img.caption && <figcaption><L v={img.caption} /></figcaption>}
            </figure>
          ))}
        </section>
      )}

        </>
      )}

      {/* 7. O que eu faria a seguir */}
      {(meta.reflection || meta.pdf) && (
        <section className="case-reflection" aria-label="Reflection">
          {meta.reflection && (
            <>
              <h2 className="case-label"><T k="reflection" /></h2>
              <p><L v={meta.reflection} /></p>
            </>
          )}
          {meta.pdf && (
            <a className="btn-solid" href={meta.pdf} download>
              <T k="downloadPdf" />
            </a>
          )}
        </section>
      )}

      {/* 8. Próximo projeto e rodapé */}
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
