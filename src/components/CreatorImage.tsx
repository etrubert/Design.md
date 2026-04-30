import Image from 'next/image';

export default function CreatorImage({
  src,
  bg,
  alt,
  mode = 'card',
}: {
  src: string;
  bg: string;
  alt: string;
  mode?: 'card' | 'tall' | 'avatar';
}) {
  const objectPosition = mode === 'avatar' ? 'center 30%' : 'center 25%';
  return (
    <div style={{ width: '100%', height: '100%', backgroundColor: bg, position: 'relative' }}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={mode === 'avatar' ? '56px' : '(max-width: 833px) 50vw, 25vw'}
        style={{ objectFit: 'cover', objectPosition }}
      />
    </div>
  );
}
