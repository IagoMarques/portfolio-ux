import Image from 'next/image';
import { site } from '@/lib/site';

// Faixa full-bleed de imagens que rola sozinha (duplicada para o loop ficar contínuo)
export default function ContactStrip() {
  const items = [...site.strip, ...site.strip];
  return (
    <div className="strip-wrap" aria-hidden="true">
      <div className="strip">
        {items.map((img, i) => (
          <div
            key={i}
            className="strip-item"
            style={{ '--w': img.w, '--h': img.h, '--t': img.top } as React.CSSProperties}
          >
            {img.src ? (
              <Image src={img.src} alt="" fill sizes="480px" style={{ objectFit: 'cover' }} />
            ) : (
              <span className="media-label">[Trabalho {(i % site.strip.length) + 1}]</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
