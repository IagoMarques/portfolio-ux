import Link from 'next/link';
import Media from './Media';
import { L } from './L';
import { en, initialOf, type ProjectMeta } from '@/lib/work';

type Props = {
  project: ProjectMeta;
  size: 'large' | 'small' | 'wide';
  className?: string;
};

const RATIO = { large: '914 / 665', small: '660 / 483', wide: '1354 / 699' };
const SIZES = { large: '(max-width: 900px) 100vw, 914px', small: '(max-width: 900px) 100vw, 660px', wide: '100vw' };

export default function WorkCard({ project, size, className = '' }: Props) {
  const variant = size === 'large' ? 'card-large' : 'card-small';
  const highlight = project.outcomes?.[0];
  return (
    <Link href={`/work/${project.slug}`} className={`card ${variant} ${className}`}>
      <Media
        src={project.cover}
        alt={`${en(project.title)} — cover`}
        label={`[Capa · ${en(project.title)} · ${RATIO[size].replace(' / ', ' × ')}]`}
        ratio={RATIO[size]}
        radius={size === 'large' ? 22 : 16}
        sizes={SIZES[size]}
      />
      <div className="card-meta">
        <span className="logomark" style={{ background: project.color }} aria-hidden="true">
          {initialOf(project)}
        </span>
        <div className="card-text">
          <div className="card-line">
            <span className="card-title"><L v={project.title} /></span>
            {project.year ? <span className="card-year">({project.year})</span> : null}
          </div>
          <span className="card-discipline">
            <L v={project.domain} /> · <L v={project.role} />
          </span>
          {project.tags?.length ? (
            <span className="card-outcome">
              {project.tags.map((t, i) => (
                <span key={i}>{i > 0 && ' · '}<L v={t} /></span>
              ))}
            </span>
          ) : highlight && (
            <span className="card-outcome">
              {highlight.title ? (
                <L v={highlight.title} />
              ) : (
                <>
                  {highlight.value && (
                    <>
                      <strong><L v={highlight.value} /></strong>{' '}
                    </>
                  )}
                  <L v={highlight.label} />
                </>
              )}
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
