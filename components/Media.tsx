import Image from 'next/image';

type Props = {
  src?: string;
  alt: string;
  label: string;
  ratio: string; // e.g. "914 / 665"
  radius?: number;
  sizes?: string;
  priority?: boolean;
};

// Imagem real quando há src; senão, um placeholder rotulado com o tamanho esperado.
export default function Media({ src, alt, label, ratio, radius = 16, sizes = '100vw', priority }: Props) {
  return (
    <div className="media" style={{ aspectRatio: ratio, borderRadius: radius }}>
      {src ? (
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} style={{ objectFit: 'cover' }} />
      ) : (
        <span className="media-label">{label}</span>
      )}
    </div>
  );
}
