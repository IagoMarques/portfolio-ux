import Link from 'next/link';
import Media from './Media';
import { initialOf, type ProjectMeta } from '@/lib/work';

type Props = {
  project: ProjectMeta;
  size: 'large' | 'small' | 'wide';
  className?: string;
};

const RATIO = { large: '914 / 665', small: '660 / 483', wide: '1354 / 699' };
const SIZES = { large: '(max-width: 900px) 100vw, 914px', small: '(max-width: 900px) 100vw, 660px', wide: '100vw' };

export default function WorkCard({ project, size, className = '' }: Props) {
  const variant = size === 'large' ? 'card-large' : 'card-small';
  return (
    <Link href={`/work/${project.slug}`} className={`card ${variant} ${className}`}>
      <Media
        src={project.cover}
        alt={`${project.title} — cover`}
        label={`[Capa · ${project.title} · ${RATIO[size].replace(' / ', ' × ')}]`}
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
            <span className="card-title">{project.title}</span>
            <span className="card-year">({project.year})</span>
          </div>
          <span className="card-discipline">{project.discipline}</span>
        </div>
      </div>
    </Link>
  );
}
