import { L } from './L';
import type { SystemMap } from '@/lib/work';

const pad = (n: number) => String(n).padStart(2, '0');

// Mapa do sistema: os módulos em sequência (o caminho do dado) sobre uma base comum.
// É desenhado em HTML, não é imagem: escala bem, é legível por leitor de tela e não expõe telas reais.
export default function SystemMapView({ map }: { map: SystemMap }) {
  return (
    <figure className="case-figure case-lead sysmap">
      <ol className="sysmap-flow" aria-label="Fluxo do dado">
        {map.flow.map((m, i) => (
          <li key={i} className="sysmap-node">
            <span className="sysmap-index">{pad(i + 1)}</span>
            <span className="sysmap-title"><L v={m.title} /></span>
            {m.detail && <span className="sysmap-detail"><L v={m.detail} /></span>}
          </li>
        ))}
      </ol>
      {map.base?.length ? (
        <ul className="sysmap-base" aria-label="Base comum">
          {map.base.map((m, i) => (
            <li key={i}>
              <span className="sysmap-title"><L v={m.title} /></span>
              {m.detail && <span className="sysmap-detail"><L v={m.detail} /></span>}
            </li>
          ))}
        </ul>
      ) : null}
      {map.caption && <figcaption><L v={map.caption} /></figcaption>}
    </figure>
  );
}
